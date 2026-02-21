import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import Login from "./components/pages/Login";
import Registration from "./components/pages/Registration";
import Profile from "./components/pages/Profile";
import { CartProvider } from "./components/context/CartContext";
import Home from "./components/pages/Home";
import ProductDetails from "./components/pages/ProductDetails";
import CategoryList from "./components/pages/CategoryList";
import CategoryProducts from "./components/pages/CategoryProducts";
import Cart from "./components/pages/Cart";
import Address from "./components/pages/Address";
import AdminCategory from "./components/admin/AdminCategory";
import AddCategory from "./components/admin/AddCategory";
import EditCategory from "./components/admin/EditCategory";
import AdminProduct from "./components/admin/AdminProduct";
import AddProduct from "./components/admin/AddProduct";
import EditProduct from "./components/admin/EditProduct";
import AdminOrderDetails from "./components/admin/AdminOrderDetails";
import Admin from "./components/admin/Admin";
import Footer from "./components/common/Footer";
import AdminOrders from "./components/admin/AdminOrders";
import Shop from "./components/pages/Shop";
import About from "./components/pages/About";

const App = () => {
  return (
    <BrowserRouter>
      <CartProvider>
        <Navbar />
        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
          <Route path="/product/:productId" element={<ProductDetails />} />
          <Route path="/categories" element={<CategoryList />} />
          <Route path="/category/:categoryId" element={<CategoryProducts />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/login" element={<Login />} />

          <Route path="/profile" element={<Profile />} />
          <Route path="/add-address" element={<Address />} />
          <Route path="/edit-address" element={<Address />} />

          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/categories" element={<AdminCategory />} />
          <Route path="/admin/add-category" element={<AddCategory />} />
          <Route
            path="/admin/edit-category/:categoryId"
            element={<EditCategory />}
          />
          <Route path="/admin/products" element={<AdminProduct />} />
          <Route path="/admin/add-product" element={<AddProduct />} />
          <Route
            path="/admin/edit-product/:productId"
            element={<EditProduct />}
          />
          <Route path="/admin/orders" element={<AdminOrders />} />
          <Route
            path="/admin/order-details/:itemId"
            element={<AdminOrderDetails />}
          />
        </Routes>
        <Footer />
      </CartProvider>
    </BrowserRouter>
  );
};

export default App;
