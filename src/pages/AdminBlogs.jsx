import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { db } from "../firebase";
import {
    collection,
    setDoc,
    doc,
    getDocs,
    deleteDoc,
    getDoc,
} from "firebase/firestore";

export default function AdminBlogs() {
    const [blogs, setBlogs] = useState([]);
    const [form, setForm] = useState({
        title: "",
        slug: "",
        author: "",
        image: "",
        tags: "",
        content: "",
    });

    // Fetch blogs from Firestore
    const fetchBlogs = async () => {
        const querySnapshot = await getDocs(collection(db, "blogs"));
        const loaded = [];
        querySnapshot.forEach((doc) => loaded.push(doc.data()));
        setBlogs(loaded);
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    const handleChange = (e) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            setForm((prev) => ({
                ...prev,
                content: e.target.result,
            }));
        };
        reader.readAsText(file);
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            setForm((prev) => ({
                ...prev,
                image: e.target.result,
            }));
        };
        reader.readAsDataURL(file);
    };

    // Save or update blog in Firestore
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.slug) {
            alert("Slug is required!");
            return;
        }

        // Check if the blog already exists (for safe views/likes preservation)
        const blogRef = doc(db, "blogs", form.slug);
        let existingBlog = null;
        try {
            const existingSnap = await getDoc(blogRef);
            if (existingSnap.exists()) {
                existingBlog = existingSnap.data();
            }
        } catch (err) {
            // Just ignore error; proceed as new
        }

        // Keep views/likes if updating, else set to 0
        const blogData = {
            ...form,
            tags: form.tags.split(",").map((tag) => tag.trim().toLowerCase()),
            date: new Date().toISOString(),
            views: existingBlog?.views ?? 0,
            likes: existingBlog?.likes ?? 0,
        };

        try {
            await setDoc(blogRef, blogData);
            alert("Blog saved to Firestore ✅");
            setForm({
                title: "",
                slug: "",
                author: "",
                image: "",
                tags: "",
                content: "",
            });
            fetchBlogs();
        } catch (err) {
            alert("Error saving blog: " + err.message);
        }
    };

    // Load blog into form for edit
    const handleCardClick = (blog) => {
        setForm({
            title: blog.title,
            slug: blog.slug,
            author: blog.author,
            image: blog.image,
            tags: blog.tags.join(", "),
            content: blog.content,
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Delete from Firestore
    const handleDelete = async (slug) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this blog?"
        );
        if (!confirmDelete) return;
        try {
            await deleteDoc(doc(db, "blogs", slug));
            fetchBlogs();
        } catch (err) {
            alert("Error deleting blog: " + err.message);
        }
    };

    return (
        <main className="min-h-screen py-24 px-4 md:px-10 bg-[#0d0d0d]/1 text-white font-poppins">
            <h1 className="glow-cursor text-4xl font-extrabold text-primary mb-10 text-center drop-shadow-[0_0_20px_#00FF88]">
                Admin Blog Publisher
            </h1>

            <button
                onClick={() => {
                    localStorage.removeItem("isAdmin");
                    window.location.href = "/admin"; // 🔁 go back to login
                }}
                className="absolute top-6 right-6 text-sm text-white bg-red-600 hover:bg-red-700 hover:drop-shadow-[0_0_10px_#ff4d4d] px-4 py-1 rounded transition duration-300"
            >
                Logout
            </button>

            {/* ➕ New Blog Button */}
            <div className="glow-cursor text-right max-w-4xl mx-auto mb-4">
                <button
                    onClick={() => {
                        setForm({
                            title: "",
                            slug: "",
                            author: "",
                            image: "",
                            tags: "",
                            content: "",
                        });
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="bg-primary text-dark font-semibold px-4 py-2 rounded hover:bg-primary/90 hover:drop-shadow-[0_0_10px_#00FF88] transition duration-300"
                >
                    ➕ New Blog
                </button>
            </div>

            <form
                onSubmit={handleSubmit}
                className="bg-black/40 border border-primary/20 p-6 rounded-xl mb-16 max-w-4xl mx-auto space-y-6"
            >
                <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Blog Title"
                    className="form-input"
                    required
                />
                <input
                    type="text"
                    name="slug"
                    value={form.slug}
                    onChange={handleChange}
                    placeholder="Slug (e.g., power-of-marketing)"
                    className="form-input"
                    required
                />
                <input
                    type="text"
                    name="author"
                    value={form.author}
                    onChange={handleChange}
                    placeholder="Author Name"
                    className="form-input"
                    required
                />

                <div>
                    <label className="block text-sm text-white/30 mb-4">
                        Upload a cover image (jpg/png/webp and more):
                    </label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="glow-cursor block w-full text-sm text-white
                  file:mr-4 file:py-2 file:px-4
                  file:rounded file:border-0 file:text-sm file:font-semibold
                  file:bg-primary file:text-dark
                  file:transition-all file:duration-300
                  file:hover:bg-primary/90
                  file:hover:shadow-[0_0_12px_#00FF88]
                  file:hover:drop-shadow-[0_0_18px_#00FF88]
                  file:focus:outline-none"
                    />
                </div>

                <input
                    type="text"
                    name="tags"
                    value={form.tags}
                    onChange={handleChange}
                    placeholder="Tags (comma separated)"
                    className="form-input"
                />

                <textarea
                    name="content"
                    value={form.content}
                    onChange={handleChange}
                    rows={6}
                    placeholder="Blog content (markdown supported)"
                    className="form-textarea"
                    required
                />

                <div>
                    <label className="block text-sm text-white/30 mb-4">
                        Or upload markdown file (.md) for blog content:
                    </label>
                    <input
                        type="file"
                        accept=".md"
                        onChange={handleFileUpload}
                        className="glow-cursor block w-full text-sm text-white
                  file:mr-4 file:py-2 file:px-4
                  file:rounded file:border-0 file:text-sm file:font-semibold
                  file:bg-primary file:text-dark
                  file:transition-all file:duration-300
                  file:hover:bg-primary/90
                  file:hover:shadow-[0_0_12px_#00FF88]
                  file:hover:drop-shadow-[0_0_18px_#00FF88]
                  file:focus:outline-none"
                    />
                </div>

                <button
                    type="submit"
                    className="glow-cursor w-full mt-2 bg-primary text-dark font-bold py-3 rounded-lg shadow-md hover:shadow-lg hover:drop-shadow-[0_0_12px_#00FF88] transition-all duration-300"
                >
                    Save Blog
                </button>

                <div className="mt-6 p-4 bg-white/5 rounded-lg">
                    <h3 className="text-primary font-bold mb-2">Live Markdown Preview:</h3>
                    <div className="prose prose-invert max-w-none text-white/90">
                        <ReactMarkdown>{form.content}</ReactMarkdown>
                    </div>
                </div>
            </form>

            {/* Blog Previews */}
            <section className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
                {blogs.map((blog) => (
                    <motion.div
                        key={blog.slug}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="bg-black/30 border border-primary/20 rounded-xl overflow-hidden shadow-lg backdrop-blur group hover:scale-[1.02] transition-all relative"
                    >
                        <img
                            src={blog.image}
                            alt={blog.title}
                            className="w-full h-[500px] object-cover rounded-t-xl shadow-md hover:scale-[1.02] transition duration-300"
                            onClick={() => handleCardClick(blog)}
                        />
                        <div
                            className="p-5 cursor-pointer"
                            onClick={() => handleCardClick(blog)}
                        >
                            <h3 className="text-xl font-bold text-primary">{blog.title}</h3>
                            <p className="text-white/70 text-sm mb-1">by {blog.author}</p>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {blog.tags.map((tag, i) => (
                                    <span
                                        key={i}
                                        className="text-xs bg-primary text-dark px-2 py-0.5 rounded"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <button
                            onClick={() => handleDelete(blog.slug)}
                            className="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1 rounded hover:bg-red-600"
                        >
                            Delete
                        </button>
                    </motion.div>
                ))}
            </section>
        </main>
    );
}