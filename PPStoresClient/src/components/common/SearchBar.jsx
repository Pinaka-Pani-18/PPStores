import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import ProductService from "../../service/ProductService";

const SearchBar = ({ setProducts, setError, setSearchQuery }) => {
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
    setSearchQuery(e.target.value);
  };

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    if (searchValue.trim() === "") {
      navigate("/shop");
    } else {
      navigate(`/shop/?search=${searchValue}`);
    }
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let allProducts = [];
        const queryparams = new URLSearchParams(location.search);
        const searchItem = queryparams.get("search");

        if (searchItem) {
          const response = await ProductService.searchProducts(searchItem);
          allProducts = response.productList || [];
        } else {
          const response = await ProductService.getAllProducts();
          allProducts = response.productList || [];
        }
        setProducts(allProducts);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            error.message ||
            "Unable to fetch products"
        );
      }
    };

    fetchProducts();
  }, [location.search, setProducts, setError]);

  return (
    <div className="flex items-center justify-center p-4 bg-gray-100">
      <form
        className="flex w-full max-w-md bg-white rounded-full overflow-hidden border-2 border-customPrimary"
        onSubmit={handleSearchSubmit}
      >
        <input
          type="text"
          placeholder="Search products..."
          className="w-full px-4 py-3 border-0 focus:outline-none focus:ring-2 focus:ring-customPrimary"
          value={searchValue}
          onChange={handleSearchChange}
        />
        <button
          className="px-6 py-3 bg-customPrimary text-white hover:bg-customPrimary-dark transition-colors duration-300"
          type="submit"
        >
          <FaSearch />
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
