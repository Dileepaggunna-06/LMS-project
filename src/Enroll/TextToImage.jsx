import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const TextToImage = () => {
  const navigate = useNavigate();
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  
  // Course information
  const courseId = "text-to-image";
  const courseName = "Build Text to Image SaaS App in React JS";
  const coursePrice = "₹899";
  const courseImage = "/images/sasa.png";
  const coursePath = "/courses/saas-text";
  const courseDescription = "Build AI text-to-image SaaS using React + API. Create stunning images from text prompts.";

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileDropdownOpen && !event.target.closest('.profile-dropdown-container')) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [profileDropdownOpen]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ⭐ NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-xl shadow-xl transition-all duration-500">
        <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
          {/* EduVision Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => navigate("/home")}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all group-hover:scale-105">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent leading-tight">
                Edu
              </span>
              <span className="text-2xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent leading-tight -mt-1">
                Vision
              </span>
            </div>
          </div>

          {/* Spacer */}
          <div className="flex-1"></div>

          {/* Buttons */}
          <div className="flex gap-3">
            {isAuthenticated && user ? (
              <>
                {/* Profile Dropdown Container */}
                <div className="relative profile-dropdown-container">
                  <button
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className="flex items-center gap-3 px-4 py-2 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-all cursor-pointer"
                  >
                    <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">
                      {user.name?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-600">{user.email}</p>
                    </div>
                    <svg
                      className={`w-4 h-4 text-gray-600 transition-transform ${profileDropdownOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {profileDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 animate-fadeIn">
                      <div className="px-4 py-3 border-b border-gray-200">
                        <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-600 truncate">{user.email}</p>
                      </div>
                      <div className="py-1">
                        <button
                          onClick={() => {
                            navigate("/enrolments");
                            setProfileDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-3 text-gray-700 hover:bg-indigo-50 transition-colors flex items-center gap-3 group"
                        >
                          <svg className="w-5 h-5 text-gray-500 group-hover:text-indigo-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span className="font-medium group-hover:text-indigo-600 transition-colors">MY ENROLMENTS</span>
                        </button>
                        <button
                          onClick={() => {
                            navigate("/educator-dashboard");
                            setProfileDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-3 text-gray-700 hover:bg-indigo-50 transition-colors flex items-center gap-3 group"
                        >
                          <svg className="w-5 h-5 text-gray-500 group-hover:text-indigo-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                          <span className="font-medium group-hover:text-indigo-600 transition-colors">EDUCATOR'S DASHBOARD</span>
                        </button>
                      </div>
                      <div className="border-t border-gray-200 my-1"></div>
                      <button
                        onClick={() => {
                          logout();
                          navigate("/");
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 transition-colors flex items-center gap-3 group"
                      >
                        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        <span className="font-medium">Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate("/")}
                  className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate("/signup")}
                  className="px-6 py-2.5 border-2 border-indigo-600 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-600 hover:text-white hover:shadow-md transition-all"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ⭐ MAIN PAGE CONTENT */}
      <div className="pt-28 px-6 md:px-20 pb-20">
        {/* Title + Info */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Build Text to Image SaaS App in React JS
        </h1>

        <p className="text-gray-600 text-lg mt-3 max-w-2xl">
          Master MERN Stack by building a Full Stack AI Text to Image SaaS App
          using React.js, MongoDB, Node.js, Express.js and Stripe Payment.
        </p>

        {/* Rating + Author */}
        <div className="flex items-center gap-4 mt-3">
          <p className="text-yellow-500 font-semibold text-lg">⭐ 4.5</p>
          <p className="text-gray-500">(122 ratings) • 21 students</p>
          <p className="text-gray-800">
            Course by <span className="text-blue-600">Richard James</span>
          </p>
        </div>

        {/* Main Layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* LEFT SIDE — COURSE STRUCTURE */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Course Structure</h2>
            <p className="text-gray-600 mb-6">
              22 sections • 54 lectures • 27h 25m total duration
            </p>

            {/* Section Block */}
            <div className="space-y-6">
              {/* SECTION 1 */}
              <div className="border border-gray-300 rounded-xl p-5">
                <h3 className="text-xl font-semibold">
                  ▸ Project Introduction — 3 lectures • 45 mins
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• App Overview – Build Text-to-Image SaaS (10 mins)</li>
                  <li>• Tech Stack – React, Node.js, MongoDB (15 mins)</li>
                  <li>
                    • Core Features – Auth, Image API, Stripe Integration (20
                    mins)
                  </li>
                </ul>
              </div>

              {/* SECTION 2 */}
              <div className="border border-gray-300 rounded-xl p-5">
                <h3 className="text-xl font-semibold">
                  ▸ Project Setup & Configuration — 4 lectures • 45 mins
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Install Node.js + VS Code (10 mins)</li>
                  <li>• Clone GitHub Repository (10 mins)</li>
                  <li>• Install Dependencies (10 mins)</li>
                  <li>• Setup Basic Files & Folders (15 mins)</li>
                </ul>
              </div>

              {/* SECTION 3 */}
              <div className="border border-gray-300 rounded-xl p-5">
                <h3 className="text-xl font-semibold">
                  ▸ Project Features Development — 5 lectures • 1 hour
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• API Integration for Text → Image</li>
                  <li>• User Dashboard + Image History</li>
                  <li>• Stripe Payment Gateway</li>
                  <li>• Deployment Setup</li>
                  <li>• Final Testing</li>
                </ul>
              </div>
            </div>

            {/* Course Description */}
            <h2 className="text-2xl font-bold mt-10 mb-4">
              Course Description
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Learn how to build a complete SaaS application that generates AI
              images using text prompts. This course covers authentication,
              payments, backend API integration, database management,
              deployment, and real-world project structure.
            </p>
          </div>

          {/* RIGHT SIDE — PRICE CARD */}
          <div className="bg-white shadow-xl rounded-2xl p-6 h-fit border">
            <img
              src="/images/react.png"
              className="rounded-lg mb-4"
              alt="course"
            />

            <p className="text-red-600 font-semibold flex items-center gap-2">
              ⏳ 5 days left at this price!
            </p>

            <p className="text-3xl font-bold mt-2">₹899</p>
            <p className="line-through text-gray-400">₹1,699</p>
            <p className="text-green-600 font-semibold">50% Off</p>

            <button
              onClick={() => navigate(`/payment?courseId=${courseId}&courseName=${encodeURIComponent(courseName)}&price=${encodeURIComponent(coursePrice)}&image=${encodeURIComponent(courseImage)}&path=${encodeURIComponent(coursePath)}&description=${encodeURIComponent(courseDescription)}`)}
              className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition hover:scale-105"
            >
              Enroll Now
            </button>

            {/* What's included */}
            <h3 className="text-xl font-bold mt-6">What's in the course?</h3>
            <ul className="text-gray-700 mt-2 space-y-2">
              <li>• Lifetime access with free updates</li>
              <li>• Step-by-step project guidance</li>
              <li>• Resources & source code included</li>
              <li>• Certificate of completion</li>
              <li>• Quizzes to test your knowledge</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextToImage;
