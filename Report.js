import React, { useState, useEffect } from "react";
import TransactionCard from "../components/TransactionCard";

function Report() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("transactions")) || [];
    setTransactions(data);
  }, []);

  return (
    <div className="container">
      <h2>Transaction Report</h2>
      {transactions.length === 0 ? (
        <p>No transactions yet.</p>
      ) : (
        <div className="transactions-list">
          {transactions.map((t, i) => (
            <TransactionCard key={i} transaction={t} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Report;
