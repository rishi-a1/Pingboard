import Monitor from './models/monitordb.mjs';
import Check from './models/checkdb.mjs';

const TICK_MS = 15 * 1000;     // how often we look for due monitors - this number is less than the minimum option for the form
const TIMEOUT_MS = 10 * 1000;  // give up on a site after this long
let isRunning = false;         // stops a slow tick from overlapping the next one

// ping one monitor, save the result, update the monitor
async function checkMonitor(monitor) {
  const startedAt = Date.now();
  let statusCode;
  let latencyMs;
  let isUp = false;
  let error = null;


  try {
    const response = await fetch(monitor.url, { signal: AbortSignal.timeout(TIMEOUT_MS) }); //abort signal to factor in the timeout
    latencyMs = Date.now() - startedAt;
    statusCode = response.status;
    isUp = response.ok;
    if (!isUp) {
      error = "HTTP " + response.status;
    }
  } catch (err) {
    error = err.message;
  }

  await Check.create({
    monitor: monitor._id,
    statusCode: statusCode,
    latencyMs: latencyMs,
    isUp: isUp,
    error: error,
  });

  // decide the monitor's current status
  let status = "up";
  if (!isUp) {
    status = "down";
  } else if (latencyMs > monitor.latencyThresholdMs) {
    status = "degraded";
  }

  await Monitor.findByIdAndUpdate(monitor._id, {
    status: status,
    lastCheckedAt: new Date(),
  });
}

// check monitors to run get requests
async function runDueChecks() {
  if (isRunning) return;
  isRunning = true;

  try {
    const activeMonitors = await Monitor.find({ isActive: true });

    const dueMonitors = activeMonitors.filter(function (monitor) {
        // never checked yet, so it's due
        if (!monitor.lastCheckedAt) {
            return true;
        }
        // when this monitor should be checked next, in milliseconds
        const dueAt = monitor.lastCheckedAt.getTime() + monitor.intervalSeconds * 1000 - TICK_MS;
        return dueAt <= Date.now();
    });

    for (const monitor of dueMonitors) {
      await checkMonitor(monitor);
    }
  } catch (err) {
    console.error("Scheduler error:", err.message);
  }

  isRunning = false;
}

export function startScheduler() {
  setInterval(runDueChecks, TICK_MS);
}