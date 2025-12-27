import React, { useEffect, useState } from "react";
import EmployeeService from "../services/EmployeeService";

function EditEmployee({ employee, refreshEmployees, cancelEdit }) {
  const [updatedEmployee, setUpdatedEmployee] = useState(employee);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setUpdatedEmployee(employee);
  }, [employee]);

  const validate = () => {
    let tempErrors = {};

    if (!updatedEmployee.name || updatedEmployee.name.length < 3) {
      tempErrors.name = "Name must be at least 3 characters";
    }

    if (!updatedEmployee.email) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(updatedEmployee.email)) {
      tempErrors.email = "Invalid email format";
    }

    if (!updatedEmployee.role) {
      tempErrors.role = "Role is required";
    }

    if (!updatedEmployee.salary || updatedEmployee.salary <= 0) {
      tempErrors.salary = "Salary must be greater than 0";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    setUpdatedEmployee({
      ...updatedEmployee,
      [e.target.name]: e.target.value,
    });
  };

  const updateEmployee = (e) => {
    e.preventDefault();

    if (!validate()) return;

    EmployeeService.updateEmployee(updatedEmployee.id, updatedEmployee)
      .then(() => {
        alert("Employee updated successfully");
        refreshEmployees();
        cancelEdit();
      })
      .catch(() => {
        alert("Error updating employee");
      });
  };

  return (
    <div>
      <h2>Edit Employee</h2>

      <form onSubmit={updateEmployee}>
        <input
          type="text"
          name="name"
          value={updatedEmployee.name}
          onChange={handleChange}
        />
        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        <input
          type="email"
          name="email"
          value={updatedEmployee.email}
          onChange={handleChange}
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
        <input
          type="text"
          name="role"
          value={updatedEmployee.role}
          onChange={handleChange}
        />
        {errors.role && <p style={{ color: "red" }}>{errors.role}</p>}
        <input
          type="number"
          name="salary"
          value={updatedEmployee.salary}
          onChange={handleChange}
        />
        {errors.salary && <p style={{ color: "red" }}>{errors.salary}</p>}
        <button type="submit" className="edit-btn">
          Update
        </button>
        &nbsp;&nbsp;
        <button type="button" onClick={cancelEdit}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditEmployee;
