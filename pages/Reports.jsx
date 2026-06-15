import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import SplashScreen from "../components/SplashScreen";

import Dashboard from "./Dashboard";
import Expenses from "./Expenses";
import Income from "./Income";
import Wallet from "./Wallet";
import Reports from "./Reports";
import Goals from "./Goals";
import Budget from "./Budget";
import Settings from "./Settings";
import Login from "./Login";

function App() {

  const [loading, setLoading] = useState(true);

  const [user, setUser] = useState(
    localStorage.getItem("fintrackUser")
  );

  if (loading) {
    return (
      <SplashScreen
        onFinish={() =>
          setLoading(false)
        }
      />
    );
  }

  if (!user) {
    return (
      <Login
        onLogin={setUser}
      />
    );
  }

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/wallet"
          element={<Wallet />}
        />

        <Route
          path="/income"
          element={<Income />}
        />

        <Route
          path="/expenses"
          element={<Expenses />}
        />

        <Route
          path="/reports"
          element={<Reports />}
        />

        <Route
          path="/goals"
          element={<Goals />}
        />

        <Route
          path="/budget"
          element={<Budget />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;