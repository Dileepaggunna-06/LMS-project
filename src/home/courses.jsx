import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Courses/Navbar";

function AddCourse() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("add-course");
  const [courses, setCourses] = useState([]);
  const [enrolledStudents, setEnrolledStudents] = useState([]);
  const [editingCourse, setEditingCourse] = useState(null);
  const [formData, setFormData] = useState({
    courseName: "",
    courseDescription: "",
    category: "",
    level: "",
    price: "",
    duration: "",
    instructor: "",
    thumbnail: null,
    courseContent: "",
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load courses and enrolled students from localStorage on component mount
  useEffect(() => {
    const savedCourses = JSON.parse(localStorage.getItem("courses")) || [];
    setCourses(savedCourses);
    
    // Load enrolled students
    const enrolledCourses = JSON.parse(localStorage.getItem("enrolledCourses") || "[]");
    setEnrolledStudents(enrolledCourses);
  }, []);

  // Calculate enrollment statistics
  const getCourseEnrollmentStats = (courseId) => {
    const enrolledCount = enrolledStudents.filter(
      (student) => student.id === courseId.toString()
    ).length;
    return enrolledCount;
  };

  const getCourseIncome = (courseId, coursePrice) => {
    // Calculate income from actual enrollment data (more accurate)
    const enrollments = enrolledStudents.filter(
      (student) => student.id === courseId.toString()
    );
    
    const totalIncome = enrollments.reduce((sum, enrollment) => {
      const amount = enrollment.priceNumeric || 
                    parseFloat((enrollment.price || "0").replace(/[₹,]/g, "")) || 
                    parseFloat(coursePrice || 0);
      return sum + amount;
    }, 0);
    
    // Fallback to calculation if no enrollment data
    if (totalIncome === 0 && coursePrice) {
      const enrolledCount = getCourseEnrollmentStats(courseId);
      return enrolledCount * parseFloat(coursePrice || 0);
    }
    
    return totalIncome;
  };

  // Calculate total statistics across all courses
  const getTotalStats = () => {
    let totalStudents = 0;
    let totalIncome = 0;

    courses.forEach((course) => {
      const enrolledCount = getCourseEnrollmentStats(course.id);
      totalStudents += enrolledCount;
      totalIncome += getCourseIncome(course.id, course.price);
    });

    return { totalStudents, totalIncome };
  };

  // Get all enrolled students with course details
  const getAllEnrolledStudents = () => {
    return enrolledStudents
      .map((enrollment, index) => {
        const course = courses.find((c) => c.id.toString() === enrollment.id);
        // Get student name from enrollment data (stored during payment)
        const studentName = enrollment.studentName || `Student ${index + 1}`;
        
        // Get amount earned (course price)
        const amountEarned = enrollment.priceNumeric || 
                           parseFloat((enrollment.price || "0").replace(/[₹,]/g, "")) || 
                           (course ? parseFloat(course.price || 0) : 0);
        
        return {
          id: `${enrollment.id}-${index}`,
          studentName: studentName,
          studentEmail: enrollment.studentEmail || "",
          courseName: course ? course.courseName : enrollment.name || "Unknown Course",
          enrollmentDate: enrollment.enrolledDate || new Date().toISOString(),
          courseId: enrollment.id,
          amountEarned: amountEarned,
        };
      })
      .filter((student) => {
        // Only show students enrolled in educator's courses
        return courses.some((c) => c.id.toString() === student.courseId);
      })
      .sort((a, b) => new Date(b.enrollmentDate) - new Date(a.enrollmentDate));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
      if (!validTypes.includes(file.type)) {
        setErrors((prev) => ({
          ...prev,
          thumbnail: "Please upload a valid image (JPG, PNG, WEBP)",
        }));
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          thumbnail: "Image size should be less than 5MB",
        }));
        return;
      }

      setFormData((prev) => ({
        ...prev,
        thumbnail: file,
      }));

      if (errors.thumbnail) {
        setErrors((prev) => ({ ...prev, thumbnail: "" }));
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.courseName.trim())
      newErrors.courseName = "Course name is required";

    if (!formData.courseDescription.trim())
      newErrors.courseDescription = "Course description is required";
    else if (formData.courseDescription.length < 20)
      newErrors.courseDescription =
        "Description should be at least 20 characters";

    if (!formData.category) newErrors.category = "Please select a category";

    if (!formData.level) newErrors.level = "Please select a level";

    if (!formData.price || parseFloat(formData.price) < 0)
      newErrors.price = "Please enter a valid price";

    if (!formData.duration.trim())
      newErrors.duration = "Course duration is required";

    if (!formData.instructor.trim())
      newErrors.instructor = "Instructor name is required";

    if (!formData.courseContent.trim())
      newErrors.courseContent = "Course content is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setFormData({
      courseName: "",
      courseDescription: "",
      category: "",
      level: "",
      price: "",
      duration: "",
      instructor: "",
      thumbnail: null,
      courseContent: "",
    });
    setErrors({});
    setEditingCourse(null);
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) fileInput.value = "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setIsSubmitting(true);

    const savedCourses = JSON.parse(localStorage.getItem("courses")) || [];

    if (editingCourse) {
      // Update existing course
      const updatedCourses = savedCourses.map((course) =>
        course.id === editingCourse.id
          ? {
              ...course,
              ...formData,
              thumbnailName: formData.thumbnail
                ? formData.thumbnail.name
                : course.thumbnailName,
              updatedAt: new Date().toISOString(),
            }
          : course
      );
      localStorage.setItem("courses", JSON.stringify(updatedCourses));
      setCourses(updatedCourses);
      setSuccessMessage("🎉 Course updated successfully!");
    } else {
      // Create new course
      const newCourse = {
        id: Date.now(),
        ...formData,
        thumbnailName: formData.thumbnail ? formData.thumbnail.name : null,
        createdAt: new Date().toISOString(),
      };

      savedCourses.push(newCourse);
      localStorage.setItem("courses", JSON.stringify(savedCourses));
      setCourses(savedCourses);
      setSuccessMessage("🎉 Course added successfully!");
    }

    resetForm();

    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessMessage("");
      // Switch to MY COURSES tab after successful submission
      setActiveTab("my-courses");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1500);
  };

  const handleCancel = () => {
    if (
      window.confirm("Are you sure you want to cancel? All data will be lost.")
    ) {
      resetForm();
    }
  };

  const handleEdit = (course) => {
    setEditingCourse(course);
    setFormData({
      courseName: course.courseName || "",
      courseDescription: course.courseDescription || "",
      category: course.category || "",
      level: course.level || "",
      price: course.price || "",
      duration: course.duration || "",
      instructor: course.instructor || "",
      thumbnail: null,
      courseContent: course.courseContent || "",
    });
    setActiveTab("add-course");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (courseId) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      const updatedCourses = courses.filter((course) => course.id !== courseId);
      localStorage.setItem("courses", JSON.stringify(updatedCourses));
      setCourses(updatedCourses);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 pt-20 pb-10">
      <Navbar />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block p-3 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl mb-4">
            <svg
              className="w-12 h-12 text-indigo-600"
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
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-3">
            Educator{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Dashboard
            </span>
          </h1>
          <p className="text-gray-600 text-lg">
            Manage your courses and share your knowledge
          </p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 mb-8 overflow-hidden">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => {
                setActiveTab("add-course");
                resetForm();
              }}
              className={`flex-1 px-6 py-4 font-bold text-lg transition-all duration-300 ${
                activeTab === "add-course"
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              ADD COURSE
            </button>
            <button
              onClick={() => {
                setActiveTab("my-courses");
                // Refresh enrolled students data when switching to this tab
                const enrolledCourses = JSON.parse(localStorage.getItem("enrolledCourses") || "[]");
                setEnrolledStudents(enrolledCourses);
              }}
              className={`flex-1 px-6 py-4 font-bold text-lg transition-all duration-300 ${
                activeTab === "my-courses"
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              MY COURSES
            </button>
            <button
              onClick={() => {
                setActiveTab("students-enrolled");
                // Refresh enrolled students data when switching to this tab
                const enrolledCourses = JSON.parse(localStorage.getItem("enrolledCourses") || "[]");
                setEnrolledStudents(enrolledCourses);
              }}
              className={`flex-1 px-6 py-4 font-bold text-lg transition-all duration-300 ${
                activeTab === "students-enrolled"
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              STUDENTS ENROLLED
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-8 md:p-12">
            {/* ADD COURSE Tab */}
            {activeTab === "add-course" && (
              <div className="animate-fadeIn">
                {/* Success Message */}
                {successMessage && (
                  <div className="mb-8 p-5 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-400 text-green-800 rounded-xl flex items-center gap-3 animate-pulse">
                    <svg
                      className="w-6 h-6 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span className="font-semibold">{successMessage}</span>
                  </div>
                )}

                {/* Form Header */}
                <div className="mb-8">
                  <h2 className="text-3xl font-black text-gray-900 mb-2">
                    {editingCourse ? "Edit Course" : "Create New Course"}
                  </h2>
                  <p className="text-gray-600">
                    {editingCourse
                      ? "Update your course information"
                      : "Fill in the details to create your course"}
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Course Name */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Course Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="courseName"
                      value={formData.courseName}
                      onChange={handleInputChange}
                      placeholder="e.g., Complete Web Development Bootcamp"
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all ${
                        errors.courseName ? "border-red-500" : "border-gray-200"
                      }`}
                    />
                    {errors.courseName && (
                      <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                        <span>⚠️</span> {errors.courseName}
                      </p>
                    )}
                  </div>

                  {/* Course Description */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Course Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="courseDescription"
                      value={formData.courseDescription}
                      onChange={handleInputChange}
                      rows="4"
                      placeholder="Describe what students will learn in this course..."
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-none ${
                        errors.courseDescription
                          ? "border-red-500"
                          : "border-gray-200"
                      }`}
                    />
                    <div className="flex justify-between items-center mt-2">
                      {errors.courseDescription ? (
                        <p className="text-sm text-red-600 flex items-center gap-1">
                          <span>⚠️</span> {errors.courseDescription}
                        </p>
                      ) : (
                        <p className="text-sm text-gray-500">
                          {formData.courseDescription.length} characters
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Category & Level */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Category <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-white ${
                          errors.category ? "border-red-500" : "border-gray-200"
                        }`}
                      >
                        <option value="">Select category</option>
                        <option value="Web Development">Web Development</option>
                        <option value="Mobile Development">Mobile Development</option>
                        <option value="Data Science">Data Science</option>
                        <option value="Machine Learning">Machine Learning</option>
                        <option value="UI/UX Design">UI/UX Design</option>
                        <option value="Digital Marketing">Digital Marketing</option>
                        <option value="Business">Business</option>
                        <option value="Photography">Photography</option>
                      </select>
                      {errors.category && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                          <span>⚠️</span> {errors.category}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Difficulty Level <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="level"
                        value={formData.level}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-white ${
                          errors.level ? "border-red-500" : "border-gray-200"
                        }`}
                      >
                        <option value="">Select level</option>
                        <option value="Beginner">🌱 Beginner</option>
                        <option value="Intermediate">📈 Intermediate</option>
                        <option value="Advanced">🚀 Advanced</option>
                        <option value="All Levels">🎯 All Levels</option>
                      </select>
                      {errors.level && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                          <span>⚠️</span> {errors.level}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Price & Duration */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Price (₹) <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">
                          ₹
                        </span>
                        <input
                          type="number"
                          name="price"
                          value={formData.price}
                          onChange={handleInputChange}
                          placeholder="999"
                          min="0"
                          step="0.01"
                          className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all ${
                            errors.price ? "border-red-500" : "border-gray-200"
                          }`}
                        />
                      </div>
                      {errors.price && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                          <span>⚠️</span> {errors.price}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Duration <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="duration"
                        value={formData.duration}
                        onChange={handleInputChange}
                        placeholder="e.g., 8 weeks, 40 hours"
                        className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all ${
                          errors.duration ? "border-red-500" : "border-gray-200"
                        }`}
                      />
                      {errors.duration && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                          <span>⚠️</span> {errors.duration}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Instructor */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Instructor Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="instructor"
                      value={formData.instructor}
                      onChange={handleInputChange}
                      placeholder="e.g., John Doe"
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all ${
                        errors.instructor ? "border-red-500" : "border-gray-200"
                      }`}
                    />
                    {errors.instructor && (
                      <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                        <span>⚠️</span> {errors.instructor}
                      </p>
                    )}
                  </div>

                  {/* Thumbnail Upload */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Course Thumbnail
                    </label>
                    <div
                      className={`border-2 border-dashed rounded-xl p-6 text-center transition-all ${
                        errors.thumbnail
                          ? "border-red-500 bg-red-50"
                          : "border-gray-300 hover:border-indigo-400 bg-gray-50"
                      }`}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                        id="thumbnail-upload"
                      />
                      <label
                        htmlFor="thumbnail-upload"
                        className="cursor-pointer flex flex-col items-center gap-3"
                      >
                        {formData.thumbnail ? (
                          <>
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                              <svg
                                className="w-10 h-10 text-green-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                            </div>
                            <p className="text-sm font-semibold text-gray-700">
                              {formData.thumbnail.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              Click to change image
                            </p>
                          </>
                        ) : (
                          <>
                            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center">
                              <svg
                                className="w-10 h-10 text-indigo-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                />
                              </svg>
                            </div>
                            <p className="text-sm font-semibold text-gray-700">
                              Upload course thumbnail
                            </p>
                            <p className="text-xs text-gray-500">
                              PNG, JPG, WEBP up to 5MB
                            </p>
                          </>
                        )}
                      </label>
                    </div>
                    {errors.thumbnail && (
                      <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                        <span>⚠️</span> {errors.thumbnail}
                      </p>
                    )}
                  </div>

                  {/* Course Content */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Course Content / Curriculum{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="courseContent"
                      value={formData.courseContent}
                      onChange={handleInputChange}
                      rows="6"
                      placeholder="List the topics covered in this course (one per line)&#10;• Introduction to HTML&#10;• CSS Fundamentals&#10;• JavaScript Basics&#10;• React Framework"
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-none font-mono text-sm ${
                        errors.courseContent ? "border-red-500" : "border-gray-200"
                      }`}
                    />
                    {errors.courseContent && (
                      <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                        <span>⚠️</span> {errors.courseContent}
                      </p>
                    )}
                  </div>

                  {/* Submit Buttons */}
                  <div className="flex gap-4 pt-6">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`flex-1 py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
                        isSubmitting
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl shadow-indigo-500/40 hover:shadow-2xl hover:shadow-indigo-500/50 hover:scale-105"
                      }`}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                              fill="none"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          {editingCourse ? "Updating..." : "Creating Course..."}
                        </span>
                      ) : (
                        editingCourse ? "Update Course" : "Create Course"
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleCancel}
                      className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-300 font-bold hover:scale-105"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* MY COURSES Tab */}
            {activeTab === "my-courses" && (
              <div className="animate-fadeIn">
                <div className="mb-6">
                  <h2 className="text-3xl font-black text-gray-900 mb-2">
                    My Courses
                  </h2>
                  <p className="text-gray-600">
                    Manage and edit your created courses
                  </p>
                </div>

                {/* Summary Statistics */}
                {courses.length > 0 && (() => {
                  const { totalStudents, totalIncome } = getTotalStats();
                  return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 font-medium">Total Students Enrolled</p>
                            <p className="text-2xl font-bold text-gray-900">{totalStudents}</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600 font-medium">Total Income Earned</p>
                            <p className="text-2xl font-bold text-gray-900">₹{totalIncome.toLocaleString('en-IN')}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {courses.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg
                        className="w-12 h-12 text-indigo-600"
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
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      No courses yet
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Click 'ADD COURSE' to create your first course!
                    </p>
                    <button
                      onClick={() => setActiveTab("add-course")}
                      className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:shadow-lg hover:scale-105 transition-all"
                    >
                      Add Your First Course
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses.map((course) => (
                      <div
                        key={course.id}
                        className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                      >
                        {/* Thumbnail */}
                        <div className="h-48 bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center">
                          {course.thumbnailName ? (
                            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                              <span className="text-gray-500 text-sm">
                                {course.thumbnailName}
                              </span>
                            </div>
                          ) : (
                            <svg
                              className="w-16 h-16 text-white opacity-50"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                              />
                            </svg>
                          )}
                        </div>

                        {/* Course Info */}
                        <div className="p-6">
                          <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                            {course.courseName}
                          </h3>
                          <div className="space-y-2 mb-4">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                                />
                              </svg>
                              <span>{course.category}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                              <span className="font-semibold text-indigo-600">
                                ₹{course.price}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M13 10V3L4 14h7v7l9-11h-7z"
                                />
                              </svg>
                              <span>{course.level}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                              <span>{course.duration}</span>
                            </div>
                            {/* Enrollment Count */}
                            <div className="flex items-center gap-2 text-sm font-semibold text-green-600 pt-2 border-t border-gray-200">
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                                />
                              </svg>
                              <span>Students Enrolled: {getCourseEnrollmentStats(course.id)}</span>
                            </div>
                            {/* Total Income */}
                            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600">
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                              <span>Total Income: ₹{getCourseIncome(course.id, course.price).toLocaleString('en-IN')}</span>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-2 pt-4 border-t border-gray-200">
                            <button
                              onClick={() => handleEdit(course)}
                              className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all font-semibold text-sm"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(course.id)}
                              className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all font-semibold text-sm"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* STUDENTS ENROLLED Tab */}
            {activeTab === "students-enrolled" && (
              <div className="animate-fadeIn">
                <div className="mb-6">
                  <h2 className="text-3xl font-black text-gray-900 mb-2">
                    Students Enrolled
                  </h2>
                  <p className="text-gray-600">
                    View all students enrolled in your courses
                  </p>
                </div>

                {(() => {
                  const allStudents = getAllEnrolledStudents();
                  return allStudents.length === 0 ? (
                    <div className="text-center py-16">
                      <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg
                          className="w-12 h-12 text-indigo-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        No enrollments yet
                      </h3>
                      <p className="text-gray-600">
                        Students will appear here once they enroll in your courses.
                      </p>
                    </div>
                  ) : (
                    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead className="bg-gradient-to-r from-indigo-50 to-purple-50">
                            <tr>
                              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">
                                Student Name
                              </th>
                              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">
                                Enrolled Course
                              </th>
                              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">
                                Enrollment Date
                              </th>
                              <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">
                                Amount Earned
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            {allStudents.map((student, index) => (
                              <tr
                                key={`${student.courseId}-${index}`}
                                className="hover:bg-gray-50 transition-colors"
                              >
                                <td className="px-6 py-4">
                                  <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                                      <span className="text-indigo-600 font-bold text-sm">
                                        {student.studentName.charAt(0).toUpperCase()}
                                      </span>
                                    </div>
                                    <div>
                                      <span className="font-medium text-gray-900 block">
                                        {student.studentName}
                                      </span>
                                      {student.studentEmail && (
                                        <span className="text-xs text-gray-500">
                                          {student.studentEmail}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4">
                                  <span className="text-gray-700 font-medium">{student.courseName}</span>
                                </td>
                                <td className="px-6 py-4">
                                  <span className="text-gray-600">
                                    {new Date(student.enrollmentDate).toLocaleDateString('en-IN', {
                                      year: 'numeric',
                                      month: 'long',
                                      day: 'numeric'
                                    })}
                                  </span>
                                </td>
                                <td className="px-6 py-4">
                                  <span className="font-bold text-green-600 text-lg">
                                    ₹{student.amountEarned.toLocaleString('en-IN')}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                        <div className="flex justify-between items-center">
                          <p className="text-sm text-gray-600">
                            Total Enrollments: <span className="font-bold text-gray-900">{allStudents.length}</span>
                          </p>
                          <p className="text-sm text-gray-600">
                            Total Amount Earned: <span className="font-bold text-green-600 text-lg">
                              ₹{allStudents.reduce((sum, student) => sum + student.amountEarned, 0).toLocaleString('en-IN')}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddCourse;
