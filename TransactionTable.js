import React from "react";

function TransactionTable({ transactions, setTransactions, setEditTransaction }) {
  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      const newTransactions = transactions.filter((_, i) => i !== index);
      setTransactions(newTransactions);
      localStorage.setItem("transactions", JSON.stringify(newTransactions));
    }
  };

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Type</th>
          <th>Amount</th>
          <th>Description</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((t, i) => (
          <tr key={i} className={t.type}>
            <td>{t.type}</td>
            <td>₹ {t.amount}</td>
            <td>{t.description}</td>
            <td>
              <button onClick={() => setEditTransaction({ ...t, index: i })} className="edit-btn">Edit</button>
              <button onClick={() => handleDelete(i)} className="delete-btn">Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TransactionTable;
