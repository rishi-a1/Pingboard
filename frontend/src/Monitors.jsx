import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authClient } from "./lib/authClient";


export default function Monitors() {
  const [monitors, setMonitors] = useState([]);       // the list shown on screen
  const [name, setName] = useState("");               // name box
  const [url, setUrl] = useState("");                 // url box
  const [errorMessage, setErrorMessage] = useState(""); // error text
  const [isLoading, setIsLoading] = useState(true);   // loading context to check when list arives
  const navigate = useNavigate();
  // runs code after the page appears.
  useEffect(() => {
    async function loadMonitors() {
      try {
        const response = await fetch("/api/monitors");
        if (!response.ok) {
          setErrorMessage("Could not load monitors");
        } else {
          const data = await response.json();
          setMonitors(data);
        }
      } catch (error) {
        setErrorMessage("Could not load monitors");
      }
      setIsLoading(false);
    }

    loadMonitors();
  }, []);

  // add monitor when the form is submitted
  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");

    try {
      if (checkURl(url)) {

      }
      else {

      }
      const response = await fetch("/api/monitors", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: name, url: url }),
      });
      const newMonitor = await response.json();

      if (!response.ok) {
        setErrorMessage(newMonitor.error || "Could not add monitor");
        return;
      }
      setMonitors([newMonitor, ...monitors]);

      // clear the form boxes
      setName("");
      setUrl("");
    } 
    catch (error) {
      setErrorMessage("Could not add monitor");
    }
  }
  //handling logout
  async function handleLogout() {
      await authClient.signOut(); // tells the server to end the session and clear the cookie
      navigate("/login");
  }


  // deleting monitor
  async function handleDelete(id) {
    setErrorMessage("");
    const response = await fetch("/api/monitors/" + id, { method: "DELETE" });
    if (!response.ok) {
        setErrorMessage("Could not delete monitor");
    return;
    }

    // keep every one excpect deleted one
    const remaining = monitors.filter(function (monitor) {
      return monitor._id !== id;
    });
    setMonitors(remaining);
  }

  function handleGoToDetail(id) {
      navigate(`/monitors/${id}`);
  }
  
  // making jsx
  return (
    <div>
      <h1>PingBoard Monitors</h1>
      <button type="button" onClick={handleLogout}>Log out</button>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
        <input
          type="url"
          placeholder="https://example.com"
          value={url}
          onChange={(event) => setUrl(event.target.value)} // listening for changes in the url
          required
        />
        <button type="submit">Add monitor</button>
      </form>

      {errorMessage && <p>{errorMessage}</p>}
      {isLoading && <p>Loading...</p>}
      {!isLoading && monitors.length === 0 && <p>No monitors yet.</p>}

      <ul>
        {/* turning each monitor object into an <li> */}
        {monitors.map((monitor) => (
          <li key={monitor._id} style={{ listStyle: "none" }}>
            <div style={{ border: "1px solid gray", padding: "10px", marginBottom: "10px" }}>
              {/* name links to the monitor's url, status next to it */}
              <a href={monitor.url} target="_blank" rel="noopener noreferrer">{monitor.name}</a>
              {" - "}{monitor.status}
              <div>
                {/* passing event listener to delete button */}
                <button onClick={() => handleDelete(monitor._id)}>Delete</button>
                {/* passing event listener to viewing monitor button */}
                <button type="button" onClick={() => {handleGoToDetail(monitor._id)}}>
                  View Monitor in Detail
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}