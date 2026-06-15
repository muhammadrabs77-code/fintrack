import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Income() {

  const [income, setIncome] = useState(() => {
    return JSON.parse(
      localStorage.getItem("income") || "[]"
    );
  });

  const [source, setSource] = useState("");
  const [amount, setAmount] = useState("");

  const addIncome = () => {

    if (!source || !amount) return;

    const newIncome = {
      id: Date.now(),
      source,
      amount
    };

    const updated = [
      ...income,
      newIncome
    ];

    setIncome(updated);

    localStorage.setItem(
      "income",
      JSON.stringify(updated)
    );

    setSource("");
    setAmount("");
  };

  return (
    <div className="page">

      <h1>💵 Income</h1>

      <div className="card">

        <input
          type="text"
          placeholder="Income Source"
          value={source}
          onChange={(e) =>
            setSource(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
        />

        <button onClick={addIncome}>
          Add Income
        </button>

      </div>

      {income.map(item => (

        <div
          className="card"
          key={item.id}
        >

          <h3>{item.source}</h3>

          <p>
            ₦{Number(
              item.amount
            ).toLocaleString()}
          </p>

        </div>

      ))}

      <Navbar />

    </div>
  );
}