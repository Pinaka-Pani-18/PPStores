import { useEffect, useState } from "react";
import Carousel from "react-multi-carousel";
import { Link } from "react-router-dom";
import CategoryService from "../../service/CategoryService";
import "react-multi-carousel/lib/styles.css";
import { IoFastFood } from "react-icons/io5";

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 6,
    slidesToSlide: 1,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 4,
    slidesToSlide: 1,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 2,
    slidesToSlide: 1,
  },
};

const BannerCategories = () => {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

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

  return (
    <div className="pt-24 z-5">
      {error && <p className="text-red-500">{error}</p>}
      <Carousel
        swipeable={false}
        draggable={false}
        showDots={false}
        responsive={responsive}
        ssr={false} // Server-side rendering
        infinite={true}
        autoPlay={true}
        autoPlaySpeed={3000}
        keyBoardControl={true}
        transitionDuration={1000}
        containerClass="carousel-container"
        removeArrowOnDeviceType={["tablet", "mobile"]}
        dotListClass="custom-dot-list-style"
        itemClass="carousel-item-padding-40-px"
      >
        {categories.map((item) => (
          <Link
            key={item?.id}
            to={`category/${item?.name}`}
            className="flex items-center gap-3 p-1 py-2 text-customPrimary border border-customPrimary rounded-full hover:shadow-lg"
          >
            <IoFastFood className="pl-5 " size={40} />
            <p className="text-sm font-semibold">{item?.name}</p>
          </Link>
        ))}
      </Carousel>
    </div>
  );
};

export default BannerCategories;
