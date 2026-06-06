import React from "react";

function Summary({ expenses }) {

  const totalExpense = expenses.reduce(
    (acc, curr) => acc + curr.amount,
    0
  );

  return (
    <div className="bg-green-500 text-white p-5 rounded-xl shadow-lg mt-6 text-center">
      
      <h2 className="text-2xl font-bold">
        Total Expense
      </h2>

      <p className="text-3xl mt-2 font-semibold">
        ₹ {totalExpense}
      </p>

    </div>
  );
}

export default Summary;