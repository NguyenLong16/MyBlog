import { Outlet, Link } from "react-router-dom"

const MainLayout = () => {
    return (
        <>
            <div className="min-h-screen flex flex-col bg-gray-50">
                <header className="bg-white shadow-sm sticky top-0 z-50">
                    <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center ">
                        <Link to='/' className="text-2xl font-bold text-indigo-600">MyBlog.</Link>
                        <nav className="space-x-4">
                            <Link to='/' className="text-gray-600 hover:text-indigo-600 font-medium">Trang chủ</Link>
                            <Link to='/about' className="text-gray-600 hover:text-indigo-600 font-medium">Giới thiệu</Link>
                        </nav>
                    </div>
                </header>

                <main className="flex-grow max-w-4xl w-full mx-auto px-4 py-8">
                    <Outlet />
                </main>

                <footer className="bg-white border-t py-6 text-center text-gray-500">
                    <p>© 2024 My Personal Blog. Built with React & Tailwind.</p>
                </footer>
            </div>
        </>
    )
}

export default MainLayout