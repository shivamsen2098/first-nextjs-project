import Link from 'next/link';

export default function Header() {
    return (
        <header className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                {/* Logo */}
                <Link href="/">
                    <span className="text-2xl font-bold text-blue-600 cursor-pointer">
                        MyLogo
                    </span>
                </Link>

                {/* Navigation Links */}
                <nav>
                    <ul className="flex space-x-6 text-gray-700 font-medium">
                        <li>
                            <Link href="/" className="hover:text-blue-600 transition">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link href="/contact" className="hover:text-blue-600 transition">
                                Recipes
                            </Link>
                        </li>
                        <li>
                            <Link href="/about" className="hover:text-blue-600 transition">
                                About
                            </Link>
                        </li>

                    </ul>
                </nav>
            </div>
        </header>
    );
}
