import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-blue-600">AI JobBoard</Link>

        <nav className="hidden md:flex space-x-6 text-sm font-medium text-gray-700">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/jobs" className="hover:text-blue-600">Jobs</Link>
          <Link to="/saved" className="hover:text-blue-600">Saved</Link>
          <Link to="/post-job" className="hover:text-blue-600">Post a Job</Link>
          {user ? (
            <button onClick={handleLogout} className="hover:text-red-600">Logout</button>
          ) : (
            <Link to="/auth" className="hover:text-blue-600">Sign Up</Link>
          )}
        </nav>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-700">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round"
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2 text-sm font-medium text-gray-700">
          <Link to="/" className="block hover:text-blue-600">Home</Link>
          <Link to="/jobs" className="block hover:text-blue-600">Jobs</Link>
          <Link to="/saved" className="block hover:text-blue-600">Saved</Link>
          <Link to="/post-job" className="block hover:text-blue-600">Post a Job</Link>
          {user ? (
            <button onClick={handleLogout} className="block text-left hover:text-red-600">Logout</button>
          ) : (
            <Link to="/auth" className="block hover:text-blue-600">Sign Up</Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
