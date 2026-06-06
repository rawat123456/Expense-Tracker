import React from "react";

function Filter({ setFilter }) {
  return (
    <div className="mt-6">
      
      <select
        onChange={(e) => setFilter(e.target.value)}
        className="w-full p-3 rounded-xl border outline-none focus:ring-2 focus:ring-blue-400 bg-white shadow"
      >
        <option value="All">
          All Categories
        </option>

        <option value="Food">
          Food
        </option>

        <option value="Travel">
          Travel
        </option>

        <option value="Shopping">
          Shopping
        </option>

        <option value="Bills">
          Bills
        </option>
      </select>

    </div>
  );
}

export default Filter;