import axios from "axios";
import UtilService from "./UtilService";

class AuthService {
  static BASE_URL = `${UtilService.BASE_URL}/auth`;

  static registerUser = async (registration) => {
    const response = await axios.post(
      `${this.BASE_URL}/register`,
      registration
    );
    console.log("response: ", response);

    return response.data;
  };

  static loginUser = async (loginDetails) => {
    const response = await axios.post(`${this.BASE_URL}/login`, loginDetails);
    return response.data;
  };
}

export default AuthService;
