import {
  FaLeaf,
  FaTruck,
  FaHandsHelping,
  FaFacebook,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";
import ourMisson from "../../assets/ourmission.png";
import ourStory from "../../assets/ourstory.png";

const About = () => {
  return (
    <section className="pt-24 pb-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800">About Us</h1>
          <p className="text-gray-600 mt-4">
            Learn more about our mission, values, and what makes us unique.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-600 mb-4">
              At PPStores, we are dedicated to providing the freshest and
              highest quality groceries to our customers. Our mission is to make
              healthy eating accessible and convenient for everyone.
            </p>
            <p className="text-gray-600 mb-4">
              We believe in supporting local farmers and sustainable practices.
              Our products are carefully selected to ensure they meet our high
              standards of quality and freshness.
            </p>
            <p className="text-gray-600">
              Join us on our journey to promote a healthier lifestyle and a more
              sustainable future.
            </p>
          </div>
          <div className="flex justify-center items-center">
            <img
              src={ourMisson}
              alt="Our Mission"
              className="rounded-lg w-9/12"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
          <div className="flex justify-center items-center">
            <iframe
              width="560"
              height="315"
              src="https://www.youtube.com/embed/XyWB7miAWK4?si=zukPh4dF4xstB_yT"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Our Values
            </h2>
            <p className="text-gray-600 mb-4">
              Our values are at the core of everything we do. We are committed
              to:
            </p>
            <ul className="list-disc list-inside text-gray-600 mb-4">
              <li>Quality: Providing the best products to our customers.</li>
              <li>Sustainability: Supporting eco-friendly practices.</li>
              <li>
                Community: Building strong relationships with local farmers and
                suppliers.
              </li>
              <li>
                Customer Service: Ensuring a seamless shopping experience.
              </li>
            </ul>
            <p className="text-gray-600">
              We strive to exceed your expectations and make a positive impact
              on the community.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-10">
          <div className="text-center">
            <FaLeaf size={48} className="text-customPrimary mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              Sustainability
            </h3>
            <p className="text-gray-600">
              We are committed to sustainable practices and reducing our
              environmental footprint.
            </p>
          </div>
          <div className="text-center">
            <FaTruck size={48} className="text-customPrimary mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              Fast Delivery
            </h3>
            <p className="text-gray-600">
              Enjoy fast and reliable delivery services to get your groceries on
              time.
            </p>
          </div>
          <div className="text-center">
            <FaHandsHelping
              size={48}
              className="text-customPrimary mx-auto mb-4"
            />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              Community Support
            </h3>
            <p className="text-gray-600">
              We support local communities and farmers to promote a healthy and
              sustainable lifestyle.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Story</h2>
            <p className="text-gray-600 mb-4">
              Founded in 2016, PPStores started with a simple goal: to provide
              fresh and high-quality groceries to our community. Over the years,
              we have grown and expanded our offerings, but our commitment to
              quality and customer satisfaction remains unchanged.
            </p>
            <p className="text-gray-600 mb-4">
              We are proud to work with local farmers and suppliers who share
              our values and dedication to quality. Together, we strive to bring
              you the best products and a seamless shopping experience.
            </p>
            <p className="text-gray-600">
              Thank you for being a part of our journey. We look forward to
              serving you for many years to come.
            </p>
          </div>
          <div className="flex justify-center items-center">
            <img src={ourStory} alt="Our Story" className="rounded-lg w-9/12" />
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Join Our Community
          </h2>
          <p className="text-gray-600 mb-4">
            Stay connected with us and be a part of our growing community.
            Follow us on social media and subscribe to our newsletter for the
            latest updates and offers.
          </p>
          <div className="flex justify-center space-x-4">
            <a
              href="https://facebook.com"
              className="text-customPrimary hover:text-customPrimary-dark"
            >
              <FaFacebook size={32} />
            </a>
            <a
              href="https://twitter.com"
              className="text-customPrimary hover:text-customPrimary-dark"
            >
              <FaTwitter size={32} />
            </a>
            <a
              href="https://instagram.com"
              className="text-customPrimary hover:text-customPrimary-dark"
            >
              <FaInstagram size={32} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
