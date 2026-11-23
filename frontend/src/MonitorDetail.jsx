import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts"; //using this to render the graph properly

export default function MonitorDetail() {
  const { id } = useParams();                          // the :id from the URL
  const navigate = useNavigate();
  const [monitor, setMonitor] = useState(null);         // the monitor being viewed
  const [checks, setChecks] = useState([]);             // its checks for the graph
  const [errorMessage, setErrorMessage] = useState(""); // error text
  const [isLoading, setIsLoading] = useState(true);
  const [intervalInput, setIntervalInput] = useState("");   // whats typed in the interval box
  const [successMessage, setSuccessMessage] = useState(""); 

  // loading monitors and checks right as the page loads
  useEffect(() => {
    async function loadMonitor() {
      try {
        const response = await fetch("/api/monitors/" + id);
        if (!response.ok) {
          setErrorMessage("Could not load monitor");
        } else {
          const data = await response.json();
          setMonitor(data);
          setMonitor(data);
          setIntervalInput(String(data.intervalSeconds));
        }
      } catch (error) {
        setErrorMessage("Could not load monitor");
      }
      setIsLoading(false);
    }
    // loading checks from express route
    async function loadChecks() {
      try {
        const response = await fetch("/api/monitors/" + id + "/checks?hours=24");
        if (!response.ok) {
          setErrorMessage("Could not load checks");
        } else {
          const data = await response.json();
          setChecks(data);
        }
      } catch (error) {
        setErrorMessage("Could not load checks");
      }
    }

    loadMonitor();
    loadChecks();
  }, [id]);

  // turning each check into the shape the graph needs
  const chartData = checks.map((check) => ({
    time: new Date(check.checkedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    latencyMs: check.isUp ? check.latencyMs : null,
  }));

    // pausing or resuming the monitor
  async function handleSetActive(isActive) {
    setErrorMessage("");

    try {
      const response = await fetch("/api/monitors/" + id + "/active", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: isActive }),
      });
      const updatedMonitor = await response.json();

      if (!response.ok) {
        setErrorMessage(updatedMonitor.error || "Could not update monitor");
        return;
      }
      setMonitor(updatedMonitor); // the page re-renders with the new state
    } catch (error) {
      setErrorMessage("Could not update monitor");
    }
  }
    // saving a new check frequency
  async function handleIntervalSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await fetch("/api/monitors/" + id, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ intervalSeconds: intervalInput }),
      });
      const updatedMonitor = await response.json();

      if (!response.ok) {
        setErrorMessage(updatedMonitor.error || "Could not update interval");
        return;
      }
      setMonitor(updatedMonitor);
      setSuccessMessage("Saved");
    } catch (error) {
      setErrorMessage("Could not update interval");
    }
  }

    return (
    <div>
      <button type="button" onClick={() => navigate("/monitors")}>Back to monitors</button>

      {errorMessage && <p>{errorMessage}</p>}
      {isLoading && <p>Loading...</p>}

      {monitor && (
        <div>
          <h1>{monitor.name}</h1>

          {/*Displaying whether the monitor is currently down, up, paused, or degraded*/}
          <p>{monitor.isActive ? monitor.status.toUpperCase() : "PAUSED"}</p>
          {monitor.isActive && (
            <button type="button" onClick={() => handleSetActive(false)}>Pause</button>
          )}
          {!monitor.isActive && (
            <button type="button" onClick={() => handleSetActive(true)}>Resume</button>
          )}

          {/*Changing how often the monitor is checked*/}
          <form onSubmit={handleIntervalSubmit}>
            <label>
              Check every (seconds):{" "}
              <input
                value={intervalInput}
                onChange={(event) => setIntervalInput(event.target.value)}
              />
            </label>
            <button type="submit">Save</button>
          </form>
          {successMessage && <p>{successMessage}</p>}

          {/*Designing the latency graph*/}
          <h2>Latency history (last 24h)</h2>
          {chartData.length === 0 && <p>No checks yet.</p>}
          {chartData.length > 0 && (
            <div style={{ width: "100%", height: 300}}>
              <ResponsiveContainer>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis unit="ms" width={80}/>
                  <Tooltip />
                  <Line type="monotone" dataKey="latencyMs" dot={false} connectNulls />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
          <h2>Recent checks</h2>
          {checks.length === 0 && <p>No checks yet.</p>}
          {checks.length > 0 && (
            <table>
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Status code</th>
                  <th>Latency</th>
                  <th>Result</th>
                </tr>
              </thead>
              <tbody>
                {/* getting the most recent checks for the monitor and showing what the requests turned out to be*/}
                {checks.slice(-10).reverse().map((check) => (
                  <tr key={check._id}>
                    <td>{new Date(check.checkedAt).toLocaleTimeString()}</td>
                    <td>{check.statusCode ?? "-"}</td>
                    <td>{check.latencyMs !== undefined ? check.latencyMs + " ms" : "-"}</td>
                    <td>{check.isUp ? "Success" : check.error}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}