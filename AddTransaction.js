import React, { useState, useEffect } from "react";
import TransactionForm from "../components/TransactionForm";
import TransactionTable from "../components/TransactionTable";

function AddTransaction() {
  const [transactions, setTransactions] = useState([]);
  const [editTransaction, setEditTransaction] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("transactions")) || [];
    setTransactions(data);
  }, []);

  const addTransaction = (t) => {
    const newTransactions = [...transactions, t];
    setTransactions(newTransactions);
    localStorage.setItem("transactions", JSON.stringify(newTransactions));
  };

  const updateTransaction = (t) => {
    const updatedTransactions = [...transactions];
    updatedTransactions[t.index] = { type: t.type, amount: t.amount, description: t.description };
    setTransactions(updatedTransactions);
    localStorage.setItem("transactions", JSON.stringify(updatedTransactions));
  };

  return (
    <div className="container">
      <h2>Add / Edit Transaction</h2>
      <TransactionForm
        addTransaction={addTransaction}
        editTransaction={editTransaction}
        setEditTransaction={setEditTransaction}
        updateTransaction={updateTransaction}
      />
      <TransactionTable
        transactions={transactions}
        setTransactions={setTransactions}
        setEditTransaction={setEditTransaction}
      />
    </div>
  );
}

export default AddTransaction;
