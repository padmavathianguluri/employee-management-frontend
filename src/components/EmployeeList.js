import React, { useEffect, useState } from "react";
import EmployeeService from "../services/EmployeeService";
import AddEmployee from "./AddEmployee";
import EditEmployee from "./EditEmployee";

function EmployeeList({ role }) {
  const [employees, setEmployees] = useState([]);
  const [editEmployee, setEditEmployee] = useState(null);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = () => {
    EmployeeService.getAllEmployees().then((res) => {
      setEmployees(res.data);
    });
  };

  const deleteEmployee = (id) => {
    EmployeeService.deleteEmployee(id).then(() => {
      loadEmployees();
    });
  };

  return (
    <div>
      <h2>Employee List</h2>

      {/* ✅ ONLY ADMIN CAN ADD */}
      {role === "ADMIN" && <AddEmployee refresh={loadEmployees} />}

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Salary</th>

            {/* ✅ ONLY ADMIN SEES ACTIONS */}
            {role === "ADMIN" && <th>Actions</th>}
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.role}</td>
              <td>{emp.salary}</td>

              {role === "ADMIN" && (
                <td>
                  <button onClick={() => setEditEmployee(emp)}>Edit</button>
                  <button onClick={() => deleteEmployee(emp.id)}>Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ EDIT ONLY FOR ADMIN */}
      {editEmployee && role === "ADMIN" && (
        <EditEmployee
          employee={editEmployee}
          refresh={loadEmployees}
          close={() => setEditEmployee(null)}
        />
      )}
    </div>
  );
}

export default EmployeeList;
