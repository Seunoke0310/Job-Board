import React from "react";


const Footer = () => {
  return (
    <footer className="bg-[#001D3F] text-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-semibold text-white">AI JobBoard</h3>
          <p className="text-sm mt-2 text-gray-300">
            Find your dream job with the power of AI.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-1 text-sm">
            <li><a href="/" className="hover:text-blue-300">Home</a></li>
            <li><a href="/jobs" className="hover:text-blue-300">Jobs</a></li>
            <li><a href="/about" className="hover:text-blue-300">About</a></li>
            <li><a href="/contact" className="hover:text-blue-300">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-2">Newsletter</h4>
          <form className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="px-3 py-2 bg-white border border-gray-300 rounded w-full sm:w-auto text-black"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="text-center text-xs text-gray-300 mt-6">
        &copy; {new Date().getFullYear()} AI JobBoard. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
