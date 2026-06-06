import React, { useEffect, useState } from "react";

function ExpenseForm({
  addExpense,
  editData,
  updateExpense,
}) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  // Fill form during editing
  useEffect(() => {
    if (editData) {
      setTitle(editData.title);
      setAmount(editData.amount);
      setCategory(editData.category);
    }
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const expense = {
      id: editData ? editData.id : Date.now(),
      title,
      amount: Number(amount),
      category,
    };

    if (editData) {
      updateExpense(expense);
    } else {
      addExpense(expense);
    }

    // Clear form
    setTitle("");
    setAmount("");
    setCategory("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-lg flex flex-col gap-4"
    >
      <input
        type="text"
        placeholder="Enter Expense Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
        required
      />

      <input
        type="number"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
        required
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
        required
      >
        <option value="">Select Category</option>

        <option value="Food">Food</option>

        <option value="Travel">Travel</option>

        <option value="Shopping">Shopping</option>

        <option value="Bills">Bills</option>
      </select>

      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg transition"
      >
        {editData ? "Update Expense" : "Add Expense"}
      </button>
    </form>
  );
}

export default ExpenseForm;