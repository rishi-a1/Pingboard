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
  const [isLoading, setIsLoading] = useState(true);     // loading context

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

  return (
    <div>
      <button type="button" onClick={() => navigate("/monitors")}>Back to monitors</button>

      {errorMessage && <p>{errorMessage}</p>}
      {isLoading && <p>Loading...</p>}

      {monitor && (
        <div>
          <h1>{monitor.name}</h1>
          {/*Displaying whether the monitor is currently down, up, or degraded*/}
          <p>{monitor.status.toUpperCase()}</p>

          {/*Designing the latency graph*/}
          <h2>Latency history (last 24h)</h2>
          {chartData.length === 0 && <p>No checks yet.</p>}
          {chartData.length > 0 && (
            <div style={{ width: "100%", height: 300 }}>
              <ResponsiveContainer>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis unit="ms" />
                  <Tooltip />
                  <Line type="monotone" dataKey="latencyMs" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}
    </div>
  );
}