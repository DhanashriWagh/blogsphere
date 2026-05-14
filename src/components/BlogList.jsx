import { useState, useEffect } from "react";
import { getBlogs } from "../services/BlogServices";
import BlogCard from "./BlogCard";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    "All", 
    ...new Set(blogs.map((blog) => blog.category)),
  ];

  const filteredBlogs = blogs.filter((blog) => {

  // category filter
  const matchesCategory =
    selectedCategory === "All" ||
    blog.category.toLowerCase() ===
      selectedCategory.toLowerCase();

  // search filter
  const matchesSearch =
    blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.content.toLowerCase().includes(searchTerm.toLowerCase());

  return matchesCategory && matchesSearch;

});
  useEffect(() => {
    setBlogs(getBlogs());
  }, []);

  return (
    <div
  className="min-h-screen bg-cover bg-center"
  style={{
  backgroundImage:
    "url('https://images.unsplash.com/photo-1707305637592-72448aea526f?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
}}
>
      {/* Overlay */}
      <div className="min-h-screen">

        {/* Hero Section */}
        <section className="text-center py-20 px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-800">
            Handpicked Reads for
            <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              {" "}Curious Minds
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            Discover insightful articles, trending ideas, and inspiring stories from creators around the world.
          </p>
          <div className="max-w-xl mx-auto mt-10 mb-8">
        {/* Category Search */}
        <input
            type="text"
            placeholder="Search blogs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-5 py-3 rounded-2xl border border-gray-300 shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-white/90 backdrop-blur-md"
        />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mt-10 mb-12">

        {categories.map((cat) => (

            <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`
                px-5 py-2 rounded-full font-medium transition-all duration-300

                ${
                selectedCategory === cat
                    ? "bg-gradient-to-r from-blue-500 to-green-400 text-white shadow-lg scale-105"
                    : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
                }
            `}
            >
            {cat}
            </button>

        ))}

        </div>

          {/* Blog Grid */}
          <div className="p-8">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              
              {filteredBlogs.length === 0 && (
                <p className="text-white">No blogs yet</p>
              )}

              {filteredBlogs.map((b) => (
                <BlogCard key={b.id} blog={b} />
              ))}

            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default BlogList;