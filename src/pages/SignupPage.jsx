import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

import API_URL from "../config";

function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await axios.post(
        `${API_URL}/auth/signup`,
        {
          name,
          email,
          password,
        }
      );

      alert("Account created successfully!");

      navigate("/login");
    } catch (error) {
      console.error(error);

      if (error.response?.data?.message) {
        alert(error.response.data.message);
      } else {
        alert("There was an error creating your account.");
      }
    }
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <h1>Sign Up</h1>

        <form onSubmit={handleSubmit}>
          <div>
            <label>Name</label>

            <input
              type="text"
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              required
            />
          </div>

          <div>
            <label>Email</label>

            <input
              type="email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              required
            />
          </div>

          <div>
            <label>Password</label>

            <input
              type="password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              minLength="6"
              required
            />
          </div>

          <button type="submit">
            Sign Up
          </button>
        </form>

        <p>
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default SignupPage;