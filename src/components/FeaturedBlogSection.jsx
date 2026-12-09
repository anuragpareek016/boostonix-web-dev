import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { db } from "../firebase";
import {
    collection,
    query,
    orderBy,
    limit,
    getDocs,
} from "firebase/firestore";

export default function FeaturedBlogSection() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchBlogs() {
            setLoading(true);
            try {
                const q = query(
                    collection(db, "blogs"),
                    orderBy("date", "desc"),
                    limit(3)
                );
                const snap = await getDocs(q);
                const loaded = [];
                snap.forEach(doc => loaded.push(doc.data()));
                setBlogs(loaded);
            } catch (err) {
                console.error("Failed to fetch blogs:", err);
            }
            setLoading(false);
        }
        fetchBlogs();
    }, []);

    return (
        <section className="w-full flex flex-col items-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary text-center glow-text tracking-tight drop-shadow-[0_0_14px_#00FF88cc]">
                From Our Blog
            </h2>
            <span className="block mt-3 h-1 w-28 bg-gradient-to-r mb-6 from-primary via-primary/30 to-primary rounded-full animate-pulse" />
            {loading ? (
                <div className="text-white/70 glow-white py-10 text-lg">Loading latest blogs…</div>
            ) : blogs.length === 0 ? (
                <div className="text-white/70 glow-white py-10 text-lg">No blogs found yet!</div>
            ) : (
                <div className="flex flex-col md:flex-row gap-8 w-full max-w-6xl px-2">
                    {blogs.map((blog, idx) => (
                        <motion.div
                            key={blog.slug}
                            initial={{ y: 40, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: idx * 0.15, duration: 0.6, type: "spring" }}
                            viewport={{ once: true, amount: 0.3 }}
                            className="rounded-xl shadow-lg flex flex-col items-center overflow-hidden w-full md:w-1/3
                                        transition-all duration-300 hover:shadow-[0_0_28px_#00FF88] hover:scale-[1.03] max-w-xs sm:max-w-sm mx-auto"
                        >
                            <Link to={`/blogs/${blog.slug}`} className="w-full">
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-full h-full object-cover object-center"
                                />
                            </Link>
                            <div className="p-6 flex flex-col gap-3 flex-1 w-full">
                                <Link to={`/blogs/${blog.slug}`}>
                                    <h3 className="text-xl font-bold text-primary mb-2 hover:underline">
                                        {blog.title}
                                    </h3>
                                </Link>
                                <p className="text-white/80 text-base mb-2 line-clamp-3">{blog.excerpt}</p>
                                <div className="flex items-center text-white/60 text-xs mt-auto gap-2">
                                    <span>By {blog.author}</span>
                                    <span className="mx-1">|</span>
                                    <span>{new Date(blog.date).toLocaleDateString()}</span>
                                </div>
                                <Link
                                    to={`/blogs/${blog.slug}`}
                                    className="inline-block mt-4 px-4 py-2 bg-primary text-dark font-semibold rounded-full hover:bg-green-950 transition shadow-md"
                                >
                                    Read More →
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
            <Link
                to="/blogs"
                className="mt-8 text-primary text-lg font-bold hover:text-green-900 transition"
            >
                View All Blogs
            </Link>
        </section>
    );
}