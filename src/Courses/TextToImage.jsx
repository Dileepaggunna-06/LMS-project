import React from "react";

const TextToImage = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-28 px-6 md:px-20 pb-20">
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
          <h2 className="text-2xl font-bold mt-10 mb-4">Course Description</h2>
          <p className="text-gray-700 leading-relaxed">
            Learn how to build a complete SaaS application that generates AI
            images using text prompts. This course covers authentication,
            payments, backend API integration, database management, deployment,
            and real-world project structure.
          </p>
        </div>

        {/* RIGHT SIDE — PRICE CARD */}
        <div className="bg-white shadow-xl rounded-2xl p-6 h-fit border">
          <img
            src="/images/saas1.png"
            className="rounded-lg mb-4"
            alt="course"
          />

          <p className="text-red-600 font-semibold flex items-center gap-2">
            ⏳ 5 days left at this price!
          </p>

          <p className="text-3xl font-bold mt-2">₹899</p>
          <p className="line-through text-gray-400">₹1,699</p>
          <p className="text-green-600 font-semibold">50% Off</p>

          <button className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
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
  );
};

export default TextToImage;
