import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import SplashScreen from "./components/SplashScreen";

import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import Goals from "./pages/Goals";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Income from "./pages/Income";
import Wallet from "./pages/Wallet";
import Budget from "./pages/Budget";

function App() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return (
      <SplashScreen
        onFinish={() => setLoading(false)}
      />
    );
  }

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Dashboard />} />

        <Route
          path="/expenses"
          element={<Expenses />}
        />

        <Route
          path="/goals"
          element={<Goals />}
        />

        <Route
          path="/reports"
          element={<Reports />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />

        <Route
          path="/income"
          element={<Income />}
        />

        <Route
          path="/wallet"
          element={<Wallet />}
        />

        <Route
          path="/budget"
          element={<Budget />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;