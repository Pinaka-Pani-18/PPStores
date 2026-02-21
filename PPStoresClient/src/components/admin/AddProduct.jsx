import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CategoryService from "../../service/CategoryService";
import ProductService from "../../service/ProductService";

const AddProduct = () => {
  const [image, setImage] = useState(null);
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [price, setPrice] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    CategoryService.getAllCategory().then((res) =>
      setCategories(res.categoryList)
    );
  }, []);

  const handleImage = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError(false);
      const formData = new FormData();
      formData.append("image", image);
      formData.append("categoryId", categoryId);
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);

      const response = await ProductService.addProduct(formData);
      if (response.status === 200) {
        setMessage(response.message);
        setTimeout(() => {
          setMessage("");
          navigate("/admin/products");
        }, 3000);
      }
    } catch (error) {
      setError(true);
      setMessage(
        error.response?.data?.message ||
          error.message ||
          "Unable to upload product"
      );
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen pt-20 bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-full max-w-4xl"
      >
        <h2 className="text-2xl font-bold mb-4">Add Product</h2>
        <div className="flex flex-col-reverse md:flex-row">
          <div className="w-full md:w-1/2 pr-0 md:pr-4">
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full px-4 py-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option value={cat.id} key={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full px-4 py-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {message && (
              <div
                className={`mb-4 text-sm ${
                  error ? "text-red-500" : "text-green-500"
                }`}
              >
                {message}
              </div>
            )}
            <button
              type="submit"
              className="w-full px-4 py-2 bg-customPrimary text-white rounded"
            >
              Add Product
            </button>
          </div>
          <div className="w-full md:w-1/2 pl-0 md:pl-4 flex flex-col items-center">
            <input type="file" onChange={handleImage} className="mb-4" />
            {image && (
              <img
                src={URL.createObjectURL(image)}
                alt={name}
                className="mb-4 max-w-full h-auto"
              />
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
