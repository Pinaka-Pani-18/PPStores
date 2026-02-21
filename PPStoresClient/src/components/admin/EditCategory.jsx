import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CategoryService from "../../service/CategoryService";

const EditCategory = () => {
  const { categoryId } = useParams();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategory(categoryId);
  }, [categoryId]);

  const fetchCategory = async () => {
    try {
      const response = await CategoryService.getCategoryById(categoryId);
      setName(response.category.name);
    } catch (error) {
      setError(true);
      setMessage(
        error.response?.data?.message ||
          error.message ||
          "Failed to get a category by id"
      );
      setTimeout(() => {
        setMessage("");
      }, 3000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError(false);
      const response = await CategoryService.updateCategory(categoryId, {
        name,
      });
      if (response.status === 200) {
        setMessage(response.message);
        setTimeout(() => {
          setMessage("");
          navigate("/admin/categories");
        }, 3000);
      }
    } catch (error) {
      setError(true);
      setMessage(
        error.response?.data?.message ||
          error.message ||
          "Failed to save a category"
      );
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4">Edit Category</h2>
        <input
          type="text"
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-2 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {message && (
          <p
            className={`mb-4 text-sm ${
              error ? "text-red-500" : "text-green-500"
            }`}
          >
            {message}
          </p>
        )}
        <button
          type="submit"
          className="w-full px-4 py-2 bg-customPrimary text-white rounded"
        >
          Update
        </button>
      </form>
    </div>
  );
};

export default EditCategory;
