import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Courses/Navbar";

const WebDevelopment = () => {
  const navigate = useNavigate();
  
  // Course information
  const courseId = "web-development";
  const courseName = "Complete Web Development Bootcamp 2024";
  const coursePrice = "₹999";
  const courseImage = "/images/backend.png";
  const coursePath = "/webdevelopment";
  const courseDescription = "Learn HTML, CSS, JavaScript, React.js and build real-world, industry-ready projects.";
  
  // Course sections
  const sections = [
    { id: 1, title: "HTML & CSS Fundamentals", lectures: 8, duration: "2 hours" },
    { id: 2, title: "JavaScript Essentials", lectures: 10, duration: "3 hours" },
    { id: 3, title: "React.js Development", lectures: 12, duration: "4 hours" },
    { id: 4, title: "Final Project", lectures: 6, duration: "2 hours" }
  ];
  
  // Check if user is enrolled
  const enrolledCourses = JSON.parse(localStorage.getItem("enrolledCourses") || "[]");
  const isEnrolled = enrolledCourses.some(course => course.id === courseId);
  
  // Progress state
  const [progress, setProgress] = useState({
    completedSections: [],
    totalSections: sections.length
  });
  
  // Load progress from localStorage
  useEffect(() => {
    if (isEnrolled) {
      const progressData = JSON.parse(localStorage.getItem(`courseProgress_${courseId}`) || "{}");
      setProgress({
        completedSections: progressData.completedSections || [],
        totalSections: sections.length
      });
      
      // Initialize progress if not exists
      if (!progressData.totalSections) {
        localStorage.setItem(`courseProgress_${courseId}`, JSON.stringify({
          completedSections: [],
          totalSections: sections.length
        }));
      }
    }
  }, [courseId, isEnrolled, sections.length]);
  
  // Toggle section completion
  const toggleSectionComplete = (sectionId) => {
    if (!isEnrolled) return;
    
    const updatedCompleted = progress.completedSections.includes(sectionId)
      ? progress.completedSections.filter(id => id !== sectionId)
      : [...progress.completedSections, sectionId];
    
    const newProgress = {
      completedSections: updatedCompleted,
      totalSections: sections.length
    };
    
    setProgress(newProgress);
    localStorage.setItem(`courseProgress_${courseId}`, JSON.stringify(newProgress));
  };
  
  const progressPercentage = progress.totalSections > 0 
    ? Math.round((progress.completedSections.length / progress.totalSections) * 100) 
    : 0;
  return (
    <div className="min-h-screen bg-gray-50">
      {/* TOP NAVBAR */}
      <Navbar />

      {/* MAIN CONTENT */}
      <div className="pt-28 px-6 md:px-20 pb-20">
        
        {/* Progress Bar - Only show if enrolled */}
        {isEnrolled && (
          <div className="mb-8 bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-semibold text-gray-900">Your Progress</h3>
              <span className="text-lg font-bold text-indigo-600">{progressPercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
              <div
                className="bg-gradient-to-r from-indigo-500 to-purple-600 h-4 rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600">
              {progress.completedSections.length} of {progress.totalSections} sections completed
            </p>
          </div>
        )}
        
        {/* TITLE */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Complete Web Development Bootcamp 2024
        </h1>

        {/* SUBTITLE */}
        <p className="text-gray-600 text-lg mt-3 max-w-2xl">
          Learn HTML, CSS, JavaScript, React.js and build real-world, industry-ready projects.
        </p>

        {/* RATING + AUTHOR */}
        <div className="flex items-center gap-4 mt-3">
          <p className="text-yellow-500 font-semibold text-lg">⭐ 4.7</p>
          <p className="text-gray-500">(340 ratings) • 65 students</p>
          <p className="text-gray-800">
            Course by <span className="text-blue-600">John Carter</span>
          </p>
        </div>

        {/* MAIN LAYOUT GRID */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-2">

            <h2 className="text-2xl font-bold mb-4">Course Structure</h2>
            <p className="text-gray-600 mb-6">
              18 sections • 62 lectures • 32h total duration
            </p>

            <div className="space-y-6">

              {/* SECTION 1 */}
              <div 
                className={`border rounded-xl p-5 bg-white transition-all cursor-pointer hover:shadow-lg ${
                  isEnrolled && progress.completedSections.includes(1)
                    ? "border-green-500 bg-green-50"
                    : "border-gray-300"
                }`}
                onClick={() => toggleSectionComplete(1)}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">
                    ▸ HTML & CSS Fundamentals — 8 lectures • 2 hours
                  </h3>
                  {isEnrolled && (
                    <div className="flex items-center gap-2">
                      {progress.completedSections.includes(1) ? (
                        <span className="text-green-600 font-bold">✓ Completed</span>
                      ) : (
                        <span className="text-gray-400 text-sm">Click to mark complete</span>
                      )}
                    </div>
                  )}
                </div>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Introduction to HTML</li>
                  <li>• CSS Basics & Selectors</li>
                  <li>• Flexbox & Grid Layout</li>
                  <li>• Building Responsive Website</li>
                </ul>
              </div>

              {/* SECTION 2 */}
              <div 
                className={`border rounded-xl p-5 bg-white transition-all cursor-pointer hover:shadow-lg ${
                  isEnrolled && progress.completedSections.includes(2)
                    ? "border-green-500 bg-green-50"
                    : "border-gray-300"
                }`}
                onClick={() => toggleSectionComplete(2)}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">
                    ▸ JavaScript Essentials — 10 lectures • 3 hours
                  </h3>
                  {isEnrolled && (
                    <div className="flex items-center gap-2">
                      {progress.completedSections.includes(2) ? (
                        <span className="text-green-600 font-bold">✓ Completed</span>
                      ) : (
                        <span className="text-gray-400 text-sm">Click to mark complete</span>
                      )}
                    </div>
                  )}
                </div>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Variables, Functions, Loops</li>
                  <li>• DOM Manipulation</li>
                  <li>• Events Handling</li>
                  <li>• ES6+ Features</li>
                  <li>• Mini Project: To-Do App</li>
                </ul>
              </div>

              {/* SECTION 3 */}
              <div 
                className={`border rounded-xl p-5 bg-white transition-all cursor-pointer hover:shadow-lg ${
                  isEnrolled && progress.completedSections.includes(3)
                    ? "border-green-500 bg-green-50"
                    : "border-gray-300"
                }`}
                onClick={() => toggleSectionComplete(3)}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">
                    ▸ React.js Development — 12 lectures • 4 hours
                  </h3>
                  {isEnrolled && (
                    <div className="flex items-center gap-2">
                      {progress.completedSections.includes(3) ? (
                        <span className="text-green-600 font-bold">✓ Completed</span>
                      ) : (
                        <span className="text-gray-400 text-sm">Click to mark complete</span>
                      )}
                    </div>
                  )}
                </div>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• React Components</li>
                  <li>• Props & State</li>
                  <li>• Hooks (useState, useEffect)</li>
                  <li>• React Router</li>
                  <li>• Build Full React App</li>
                </ul>
              </div>

              {/* SECTION 4 */}
              <div 
                className={`border rounded-xl p-5 bg-white transition-all cursor-pointer hover:shadow-lg ${
                  isEnrolled && progress.completedSections.includes(4)
                    ? "border-green-500 bg-green-50"
                    : "border-gray-300"
                }`}
                onClick={() => toggleSectionComplete(4)}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">
                    ▸ Final Project — 6 lectures • 2 hours
                  </h3>
                  {isEnrolled && (
                    <div className="flex items-center gap-2">
                      {progress.completedSections.includes(4) ? (
                        <span className="text-green-600 font-bold">✓ Completed</span>
                      ) : (
                        <span className="text-gray-400 text-sm">Click to mark complete</span>
                      )}
                    </div>
                  )}
                </div>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• API Integration</li>
                  <li>• Authentication (JWT)</li>
                  <li>• UI/UX Improvements</li>
                  <li>• Deployment (Vercel)</li>
                </ul>
              </div>

            </div>

            {/* DESCRIPTION */}
            <h2 className="text-2xl font-bold mt-10 mb-4">Course Description</h2>
            <p className="text-gray-700 leading-relaxed">
              This course teaches you everything needed to become a full-stack web developer. 
              You will learn HTML, CSS, JavaScript, React.js, APIs, authentication, and how to deploy your projects.
              The final project prepares you for real-world development workflows.
            </p>

          </div>

          {/* RIGHT SIDE - Progress Card (if enrolled) or Enroll Card (if not enrolled) */}
          {isEnrolled ? (
            /* PROGRESS CARD - For Enrolled Users */
            <div className="bg-white shadow-xl rounded-2xl p-6 h-fit border border-indigo-200">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Your Progress</h3>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl font-bold text-indigo-600">{progressPercentage}%</span>
                  <span className="text-sm text-gray-600">
                    {progress.completedSections.length}/{progress.totalSections} sections
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                  <div
                    className="bg-gradient-to-r from-indigo-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
              </div>

              {/* Course Topics/Sections Progress */}
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Course Topics</h4>
                
                {sections.map((section) => {
                  const isCompleted = progress.completedSections.includes(section.id);
                  return (
                    <div
                      key={section.id}
                      className={`p-3 rounded-lg border transition-all ${
                        isCompleted
                          ? "bg-green-50 border-green-300"
                          : "bg-gray-50 border-gray-200"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 flex-1">
                          {isCompleted ? (
                            <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <div className="w-5 h-5 border-2 border-gray-300 rounded-full flex-shrink-0"></div>
                          )}
                          <span className={`text-sm font-medium ${isCompleted ? "text-green-800" : "text-gray-700"}`}>
                            {section.title}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 ml-7">
                        {section.lectures} lectures • {section.duration}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Course Info */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="text-sm font-semibold text-gray-700 mb-2">What's included?</h4>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>✓ Full lifetime access</li>
                  <li>✓ Source code files</li>
                  <li>✓ Real-world projects</li>
                  <li>✓ Certificate of completion</li>
                </ul>
              </div>
            </div>
          ) : (
            /* ENROLL CARD - For Non-Enrolled Users */
            <div className="bg-white shadow-xl rounded-2xl p-6 h-fit border">
              <img src="/images/backend.png" alt="React Course" className="rounded-lg mb-4" />

              <p className="text-red-600 font-semibold flex items-center gap-2">
                ⏳ Limited Time Offer!
              </p>

              <p className="text-3xl font-bold mt-2">₹999</p>
              <p className="line-through text-gray-400">₹2,499</p>
              <p className="text-green-600 font-semibold">60% Off</p>

              <button
                onClick={() => navigate(`/payment?courseId=${courseId}&courseName=${encodeURIComponent(courseName)}&price=${encodeURIComponent(coursePrice)}&image=${encodeURIComponent(courseImage)}&path=${encodeURIComponent(coursePath)}&description=${encodeURIComponent(courseDescription)}`)}
                className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition hover:scale-105"
              >
                Enroll Now
              </button>

              {/* WHAT'S INCLUDED */}
              <h3 className="text-xl font-bold mt-6">What's in the course?</h3>
              <ul className="text-gray-700 mt-2 space-y-2">
                <li>• Full lifetime access</li>
                <li>• Source code files</li>
                <li>• Real-world projects</li>
                <li>• Certificate of completion</li>
                <li>• Assignments + Quizzes</li>
              </ul>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default WebDevelopment;