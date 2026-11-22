import {useState} from "react";
import {useNavigate, Link} from "react-router-dom";
import {authClient} from "./lib/authClient";

export default function Register() {
  const navigate = useNavigate();
// making the react set functions for the authentication and states for rendering
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  // this is to manage a state to show if there has been an error in authentication
  const [errorMessage, setErrorMessage] = useState("");
  //this is to manage a state that shows when the account is getting created
  const [isLoading, setIsLoading] = useState(false);
// this function updates a field in formData as the user is typing
  function handleInputChange(event) {
    const fieldName = event.target.name;   // this becomes the key for example name or email
    const fieldValue = event.target.value; // what the user typed for that value
    setFormData({ ...formData, [fieldName]: fieldValue }); //populates the field with the live value
  }

  async function handleSubmit(event) {
    event.preventDefault(); // react function that prevents a browser from flushing the react state by reloading
    setErrorMessage(""); // initially setting error message to nothing
    setIsLoading(true);

    // collecting the error if it exists and signing the user up
    const { error: authError } = await authClient.signUp.email({
      name: formData.name,
      email: formData.email,
      password: formData.password,
    });

    setIsLoading(false);
    if (authError) {
      setErrorMessage(authError.message ?? "Could not create account");
      return;
    }
    navigate("/"); // signed in automatically after sign up by default
  }
  // returning the submission form by using handleSubmit as a callback
  // and handleInputChange as callbacks as well in each field. Rendering a 
  // submit button that is disabled when the account is loading
  return (
    <form onSubmit={handleSubmit}>
      <h1>Create account</h1>
      <input name="name" placeholder="Name" value={formData.name} onChange={handleInputChange} required />
      <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleInputChange} required />
      <input name="password" type="password" placeholder="Password" minLength={8} value={formData.password} onChange={handleInputChange} required />
      {errorMessage && <p role="alert">{errorMessage}</p>}
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Creating..." : "Sign up"}
      </button>
      <p>Already have an account? <Link to="/login">Log in</Link></p>
    </form>
  );
}