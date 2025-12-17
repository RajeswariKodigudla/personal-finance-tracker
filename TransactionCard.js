import React from "react";

function TransactionCard({ transaction }) {
  return (
    <div className={`transaction-card ${transaction.type}`}>
      <span>{transaction.type}</span>
      <span>₹ {transaction.amount}</span>
      <span>{transaction.description}</span>
    </div>
  );
}

export default TransactionCard;
