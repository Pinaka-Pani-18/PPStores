import axios from "axios";
import UtilService from "./UtilService";

class UserService {
  static BASE_URL = `${UtilService.BASE_URL}/user`;

  static getLoggedInUserInfo = async () => {
    const response = await axios.get(`${this.BASE_URL}/my-info`, {
      headers: UtilService.getHeader(),
    });
    return response.data;
  };

  static getAllUsers = async () => {
    const response = await axios.get(`${this.BASE_URL}/get-all`, {
      headers: UtilService.getHeader(),
    });
    return response.data;
  };

  static alterRole = async (id) => {
    const response = await axios.put(`${this.BASE_URL}/alterRole/${id}`, {
      headers: UtilService.getHeader(),
    });
    return response.data;
  };

  static loadUserById = async (id) => {
    const response = await axios.get(`${this.BASE_URL}/loadUserById/${id}`, {
      headers: UtilService.getHeader(),
    });
    return response.data;
  };

  static eraseUser = async (id) => {
    const response = await axios.delete(`${this.BASE_URL}/eraseUser/${id}`, {
      headers: UtilService.getHeader(),
    });
    return response.data;
  };
}

export default UserService;
