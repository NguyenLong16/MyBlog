import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { BlogPost } from '../types/blog';
import { BlogService } from '../services/blog.service';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const PostDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState<BlogPost | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        if (!id) {
            return;
        }
        const fetchPostsDetail = async () => {
            const data = await BlogService.getPostById(id);
            if (!data) {
                navigate('/');
                return;
            }

            setPost(data);
            setLoading(false);
        };
        fetchPostsDetail();
    }, [id, navigate]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
                    <p className="mt-4 text-gray-600 font-medium">Đang tải nội dung...</p>
                </div>
            </div>
        );
    }

    if (!post) return null;

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <button
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-8 font-medium transition-colors group"
                >
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    Quay lại
                </button>

                <article className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-200 overflow-hidden">
                    <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-96 object-cover"
                    />

                    <div className="p-8 md:p-12">
                        <header className="mb-12 pb-8 border-b border-gray-200">
                            <div className="flex flex-wrap gap-3 mb-6">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-sm font-semibold bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-colors"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>

                            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                                {post.title}
                            </h1>

                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 text-gray-600">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-gray-100 rounded-full">
                                        <User size={18} className="text-gray-600" />
                                    </div>
                                    <span className="font-medium">{post.author}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-gray-100 rounded-full">
                                        <Calendar size={18} className="text-gray-600" />
                                    </div>
                                    <span>{post.publishedAt}</span>
                                </div>
                            </div>
                        </header>

                        <div className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-gray-900 prose-a:text-blue-600 hover:prose-a:text-blue-700">
                            <ReactMarkdown>{post.content || ''}</ReactMarkdown>
                        </div>
                    </div>
                </article>
            </div>
        </div>
    );
};

export default PostDetailPage;
