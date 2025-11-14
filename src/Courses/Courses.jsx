import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getBookmarks, toggleBookmark } from "./utils/bookmarkUtils";

const Courses = () => {
  const [scrolled, setScrolled] = useState(false);
  const [bookmarks, setBookmarks] = useState(getBookmarks());
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const courses = [
    { id: 1, name: "Web Development", image: "/images/web.png", path: "/courses/web" },
    { id: 2, name: "React.js", image: "/images/react.png", path: "/courses/react" },
    { id: 3, name: "Python", image: "/images/python.png", path: "/courses/python" },
    { id: 4, name: "Frontend", image: "/images/front.png", path: "/courses/frontend" },
    { id: 5, name: "Backend", image: "/images/backend.png", path: "/courses/backend" },
    { id: 6, name: "JavaScript", image: "/images/js.png", path: "/courses/javascript" },
    { id: 7, name: "Node.js", image: "/images/node.js.png", path: "/courses/node" },
    { id: 8, name: "UI/UX Design", image: "/images/ui.ux.png", path: "/courses/uiux" },
    { id: 9, name: "Full Stack", image: "/images/web.png", path: "/courses/fullstack" },
  ];

  const handleBookmark = (course) => {
    toggleBookmark(course);
    setBookmarks(getBookmarks());
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-md" : "bg-transparent"}`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
          <h1 className="text-2xl font-bold text-blue-700">Education LMS</h1>
          <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
            <Link to="/home" className="hover:text-blue-600 transition">
              Home
            </Link>
            <Link to="/courses" className="hover:text-blue-600 transition-all duration-500 ease-in-out">
              Courses
            </Link>
            <Link to="/bookmarks" className="hover:text-blue-600 transition">
              Bookmarks
            </Link>
            <a href="https://forms.gle/yourfeedbackformlink" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition">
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

      {/* PAGE CONTENT */}
      <div className="pt-28 px-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-10 text-center">
          Explore Our Courses
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {courses.map((course) => (
            <div key={course.name} className="bg-white shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="h-56 w-full overflow-hidden">
                <img
                  src={course.image}
                  alt={course.name}
                  className="w-full h-full object-cover transition-all duration-700 hover:scale-110"
                />
              </div>
              <div className="p-5 text-center">
                <h2 className="text-xl font-semibold text-gray-800">
                  {course.name}
                </h2>
                <div className="flex justify-center gap-2 mt-3">
                  <Link to={course.path} className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    View Details
                  </Link>
                  <button
                    className={`px-4 py-2 text-sm rounded-lg border ${bookmarks.find((b) => b.name === course.name) ? "bg-yellow-400" : "bg-white"}`}
                    onClick={() => handleBookmark(course)}
                  >
                    {bookmarks.find((b) => b.name === course.name) ? "★ Bookmarked" : "☆ Bookmark"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;
