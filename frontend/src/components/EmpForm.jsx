import React, { useEffect, useState } from "react";
import { axiosInstance } from "../utils/axios.js";
import { useParams, useNavigate } from "react-router-dom";
import { setSelectedEmployee,clearSelectedEmployee } from "../state/employeeSlice.js";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

export default function EmpForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const selectedEmployee = useSelector(
    (state) => state.employee.selectedEmployee
  );

  const [form, setForm] = useState(() => ({
    name: "",
    email: "",
    department: "",
    salary: "",
  }));

  useEffect(() => {
    if (!id) return;

    const getEmployeeById = async () => {
      try {
        const res = await axiosInstance.get(`/employee/${id}`);
        dispatch(setSelectedEmployee(res.data.data));
      } catch (error) {
        console.error(error);
      }
    };

    getEmployeeById();
  }, [id, dispatch]);

  if (id && selectedEmployee && form.name === "") {
    setForm({
      name: selectedEmployee.name ?? "",
      email: selectedEmployee.email ?? "",
      department: selectedEmployee.department ?? "",
      salary: selectedEmployee.salary ?? "",
    });
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let res;

      if (id) {
        res = await axiosInstance.put(`/employee/${id}`, form);
      } else {
        res = await axiosInstance.post("/employee/add", form);
      }

      if (res.data.status === true) {
        toast.success(res.data.message || "Operation successful");
        dispatch(clearSelectedEmployee());
        navigate("/");
      } else {
        toast.error(res.data.message || "Something went wrong");
      }
    } catch (error) {
      const message =
        error.response?.data?.message || "Server error. Please try again.";

      toast.error(message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-800 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-600 w-full max-w-md p-6 rounded-xl shadow-lg space-y-4"
      >
        <h2 className="text-2xl font-semibold text-center">
          {id ? "Edit Employee" : "Add Employee"}
        </h2>

        <input
          name="name"
          className="w-full border p-2 rounded"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          className="w-full border p-2 rounded"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="department"
          className="w-full border p-2 rounded"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
          required
        />

        <input
          name="salary"
          type="number"
          className="w-full border p-2 rounded"
          placeholder="Salary"
          value={form.salary}
          onChange={handleChange}
          required
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          {id ? "Update Employee" : "Add Employee"}
        </button>
      </form>
    </div>
  );
}
