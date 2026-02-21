import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import ProductService from "../../service/ProductService";
// import Pagination from "../common/Pagination";

const AdminProduct = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [error, setError] = useState(null);
  const itemsPerPage = 10;

  const fetchProducts = async () => {
    try {
      const response = await ProductService.getAllProducts();
      const productList = response.productList || [];
      setProducts(
        productList.slice(
          (currentPage - 1) * itemsPerPage,
          currentPage * itemsPerPage
        )
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Unable to fetch products"
      );
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleEdit = async (id) => {
    navigate(`/admin/edit-product/${id}`);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );
    if (confirmed) {
      try {
        await ProductService.deleteProduct(id);
        fetchProducts();
      } catch (error) {
        setError(
          error.response?.data?.message ||
            error.message ||
            "Unable to delete product"
        );
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-lg">
        {error ? (
          <p className="text-red-500 mb-4">{error}</p>
        ) : (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Products</h2>
              <button
                onClick={() => navigate("/admin/add-product")}
                className="flex items-center px-4 py-2 bg-customPrimary text-white rounded"
              >
                <FaPlus className="mr-2" /> Add
              </button>
            </div>
            <ul>
              {products.map((product) => (
                <li
                  key={product.id}
                  className="flex justify-between items-center mb-4"
                >
                  <span className="block">{product.name}</span>
                  <div className="flex space-x-2">
                    <button
                      className="px-4 py-2 bg-blue-500 text-white rounded flex items-center"
                      onClick={() => handleEdit(product.id)}
                    >
                      <FaEdit />
                    </button>
                    <button
                      className="px-4 py-2 bg-red-500 text-white rounded flex items-center"
                      onClick={() => handleDelete(product.id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            {/* <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => setCurrentPage(page)}
            /> */}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminProduct;
