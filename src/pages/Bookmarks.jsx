import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const loadBookmarks = () => {
      try {
        const saved = localStorage.getItem("course_bookmarks");
        setBookmarks(saved ? JSON.parse(saved) : []);
      } catch (error) {
        console.error("Error loading bookmarks:", error);
        setBookmarks([]);
      }
    };
    loadBookmarks();
    // Refresh bookmarks every second to stay in sync
    const interval = setInterval(loadBookmarks, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleRemoveBookmark = (course) => {
    try {
      const saved = localStorage.getItem("course_bookmarks");
      const bookmarksList = saved ? JSON.parse(saved) : [];
      const updated = bookmarksList.filter(
        (b) => b.id !== course.id && b.name !== course.name
      );
      localStorage.setItem("course_bookmarks", JSON.stringify(updated));
      setBookmarks(updated);
    } catch (error) {
      console.error("Error removing bookmark:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled ? "bg-white/90 backdrop-blur-md shadow-md" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
          <h1 className="text-2xl font-bold text-blue-700">Education LMS</h1>
          <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
            <Link to="/home" className="hover:text-blue-600 transition">
              Home
            </Link>
            <Link to="/courses" className="hover:text-blue-600 transition">
              Courses
            </Link>
            <Link to="/bookmarks" className="hover:text-blue-600 transition">
              Bookmarks
            </Link>
            <a
              href="https://forms.gle/yourfeedbackformlink"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-600 transition"
            >
              Feedback
            </a>
          </nav>
          <div className="flex gap-3">
            <button
              onClick={() => navigate("/")}
              className="px-6 py-3 border border-blue-600 text-blue-600 font-medium rounded-md hover:bg-blue-600 hover:text-white transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Page Content */}
      <div className="pt-28 px-10 pb-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-10 text-center">
          My Bookmarks
        </h1>

        {bookmarks.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600 mb-4">No bookmarks yet!</p>
            <Link
              to="/courses"
              className="text-blue-600 hover:text-blue-700 underline"
            >
              Browse courses to add bookmarks
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {bookmarks.map((course) => (
              <div
                key={course.id || course.name}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transform hover:-translate-y-2 transition-all"
              >
                <div className="h-48 w-full overflow-hidden rounded-t-xl">
                  <img
                    src={course.image}
                    alt={course.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {course.name}
                  </h3>
                  {course.desc && (
                    <p className="text-gray-600 text-sm mt-2">{course.desc}</p>
                  )}
                  <div className="mt-4 flex gap-2">
                    {course.path && (
                      <Link
                        to={course.path}
                        className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                      >
                        View Course
                      </Link>
                    )}
                    <button
                      onClick={() => handleRemoveBookmark(course)}
                      className="px-4 py-2 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Bookmarks;
