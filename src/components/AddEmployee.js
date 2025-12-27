import React, { useState } from "react";
import EmployeeService from "../services/EmployeeService";

function AddEmployee({ refreshEmployees }) {
  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    role: "",
    salary: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};

    if (!employee.name || employee.name.length < 3) {
      tempErrors.name = "Name must be at least 3 characters";
    }

    if (!employee.email) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(employee.email)) {
      tempErrors.email = "Invalid email format";
    }

    if (!employee.role) {
      tempErrors.role = "Role is required";
    }

    if (!employee.salary || employee.salary <= 0) {
      tempErrors.salary = "Salary must be greater than 0";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const saveEmployee = (e) => {
    e.preventDefault();

    if (!validate()) return;

    EmployeeService.addEmployee(employee)
      .then(() => {
        alert("Employee added successfully");
        setEmployee({ name: "", email: "", role: "", salary: "" });
        setErrors({});
        refreshEmployees();
      })
      .catch(() => {
        alert("Error adding employee");
      });
  };

  return (
    <div>
      <h2>Add Employee</h2>

      <form onSubmit={saveEmployee}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={employee.name}
          onChange={handleChange}
        />
        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={employee.email}
          onChange={handleChange}
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}

        <input
          type="text"
          name="role"
          placeholder="Role"
          value={employee.role}
          onChange={handleChange}
        />
        {errors.role && <p style={{ color: "red" }}>{errors.role}</p>}

        <input
          type="number"
          name="salary"
          placeholder="Salary"
          value={employee.salary}
          onChange={handleChange}
        />
        {errors.salary && <p style={{ color: "red" }}>{errors.salary}</p>}

        <button type="submit" className="add-btn">
          Add Employee
        </button>
      </form>
    </div>
  );
}

export default AddEmployee;
