import Navbar from "../components/Navbar";

export default function Settings() {

  const logout = () => {

    localStorage.removeItem(
      "fintrackUser"
    );

    window.location.reload();
  };

  return (
    <div className="page">

      <h1>⚙ Settings</h1>

      <div className="card">

        <button onClick={logout}>
          Logout
        </button>

      </div>

      <Navbar />

    </div>
  );
}