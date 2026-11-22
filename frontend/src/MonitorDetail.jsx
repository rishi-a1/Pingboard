import { useParams, useNavigate } from "react-router-dom";

export default function MonitorDetail() {
  const { id } = useParams(); // the :id from the URL
  const navigate = useNavigate();

  return (
    <div>
      <button type="button" onClick={() => navigate("/monitors")}>
        Back to monitors
      </button>
      <h1>Monitor Detail</h1>
      <p>Monitor name: {id}</p>
    </div>
  );
}