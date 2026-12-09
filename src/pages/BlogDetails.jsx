import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { db } from "../firebase";
import {
    collection,
    query,
    where,
    getDocs,
    updateDoc,
    increment
} from "firebase/firestore";

export default function BlogDetail() {
    const { slug } = useParams();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [liked, setLiked] = useState(false);

    // --- Load blog, update view count globally ---
    useEffect(() => {
        async function fetchAndUpdate() {
            setLoading(true);

            // 1. Fetch by slug
            const blogsRef = collection(db, "blogs");
            const q = query(blogsRef, where("slug", "==", slug));
            const snap = await getDocs(q);

            if (snap.empty) {
                setBlog(null);
                setLoading(false);
                return;
            }
            const docSnap = snap.docs[0];
            const blogData = docSnap.data();
            setBlog({ ...blogData, id: docSnap.id });

            // 2. Check like (per browser)
            const likeData = JSON.parse(localStorage.getItem("blogLikes") || "{}");
            setLiked(Boolean(likeData[slug]?.liked));

            // 3. Atomic increment view (once per session)
            const viewedKey = `blogViewed_${slug}`;
            if (!sessionStorage.getItem(viewedKey)) {
                await updateDoc(docSnap.ref, { views: increment(1) });
                sessionStorage.setItem(viewedKey, "true");

                // re-fetch for updated view count
                const updatedSnap = await getDocs(q);
                const updatedData = updatedSnap.docs[0].data();
                setBlog({ ...updatedData, id: docSnap.id });
            }

            setLoading(false);
        }

        fetchAndUpdate();
    }, [slug]);

    // --- Like/Unlike globally ---
    const handleLike = async () => {
        if (!blog) return;
        const likeData = JSON.parse(localStorage.getItem("blogLikes") || "{}");
        const alreadyLiked = Boolean(likeData[slug]?.liked);

        const blogsRef = collection(db, "blogs");
        const q = query(blogsRef, where("slug", "==", slug));
        const snap = await getDocs(q);
        if (snap.empty) return;
        const docSnap = snap.docs[0];

        if (!alreadyLiked) {
            // Like (increment)
            await updateDoc(docSnap.ref, {likes: increment(1)});
            setBlog((b) => ({...b, likes: (b.likes || 0) + 1}));
            likeData[slug] = {liked: true};
            setLiked(true);
        } else {
            // Unlike (decrement)
            await updateDoc(docSnap.ref, { likes: increment(-1) });
            setBlog((b) => ({ ...b, likes: Math.max((b.likes || 1) - 1, 0) }));
            likeData[slug] = { liked: false };
            setLiked(false);
        }
        localStorage.setItem("blogLikes", JSON.stringify(likeData));
    };

    if (loading) {
        return (
            <main className="min-h-screen bg-[#0d0d0d]/5 text-white flex items-center justify-center">
                <p className="glow-white text-white/60">Loading blog...</p>
            </main>
        );
    }

    if (!blog) {
        return (
            <main className="min-h-screen bg-[#0d0d0d]/5 text-white flex items-center justify-center">
                <p className="glow-white text-white/60">Blog not found 😢</p>
            </main>
        );
    }

    return (
        <main className="bg-[#0d0d0d]/5 text-white font-poppins min-h-screen pt-28 px-4 md:px-10 pb-20">
            <div className="max-w-5xl mx-auto">

                {/* 📸 Image with centered overlay title + info */}
                {blog.image && (
                    <div className="relative w-full aspect-square max-w-[650px] mx-auto rounded-xl overflow-hidden mb-7 shadow-xl">
                        <img
                            src={blog.image}
                            alt={blog.title}
                            className="w-full h-full object-cover object-center"
                            loading="lazy"
                        />
                        {/* BOTTOM overlay: text at very bottom, with nice gradient */}
                        <div className="absolute bottom-0 left-0 w-full
                                        bg-gradient-to-t from-black/100 via-black/90 to-transparent
                                        px-4 py-5 sm:py-6 md:py-7
                                        flex flex-col items-center text-center">
                            <h1 className="glow-text glow-cursor text-base sm:text-2xl md:text-3xl font-bold text-primary mb-1 drop-shadow-[0_4px_18px_#00FF8880] leading-tight max-w-xl">
                                {blog.title}
                            </h1>
                            <p className="glow-text glow-white text-white/70 text-[0.55rem] sm:text-base md:text-[15px] font-medium drop-shadow">
                                - {blog.author} • {new Date(blog.date).toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                )}

                {/* 👁️ Views + Likes */}
                <div className="glow-cursor flex items-center gap-4 mb-4 text-green-400 text-sm">
                    {/* 👁 Eye Icon + Views */}
                    <div className="flex items-center gap-1">
                        <img
                            src="/icons/eye.png"
                            alt="views"
                            className="w-4 h-4 object-contain"
                        />
                        <span>{blog.views || 0} views</span>
                    </div>

                    {/* ❤️ Heart Icon + Likes */}
                    <button
                        onClick={handleLike}
                        className={`flex items-center gap-1 ${liked ? "text-green-400" : "hover:text-primary"}`}
                    >
                        <img
                            src={liked ? "/icons/heart_filled.png" : "/icons/heart.png"}
                            alt="likes"
                            className="w-4 h-4 object-contain"
                        />
                        <span>{blog.likes || 0} likes</span>
                    </button>
                </div>

                {/* 🏷 Tags */}
                {blog.tags?.length > 0 && (
                    <div className="glow-text glow-cursor flex flex-wrap gap-2 mb-6">
                        {blog.tags.map((tag, i) => (
                            <span
                                key={i}
                                className="text-xs bg-primary text-dark px-2 py-0.5 rounded"
                            >
                #{tag}
              </span>
                        ))}
                    </div>
                )}

                {/* 📜 Markdown content */}
                <article className="glow-white text-white text-lg md:text-3xl leading-relaxed prose prose-invert max-w-none">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {blog.content}
                    </ReactMarkdown>
                </article>
            </div>
        </main>
    );
}