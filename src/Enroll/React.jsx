import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Courses/Navbar";

const ReactCourse = () => {
  const navigate = useNavigate();
  
  // Course information
  const courseId = "react";
  const courseName = "Master React.js — Complete Guide (2024)";
  const coursePrice = "₹999";
  const courseImage = "/images/react.png";
  const coursePath = "/React";
  const courseDescription = "Master components, hooks, and state management. Build professional React applications.";
  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR */}
      <Navbar />

      <div className="pt-28 px-6 md:px-20 pb-20">

        {/* TITLE */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Master React.js — Complete Guide (2024)
        </h1>

        {/* SUBTITLE */}
        <p className="text-gray-600 text-lg mt-3 max-w-2xl">
          Learn React.js from scratch: Components, Hooks, State, Router, API Integration & build real-world apps.
        </p>

        {/* RATING */}
        <div className="flex items-center gap-4 mt-3">
          <p className="text-yellow-500 font-semibold text-lg">⭐ 4.8</p>
          <p className="text-gray-500">(340 ratings) • 75 students</p>
          <p className="text-gray-800">
            Course by <span className="text-blue-600">Andrew Clark</span>
          </p>
        </div>

        {/* GRID LAYOUT */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-2">

            <h2 className="text-2xl font-bold mb-4">Course Structure</h2>
            <p className="text-gray-600 mb-6">
              18 sections • 60 lectures • 29h total duration
            </p>

            <div className="space-y-6">

              {/* SECTION 1 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ React Basics — 8 lectures • 1.5 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• What is React?</li>
                  <li>• Create React App / Vite Setup</li>
                  <li>• Components & JSX Basics</li>
                  <li>• Props & Rendering UI</li>
                </ul>
              </div>

              {/* SECTION 2 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Hooks & State Management — 10 lectures • 3 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• useState</li>
                  <li>• useEffect</li>
                  <li>• useRef</li>
                  <li>• useReducer</li>
                  <li>• Custom Hooks</li>
                </ul>
              </div>

              {/* SECTION 3 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Routing & Navigation — 6 lectures • 1 hour
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• React Router Setup</li>
                  <li>• Pages & Navigation</li>
                  <li>• Dynamic Routing</li>
                  <li>• Protected Routes</li>
                </ul>
              </div>

              {/* SECTION 4 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ API Integration — 8 lectures • 2 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Fetch API / Axios</li>
                  <li>• Displaying Data</li>
                  <li>• Error Handling</li>
                  <li>• Handling Loading States</li>
                </ul>
              </div>

              {/* SECTION 5 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Final Project — 10 lectures • 3 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Full React App</li>
                  <li>• Routes + Components</li>
                  <li>• API Integration</li>
                  <li>• Deployment</li>
                </ul>
              </div>

            </div>

            {/* DESCRIPTION */}
            <h2 className="text-2xl font-bold mt-10 mb-4">Course Description</h2>
            <p className="text-gray-700 leading-relaxed">
              This React.js course is completely beginner-friendly and covers all modern React concepts. 
              You will learn components, hooks, routing, and real API integration. 
              By the end, you will build a full professional React application with clean UI and deployment.
            </p>
          </div>

          {/* RIGHT PRICE CARD */}
          <div className="bg-white shadow-xl rounded-2xl p-6 border h-fit">
            <img
              src="/images/react.png"
              alt="React Course"
              className="rounded-lg mb-4"
            />

            <p className="text-red-600 font-semibold">🔥 Limited Time Discount</p>

            <p className="text-3xl font-bold mt-2">₹999</p>
            <p className="text-gray-400 line-through">₹1,899</p>
            <p className="text-green-600 font-semibold">50% Off</p>

            <button
              onClick={() => navigate(`/payment?courseId=${courseId}&courseName=${encodeURIComponent(courseName)}&price=${encodeURIComponent(coursePrice)}&image=${encodeURIComponent(courseImage)}&path=${encodeURIComponent(coursePath)}&description=${encodeURIComponent(courseDescription)}`)}
              className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition hover:scale-105"
            >
              Enroll Now
            </button>

            {/* INCLUDED */}
            <h3 className="text-xl font-bold mt-6">What’s included?</h3>
            <ul className="text-gray-700 mt-2 space-y-2">
              <li>• Complete Source Code</li>
              <li>• Lifetime access</li>
              <li>• Quizzes + Assignments</li>
              <li>• Certificate of completion</li>
              <li>• Final full React project</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ReactCourse;