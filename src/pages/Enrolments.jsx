import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Helper function to get course progress
 */
const getCourseProgress = (courseId) => {
  const progressData = JSON.parse(localStorage.getItem(`courseProgress_${courseId}`) || "{}");
  const completedSections = progressData.completedSections || [];
  const totalSections = progressData.totalSections || 1;
  const progressPercentage = totalSections > 0 ? Math.round((completedSections.length / totalSections) * 100) : 0;
  return { completedSections, totalSections, progressPercentage };
};

/**
 * Enrolments Page Component
 * Displays all courses that the user has enrolled in
 */
function Enrolments() {
  const navigate = useNavigate();
  const { user } = useAuth();

  // Get enrolled courses from localStorage
  const enrolledCourses = JSON.parse(localStorage.getItem("enrolledCourses") || "[]");
  
  // Get progress for each course
  const coursesWithProgress = useMemo(() => {
    return enrolledCourses.map(course => {
      const progress = getCourseProgress(course.id);
      return { ...course, ...progress };
    });
  }, [enrolledCourses]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/home")}
            className="mb-4 text-indigo-600 hover:text-indigo-800 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
          <h1 className="text-4xl font-black text-gray-900 mb-2">My Enrolments</h1>
          <p className="text-gray-600">
            {user?.name ? `Welcome, ${user.name}!` : "Welcome!"} Here are all your enrolled courses.
          </p>
        </div>

        {/* Enrolled Courses List */}
        {enrolledCourses.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <svg
              className="w-24 h-24 text-gray-300 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <h2 className="text-2xl font-bold text-gray-700 mb-2">No Enrolments Yet</h2>
            <p className="text-gray-500 mb-6">You haven't enrolled in any courses yet.</p>
            <button
              onClick={() => navigate("/courses")}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Browse Courses
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coursesWithProgress.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-all"
              >
                {course.image && (
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={course.image}
                      alt={course.name}
                      className="w-full h-full object-cover"
                    />
                    {/* Progress Badge */}
                    <div className="absolute top-2 right-2 bg-white px-3 py-1 rounded-full shadow-md">
                      <span className="text-sm font-bold text-indigo-600">{course.progressPercentage}%</span>
                    </div>
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{course.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{course.description || "Course description"}</p>
                  
                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-gray-600">Progress</span>
                      <span className="text-xs font-semibold text-indigo-600">{course.progressPercentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${course.progressPercentage}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {course.completedSections?.length || 0} of {course.totalSections || 0} sections completed
                    </p>
                  </div>
                  
                  <button
                    onClick={() => navigate(`/learn/${course.id}`)}
                    className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                  >
                    Continue Learning
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Enrolments;

