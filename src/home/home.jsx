import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getBookmarks, toggleBookmark } from "./utils/bookmarkUtils";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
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
    {
      id: 1,
      name: "Web Development Bootcamp",
      desc: "Learn HTML, CSS, and JavaScript from scratch.",
      image: "/images/web.png",
    },
    {
      id: 2,
      name: "React.js Masterclass",
      desc: "Build interactive UIs using React and Tailwind CSS.",
      image: "/images/react.png",
    },
    {
      id: 3,
      name: "Python for Beginners",
      desc: "Start coding with Python and explore data analysis.",
      image: "/images/python.png",
    },
    {
      id: 4,
      name: "UI/UX Design Essentials",
      desc: "Design beautiful and user-friendly websites.",
      image: "/images/ui.ux.png",
    },
  ];

  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle bookmark click
  const handleBookmark = (course) => {
    toggleBookmark(course);
    setBookmarks(getBookmarks());
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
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

      {/* Hero Section */}
      <section className="pt-28 pb-20 bg-gradient-to-r from-blue-50 to-indigo-100 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 mb-6">
          “Learning never exhausts the mind.”
        </h1>
      </section>

      {/* Search */}
      <section className="text-center py-12 bg-white">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Find Your Perfect Course
        </h2>
        <div className="flex justify-center gap-3 max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Search
          </button>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section className="py-16 px-6 md:px-16 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
          Popular Courses
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transform hover:-translate-y-2 transition-all"
            >
              <div className="h-48 w-full overflow-hidden rounded-t-xl">
                <img
                  src={course.image}
                  alt={course.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-800">
                  {course.name}
                </h3>
                <p className="text-gray-600 text-sm mt-2">{course.desc}</p>
                <div className="mt-4 flex gap-2">
                  <button
                    className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    onClick={() => navigate(`/courses/${course.id}`)}
                  >
                    View Course
                  </button>
                  <button
                    className={`px-4 py-2 text-sm rounded-lg border ${bookmarks.find((b) => b.id === course.id) ? "bg-yellow-400" : "bg-white"}`}
                    onClick={() => handleBookmark(course)}
                  >
                    {bookmarks.find((b) => b.id === course.id) ? "★ Bookmarked" : "☆ Bookmark"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Licenses */}
      <section className="py-16 bg-white text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-10">
          Trusted by Learners from
        </h2>
        <div className="flex flex-wrap justify-center gap-10 items-center">
          {/* ...logos here... */}
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-300 py-10 text-center mt-10">
        <h3 className="text-lg font-semibold text-white mb-2">Education LMS</h3>
        <p className="text-sm text-gray-400 mb-4">
          Learn anything, anytime, anywhere.
        </p>
        <p className="text-xs text-gray-500">
          © 2025 Education LMS. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
};

export default Home;
