import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Budget() {

  const [budget, setBudget] = useState(() => {
    return Number(
      localStorage.getItem("monthlyBudget") || 0
    );
  });

  const [input, setInput] = useState("");

  const expenses = JSON.parse(
    localStorage.getItem("expenses") || "[]"
  );

  const totalExpenses = expenses.reduce(
    (sum, item) =>
      sum + Number(item.amount),
    0
  );

  const remaining =
    budget - totalExpenses;

  const percentUsed =
    budget > 0
      ? Math.min(
          (totalExpenses / budget) * 100,
          100
        )
      : 0;

  const saveBudget = () => {

    const value = Number(input);

    setBudget(value);

    localStorage.setItem(
      "monthlyBudget",
      value
    );

    setInput("");
  };

  return (
    <div className="page">

      <h1>📅 Monthly Budget</h1>

      <div className="card">

        <input
          type="number"
          placeholder="Enter Monthly Budget"
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
        />

        <button onClick={saveBudget}>
          Save Budget
        </button>

      </div>

      <div className="glass-card">

        <h3>
          Budget
        </h3>

        <h1>
          ₦{budget.toLocaleString()}
        </h1>

      </div>

      <div className="glass-card">

        <h3>
          Spent
        </h3>

        <h1>
          ₦{totalExpenses.toLocaleString()}
        </h1>

      </div>

      <div className="glass-card">

        <h3>
          Remaining
        </h3>

        <h1>
          ₦{remaining.toLocaleString()}
        </h1>

      </div>

      <div className="card">

        <h3>
          Budget Usage
        </h3>

        <progress
          value={percentUsed}
          max="100"
        />

        <p>
          {percentUsed.toFixed(1)}%
        </p>

      </div>

      <Navbar />

    </div>
  );
}