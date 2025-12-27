import axiosInstance from "./AxiosConfig";

class EmployeeService {
  getAllEmployees() {
    return axiosInstance.get("/api/employees");
  }

  addEmployee(employee) {
    return axiosInstance.post("/api/employees", employee);
  }

  updateEmployee(id, employee) {
    return axiosInstance.put(`/api/employees/${id}`, employee);
  }

  deleteEmployee(id) {
    return axiosInstance.delete(`/api/employees/${id}`);
  }
}

export default new EmployeeService();
