import { useState } from "react";

export default function Login({ onLogin }) {

  const [name, setName] = useState("");

  const login = () => {

    if (!name.trim()) {
      alert("Enter your name");
      return;
    }

    localStorage.setItem(
      "fintrackUser",
      name
    );

    onLogin(name);
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h1>FINTRACK</h1>

        <p>
          Personal Finance Manager
        </p>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <button onClick={login}>
          Continue
        </button>

      </div>

    </div>
  );
}