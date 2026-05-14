import { useParams, useNavigate } from "react-router-dom";

import { getBlogById, deleteBlog } from "../services/BlogServices";
const BlogDetails = () => {
    const { id } = useParams(); //get Id from URL
    const navigate = useNavigate(); // Go to another page after action

    const blog = getBlogById(id);
    
    const handleDelete = () => {
        deleteBlog(id);
        navigate("/");
    }

    if(!blog) return <p>Not Found</p>
 
    return (
        
<div>
 <section class="bg-neutral-primary">
    <div class="py-8 px-4 mx-auto max-w-3xl text-center lg:py-16">
        <h1 class="mb-6 text-2xl font-bold tracking-tighter text-heading md:text-3xl lg:text-4xl leading-normal">{blog.title}</h1>
        <img
            src={blog.image}
            alt="blog"
            className="h-auto max-w-full mb-5 rounded-lg"
            />
        <p class="mb-8 text-base font-normal text-body">{blog.content}</p>
        <div class="flex flex-col space-y-4 sm:flex-row sm:justify-center sm:space-y-0 md:space-x-4">
            <button type="button" onClick={handleDelete} class="inline-flex items-center justify-center text-white bg-red-500 hover:bg-brand-strong box-border border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium rounded-base text-base px-5 py-3 focus:outline-none">
                Delete Blog
            </button>
        </div>
    </div>
</section>
</div>
  )
}

export default BlogDetails
