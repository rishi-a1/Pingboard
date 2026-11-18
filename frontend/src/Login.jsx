import {useState} from "react";
import {useNavigate, Link} from "react-router-dom";
import {authClient} from "./lib/authClient";

export default function Login() {
  const navigate = useNavigate();

  //same states as in Registration
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  function handleInputChange(event) {
    const fieldName = event.target.name;   // this becomes the key for example name or email
    const fieldValue = event.target.value; // what the user typed for that value
    setForm({ ...form, [fieldName]: fieldValue }); //populates the field with the live value
  }


  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const {error} = await authClient.signIn.email({
      email: form.email,
      password: form.password,
    });

    setLoading(false);
    if (error) {
      setError(error.message ?? "Invalid email or password");
      return;
    }
    window.location.href = "/monitors";
  }

  return (
    <form onSubmit={onSubmit}>
      <h1>Log in</h1>
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleInputChange} required />
<input name="password" type="password" placeholder="Password" value={form.password} onChange={handleInputChange} required />
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={loading}>
        {loading ? "Signing in..." : "Log in"}
      </button>
      <p>No account? <Link to="/register">Register</Link></p>
    </form>
  );
}