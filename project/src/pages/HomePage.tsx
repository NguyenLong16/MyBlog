import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BlogPost } from '../types/blog';
import { BlogService } from '../services/blog.service';
import { Calendar, User } from 'lucide-react';

const HomePage = () => {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchPosts = async () => {
            const data = await BlogService.getAllPosts();
            setPosts(data);
            setLoading(false);
        };
        fetchPosts();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
                    <p className="mt-4 text-gray-600 font-medium">Đang tải bài viết...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold text-gray-900 mb-4 tracking-tight">
                        Chào mừng đến với Blog của tôi
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Nơi tôi chia sẻ kiến thức lập trình và cuộc sống
                    </p>
                </div>

                <div className="grid gap-8 md:gap-10">
                    {posts.map((post) => (
                        <Link key={post.id} to={`/post/${post.id}`} className="no-underline">
                            <article className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 group">
                                <div className="flex flex-col md:flex-row">
                                    <div className="md:w-2/5 h-64 md:h-auto overflow-hidden">
                                        <img
                                            src={post.coverImage}
                                            alt={post.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>

                                    <div className="md:w-3/5 p-8 flex flex-col justify-between">
                                        <div>
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {post.tags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="text-xs font-semibold bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors"
                                                    >
                                                        #{tag}
                                                    </span>
                                                ))}
                                            </div>

                                            <h2 className="text-3xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-3 line-clamp-2">
                                                {post.title}
                                            </h2>

                                            {post.excerpt && (
                                                <p className="text-gray-600 leading-relaxed mb-4 line-clamp-2">
                                                    {post.excerpt}
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                                <User size={18} className="text-gray-400" />
                                                <span className="font-medium">{post.author}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                                <Calendar size={18} className="text-gray-400" />
                                                <span>{post.publishedAt}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HomePage;
