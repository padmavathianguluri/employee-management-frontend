import React, { useState } from "react";
import "./styles/App.css";
import EmployeeList from "./components/EmployeeList";
import Login from "./components/Login";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  const role = localStorage.getItem("role");

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setIsLoggedIn(false);
  };

  return (
    <div className="container">
      <h1>Employee Management System</h1>

      {isLoggedIn ? (
        <>
          <button
            onClick={handleLogout}
            style={{ float: "right", marginBottom: "10px" }}
          >
            Logout
          </button>
          <EmployeeList role={role} /> {/* ✅ pass role */}
        </>
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
