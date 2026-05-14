import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#0B1220] text-white border-t border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Brand */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-extrabold tracking-wide">
              <span className="text-blue-400">Blog</span>
              <span className="text-green-400">Sphere</span>
            </h2>

            <p className="text-gray-400 mt-3 max-w-md leading-7">
              Discover inspiring stories, insightful articles,
              and trending ideas from creators around the world.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-8 text-lg font-medium">

            <Link
              to="/"
              className="text-gray-300 hover:text-cyan-300 transition duration-300"
            >
              Home
            </Link>

            <Link
              to="/create"
              className="text-gray-300 hover:text-cyan-300 transition duration-300"
            >
              Create
            </Link>

            <Link
              to="/about"
              className="text-gray-300 hover:text-cyan-300 transition duration-300"
            >
              About
            </Link>

          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">

          <p>
            © {new Date().getFullYear()} BlogSphere. All rights reserved.
          </p>

          <div className="flex gap-5">
            <a href="#" className="hover:text-cyan-300 transition">
              Twitter
            </a>

            <a href="#" className="hover:text-cyan-300 transition">
              LinkedIn
            </a>

            <a href="#" className="hover:text-cyan-300 transition">
              GitHub
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;