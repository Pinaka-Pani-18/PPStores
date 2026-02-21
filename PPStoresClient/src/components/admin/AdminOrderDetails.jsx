import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import OrderService from "../../service/OrderService";
import { FaBox, FaInfoCircle, FaMapMarkerAlt, FaUser } from "react-icons/fa";

const OrderStatus = {
  PENDING: "PENDING",
  CONFIRMED: "CONFIRMED",
  SHIPPED: "SHIPPED",
  DELIVERED: "DELIVERED",
  CANCELLED: "CANCELLED",
  RETURNED: "RETURNED",
};

const AdminOrderDetails = () => {
  const { itemId } = useParams();
  const [orderItems, setOrderItems] = useState([]);
  const [message, setMessage] = useState("");
  const [selectedStatus, setSelectedStatus] = useState({});

  useEffect(() => {
    fetchOrderDetails(itemId);
  }, [itemId]);

  const fetchOrderDetails = async (itemId) => {
    try {
      const response = await OrderService.getOrderItemById(itemId);
      setOrderItems(response.orderItemList);
    } catch (error) {
      console.log(error.message || error);
    }
  };

  const handleStatusChange = (orderItemId, newStatus) => {
    setSelectedStatus({ ...selectedStatus, [orderItemId]: newStatus });
  };

  const handleSubmitStatusChange = async (orderItemId) => {
    try {
      await OrderService.updateOrderitemStatus(
        orderItemId,
        selectedStatus[orderItemId]
      );
      setMessage("Order item status was successfully updated");
      setTimeout(() => {
        setMessage("");
      }, 3000);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          error.message ||
          "Unable to update order item status"
      );
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-6 rounded mt-10 shadow-md w-full max-w-4xl">
        {message && (
          <div className="mb-4 text-sm text-green-500">{message}</div>
        )}
        <h2 className="text-2xl font-bold mb-4 text-center">Order Details</h2>
        {orderItems.length ? (
          orderItems.map((orderItem) => (
            <div key={orderItem.id} className="mb-4 p-4 border rounded">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="info">
                  <h3 className="text-xl font-semibold mb-2 flex items-center">
                    <FaInfoCircle className="mr-2" /> Order Information
                  </h3>
                  <p>
                    <strong>Order Item ID:</strong> {orderItem.id}
                  </p>
                  <p>
                    <strong>Quantity:</strong> {orderItem.quantity}
                  </p>
                  <p>
                    <strong>Total Price:</strong> ${orderItem.price.toFixed(2)}
                  </p>
                  <p>
                    <strong>Order Status:</strong>{" "}
                    {OrderStatus[orderItem.status]}
                  </p>
                  <p>
                    <strong>Date Ordered:</strong>{" "}
                    {new Date(orderItem.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="info">
                  <h3 className="text-xl font-semibold mb-2 flex items-center">
                    <FaUser className="mr-2" /> User Information
                  </h3>
                  <p>
                    <strong>Name:</strong> {orderItem.user.name}
                  </p>
                  <p>
                    <strong>Email:</strong> {orderItem.user.email}
                  </p>
                  <p>
                    <strong>Phone:</strong> {orderItem.user.phoneNumber}
                  </p>
                  <p>
                    <strong>Role:</strong> {orderItem.user.role}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="info">
                  <h3 className="text-xl font-semibold mb-2 flex items-center">
                    <FaMapMarkerAlt className="mr-2" /> Delivery Address
                  </h3>
                  <p>
                    <strong>Country:</strong> {orderItem.user.address?.country}
                  </p>
                  <p>
                    <strong>State:</strong> {orderItem.user.address?.state}
                  </p>
                  <p>
                    <strong>City:</strong> {orderItem.user.address?.city}
                  </p>
                  <p>
                    <strong>Street:</strong> {orderItem.user.address?.street}
                  </p>
                  <p>
                    <strong>Zip Code:</strong> {orderItem.user.address?.zipcode}
                  </p>
                </div>
                <div className="info">
                  <h3 className="text-xl font-semibold mb-2 flex items-center">
                    <FaBox className="mr-2" /> Product Information
                  </h3>
                  <img
                    src={orderItem.product.imageUrl}
                    alt={orderItem.product.name}
                    className="mb-4 max-w-full h-auto"
                  />
                  <p>
                    <strong>Name:</strong> {orderItem.product.name}
                  </p>
                  <p>
                    <strong>Description:</strong>{" "}
                    {orderItem.product.description}
                  </p>
                  <p>
                    <strong>Price:</strong> $
                    {orderItem.product.price.toFixed(2)}
                  </p>
                </div>
              </div>
              <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                <h4 className="text-lg font-semibold flex-1">Change Status</h4>
                <select
                  className="w-full md:w-auto px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 flex-grow"
                  value={selectedStatus[orderItem.id] || orderItem.status}
                  onChange={(e) =>
                    handleStatusChange(orderItem.id, e.target.value)
                  }
                >
                  {Object.entries(OrderStatus).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value}
                    </option>
                  ))}
                </select>
                <div className="w-full md:w-auto md:pl-4 flex-1">
                  <button
                    className="w-full px-4 py-2 bg-customPrimary text-white rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onClick={() => handleSubmitStatusChange(orderItem.id)}
                  >
                    Update Status
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>Loading order details...</p>
        )}
      </div>
    </div>
  );
};

export default AdminOrderDetails;
