import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Dashboard() {

  const expenses = JSON.parse(
    localStorage.getItem("expenses") || "[]"
  );

  const income = JSON.parse(
    localStorage.getItem("income") || "[]"
  );

  const walletBalance = Number(
    localStorage.getItem("walletBalance") || 0
  );

  const totalIncome = income.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  const totalExpenses = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  const totalTransactions =
    income.length + expenses.length;

  const recentExpenses = expenses
    .slice(-3)
    .reverse();

  const monthlyBudget = Number(
  localStorage.getItem(
    "monthlyBudget"
  ) || 0
  );

  const remainingBudget =
  monthlyBudget - totalExpenses;

  return (
    <div className="dashboard">

      {/* Header */}
      <div className="header">

        <div>
          <h1 className="title">
            FINTRACK
          </h1>

          <p className="subtitle">
            Welcome back,
           {localStorage.getItem(
             "fintrackUser"
            )} 👋
          </p>
        </div>

        <div className="profile">
          MR
        </div>

      </div>

      {/* Wallet Card */}
      <div className="balance-card">

        <p>👛 Wallet Balance</p>

        <h1>
          ₦{walletBalance.toLocaleString()}
        </h1>

        <div className="balance-actions">

          <Link to="/wallet">
            <button>
              Deposit
            </button>
          </Link>

          <Link to="/wallet">
            <button>
              Withdraw
            </button>
          </Link>

        </div>

      </div>

      {/* Statistics */}
      <div className="stats-grid">

        <div className="glass-card">

          <h3>💵 Income</h3>

          <h1>
            ₦{totalIncome.toLocaleString()}
          </h1>

        </div>

        <div className="glass-card">

          <h3>💰 Expenses</h3>

          <h1>
            ₦{totalExpenses.toLocaleString()}
          </h1>

        </div>

        <div className="glass-card">

          <h3>📊 Transactions</h3>

          <h1>
            {totalTransactions}
          </h1>

        </div>

        <div className="glass-card">

          <h3>🎯 Savings</h3>

          <h1>
            ₦{walletBalance.toLocaleString()}
          </h1>

        </div>

        <div className="glass-card">

          <h3>📅 Budget Left</h3>

          <h1>
            ₦{remainingBudget.toLocaleString()}
          </h1>

        </div>

      </div>

      {/* Quick Access */}
      <h2 className="section-title">
        Quick Access
      </h2>

      <div className="nav">

        <Link to="/wallet">
          👛 Wallet
        </Link>

        <Link to="/income">
          💵 Income
        </Link>

        <Link to="/expenses">
          💰 Expenses
        </Link>

        <Link to="/reports">
          📊 Reports
        </Link>

        <Link to="/budget">
          📅 Budget
        </Link>

      </div>

      {/* Recent Activity */}
      <h2 className="section-title">
        Recent Activity
      </h2>

      {recentExpenses.length === 0 ? (

        <div className="card">

          <p>
            No transactions yet.
          </p>

        </div>

      ) : (

        recentExpenses.map((expense) => (

          <div
            className="card"
            key={expense.id}
          >

            <h3>
              {expense.name}
            </h3>

            <p>
              {expense.category}
            </p>

            <strong>
              - ₦{Number(
                expense.amount
              ).toLocaleString()}
            </strong>

          </div>

        ))

      )}

      <Navbar />

    </div>
  );
}