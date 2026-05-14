import { Link } from "react-router-dom";

const BlogCard = ({ blog }) => {
  return (
    <div className="group bg-white/90 backdrop-blur-md rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-white/20">

      {/* Blog Image */}
      <div className="relative overflow-hidden">
        <img
          src={blog.image}
          alt="blog"
          className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
        />
        {/* Category Badge */}
        <span className="absolute top-4 right-4 bg-gradient-to-r from-emerald-500 to-green-400 text-white text-sm px-4 py-1 rounded-full shadow-lg">
  {blog.category}
</span>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title */}
        <h3 className="text-2xl font-bold text-slate-800 leading-snug mb-4 line-clamp-2">
          {blog.title}
        </h3>
         
        {/* Description */}
        <p className="text-gray-600 text-base leading-7 mb-6 line-clamp-4">
          {blog.content}
        </p>

        {/* Button */}
        <Link
          to={`/blog/${blog.id}`}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-cyan-500 hover:to-blue-500 text-white px-5 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-300"
        >
          Read More →
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;