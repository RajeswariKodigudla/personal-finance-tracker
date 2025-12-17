import React, { useState, useEffect } from "react";

function TransactionForm({ addTransaction, editTransaction, setEditTransaction, updateTransaction }) {
  const [data, setData] = useState({ type: "income", amount: "", description: "" });

  useEffect(() => {
    if (editTransaction) {
      setData({ type: editTransaction.type, amount: editTransaction.amount, description: editTransaction.description });
    }
  }, [editTransaction]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!data.amount || !data.description) {
      alert("Please enter valid data!");
      return;
    }

    if (editTransaction) {
      updateTransaction({ ...data, index: editTransaction.index });
    } else {
      addTransaction(data);
    }

    setData({ type: "income", amount: "", description: "" });
    setEditTransaction(null);
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <select value={data.type} onChange={e => setData({ ...data, type: e.target.value })}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <input
        type="number"
        placeholder="Amount"
        value={data.amount}
        onChange={e => setData({ ...data, amount: e.target.value })}
      />
      <input
        type="text"
        placeholder="Description"
        value={data.description}
        onChange={e => setData({ ...data, description: e.target.value })}
      />
      <button type="submit">{editTransaction ? "Update Transaction" : "Add Transaction"}</button>
    </form>
  );
}

export default TransactionForm;
