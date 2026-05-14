import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
 <nav className="sticky top-0 z-50 backdrop-blur-md flex items-center justify-between px-6 py-3 bg-[#0B1220]/90 border-b border-white/10 shadow-lg shadow-lg">
  {/* Logo */}
  <div className="flex items-center gap-3">   
    {/* Icon */}
    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
      B
    </div>
    {/* Brand Name */}
    <div>
      <h1 className="text-2xl font-bold tracking-wide">
        <span className="text-blue-400">Blog</span>
        <span className="text-green-400">Sphere</span>
      </h1>
      <p className="text-[10px] tracking-[3px] text-gray-400 uppercase">
        Share • Inspire
      </p>
    </div>
  </div>

  {/* Links */}
  <div className="flex items-center gap-8">
    <Link
      className="text-gray-200 hover:text-cyan-300 transition duration-300 font-medium text-lg"
      to="/"
    >
      Home
    </Link>

    <Link
      className="text-gray-200 hover:text-cyan-300 transition duration-300 font-medium text-lg"
      to="/create"
    >
      Create Blog
    </Link>
    <Link
  className="text-gray-200 hover:text-cyan-300 transition-all duration-300 font-medium text-lg"
  to="/about"
>
  About
</Link>
  </div>
</nav>
  )
}

export default Navbar
