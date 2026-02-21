import axios from "axios";
import UtilService from "./UtilService";

class CategoryService {
  static BASE_URL = `${UtilService.BASE_URL}/category`;

  static createCategory = async (body) => {
    const response = await axios.post(`${this.BASE_URL}/create`, body, {
      headers: UtilService.getHeader(),
    });
    return response.data;
  };

  static getAllCategory = async () => {
    const response = await axios.get(`${this.BASE_URL}/get-all`);
    return response.data;
  };

  static getCategoryById = async (categoryId) => {
    const response = await axios.get(
      `${this.BASE_URL}/get-category-by-id/${categoryId}`
    );
    return response.data;
  };

  static updateCategory = async (categoryId, body) => {
    const response = await axios.put(
      `${this.BASE_URL}/update/${categoryId}`,
      body,
      {
        headers: UtilService.getHeader(),
      }
    );
    return response.data;
  };

  static deleteCategory = async (categoryId) => {
    const response = await axios.delete(
      `${this.BASE_URL}/delete/${categoryId}`,
      {
        headers: UtilService.getHeader(),
      }
    );
    return response.data;
  };
}

export default CategoryService;
