export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-10">
        {/* Logo & Description */}
        <div>
          <h2 className="text-white text-2xl font-bold flex items-center gap-2">
            <i className="fa-solid fa-book-open text-indigo-500"></i> EBookify
          </h2>
          <p className="mt-3 text-sm text-gray-400">
            Your trusted digital library. Read anywhere, anytime, with thousands
            of books in all genres.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white transition cursor-pointer">
              Home
            </li>
            <li className="hover:text-white transition cursor-pointer">
              Categories
            </li>
            <li className="hover:text-white transition cursor-pointer">
              Best Sellers
            </li>
            <li className="hover:text-white transition cursor-pointer">
              Contact
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-white font-semibold mb-3">Categories</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white transition cursor-pointer">
              Programming
            </li>
            <li className="hover:text-white transition cursor-pointer">
              Business
            </li>
            <li className="hover:text-white transition cursor-pointer">
              Writing
            </li>
            <li className="hover:text-white transition cursor-pointer">
              Health
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-white font-semibold mb-3">Follow Us</h3>
          <div className="flex gap-4 text-lg">
            <a href="#" className="hover:text-white transition">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="#" className="hover:text-white transition">
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href="#" className="hover:text-white transition">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="#" className="hover:text-white transition">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} EBookify. All rights reserved.
      </div>
    </footer>
  );
}
