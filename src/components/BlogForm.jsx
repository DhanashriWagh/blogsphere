import { useState } from 'react';
import { createBlog } from '../services/BlogServices';

const BlogForm = () => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [category, setCategory] = useState("");
    const [image, setImage] = useState("");
    const [success, setSuccess] =  useState(false);
    const [error, setError] =  useState(false);

    const categories = [
    "Travel",
    "Food",
    "Technology",
    "Lifestyle",
    "Health"
    ];

    const handleSubmit = (e) => {
    e.preventDefault();

  // validation
  if (!title || !content || !category) {
    setError(true);
    setSuccess(false);
    return;
  }

  // save blog
  createBlog({
    title,
    content,
    image,
    category,
  });

  // show success
  setSuccess(true);
  setError(false);

  // clear form
  setTitle("");
  setContent("");
  setCategory("");
  setImage("");

  // hide success message after 2 sec
  setTimeout(() => {
    setSuccess(false);
  }, 2000);
};

  const handleImageUpload = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "blog_upload");

  try {
    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dwx3flcog/image/upload",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();

    console.log(data);
    setImage(data.secure_url); // ✅ FINAL IMAGE URL
  } catch (error) {
    console.error("Upload failed:", error);
  }
};

return (
<div className='bg-white border border-gray-300 rounded-2xl p-6 shadow'>
      {success && (
        <p className="text-green-600 text-center mt-2">✅ Blog saved successfully!</p>
      )}
      {error && (
        <p className="text-green-600 text-center mt-2">Please fill all fields </p>
      )}
    <form onSubmit={handleSubmit}>
        <input className="w-full border border-gray-300 p-2 rounded-lg my-3"
                     placeholder='Title' value={title} onChange={(e) => setTitle(e.target.value)}/>
        <textarea className="w-full border border-gray-300 p-2 rounded-lg my-3" 
                    placeholder='content' value={content} onChange={(e) => setContent(e.target.value)}></textarea>
    <select className="border p-2 rounded w-full" value={category}   onChange={(e) => setCategory(e.target.value)}>
        <option value="">Select Category</option>
        {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
        ))}
    </select>
    <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2"> Upload Image </label>
        <label className="flex items-center justify-center w-full px-4 py-3 border-2 border-dashed border-gray-300 
        rounded-xl cursor-pointer hover:border-blue-400 transition">
         <span className="text-gray-500"> 📁 Choose Image</span>
         <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
       </label>
   </div>
    {image && (
        <img src={image} alt="preview" className="h-40 mt-3 rounded my-4"/>
    )}
    <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-xl transition shadow-md" type="submit">Save</button>
  </form>
</div>
  )
}

export default BlogForm
