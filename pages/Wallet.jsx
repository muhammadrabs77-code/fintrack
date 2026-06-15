import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Wallet() {

  const [balance, setBalance] = useState(() => {
    return Number(
      localStorage.getItem("walletBalance") || 0
    );
  });

  const [transactions, setTransactions] = useState(() => {
    return JSON.parse(
      localStorage.getItem("walletTransactions") || "[]"
    );
  });

  const [amount, setAmount] = useState("");

  const saveData = (newBalance, newTransactions) => {
    localStorage.setItem(
      "walletBalance",
      newBalance
    );

    localStorage.setItem(
      "walletTransactions",
      JSON.stringify(newTransactions)
    );
  };

  const deposit = () => {

    if (!amount) return;

    const value = Number(amount);

    const newBalance = balance + value;

    const newTransactions = [
      {
        id: Date.now(),
        type: "Deposit",
        amount: value
      },
      ...transactions
    ];

    setBalance(newBalance);
    setTransactions(newTransactions);

    saveData(newBalance, newTransactions);

    setAmount("");
  };

  const withdraw = () => {

    if (!amount) return;

    const value = Number(amount);

    if (value > balance) {
      alert("Insufficient Funds");
      return;
    }

    const newBalance = balance - value;

    const newTransactions = [
      {
        id: Date.now(),
        type: "Withdrawal",
        amount: value
      },
      ...transactions
    ];

    setBalance(newBalance);
    setTransactions(newTransactions);

    saveData(newBalance, newTransactions);

    setAmount("");
  };

  return (
    <div className="page">

      <h1>👛 Wallet</h1>

      <div className="balance-card">

        <p>Available Balance</p>

        <h1>
          ₦{balance.toLocaleString()}
        </h1>

      </div>

      <div className="card">

        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
        />

        <button onClick={deposit}>
          Deposit Money
        </button>

        <br />
        <br />

        <button onClick={withdraw}>
          Withdraw Money
        </button>

      </div>

      <h2>Transaction History</h2>

      {transactions.length === 0 ? (

        <div className="card">
          No transactions yet.
        </div>

      ) : (

        transactions.map((item) => (

          <div
            className="card"
            key={item.id}
          >

            <h3>
              {item.type}
            </h3>

            <p>
              ₦{item.amount.toLocaleString()}
            </p>

          </div>

        ))

      )}

      <Navbar />

    </div>
  );
}