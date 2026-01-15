import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { axiosInstance } from "../utils/axios.js";
import { setEmployees,clearSelectedEmployee } from "../state/employeeSlice.js";
import EmpCard from "./EmpCard.jsx";
import { useNavigate } from "react-router-dom";

export default function EmpDashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const employees = useSelector((state) => state.employee.employees);

  const getEmployees = async () => {
    try {
      const res = await axiosInstance.get("/employee/list");
      dispatch(setEmployees(res.data.data));
    } catch (error) {
      console.error(
        "Error fetching employees:",
        error.response?.data || error.message
      );
    }
  };

  useEffect(() => {
    getEmployees();
      dispatch(clearSelectedEmployee());
  }, []);

  const handleView = (employee) => {
    navigate(`/view/${employee._id}`);
  };

  const handleEdit = (employee) => {
    navigate(`/edit/${employee._id}`);
  };

  const handleDelete = async (id) => {
    const sure = confirm("Are you sure to delete employee");
    if(!sure) return;
    try {
      await axiosInstance.delete(`/employee/${id}`);
      getEmployees();
    } catch (error) {
      console.error("Error deleting employee:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-700 p-6">
      <div className="flex flex-row items-center mb-6">
        <h1 className="text-3xl font-bold">Employee Dashboard</h1>

        <button
          onClick={() => navigate("/add")}
          className="bg-blue-600 text-white rounded ml-9 px-4 py-2 h-fit hover:cursor-pointer hover:bg-blue-800"
        >
          Add Employee
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {employees?.map((emp) => (
          <EmpCard
            key={emp.id}
            employee={emp}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}
