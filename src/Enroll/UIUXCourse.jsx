import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Courses/Navbar";

const UIUXCourse = () => {
  const navigate = useNavigate();
  
  // Course information
  const courseId = "ui-ux";
  const courseName = "Complete UI/UX Design Masterclass";
  const coursePrice = "₹1,149";
  const courseImage = "/images/ui.ux.png";
  const coursePath = "/uiux";
  const courseDescription = "Learn design thinking and modern UI practices. Master Figma, prototypes, and wireframes.";
  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR */}
      <Navbar />

      <div className="pt-28 px-6 md:px-20 pb-20">

        {/* TITLE */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          UI/UX Design – Complete Professional Course (2024)
        </h1>

        {/* SUBTITLE */}
        <p className="text-gray-600 text-lg mt-3 max-w-2xl">
          Learn modern UI/UX design, wireframing, prototyping, Figma tools, and design thinking methodology.
        </p>

        {/* RATING + AUTHOR */}
        <div className="flex items-center gap-4 mt-3">
          <p className="text-yellow-500 font-semibold text-lg">⭐ 4.9</p>
          <p className="text-gray-500">(410 ratings) • 83 students</p>
          <p className="text-gray-800">
            Course by <span className="text-blue-600">Sarah Johnson</span>
          </p>
        </div>

        {/* GRID LAYOUT */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* LEFT SIDE CONTENT */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Course Structure</h2>
            <p className="text-gray-600 mb-6">
              15 sections • 55 lectures • 22h total duration
            </p>

            <div className="space-y-6">

              {/* SECTION 1 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Introduction to UI/UX — 6 lectures • 1 hour
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• What is UI/UX?</li>
                  <li>• Design Thinking Process</li>
                  <li>• UX Laws & Principles</li>
                  <li>• UI vs UX differences</li>
                </ul>
              </div>

              {/* SECTION 2 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Figma Mastery — 10 lectures • 3 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Frames, Layers, Grids</li>
                  <li>• Auto Layout</li>
                  <li>• Components & Variants</li>
                  <li>• Figma Pro Tips</li>
                </ul>
              </div>

              {/* SECTION 3 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Wireframing & Prototyping — 12 lectures • 3.5 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Low-fidelity Wireframes</li>
                  <li>• High-fidelity Designs</li>
                  <li>• Interactive Prototypes</li>
                  <li>• User Flows</li>
                </ul>
              </div>

              {/* SECTION 4 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ UI Design Essentials — 12 lectures • 4 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Typography System</li>
                  <li>• Color Theory</li>
                  <li>• Components Design</li>
                  <li>• Layout & Spacing</li>
                </ul>
              </div>

              {/* SECTION 5 */}
              <div className="border border-gray-300 rounded-xl p-5 bg-white">
                <h3 className="text-xl font-semibold">
                  ▸ Final Portfolio Project — 8 lectures • 2 hours
                </h3>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Full App UI Design</li>
                  <li>• Interactive Prototype</li>
                  <li>• Portfolio Presentation</li>
                  <li>• Uploading to Behance/Dribbble</li>
                </ul>
              </div>

            </div>

            {/* DESCRIPTION */}
            <h2 className="text-2xl font-bold mt-10 mb-4">Course Description</h2>
            <p className="text-gray-700 leading-relaxed">
              This UI/UX course teaches you everything needed to design beautiful, modern, and user-friendly interfaces.
              You will master Figma, prototypes, wireframes, and build full portfolio projects that help you stand out in the industry.
            </p>
          </div>

          {/* RIGHT PRICE CARD */}
          <div className="bg-white shadow-xl rounded-2xl p-6 border h-fit">
            <img
              src="/images/ui.ux.png"
              alt="UIUX Course"
              className="rounded-lg mb-4"
            />

            <p className="text-red-600 font-semibold">🔥 55% Discount</p>

            <p className="text-3xl font-bold mt-2">₹1,149</p>
            <p className="text-gray-400 line-through">₹2,499</p>
            <p className="text-green-600 font-semibold">55% Off</p>

            <button
              onClick={() => navigate(`/payment?courseId=${courseId}&courseName=${encodeURIComponent(courseName)}&price=${encodeURIComponent(coursePrice)}&image=${encodeURIComponent(courseImage)}&path=${encodeURIComponent(coursePath)}&description=${encodeURIComponent(courseDescription)}`)}
              className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition hover:scale-105"
            >
              Enroll Now
            </button>

            
            <h3 className="text-xl font-bold mt-6">What’s included?</h3>
            <ul className="text-gray-700 mt-2 space-y-2">
              <li>• Portfolio Projects</li>
              <li>• Source Design Files</li>
              <li>• Figma Resources</li>
              <li>• Lifetime Access</li>
              <li>• Certificate of Completion</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default UIUXCourse;