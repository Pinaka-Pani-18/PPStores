import axios from "axios";
import UtilService from "./UtilService";

class AddressService {
  static BASE_URL = `${UtilService.BASE_URL}/address`;

  static saveAddress = async (body) => {
    const response = await axios.post(`${this.BASE_URL}/save`, body, {
      headers: UtilService.getHeader(),
    });
    return response.data;
  };
}

export default AddressService;
