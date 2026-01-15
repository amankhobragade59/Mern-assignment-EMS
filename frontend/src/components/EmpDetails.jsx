import React, { useEffect } from "react";
import { axiosInstance } from "../utils/axios.js";
import { useParams } from "react-router-dom";
import { setSelectedEmployee } from "../state/employeeSlice.js";
import { useDispatch, useSelector } from "react-redux";

export default function EmpDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const selectedEmployee = useSelector(
    (state) => state.employee.selectedEmployee
  );

  useEffect(() => {
    const getEmployeeById = async (employeeId) => {
      try {
        const res = await axiosInstance.get(`/employee/${employeeId}`);
        dispatch(setSelectedEmployee(res.data.data));
      } catch (error) {
        console.error("Error fetching employee:", error);
      }
    };

    if (id) {
      getEmployeeById(id);
    }
  }, [id, dispatch]);

  if (!selectedEmployee) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-700">
        <p className="text-white">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-700">
      <div className="bg-gray-800 p-6 rounded shadow max-w-lg w-full">
        <h2 className="text-2xl font-semibold mb-4 text-center bg-blue-400 rounded-xl p-2">
          Employee Details
        </h2>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-4 text-lg">
            <p className="text-gray-400">Employee ID</p>
            <p className="font-medium">{selectedEmployee._id}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-lg">
            <p className="text-gray-400">Name</p>
            <p className="font-medium">{selectedEmployee.name}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-lg">
            <p className="text-gray-400">Email</p>
            <p className="font-medium">{selectedEmployee.email}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-lg">
            <p className="text-gray-400">Department</p>
            <p className="font-medium">{selectedEmployee.department}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-lg">
            <p className="text-gray-400">Salary</p>
            <p className="font-medium">${selectedEmployee.salary}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
