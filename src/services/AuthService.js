import axios from "axios";

const AUTH_API = "http://localhost:8080/api/auth";

class AuthService {
  login(user) {
    return axios.post(`${AUTH_API}/login`, user);
  }

  register(user) {
    return axios.post(`${AUTH_API}/register`, user);
  }
}

export default new AuthService();
