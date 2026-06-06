import React from "react";

function ExpenseItem({
  expense,
  deleteExpense,
  setEditData,
}) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 flex items-center justify-between">
      
      <div>
        <h2 className="text-xl font-semibold">
          {expense.title}
        </h2>

        <p className="text-gray-600">
          Category: {expense.category}
        </p>

        <p className="text-green-600 font-bold">
          ₹ {expense.amount}
        </p>
      </div>

      <div className="flex gap-3">
        
        <button
          onClick={() => setEditData(expense)}
          className="bg-yellow-400 hover:bg-yellow-500 px-4 py-2 rounded-lg text-white"
        >
          Edit
        </button>

        <button
          onClick={() => deleteExpense(expense.id)}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-white"
        >
          Delete
        </button>

      </div>
    </div>
  );
}

export default ExpenseItem;