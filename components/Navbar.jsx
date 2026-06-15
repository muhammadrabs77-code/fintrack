import { Link } from "react-router-dom";

export default function Navbar() {

  return (
    <div className="bottom-nav">

      <Link to="/">🏠</Link>

      <Link to="/wallet">👛</Link>

      <Link to="/income">💵</Link>

      <Link to="/expenses">💰</Link>

      <Link to="/reports">📊</Link>

    </div>
  );
}