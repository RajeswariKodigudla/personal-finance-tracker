import React, { useState, useEffect } from "react";
import Summary from "../components/Summary";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function Home() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("transactions")) || [];
    setTransactions(data);
  }, []);

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((acc, t) => acc + Number(t.amount), 0);
  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const chartData = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        label: "Finance Overview",
        data: [income, expense],
        backgroundColor: ["#4caf50", "#f44336"],
        borderColor: ["#388e3c", "#d32f2f"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="container">
      <h1>Welcome to Personal Finance Tracker</h1>
      <Summary transactions={transactions} />
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Income vs Expense</h2>
      <div style={{ maxWidth: "500px", margin: "0 auto" }}>
        <Doughnut data={chartData} />
      </div>
    </div>
  );
}

export default Home;
