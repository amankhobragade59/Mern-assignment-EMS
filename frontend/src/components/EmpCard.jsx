import React from "react";

export default function EmpCard({ employee, onView, onEdit, onDelete }) {
  return (
    <div className="w-56 bg-zinc-800 shadow-md rounded p-4 flex flex-col md:flex-col md:justify-between md:items-start gap-3">
      <div>
        <h3 className=" text-gray-200 text-lg font-semibold"><span className="text-gray-400">Name: </span>{employee.name}</h3>
        <h3 className="text-gray-200 text-lg font-semibold"><span className="text-gray-400">Department: </span>{employee.department}</h3>
      </div>

      <div className="flex gap-2 mt-3 md:mt-0">
        <button
          onClick={() => onView(employee)}
          className="bg-green-600 text-white px-3 py-1 rounded hover:cursor-pointer hover:bg-green-800"
        >
          View
        </button>
        <button
          onClick={() => onEdit(employee)}
          className="bg-yellow-500 text-white px-3 py-1 rounded hover:cursor-pointer hover:bg-yellow-600"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(employee._id)}
          className="bg-red-600 text-white px-3 py-1 rounded hover:cursor-pointer hover:bg-red-800"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
