import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import CreateBlog from "../pages/CreateBlog";
import BlogDetails from "../pages/BlogDetails";
import About from "../pages/About";

export default function AppRoutes() {
    return (
            <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/about" element={<About />}/>
                <Route path="/create" element={<CreateBlog />}/>
                <Route path="/blog/:id" element={<BlogDetails />}/>
            </Routes>   
     );
}