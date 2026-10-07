import { useEffect, useMemo, useState } from "react"

const initialExpenses = [
  { id: 1, name: "Lunch", category: "Food", amount: 250, icon: "🍔" },
  { id: 2, name: "Bus Pass", category: "Transport", amount: 120, icon: "🚌" },
  { id: 3, name: "Coffee", category: "Food", amount: 150, icon: "☕" },
  { id: 4, name: "Study Material", category: "Education", amount: 500, icon: "📚" },
]

const categoryIcons = {
  Food: "🍔",
  Transport: "🚌",
  Education: "📚",
  Shopping: "🛍️",
  Entertainment: "🎮",
  Other: "💳",
}

function App() {
  const [budget, setBudget] = useState(() => {
    return Number(localStorage.getItem("spendwise-budget")) || 10000
  })

  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("spendwise-expenses")
    return saved ? JSON.parse(saved) : initialExpenses
  })

  const [showForm, setShowForm] = useState(false)

  const [form, setForm] = useState({
    name: "",
    amount: "",
    category: "Food",
  })

  useEffect(() => {
    localStorage.setItem("spendwise-expenses", JSON.stringify(expenses))
  }, [expenses])

  useEffect(() => {
    localStorage.setItem("spendwise-budget", budget)
  }, [budget])

  const totalSpent = useMemo(() => {
    return expenses.reduce((total, expense) => total + expense.amount, 0)
  }, [expenses])

  const remaining = budget - totalSpent

  const percentage = Math.min((totalSpent / budget) * 100, 100)

  const categoryTotals = useMemo(() => {
    const totals = {}

    expenses.forEach((expense) => {
      totals[expense.category] =
        (totals[expense.category] || 0) + expense.amount
    })

    return Object.entries(totals)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
  }, [expenses])

  const handleAddExpense = (e) => {
    e.preventDefault()

    if (!form.name || !form.amount) return

    const newExpense = {
      id: Date.now(),
      name: form.name,
      amount: Number(form.amount),
      category: form.category,
      icon: categoryIcons[form.category],
    }

    setExpenses((prev) => [newExpense, ...prev])

    setForm({
      name: "",
      amount: "",
      category: "Food",
    })

    setShowForm(false)
  }

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          <div className="logo-icon">₹</div>
          <span>Spend<span>Wise</span></span>
        </div>

        <div className="nav-right">
          <span className="status-dot"></span>
          Student Finance
        </div>
      </nav>

      <main className="dashboard">

        {/* HEADER */}
        <section className="welcome">
          <div>
            <p className="small-label">PERSONAL DASHBOARD</p>
            <h1>Good morning <span>👋</span></h1>
            <p className="subtitle">
              Stay on top of your spending and reach your savings goals.
            </p>
          </div>

          <button
            className="add-btn"
            onClick={() => setShowForm(true)}
          >
            <span>+</span> Add Expense
          </button>
        </section>

        {/* STAT CARDS */}
        <section className="cards">

          <div className="card">
            <div className="card-top">
              <p>Monthly Budget</p>
              <div className="card-icon blue">₹</div>
            </div>

            <h2>₹{budget.toLocaleString()}</h2>

            <div className="card-bottom">
              <span className="positive">This month</span>
              <span>October 2026</span>
            </div>
          </div>

          <div className="card">
            <div className="card-top">
              <p>Total Spent</p>
              <div className="card-icon purple">↗</div>
            </div>

            <h2>₹{totalSpent.toLocaleString()}</h2>

            <div className="card-bottom">
              <span>{percentage.toFixed(1)}% used</span>
              <span>of budget</span>
            </div>
          </div>

          <div className="card">
            <div className="card-top">
              <p>Remaining</p>
              <div className="card-icon green">✓</div>
            </div>

            <h2 className={remaining < 0 ? "danger-text" : "green-text"}>
              ₹{Math.max(remaining, 0).toLocaleString()}
            </h2>

            <div className="card-bottom">
              <span className="positive">
                {remaining >= 0 ? "You're doing great!" : "Over budget"}
              </span>
            </div>
          </div>

        </section>

        {/* MAIN CONTENT */}
        <section className="content-grid">

          {/* RECENT EXPENSES */}
          <div className="panel expenses-panel">
            <div className="panel-header">
              <div>
                <p className="panel-label">ACTIVITY</p>
                <h2>Recent Expenses</h2>
              </div>

              <span className="count-badge">
                {expenses.length} transactions
              </span>
            </div>

            <div className="expense-list">

              {expenses.slice(0, 6).map((expense) => (
                <div className="expense" key={expense.id}>

                  <div className="expense-left">
                    <div className="expense-icon">
                      {expense.icon}
                    </div>

                    <div>
                      <strong>{expense.name}</strong>
                      <p>{expense.category}</p>
                    </div>
                  </div>

                  <strong className="expense-amount">
                    -₹{expense.amount.toLocaleString()}
                  </strong>

                </div>
              ))}

            </div>
          </div>

          {/* BUDGET */}
          <div className="panel budget-panel">

            <div className="panel-header">
              <div>
                <p className="panel-label">BUDGET</p>
                <h2>Monthly Progress</h2>
              </div>

              <div className="percentage">
                {percentage.toFixed(0)}%
              </div>
            </div>

            <div className="progress">
              <div
                className="progress-bar"
                style={{ width: `${percentage}%` }}
              ></div>
            </div>

            <div className="budget-numbers">
              <div>
                <span>Spent</span>
                <strong>₹{totalSpent.toLocaleString()}</strong>
              </div>

              <div>
                <span>Limit</span>
                <strong>₹{budget.toLocaleString()}</strong>
              </div>
            </div>

            <div className="insight">
              <span>💡</span>

              <div>
                <strong>Smart Insight</strong>

                <p>
                  {percentage < 50
                    ? "You're spending responsibly. Keep it up!"
                    : percentage < 80
                    ? "You're halfway through your budget. Watch your spending."
                    : "You're close to your budget limit. Time to slow down!"}
                </p>
              </div>
            </div>

          </div>

        </section>

        {/* SPENDING BREAKDOWN */}
        <section className="panel breakdown">

          <div className="panel-header">
            <div>
              <p className="panel-label">ANALYTICS</p>
              <h2>Spending Breakdown</h2>
            </div>

            <span className="this-month">This month</span>
          </div>

          <div className="category-list">

            {categoryTotals.map(([category, amount]) => {

              const categoryPercentage =
                totalSpent === 0 ? 0 : (amount / totalSpent) * 100

              return (
                <div className="category" key={category}>

                  <div className="category-top">
                    <span>
                      {categoryIcons[category]} {category}
                    </span>

                    <strong>₹{amount.toLocaleString()}</strong>
                  </div>

                  <div className="category-progress">
                    <div
                      style={{ width: `${categoryPercentage}%` }}
                    ></div>
                  </div>

                </div>
              )
            })}

          </div>

        </section>

      </main>

      {/* ADD EXPENSE MODAL */}
      {showForm && (
        <div
          className="modal"
          onClick={() => setShowForm(false)}
        >

          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="modal-header">
              <div>
                <p className="panel-label">NEW TRANSACTION</p>
                <h2>Add Expense</h2>
              </div>

              <button
                className="close-btn"
                onClick={() => setShowForm(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddExpense}>

              <label>Expense Name</label>

              <input
                type="text"
                placeholder="e.g. Lunch, Books, Coffee"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
              />

              <label>Amount</label>

              <input
                type="number"
                placeholder="₹ 0"
                value={form.amount}
                onChange={(e) =>
                  setForm({
                    ...form,
                    amount: e.target.value,
                  })
                }
              />

              <label>Category</label>

              <select
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value,
                  })
                }
              >
                <option>Food</option>
                <option>Transport</option>
                <option>Education</option>
                <option>Shopping</option>
                <option>Entertainment</option>
                <option>Other</option>
              </select>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-btn"
                >
                  Save Expense
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  )
}

export default App