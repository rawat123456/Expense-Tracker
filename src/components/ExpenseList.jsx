import React from "react";
import ExpenseItem from "./ExpenseItem";

function ExpenseList({
  expenses,
  deleteExpense,
  setEditData,
}) {
  return (
    <div className="mt-6 flex flex-col gap-4">
      {expenses.length === 0 ? (
        <h2 className="text-center text-gray-500 text-lg">
          No Expenses Found
        </h2>
      ) : (
        expenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            deleteExpense={deleteExpense}
            setEditData={setEditData}
          />
        ))
      )}
    </div>
  );
}

export default ExpenseList;