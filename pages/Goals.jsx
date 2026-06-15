import Navbar from "../components/Navbar";

export default function Goals() {

  return (

    <div className="page">

      <h1>🎯 Savings Goals</h1>

      <div className="card">

        <h2>New Phone</h2>

        <p>
          ₦50,000 / ₦150,000
        </p>

        <progress
          value="50000"
          max="150000"
        ></progress>

      </div>

      <Navbar />

    </div>

  );
}