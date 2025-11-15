import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../Courses/Navbar";

const CourseDetail = () => {
  const navigate = useNavigate();
  const { courseId } = useParams();
  
  // Remove "educator-" prefix if present
  const actualCourseId = courseId?.startsWith("educator-") 
    ? courseId.replace("educator-", "") 
    : courseId;
  
  const [course, setCourse] = useState(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Load course data from localStorage
  useEffect(() => {
    const educatorCourses = JSON.parse(localStorage.getItem("courses") || "[]");
    const foundCourse = educatorCourses.find(c => c.id.toString() === actualCourseId);
    
    if (foundCourse) {
      setCourse({
        id: foundCourse.id,
        name: foundCourse.courseName,
        description: foundCourse.courseDescription,
        category: foundCourse.category,
        level: foundCourse.level,
        price: foundCourse.price,
        duration: foundCourse.duration,
        instructor: foundCourse.instructor,
        content: foundCourse.courseContent,
        image: "/images/web.png", // Placeholder
      });
      
      // Check if enrolled
      const enrolledCourses = JSON.parse(localStorage.getItem("enrolledCourses") || "[]");
      setIsEnrolled(enrolledCourses.some(c => c.id === foundCourse.id.toString()));
    }
    
    setLoading(false);
  }, [actualCourseId]);
  
  const handleEnroll = () => {
    if (!course) return;
    
    const courseIdStr = course.id.toString();
    const courseName = encodeURIComponent(course.name);
    const price = encodeURIComponent(`₹${course.price}`);
    const image = encodeURIComponent(course.image);
    const path = encodeURIComponent(`/learn/${courseIdStr}`);
    const description = encodeURIComponent(course.description || "");
    
    navigate(`/payment?courseId=${courseIdStr}&courseName=${courseName}&price=${price}&image=${image}&path=${path}&description=${description}`);
  };
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="pt-32 px-6 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading course details...</p>
        </div>
      </div>
    );
  }
  
  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="pt-32 px-6 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Course Not Found</h1>
          <button
            onClick={() => navigate("/courses")}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }
  
  // Parse course content into sections
  const contentLines = course.content ? course.content.split('\n').filter(line => line.trim()) : [];
  const sections = contentLines.map((line, index) => ({
    id: index + 1,
    title: line.replace(/^[•\-\*]\s*/, '').trim(),
    lectures: Math.floor(Math.random() * 5) + 3, // Random for demo
    duration: `${Math.floor(Math.random() * 2) + 1} hours`
  }));
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="pt-28 px-6 md:px-20 pb-20">
        {/* Course Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/courses")}
            className="mb-4 text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold transition hover:underline"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Courses
          </button>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {course.name}
          </h1>
          
          <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-6">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <span className="font-semibold">{course.category}</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>{course.level}</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>Instructor: {course.instructor}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Course Image */}
            <div className="bg-gradient-to-br from-indigo-400 to-purple-500 rounded-xl overflow-hidden h-64 flex items-center justify-center">
              <svg
                className="w-32 h-32 text-white opacity-50"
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

            {/* Course Description */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Course</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {course.description}
              </p>
            </div>

            {/* Course Content */}
            {sections.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Course Content</h2>
                <div className="space-y-4">
                  {sections.map((section) => (
                    <div
                      key={section.id}
                      className="p-4 border border-gray-200 rounded-lg hover:border-indigo-300 transition"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">{section.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">
                            {section.lectures} lectures • {section.duration}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 sticky top-32">
              {isEnrolled ? (
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Your Progress</h3>
                  <p className="text-gray-600 mb-4">You are enrolled in this course!</p>
                  <button
                    onClick={() => navigate(`/learn/${course.id}`)}
                    className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-semibold"
                  >
                    Continue Learning
                  </button>
                </div>
              ) : (
                <div>
                  <div className="mb-6">
                    <p className="text-3xl font-bold text-indigo-600 mb-2">₹{course.price}</p>
                    <p className="text-sm text-gray-600">One-time payment</p>
                  </div>
                  
                  <button
                    onClick={handleEnroll}
                    className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-semibold mb-4"
                  >
                    Enroll Now
                  </button>
                  
                  <div className="space-y-3 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Full lifetime access</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Certificate of completion</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Instructor support</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;

