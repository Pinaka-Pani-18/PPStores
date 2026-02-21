import { Link } from "react-router-dom";
import Product from "./Product"; // Ensure this path is correct based on your project structure

const shuffleArray = (array) => {
  return array.sort(() => Math.random() - 0.5);
};

const TopProducts = ({ products, cart, dispatch }) => {
  const shuffledProducts = shuffleArray(products);
  return (
    <section className="py-10 bg-gray-100 px-4">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Top Products</h2>
            <p className="text-gray-600">Check out our top-rated products!</p>
          </div>
          <Link to="/shop" className="text-customPrimary hover:underline">
            View All Products
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {shuffledProducts.slice(0, 4).map((product) => (
            <Product
              key={product.id}
              product={product}
              cartItem={cart.find((item) => item.id === product.id)}
              dispatch={dispatch}
              cart={cart}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopProducts;
