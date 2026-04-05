import axiosInstance from "./utils/Interceptor";

class PaymentService {
  static BASE_URL = `${import.meta.env.VITE_BASE_URL}/payment`;

  static createOrder = async (body) => {
    const response = await axiosInstance.post(
      `${this.BASE_URL}/createOrder/${body.amount}`,
    );
    return response.data;
  };
}

export default PaymentService;
