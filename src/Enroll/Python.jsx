import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Courses/Navbar";

const Python = () => {
  const navigate = useNavigate();
  
  // Course information
  const courseId = "python";
  const courseName = "Complete Python Bootcamp 2024";
  const coursePrice = "₹1,099";
  const courseImage = "/images/python.png";
  const coursePath = "/Python";
  const courseDescription = "Start coding with Python and build real apps. Master Python from basics to advanced.";
  return (
    <div className="min-h-screen bg-gray-50">
      {/* TOP NAVBAR */}
      <Navbar />

      {/* MAIN CONTENT */}
      <div className="pt-28 px-6 md:px-20 pb-20">
        
        {/* TITLE */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Complete Python Bootcamp 2024
        </h1>

        {/* SUBTITLE */}
        <p className="text-gray-600 text-lg mt-3 max-w-2xl">
          Learn Python from Zero to Hero — Basics, OOP, File Handling, Projects, APIs, and more.
        </p>

        {/* RATING + AUTHOR */}
        <div className="flex items-center gap-4 mt-3">
          <p className="text-yellow-500 font-semibold text-lg">⭐ 4.8</p>
          <p className="text-gray-500">(210 ratings) • 52 students</p>
          <p className="text-gray-800">
            Course by <span className="text-blue-600">Michael Brown</span>
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Course Structure</h2>
            <p className="text-gray-600 mb-6">
              20 sections • 70 lectures • 30h total duration
            </p>

            <div className="space-y-6">

              {/* SECTION 1 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Python Fundamentals — 10 lectures • 2 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Variables & Data Types</li>
                  <li>• Operators & Expressions</li>
                  <li>• Input/Output</li>
                  <li>• Basic Programs</li>
                </ul>
              </div>

              {/* SECTION 2 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Control Flow & Loops — 8 lectures • 1.5 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• If, Else, Elif</li>
                  <li>• For Loops</li>
                  <li>• While Loops</li>
                  <li>• Loop Patterns</li>
                </ul>
              </div>

              {/* SECTION 3 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Functions & Modules — 12 lectures • 2.5 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• User-defined Functions</li>
                  <li>• Default Parameters</li>
                  <li>• Lambda Functions</li>
                  <li>• Creating Modules</li>
                </ul>
              </div>

              {/* SECTION 4 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Object-Oriented Python — 10 lectures • 3 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Classes & Objects</li>
                  <li>• Inheritance</li>
                  <li>• Polymorphism</li>
                  <li>• Real OOP Project</li>
                </ul>
              </div>

              {/* SECTION 5 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Final Project — 6 lectures • 2 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Building Python CLI App</li>
                  <li>• Working with APIs</li>
                  <li>• Exporting Data</li>
                  <li>• Deployment</li>
                </ul>
              </div>

            </div>

            {/* DESCRIPTION */}
            <h2 className="text-2xl font-bold mt-10 mb-4">Course Description</h2>
            <p className="text-gray-700 leading-relaxed">
              Learn Python from scratch with hands-on coding. This course covers basics to advanced topics, 
              including OOP, file handling, APIs, and real-world projects. 
              Perfect for beginners, students, and software developers.
            </p>
          </div>

          {/* RIGHT PRICE CARD */}
          <div className="bg-white shadow-xl rounded-2xl p-6 h-fit border">
            <img src="/images/python.png" alt="Python Course" className="rounded-lg mb-4" />

            <p className="text-red-600 font-semibold flex items-center gap-2">
              ⏳ Limited Time Offer!
            </p>

            <p className="text-3xl font-bold mt-2">₹1,099</p>
            <p className="line-through text-gray-400">₹2,099</p>
            <p className="text-green-600 font-semibold">50% Off</p>

            <button
              onClick={() => navigate(`/payment?courseId=${courseId}&courseName=${encodeURIComponent(courseName)}&price=${encodeURIComponent(coursePrice)}&image=${encodeURIComponent(courseImage)}&path=${encodeURIComponent(coursePath)}&description=${encodeURIComponent(courseDescription)}`)}
              className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition hover:scale-105"
            >
              Enroll Now
            </button>

            {/* WHAT’S INCLUDED */}
            <h3 className="text-xl font-bold mt-6">What’s in the course?</h3>
            <ul className="text-gray-700 mt-2 space-y-2">
              <li>• Full lifetime access</li>
              <li>• Real world projects</li>
              <li>• Quizzes + Assignments</li>
              <li>• Certificate on completion</li>
              <li>• Project source files</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Python;