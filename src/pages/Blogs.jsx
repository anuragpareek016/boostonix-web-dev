import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

export default function Blogs() {
    const [blogs, setBlogs] = useState([]);
    const [query, setQuery] = useState("");
    const [selectedTag, setSelectedTag] = useState("All");

    useEffect(() => {
        const fetchBlogs = async () => {
            const querySnapshot = await getDocs(collection(db, "blogs"));
            const loaded = [];
            querySnapshot.forEach((doc) => loaded.push(doc.data()));
            setBlogs(loaded);
        };
        fetchBlogs();
    }, []);

    // Unique tags list (with 'All')
    const allTags = ["All", ...new Set(blogs.flatMap(post => post.tags))];

    // Filtering
    const filtered = blogs.filter(post => {
        const matchTag = selectedTag === "All" || post.tags.includes(selectedTag);
        const matchQuery = post.title.toLowerCase().includes(query.toLowerCase());
        return matchTag && matchQuery;
    });

    return (
        <main className="min-h-screen bg-[#0d0d0d]/5 text-white py-28 px-6 md:px-12">
            <div className="max-w-6xl mx-auto">
                <h1 className="glow-cursor glow-text text-4xl md:text-5xl font-bold text-primary text-center mb-12 drop-shadow-lg">
                    BOOSTONIX BLOGS
                </h1>

                {/* Search */}
                <div className="mb-6 text-center">
                    <input
                        type="text"
                        placeholder="Search blogs..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="px-4 py-2 rounded-md bg-white/10 border border-white/20 focus:outline-none focus:border-primary text-white"
                    />
                </div>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-3 mb-10">
                    {allTags.map(tag => (
                        <button
                            key={tag}
                            onClick={() => setSelectedTag(tag)}
                            className={`glow-white glow-cursor px-4 py-2 text-sm rounded-full border transition ${
                                tag === selectedTag
                                    ? "bg-primary text-black border-primary"
                                    : "border-white/20 text-white/80 hover:border-primary hover:text-primary"
                            }`}
                        >
                            {tag}
                        </button>
                    ))}
                </div>

                {/* Blog Cards */}
                <div className="flex flex-wrap justify-center gap-10">
                    {filtered.map((post) => (
                        <motion.div
                            key={post.slug}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            whileHover={{ scale: 1.03, rotateY: 2 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="w-full max-w-md md:max-w-lg rounded-xl border border-primary/5 shadow-md hover:shadow-[0_0_24px_#00FF88] transition-all duration-300 overflow-hidden bg-[#0d0d0d]"
                        >
                            <div className="relative w-full aspect-square max-w-[650px] mx-autooverflow-hidden mb-7 shadow-xl">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover rounded-t-2xl"
                                    style={{ display: "block" }}
                                />
                                {/* Gradient overlay blends the bottom */}
                                <div
                                    className="absolute bottom-0 left-0 w-full h-24
                                                bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d90] to-transparent
                                                pointer-events-none"
                                />
                            </div>
                            <div className="p-6 text-center">
                                <h2 className="glow-white text-2xl font-bold text-primary mb-2 drop-shadow-[0_2px_16px_#00FF88cc]">
                                    {post.title}
                                </h2>
                                <p className="glow-white text-sm text-white/60 mb-2">
                                    {new Date(post.date).toLocaleDateString()} • {post.author}
                                </p>
                                <Link
                                    to={`/blogs/${post.slug}`}
                                    className="inline-block text-primary font-bold hover:underline drop-shadow-[0_0_12px_#00FF88cc] transition-all duration-200"
                                >
                                    Read More →
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}