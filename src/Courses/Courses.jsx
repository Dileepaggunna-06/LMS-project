import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ContactIcon from "../home/contact/ContactIcon";
import Navbar from "../Courses/Navbar"; // ⭐ FIXED IMPORT

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [allCourses, setAllCourses] = useState([]);

  // ⭐ 15 HARDCODED COURSES
  const defaultCourses = [
    {
      id: 1,
      name: "Web Development",
      image: "/images/web.png",
      desc: "Learn to build responsive modern websites.",
      rating: 4.5,
      price: "₹999",
      path: "/webdevelopment",
    },
    {
      id: 2,
      name: "React.js",
      image: "/images/react.png",
      desc: "Master components, hooks, and state management.",
      rating: 4.6,
      price: "₹999",
      path: "/React",
    },
    {
      id: 3,
      name: "Python",
      image: "/images/python.png",
      desc: "Start coding with Python and build real apps.",
      rating: 4.7,
      price: "₹899",
      path: "/Python",
    },
    {
      id: 4,
      name: "Frontend",
      image: "/images/front.png",
      desc: "HTML, CSS, JavaScript and UI design.",
      rating: 4.4,
      price: "₹999",
      path: "/webdevelopment",
    },
    {
      id: 5,
      name: "Backend",
      image: "/images/backend.png",
      desc: "Build powerful backend APIs using Node.js.",
      rating: 4.5,
      price: "₹1,049",
      path: "/courses/backend",
    },
    {
      id: 6,
      name: "JavaScript",
      image: "/images/js.png",
      desc: "Full JavaScript from basics to advanced.",
      rating: 4.3,
      price: "₹799",
      path: "/courses/javascript",
    },
    {
      id: 7,
      name: "Node.js",
      image: "/images/node.js.png",
      desc: "Backend development using Node & Express.",
      rating: 4.6,
      price: "₹1,099",
      path: "/node",
    },
    {
      id: 8,
      name: "UI/UX Design",
      image: "/images/ui.ux.png",
      desc: "Learn design thinking and modern UI practices.",
      rating: 4.2,
      price: "₹699",
      path: "/uiux",
    },
    {
      id: 9,
      name: "Full Stack",
      image: "/images/web.png",
      desc: "Become a complete full-stack web developer.",
      rating: 4.8,
      price: "₹1,249",
      path: "/webdevelopment",
    },

    {
      id: 10,
      name: "Java Programming",
      image: "/images/java.png",
      desc: "Learn OOP, Java apps, and industry use-cases.",
      rating: 4.5,
      price: "₹799",
      path: "/courses/java",
    },
    {
      id: 11,
      name: "Artificial Intelligence (AI)",
      image: "/images/ai.png",
      desc: "Understand AI models and smart automation.",
      rating: 4.7,
      price: "₹1,149",
      path: "/courses/ai",
    },
    {
      id: 12,
      name: "Machine Learning",
      image: "/images/ml.png",
      desc: "ML algorithms, datasets, and predictions.",
      rating: 4.8,
      price: "₹1,349",
      path: "/courses/ml",
    },

    {
      id: 13,
      name: "Text to Image SaaS App",
      image: "/images/sasa.png",
      desc: "Build AI text-to-image SaaS using React + API.",
      rating: 4.9,
      price: "₹899",
      path: "/courses/saas-text",
    },
    {
      id: 14,
      name: "E-Commerce Full App",
      image: "/images/ecomer.png",
      desc: "Create full online store with cart + checkout.",
      rating: 4.7,
      price: "₹1,149",
      path: "/courses/ecommerce",
    },
    {
      id: 15,
      name: "AI Background Removal App",
      image: "/images/aibg.png",
      desc: "Build AI tool that removes background instantly.",
      rating: 4.8,
      price: "₹999",
      path: "/courses/bgremove",
    },
  ];

  // Load educator-created courses from localStorage
  useEffect(() => {
    const loadCourses = () => {
      const educatorCourses = JSON.parse(localStorage.getItem("courses")) || [];
      
      // Transform educator courses to match the course structure
      const transformedEducatorCourses = educatorCourses.map((course) => ({
        id: `educator-${course.id}`, // Prefix to avoid conflicts
        name: course.courseName,
        image: "/images/web.png", // Default placeholder image (since we can't store actual files)
        desc: course.courseDescription || "Learn from expert instructors.",
        rating: 4.5, // Default rating
        price: `₹${course.price}`,
        path: null, // No dedicated page, will enroll directly
        isEducatorCourse: true, // Flag to identify educator courses
        courseData: course, // Store full course data for enrollment
      }));

      // Merge default courses with educator courses
      setAllCourses([...defaultCourses, ...transformedEducatorCourses]);
    };

    loadCourses();

    // Listen for storage changes to update courses when new ones are added (cross-tab)
    const handleStorageChange = () => {
      loadCourses();
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);


  const filteredCourses = allCourses.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="pt-32 px-10">
        <div className="max-w-xl mx-auto mb-10">
          <input
            type="text"
            placeholder="Search courses..."
            className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Explore Our Courses
        </h1>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl shadow-xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
            >
              <div className="h-56 overflow-hidden bg-gradient-to-br from-indigo-400 to-purple-500">
                {course.image && course.image !== "/images/web.png" ? (
                  <img
                    src={course.image}
                    alt={course.name}
                    className="w-full h-full object-cover hover:scale-110 transition-all duration-700"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <svg
                      className="w-20 h-20 text-white opacity-50"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                      />
                    </svg>
                  </div>
                )}
              </div>

              <div className="p-5">
                <h2 className="text-xl font-bold text-gray-900">
                  {course.name}
                </h2>

                <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                  {course.desc}
                </p>

                <div className="flex items-center justify-between mt-3">
                  <p className="text-yellow-500 font-semibold">
                    ⭐ {course.rating}{" "}
                    <span className="text-gray-500">/ 5.0</span>
                  </p>
                  {course.isEducatorCourse && (
                    <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full font-semibold">
                      New
                    </span>
                  )}
                </div>

                <p className="mt-2 text-blue-600 font-bold">{course.price}</p>

                <Link
                  to={course.isEducatorCourse ? `/course/educator-${course.courseData.id}` : course.path}
                  className="mt-4 block text-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ContactIcon />
    </div>
  );
};

export default Courses;
