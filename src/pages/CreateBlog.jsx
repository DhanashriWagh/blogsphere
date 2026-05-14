import BlogForm from "../components/BlogForm";

const CreateBlog = () => {
  return (
    <div className='grid justify-center bg-gray-100'>
        <div className='w-200 my-5'>
             <h2 className='text-2xl font-bold my-5'>Create Blog</h2>
             <BlogForm/>
      </div>
    </div>
  );
};

export default CreateBlog;
