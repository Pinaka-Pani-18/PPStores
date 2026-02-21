import BannerCategories from "../common/BannerCategories";
import Hero from "../common/Hero";
import SmallBanner from "../common/SmallBanner";
import coupleShopping from "../../assets/coupleshopping.png";
import shoppingCart from "../../assets/shoppingcart.png";
import TopProducts from "../common/TopProducts";
import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";
import ProductService from "../../service/ProductService";
import FeaturedCategories from "../common/FeaturedCategories";
import CategoryService from "../../service/CategoryService";
import BrandLogos from "../common/BrandLogos";

export const topCategories = [
  {
    id: 1,
    name: "Fruits & Vegetabl..",
    description:
      "Fresh and organic fruits and vegetables for your daily needs.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3VaLVPDGYWS4K_3wLtKPpRXVncX0KJTi1_Q&s",
  },
  {
    id: 2,
    name: "Dairy & Eggs",
    description: "High-quality dairy products like milk,curd and fresh eggs.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3VaLVPDGYWS4K_3wLtKPpRXVncX0KJTi1_Q&s",
  },
  {
    id: 3,
    name: "Bakery & Snacks",
    description: "Delicious bakery items and snacks to satisfy your cravings.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3VaLVPDGYWS4K_3wLtKPpRXVncX0KJTi1_Q&s",
  },
  {
    id: 4,
    name: "Beverages",
    description: "A wide range of beverages to keep you refreshed.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3VaLVPDGYWS4K_3wLtKPpRXVncX0KJTi1_Q&s",
  },
  {
    id: 5,
    name: "Meat & Seafood",
    description: "Fresh and high-quality meat and seafood products.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3VaLVPDGYWS4K_3wLtKPpRXVncX0KJTi1_Q&s",
  },
  {
    id: 6,
    name: "Pantry Staples",
    description: "Essential pantry items including grains, spices, and oils.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3VaLVPDGYWS4K_3wLtKPpRXVncX0KJTi1_Q&s",
  },
  {
    id: 7,
    name: "Frozen Foods",
    description: "Convenient and delicious frozen foods for quick meals.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3VaLVPDGYWS4K_3wLtKPpRXVncX0KJTi1_Q&s",
  },
];

const Home = () => {
  const { cart, dispatch } = useCart();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    try {
      let allProducts = [];
      const response = await ProductService.getAllProducts();
      allProducts = response.productList || [];

      setProducts(allProducts);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "unable to fetch products"
      );
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await CategoryService.getAllCategory();
      setCategories(response.categoryList || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to fetch categories"
      );
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const logos = [
    "https://interbrand.com/wp-content/uploads/2023/05/Britannia_images_Hero_600x400.jpg",
    "https://interbrand.com/wp-content/uploads/2023/05/Britannia_images_Hero_600x400.jpg",
    "https://interbrand.com/wp-content/uploads/2023/05/Britannia_images_Hero_600x400.jpg",
    "https://interbrand.com/wp-content/uploads/2023/05/Britannia_images_Hero_600x400.jpg",
    "https://interbrand.com/wp-content/uploads/2023/05/Britannia_images_Hero_600x400.jpg",
  ];

  return (
    <>
      <BannerCategories />
      <Hero />

      <BrandLogos logos={logos} />

      <SmallBanner
        reverse={true}
        title={"Exclusive Deals Just for You!"}
        description={
          "Unbeatable prices on your favorite items. Shop now and save big."
        }
        image={shoppingCart}
      />

      <TopProducts products={products} cart={cart} dispatch={dispatch} />

      <SmallBanner
        reverse={false}
        title={"Enjoy Shopping Together!"}
        description={
          "Discover amazing deals and have fun shopping with your loved ones."
        }
        image={coupleShopping}
      />

      <FeaturedCategories categories={topCategories} />
    </>
  );
};

export default Home;
