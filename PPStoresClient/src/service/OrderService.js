import axios from "axios";
import UtilService from "./UtilService";

class OrderService {
  static BASE_URL = "http://localhost:8081/order";

  static createOrder = async (body) => {
    const response = await axios.post(`${this.BASE_URL}/create`, body, {
      headers: UtilService.getHeader(),
    });
    return response.data;
  };

  static getAllOrders = async () => {
    const response = await axios.get(`${this.BASE_URL}/filter`, {
      headers: UtilService.getHeader(),
    });
    return response.data;
  };

  static getOrderItemById = async (itemId) => {
    const response = await axios.get(`${this.BASE_URL}/filter`, {
      headers: UtilService.getHeader(),
      params: { itemId },
    });
    return response.data;
  };

  static getAllOrderItemsByStatus = async (status) => {
    const response = await axios.get(`${this.BASE_URL}/filter`, {
      headers: UtilService.getHeader(),
      params: { status },
    });
    return response.data;
  };

  static updateOrderitemStatus = async (orderItemId, status) => {
    const response = await axios.put(
      `${this.BASE_URL}/update-item-status/${orderItemId}`,
      {},
      {
        headers: UtilService.getHeader(),
        params: { status },
      }
    );
    return response.data;
  };

  static getAllOrdersByUser = async () => {
    const response = await axios.get(`${this.BASE_URL}/getAllOrders`, {
      headers: UtilService.getHeader(),
    });
    return response.data;
  };
}

export default OrderService;
