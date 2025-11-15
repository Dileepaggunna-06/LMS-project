import React from "react";
import Navbar from "../Courses/Navbar";
import { useNavigate } from "react-router-dom";   // ⭐ IMPORTANT

const NodeCourse = () => {
  const navigate = useNavigate();
  
  // Course information
  const courseId = "node";
  const courseName = "Complete Node.js & Express.js Course";
  const coursePrice = "₹1,099";
  const courseImage = "/images/node.js.png";
  const coursePath = "/node";
  const courseDescription = "Backend development using Node & Express. Build powerful backend APIs and deploy to cloud.";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* TOP NAVBAR */}
      <Navbar />

      <div className="pt-28 px-6 md:px-20 pb-20">

        {/* TITLE */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Complete Node.js & Backend Bootcamp 2024
        </h1>

        {/* SUBTITLE */}
        <p className="text-gray-600 text-lg mt-3 max-w-2xl">
          Learn Backend Development with Node.js, Express.js, MongoDB, REST APIs,
          Authentication, JWT and Deployment.
        </p>

        {/* RATING + AUTHOR */}
        <div className="flex items-center gap-4 mt-3">
          <p className="text-yellow-500 font-semibold text-lg">⭐ 4.8</p>
          <p className="text-gray-500">(295 ratings) • 72 students</p>
          <p className="text-gray-800">
            Course by <span className="text-blue-600">James Miller</span>
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Course Structure</h2>
            <p className="text-gray-600 mb-6">
              20 sections • 70 lectures • 35h total duration
            </p>

            <div className="space-y-6">

              {/* SECTION 1 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Node.js Basics — 8 lectures • 1.5 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• What is Node.js?</li>
                  <li>• Installing Node & NPM</li>
                  <li>• Understanding Event Loop</li>
                  <li>• Basic Node Programs</li>
                </ul>
              </div>

              {/* SECTION 2 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Express.js — 10 lectures • 3 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• What is Express?</li>
                  <li>• Routes & Middleware</li>
                  <li>• REST API Creation</li>
                  <li>• Working with Routers</li>
                </ul>
              </div>

              {/* SECTION 3 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ MongoDB & Mongoose — 12 lectures • 4 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Connect to MongoDB</li>
                  <li>• Schemas & Models</li>
                  <li>• CRUD Operations</li>
                  <li>• Real Database Project</li>
                </ul>
              </div>

              {/* SECTION 4 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Authentication System — 10 lectures • 3 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• User Registration</li>
                  <li>• Login System</li>
                  <li>• JWT Tokens</li>
                  <li>• Protected Routes</li>
                </ul>
              </div>

              {/* SECTION 5 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Final Backend Project — 8 lectures • 3 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Complete API Design</li>
                  <li>• Authentication + CRUD</li>
                  <li>• Postman Testing</li>
                  <li>• Cloud Deployment</li>
                </ul>
              </div>
            </div>

            {/* DESCRIPTION */}
            <h2 className="text-2xl font-bold mt-10 mb-4">Course Description</h2>
            <p className="text-gray-700 leading-relaxed">
              Become a professional backend developer using Node.js.
              Build APIs, authentication systems, real databases with MongoDB,
              and deploy your backend apps to cloud platforms.
            </p>
          </div>

          {/* RIGHT PRICE CARD */}
          <div className="bg-white shadow-xl rounded-2xl p-6 border h-fit">
            <img
              src="/images/node.js.png"
              alt="Node Course"
              className="rounded-lg mb-4"
            />

            <p className="text-red-600 font-semibold">🔥 60% Discount</p>

            <p className="text-3xl font-bold mt-2">₹1,099</p>
            <p className="text-gray-400 line-through">₹2,499</p>
            <p className="text-green-600 font-semibold">60% Off</p>

            {/* ⭐ FIXED BUTTON */}
            <button
              onClick={() => navigate(`/payment?courseId=${courseId}&courseName=${encodeURIComponent(courseName)}&price=${encodeURIComponent(coursePrice)}&image=${encodeURIComponent(courseImage)}&path=${encodeURIComponent(coursePath)}&description=${encodeURIComponent(courseDescription)}`)}
              className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition hover:scale-105"
            >
              Enroll Now
            </button>

            {/* INCLUDED */}
            <h3 className="text-xl font-bold mt-6">What’s included?</h3>
            <ul className="text-gray-700 mt-2 space-y-2">
              <li>• Real Backend Projects</li>
              <li>• Source Code Files</li>
              <li>• Quizzes & Assignments</li>
              <li>• Lifetime Access</li>
              <li>• Certificate of Completion</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default NodeCourse;