import Employee from "../models/employee.js";
import mongoose from "mongoose";

export const addEmployee = async (req, res) => {
  try {
    const { name, email, department, salary } = req.body;

    if (!name || !email || !department || !salary) {
      return res.status(400).json({
        status: false,
        message: "All fields are required",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        status: false,
        message: "Invalid email format",
      });
    }

    if (Number(salary) <= 0) {
      return res.status(400).json({
        status: false,
        message: "Salary must be a positive number",
      });
    }

    const emailExists = await Employee.findOne({ email });
    if (emailExists) {
      return res.status(409).json({
        status: false,
        message: "Email already exists",
      });
    }

    const newEmployee = new Employee({
      name,
      email,
      department,
      salary,
    });

    await newEmployee.save();

    return res.status(201).json({
      status: true,
      message: "Employee added successfully",
      data: newEmployee,
    });
  } catch (error) {
    console.error("Error in addEmployee controller:", error);
    return res.status(500).json({
      status: false,
      message: "Internal server error",
    });
  }
};

export const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid employee ID",
      });
    }
    const employee = await Employee.findById(id);
    if (!employee)
      return res
        .status(400)
        .json({ status: false, message: "Employee Id don't exists" });

    return res.status(200).json({
      status: true,
      data: employee,
      message: "Employee fetched successfully",
    });
  } catch (error) {
    console.log("error in getEmployeeById controller ", error.message);
    return res
      .status(500)
      .json({ status: false, message: "Internal server error" });
  }
};

export const getAllEmployees = async (req, res) => {
  try {
    const allEmployees = await Employee.find({ status: "ACTIVE" });
    return res.status(200).json({
      status: true,
      data: allEmployees,
      message: "Employees fetched successfully",
    });
  } catch (error) {
    console.log("error in getAllEmployees controller ", error.message);
    return res
      .status(500)
      .json({ status: false, message: "Internal server error" });
  }
};

export const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, department, salary } = req.body;

    if (!name || !email || !department || !salary) {
      return res.status(400).json({
        status: false,
        message: "All fields are required",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        status: false,
        message: "Invalid email format",
      });
    }

    const emailExists = await Employee.findOne({
      email,
      _id: { $ne: id }, 
    });

    if (emailExists) {
      return res.status(409).json({
        status: false,
        message: "Email already exists",
      });
    }

    const updatedEmployee = await Employee.findByIdAndUpdate(
      id,
      {
        name,
        email: email.toLowerCase().trim(),
        department,
        salary,
      },
      { new: true, runValidators: true }
    );

    if (!updatedEmployee) {
      return res.status(404).json({
        status: false,
        message: "Employee not found",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Employee updated successfully",
      data: updatedEmployee,
    });
  } catch (error) {
    console.error("Error in updateEmployee controller:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        status: false,
        message: "Email already exists",
      });
    }

    return res.status(500).json({
      status: false,
      message: "Internal server error",
    });
  }
};

export const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findById(id);
    if (!employee)
      return res
        .status(400)
        .json({ status: false, message: "Employee Id don't exists" });

    const deletedEmployee = await Employee.findByIdAndUpdate(
      id,
      { status: "INACTIVE" },
      { new: true }
    );
    return res.status(200).json({
      status: true,
      data: deletedEmployee,
      message: "Employee deleted successfully",
    });
  } catch (error) {
    console.log("error in deleteEmployee controller ", error.message);
    return res
      .status(500)
      .json({ status: false, message: "Internal server error" });
  }
};
