import { Link } from "react-router-dom";
const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-100 to-blue-50">

      {/* Hero Section */}
      <section className="relative py-24 px-6 text-center overflow-hidden">
        
        {/* Background Glow */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-green-400/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight">
            About
            <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">
              {" "}BlogSphere
            </span>
          </h1>

          <p className="mt-8 text-lg md:text-xl text-gray-600 leading-8 max-w-3xl mx-auto">
            BlogSphere is a modern blogging platform built for curious minds,
            passionate writers, and lifelong learners. We believe powerful ideas
            deserve a beautiful place to be shared, explored, and discovered.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Our Mission
            </h2>

            <p className="text-gray-600 text-lg leading-8 mb-6">
              We created BlogSphere to provide a clean, distraction-free space
              where ideas can thrive. Whether you love technology, design,
              productivity, or storytelling, BlogSphere helps creators connect
              with readers through meaningful content.
            </p>

            <p className="text-gray-600 text-lg leading-8">
              Our platform focuses on simplicity, modern design, and an engaging
              reading experience powered by React and Tailwind CSS.
            </p>
          </div>

          {/* Right Card */}
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
            <div className="space-y-6">

              <div>
                <h3 className="text-2xl font-bold text-slate-800">
                  ✨ Modern Experience
                </h3>
                <p className="text-gray-600 mt-2 leading-7">
                  Clean layouts, responsive design, and smooth interactions for
                  every device.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-slate-800">
                  🚀 Fast & Responsive
                </h3>
                <p className="text-gray-600 mt-2 leading-7">
                  Built with React and Tailwind CSS for lightning-fast
                  performance and scalability.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-slate-800">
                  🌍 Community Driven
                </h3>
                <p className="text-gray-600 mt-2 leading-7">
                  A platform designed to inspire creators and connect curious
                  readers worldwide.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300">
            <h3 className="text-4xl font-extrabold text-blue-500">10K+</h3>
            <p className="mt-3 text-gray-600 font-medium">Monthly Readers</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300">
            <h3 className="text-4xl font-extrabold text-green-500">500+</h3>
            <p className="mt-3 text-gray-600 font-medium">Published Blogs</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300">
            <h3 className="text-4xl font-extrabold text-cyan-500">50+</h3>
            <p className="mt-3 text-gray-600 font-medium">Active Writers</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300">
            <h3 className="text-4xl font-extrabold text-purple-500">100%</h3>
            <p className="mt-3 text-gray-600 font-medium">Passion Driven</p>
          </div>

        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 text-center px-6">
        <div className="max-w-3xl mx-auto bg-gradient-to-r from-blue-500 to-green-400 rounded-3xl p-12 shadow-2xl">

          <h2 className="text-4xl font-extrabold text-white">
            Start Sharing Your Ideas Today
          </h2>

          <p className="mt-6 text-lg text-white/90 leading-8">
            Join BlogSphere and become part of a growing community of writers,
            thinkers, and innovators.
          </p>

          <Link to="/" className="inline-block mt-8 bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:scale-105 transition duration-300 shadow-lg">
            Explore Blogs
          </Link>

        </div>
      </section>

    </div>
  );
};

export default About;