import React, { useEffect, useState } from "react";

import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Filter from "./components/Filter";
import Summary from "./components/Summary";

function App() {

  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState("All");
  const [editData, setEditData] = useState(null);

  // Load from Local Storage
  useEffect(() => {

    const savedExpenses = JSON.parse(
      localStorage.getItem("expenses")
    );

    if (savedExpenses) {
      setExpenses(savedExpenses);
    }

  }, []);

  // Save to Local Storage
  useEffect(() => {

    localStorage.setItem(
      "expenses",
      JSON.stringify(expenses)
    );

  }, [expenses]);

  // Add Expense
  const addExpense = (expense) => {

    setExpenses([...expenses, expense]);

  };

  // Delete Expense
  const deleteExpense = (id) => {

    const updatedExpenses = expenses.filter(
      (expense) => expense.id !== id
    );

    setExpenses(updatedExpenses);

  };

  // Update Expense
  const updateExpense = (updatedExpense) => {

    const updatedExpenses = expenses.map((expense) =>
      expense.id === updatedExpense.id
        ? updatedExpense
        : expense
    );

    setExpenses(updatedExpenses);

    setEditData(null);

  };

  // Filter Logic
  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter(
          (expense) =>
            expense.category === filter
        );

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">

      <div className="max-w-2xl mx-auto">

        <h1 className="text-4xl font-bold text-center mb-8 text-blue-600">
          Expense Tracker
        </h1>

        <ExpenseForm
          addExpense={addExpense}
          editData={editData}
          updateExpense={updateExpense}
        />

        <Filter setFilter={setFilter} />

        <Summary expenses={filteredExpenses} />

        <ExpenseList
          expenses={filteredExpenses}
          deleteExpense={deleteExpense}
          setEditData={setEditData}
        />

      </div>

    </div>
  );
}

export default App;