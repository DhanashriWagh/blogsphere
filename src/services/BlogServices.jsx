const KEY = "blogs";
export const getBlogs = () => {
  return JSON.parse(localStorage.getItem(KEY)) || [];
};

export const getBlogById = (id) => {
  return getBlogs().find(b => b.id === id);
}
export const createBlog = (blog) => {
    const blogs = getBlogs();
    const newBlog = {
        ...blog,
        id: Date.now().toString()
    };
    localStorage.setItem(KEY, JSON.stringify([...blogs, newBlog]));
};

export const deleteBlog = (id) => {
    const updated = getBlogs().filter(b => b.id !== id);
    localStorage.setItem(KEY, JSON.stringify(updated));
}