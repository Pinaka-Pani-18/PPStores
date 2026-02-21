import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch, FaFilter } from "react-icons/fa";
import OrderService from "../../service/OrderService";
// import Pagination from "../common/Pagination";

const OrderStatus = {
  PENDING: "PENDING",
  CONFIRMED: "CONFIRMED",
  SHIPPED: "SHIPPED",
  DELIVERED: "DELIVERED",
  CANCELLED: "CANCELLED",
  RETURNED: "RETURNED",
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [searchStatus, setSearchStatus] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  // const [totalPages, setTotalPages] = useState(0);
  const [error, setError] = useState(null);
  const itemsPerPage = 10;
  const navigate = useNavigate();

  const fetchOrders = async () => {
    try {
      let response;
      if (searchStatus) {
        response = await OrderService.getAllOrderItemsByStatus(searchStatus);
      } else {
        response = await OrderService.getAllOrders();
      }
      const orderList = response.orderItemList || [];
      // setTotalPages(Math.ceil(orderList.length / itemsPerPage));
      setOrders(orderList);
      setFilteredOrders(
        orderList.slice(
          (currentPage - 1) * itemsPerPage,
          currentPage * itemsPerPage
        )
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Unable to fetch orders"
      );
      setTimeout(() => {
        setError("");
      }, 3000);
    }
  };

  const handleFilterChange = (e) => {
    const filterValue = e.target.value;
    setStatusFilter(filterValue);
    setCurrentPage(1);

    if (filterValue) {
      const filtered = orders.filter((order) => order.status === filterValue);
      setFilteredOrders(filtered.slice(0, itemsPerPage));
      // setTotalPages(Math.ceil(filtered.length / itemsPerPage));
    } else {
      setFilteredOrders(orders.slice(0, itemsPerPage));
      // setTotalPages(Math.ceil(orders.length / itemsPerPage));
    }
  };

  const handleSearchStatusChange = async (e) => {
    setSearchStatus(e.target.value);
    setCurrentPage(1);
  };

  const handleOrderDetails = (id) => {
    navigate(`/admin/order-details/${id}`);
  };

  useEffect(() => {
    fetchOrders();
  }, [searchStatus, currentPage]);

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-6 rounded shadow-md mt-20 w-full max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4 text-center">Orders</h2>
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
        <div className="flex justify-between mb-4">
          <div className="flex items-center space-x-2">
            <FaFilter />
            <label>Filter By Status</label>
            <select
              value={statusFilter}
              onChange={handleFilterChange}
              className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All</option>
              {Object.entries(OrderStatus).map(([key, value]) => (
                <option key={key} value={key}>
                  {value}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <FaSearch />
            <label>Search By Status</label>
            <select
              value={searchStatus}
              onChange={handleSearchStatusChange}
              className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All</option>
              {Object.entries(OrderStatus).map(([key, value]) => (
                <option key={key} value={key}>
                  {value}
                </option>
              ))}
            </select>
          </div>
        </div>
        <table className="w-full mb-4 border-collapse">
          <thead>
            <tr>
              <th className="border-b px-4 py-2 text-center">Order ID</th>
              <th className="border-b px-4 py-2 text-center">Customer</th>
              <th className="border-b px-4 py-2 text-center">Status</th>
              <th className="border-b px-4 py-2 text-center">Price</th>
              <th className="border-b px-4 py-2 text-center">Date Ordered</th>
              <th className="border-b px-4 py-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.id}>
                <td className="border-b px-4 py-2 text-center">{order.id}</td>
                <td className="border-b px-4 py-2 text-center">
                  {order.user.name}
                </td>
                <td className="border-b px-4 py-2 text-center">
                  {OrderStatus[order.status]}
                </td>
                <td className="border-b px-4 py-2 text-center">
                  ${order.price.toFixed(2)}
                </td>
                <td className="border-b px-4 py-2 text-center">
                  {new Date(order.createdAt).toLocaleDateString()}
                </td>
                <td className="border-b px-4 py-2 text-center">
                  <button
                    onClick={() => handleOrderDetails(order.id)}
                    className="px-4 py-2 bg-blue-500 text-white rounded"
                  >
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => setCurrentPage(page)}
        /> */}
      </div>
    </div>
  );
};

export default AdminOrders;
