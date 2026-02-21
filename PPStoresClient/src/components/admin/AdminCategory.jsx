import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import CategoryService from "../../service/CategoryService";

const AdminCategory = () => {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await CategoryService.getAllCategory();
      setCategories(response.categoryList || []);
    } catch (error) {
      console.log("Error fetching category list", error);
    }
  };

  const handleEdit = async (id) => {
    navigate(`/admin/edit-category/${id}`);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );
    if (confirmed) {
      try {
        await CategoryService.deleteCategory(id);
        fetchCategories();
      } catch (error) {
        console.log("Error deleting category by id");
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-lg">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Categories</h2>
          <button
            onClick={() => navigate("/admin/add-category")}
            className="flex items-center px-4 py-2 bg-customPrimary text-white rounded"
          >
            <FaPlus className="mr-2" /> Add
          </button>
        </div>
        <ul>
          {categories.map((category) => (
            <li
              key={category.id}
              className="flex justify-between items-center mb-4"
            >
              <span className="block">{category.name}</span>
              <div className="flex space-x-2">
                <button
                  className="px-4 py-2 bg-blue-500 text-white rounded flex items-center"
                  onClick={() => handleEdit(category.id)}
                >
                  <FaEdit />
                </button>
                <button
                  className="px-4 py-2 bg-red-500 text-white rounded flex items-center"
                  onClick={() => handleDelete(category.id)}
                >
                  <FaTrash />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdminCategory;
