import { useEffect, useState } from "react";

// React version of the old server-rendered /monitors page (views/monitors.hbs)
export default function Monitors() {
  const [monitors, setMonitors] = useState([]);
  const [formData, setFormData] = useState({ name: "", url: "" });
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // load the list once when the page mounts
  useEffect(() => {
    async function loadMonitors() {
      try {
        const res = await fetch("/api/monitors");
        if (!res.ok) throw new Error("Could not load monitors");
        setMonitors(await res.json());
      } catch (err) {
        setErrorMessage(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    loadMonitors();
  }, []);

  function handleInputChange(event) {
    const fieldName = event.target.name;
    const fieldValue = event.target.value;
    setFormData({ ...formData, [fieldName]: fieldValue });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/monitors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error ?? "Could not add monitor");
      // newest first, matching the server's sort
      setMonitors([body, ...monitors]);
      setFormData({ name: "", url: "" });
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete(id) {
    setErrorMessage("");
    const res = await fetch(`/api/monitors/${id}`, { method: "DELETE" });
    if (!res.ok) {
      setErrorMessage("Could not delete monitor");
      return;
    }
    setMonitors(monitors.filter((monitor) => monitor._id !== id));
  }

  return (
    <div>
      <h1>PingBoard Monitors</h1>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleInputChange} required />
        <input name="url" type="url" placeholder="https://example.com" value={formData.url} onChange={handleInputChange} required />
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Adding..." : "Add monitor"}
        </button>
      </form>

      {errorMessage && <p role="alert">{errorMessage}</p>}

      <ul>
        {isLoading ? (
          <li>Loading...</li>
        ) : monitors.length === 0 ? (
          <li>No monitors yet.</li>
        ) : (
          monitors.map((monitor) => (
            <li key={monitor._id}>
              {monitor.name} - {monitor.url} - {monitor.status}{" "}
              <button type="button" onClick={() => handleDelete(monitor._id)}>Delete</button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}