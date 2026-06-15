import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Expenses() {

  const [expenses, setExpenses] = useState(() => {
    return JSON.parse(
      localStorage.getItem("expenses") || "[]"
    );
  });

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [search, setSearch] = useState("");

  const addExpense = () => {

    if (name.trim() === "" || amount === "") {
      alert("Please fill all fields");
      return;
    }

    const newExpense = {
      id: Date.now(),
      name,
      amount,
      category
    };

    const updatedExpenses = [
      ...expenses,
      newExpense
    ];

    setExpenses(updatedExpenses);

    localStorage.setItem(
      "expenses",
      JSON.stringify(updatedExpenses)
    );

    setName("");
    setAmount("");
    setCategory("Food");
  };

  const deleteExpense = (id) => {

    const updatedExpenses =
      expenses.filter(
        expense => expense.id !== id
      );

    setExpenses(updatedExpenses);

    localStorage.setItem(
      "expenses",
      JSON.stringify(updatedExpenses)
    );
  };

  const totalExpenses =
    expenses.reduce(
      (total, expense) =>
        total + Number(expense.amount),
      0
    );

  return (
    <div className="page">

      <h1>💰 Expenses</h1>

      <div className="card">

        <h2>Add Expense</h2>

        <input
          type="text"
          placeholder="Expense Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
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

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option>Food</option>
          <option>Fuel</option>
          <option>Shopping</option>
          <option>Bills</option>
          <option>Transport</option>
          <option>Other</option>
        </select>

        <button onClick={addExpense}>
          Add Expense
        </button>

      </div>

      <div className="card">

        <h2>Total Expenses</h2>

        <h1>
          ₦{totalExpenses.toLocaleString()}
        </h1>

      </div>

      <input
        type="text"
        placeholder="Search Expense..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <h2>Expense History</h2>

      {expenses
        .filter(expense =>
          expense.name
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )
        )
        .map((expense) => (

          <div
            className="card"
            key={expense.id}
          >

            <h3>{expense.name}</h3>

            <span className="category">
              {expense.category}
            </span>

            <p>
              ₦{Number(
                expense.amount
              ).toLocaleString()}
            </p>

            <button
              onClick={() =>
                deleteExpense(expense.id)
              }
            >
              Delete
            </button>

          </div>

        ))}

      {expenses.length === 0 && (

        <div className="card">
          <p>No expenses added yet.</p>
        </div>

      )}

      <Navbar />

    </div>
  );
}