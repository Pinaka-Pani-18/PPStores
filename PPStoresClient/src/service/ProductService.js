import axios from "axios";
import UtilService from "./UtilService";

class ProductService {
  static BASE_URL = "http://localhost:8081/product";

  static addProduct = async (formData) => {
    const response = await axios.post(`${this.BASE_URL}/create`, formData, {
      headers: {
        ...UtilService.getHeader(),
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  };

  static updateProduct = async (formData) => {
    const response = await axios.put(`${this.BASE_URL}/update`, formData, {
      headers: {
        ...UtilService.getHeader(),
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  };

  static getAllProducts = async () => {
    const response = await axios.get(`${this.BASE_URL}/get-all`);
    return response.data;
  };

  static searchProducts = async (searchValue) => {
    const response = await axios.get(`${this.BASE_URL}/search`, {
      params: { searchValue },
    });
    return response.data;
  };

  static getAllProductsByCategoryId = async (categoryId) => {
    const response = await axios.get(
      `${this.BASE_URL}/get-by-category-id/${categoryId}`
    );
    return response.data;
  };

  static getProductById = async (productId) => {
    const response = await axios.get(
      `${this.BASE_URL}/get-by-product-id/${productId}`
    );
    return response.data;
  };

  static deleteProduct = async (productId) => {
    const response = await axios.delete(
      `${this.BASE_URL}/delete/${productId}`,
      {
        headers: UtilService.getHeader(),
      }
    );
    return response.data;
  };
}

export default ProductService;
