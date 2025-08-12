import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 dark:bg-blue-950 dark:text-gray-100  py-10 px-5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

        {/* Logo & About */}
        <div>
          <h1 className="text-2xl font-bold text-white">NEWS DAILY</h1>
          <p className="mt-4 text-sm leading-6">
            Your trusted source for the latest headlines, breaking news,
            and in-depth analysis from around the world.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Quick Links</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="/world" className="hover:text-white transition-colors">World</a></li>
            <li><a href="/politics" className="hover:text-white transition-colors">Politics</a></li>
            <li><a href="/sports" className="hover:text-white transition-colors">Sports</a></li>
            <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Categories</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-white transition-colors">Business</a></li>
            <li><a href="/" className="hover:text-white transition-colors">Technology</a></li>
            <li><a href="/" className="hover:text-white transition-colors">Health</a></li>
            <li><a href="/" className="hover:text-white transition-colors">Entertainment</a></li>
            <li><a href="/" className="hover:text-white transition-colors">Science</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Newsletter</h2>
          <p className="text-sm mb-3">Subscribe to get the latest news directly to your inbox.</p>
          <form className="flex flex-col sm:flex-row md:flex-col gap-3">
            <input 
              type="email"
              placeholder="Enter your email"
              className="px-3 py-2 rounded-md text-white border-2 focus:outline-none w-full"
            />
            <button
              type="submit"
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md w-full sm:w-auto md:w-full"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-5 flex flex-col md:flex-row justify-between items-center text-sm text-center md:text-left">
        <p>© {new Date().getFullYear()} NewsApp. All rights reserved.</p>
        <div className="flex space-x-4 mt-3 md:mt-0">
          <a href="/" className="hover:text-white transition-colors"><FaFacebook /></a>
          <a href="/" className="hover:text-white transition-colors"><FaTwitter /></a>
          <a href="/" className="hover:text-white transition-colors"><FaInstagram /></a>
          <a href="/" className="hover:text-white transition-colors"><FaYoutube /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
