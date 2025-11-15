import React, { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../Courses/Navbar";

/**
 * Course Learning Page
 * Shows all subtopics of a course with completion status
 */
function CourseLearning() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  // Get enrolled courses
  const enrolledCourses = JSON.parse(localStorage.getItem("enrolledCourses") || "[]");
  const course = enrolledCourses.find(c => c.id === courseId);

  // Course subtopics data structure
  const courseSubtopics = {
    "web-development": {
      name: "Complete Web Development Bootcamp 2024",
      sections: [
        {
          id: 1,
          title: "HTML & CSS Fundamentals",
          lectures: 8,
          duration: "2 hours",
          subtopics: [
            { id: "1-1", title: "Introduction to HTML", completed: false },
            { id: "1-2", title: "CSS Basics & Selectors", completed: false },
            { id: "1-3", title: "Flexbox & Grid Layout", completed: false },
            { id: "1-4", title: "Building Responsive Website", completed: false }
          ]
        },
        {
          id: 2,
          title: "JavaScript Essentials",
          lectures: 10,
          duration: "3 hours",
          subtopics: [
            { id: "2-1", title: "Variables, Functions, Loops", completed: false },
            { id: "2-2", title: "DOM Manipulation", completed: false },
            { id: "2-3", title: "Events Handling", completed: false },
            { id: "2-4", title: "ES6+ Features", completed: false },
            { id: "2-5", title: "Mini Project: To-Do App", completed: false }
          ]
        },
        {
          id: 3,
          title: "React.js Development",
          lectures: 12,
          duration: "4 hours",
          subtopics: [
            { id: "3-1", title: "React Components", completed: false },
            { id: "3-2", title: "Props & State", completed: false },
            { id: "3-3", title: "Hooks (useState, useEffect)", completed: false },
            { id: "3-4", title: "React Router", completed: false },
            { id: "3-5", title: "Build Full React App", completed: false }
          ]
        },
        {
          id: 4,
          title: "Final Project",
          lectures: 6,
          duration: "2 hours",
          subtopics: [
            { id: "4-1", title: "API Integration", completed: false },
            { id: "4-2", title: "Authentication (JWT)", completed: false },
            { id: "4-3", title: "UI/UX Improvements", completed: false },
            { id: "4-4", title: "Deployment (Vercel)", completed: false }
          ]
        }
      ]
    },
    "text-to-image": {
      name: "Build Text to Image SaaS App in React JS",
      sections: [
        {
          id: 1,
          title: "Project Introduction",
          lectures: 3,
          duration: "45 mins",
          subtopics: [
            { id: "1-1", title: "App Overview – Build Text-to-Image SaaS", completed: false },
            { id: "1-2", title: "Tech Stack – React, Node.js, MongoDB", completed: false },
            { id: "1-3", title: "Core Features – Auth, Image API, Stripe Integration", completed: false }
          ]
        },
        {
          id: 2,
          title: "Project Setup & Configuration",
          lectures: 4,
          duration: "45 mins",
          subtopics: [
            { id: "2-1", title: "Install Node.js + VS Code", completed: false },
            { id: "2-2", title: "Clone GitHub Repository", completed: false },
            { id: "2-3", title: "Install Dependencies", completed: false },
            { id: "2-4", title: "Setup Basic Files & Folders", completed: false }
          ]
        },
        {
          id: 3,
          title: "Project Features Development",
          lectures: 5,
          duration: "1 hour",
          subtopics: [
            { id: "3-1", title: "API Integration for Text → Image", completed: false },
            { id: "3-2", title: "User Dashboard + Image History", completed: false },
            { id: "3-3", title: "Stripe Payment Gateway", completed: false },
            { id: "3-4", title: "Deployment Setup", completed: false },
            { id: "3-5", title: "Final Testing", completed: false }
          ]
        }
      ]
    },
    "python": {
      name: "Complete Python Bootcamp 2024",
      sections: [
        {
          id: 1,
          title: "Python Fundamentals",
          lectures: 10,
          duration: "2 hours",
          subtopics: [
            { id: "1-1", title: "Variables & Data Types", completed: false },
            { id: "1-2", title: "Operators & Expressions", completed: false },
            { id: "1-3", title: "Input/Output", completed: false },
            { id: "1-4", title: "Basic Programs", completed: false }
          ]
        },
        {
          id: 2,
          title: "Control Flow & Loops",
          lectures: 8,
          duration: "1.5 hours",
          subtopics: [
            { id: "2-1", title: "If, Else, Elif", completed: false },
            { id: "2-2", title: "For Loops", completed: false },
            { id: "2-3", title: "While Loops", completed: false },
            { id: "2-4", title: "Loop Patterns", completed: false }
          ]
        },
        {
          id: 3,
          title: "Functions & Modules",
          lectures: 12,
          duration: "2.5 hours",
          subtopics: [
            { id: "3-1", title: "Function Definition & Calls", completed: false },
            { id: "3-2", title: "Parameters & Return Values", completed: false },
            { id: "3-3", title: "Modules & Packages", completed: false },
            { id: "3-4", title: "Built-in Functions", completed: false }
          ]
        }
      ]
    },
    "react": {
      name: "Master React.js — Complete Guide (2024)",
      sections: [
        {
          id: 1,
          title: "React Basics",
          lectures: 8,
          duration: "1.5 hours",
          subtopics: [
            { id: "1-1", title: "What is React?", completed: false },
            { id: "1-2", title: "Create React App / Vite Setup", completed: false },
            { id: "1-3", title: "Components & JSX Basics", completed: false },
            { id: "1-4", title: "Props & Rendering UI", completed: false }
          ]
        },
        {
          id: 2,
          title: "Hooks & State Management",
          lectures: 10,
          duration: "3 hours",
          subtopics: [
            { id: "2-1", title: "useState Hook", completed: false },
            { id: "2-2", title: "useEffect Hook", completed: false },
            { id: "2-3", title: "Custom Hooks", completed: false },
            { id: "2-4", title: "Context API", completed: false }
          ]
        }
      ]
    },
    "node": {
      name: "Complete Node.js & Express.js Course",
      sections: [
        {
          id: 1,
          title: "Node.js Basics",
          lectures: 8,
          duration: "1.5 hours",
          subtopics: [
            { id: "1-1", title: "What is Node.js?", completed: false },
            { id: "1-2", title: "Installing Node & NPM", completed: false },
            { id: "1-3", title: "Understanding Event Loop", completed: false },
            { id: "1-4", title: "Basic Node Programs", completed: false }
          ]
        },
        {
          id: 2,
          title: "Express.js",
          lectures: 10,
          duration: "3 hours",
          subtopics: [
            { id: "2-1", title: "What is Express?", completed: false },
            { id: "2-2", title: "Routes & Middleware", completed: false },
            { id: "2-3", title: "REST API Creation", completed: false },
            { id: "2-4", title: "Working with Routers", completed: false }
          ]
        }
      ]
    },
    "ui-ux": {
      name: "Complete UI/UX Design Masterclass",
      sections: [
        {
          id: 1,
          title: "Introduction to UI/UX",
          lectures: 6,
          duration: "1 hour",
          subtopics: [
            { id: "1-1", title: "What is UI/UX?", completed: false },
            { id: "1-2", title: "Design Thinking Process", completed: false },
            { id: "1-3", title: "UX Laws & Principles", completed: false },
            { id: "1-4", title: "UI vs UX differences", completed: false }
          ]
        },
        {
          id: 2,
          title: "Figma Mastery",
          lectures: 10,
          duration: "3 hours",
          subtopics: [
            { id: "2-1", title: "Figma Interface Overview", completed: false },
            { id: "2-2", title: "Design Tools & Techniques", completed: false },
            { id: "2-3", title: "Prototyping in Figma", completed: false },
            { id: "2-4", title: "Collaboration Features", completed: false }
          ]
        }
      ]
    }
  };

  const courseData = courseSubtopics[courseId] || courseSubtopics["web-development"];
  const [subtopics, setSubtopics] = useState(courseData.sections);

  // Load progress from localStorage
  useEffect(() => {
    const progressData = JSON.parse(localStorage.getItem(`courseProgress_${courseId}`) || "{}");
    const completedSubtopics = progressData.completedSubtopics || [];

    // Update subtopics with completion status
    const updatedSections = courseData.sections.map(section => ({
      ...section,
      subtopics: section.subtopics.map(subtopic => ({
        ...subtopic,
        completed: completedSubtopics.includes(subtopic.id)
      }))
    }));

    setSubtopics(updatedSections);

    // Initialize progress if not exists
    if (!progressData.totalSubtopics) {
      const totalSubtopics = courseData.sections.reduce((sum, section) => sum + section.subtopics.length, 0);
      localStorage.setItem(`courseProgress_${courseId}`, JSON.stringify({
        completedSubtopics: [],
        totalSubtopics: totalSubtopics,
        completedSections: [],
        totalSections: courseData.sections.length
      }));
    }
  }, [courseId, courseData]);

  // Toggle subtopic completion
  const toggleSubtopicComplete = (subtopicId) => {
    const progressData = JSON.parse(localStorage.getItem(`courseProgress_${courseId}`) || "{}");
    const completedSubtopics = progressData.completedSubtopics || [];

    const updatedCompleted = completedSubtopics.includes(subtopicId)
      ? completedSubtopics.filter(id => id !== subtopicId)
      : [...completedSubtopics, subtopicId];

    // Update section completion based on subtopics
    const updatedSections = subtopics.map(section => {
      const sectionSubtopics = section.subtopics.map(st => ({
        ...st,
        completed: updatedCompleted.includes(st.id)
      }));
      const allCompleted = sectionSubtopics.every(st => st.completed);
      
      return {
        ...section,
        subtopics: sectionSubtopics,
        isCompleted: allCompleted
      };
    });

    const completedSections = updatedSections
      .filter(section => section.isCompleted)
      .map(section => section.id);

    const totalSubtopics = courseData.sections.reduce((sum, section) => sum + section.subtopics.length, 0);

    const newProgress = {
      completedSubtopics: updatedCompleted,
      totalSubtopics: totalSubtopics,
      completedSections: completedSections,
      totalSections: courseData.sections.length
    };

    localStorage.setItem(`courseProgress_${courseId}`, JSON.stringify(newProgress));
    setSubtopics(updatedSections);
  };

  // Calculate progress
  const totalSubtopics = courseData.sections.reduce((sum, section) => sum + section.subtopics.length, 0);
  const completedSubtopics = subtopics.reduce((sum, section) => 
    sum + section.subtopics.filter(st => st.completed).length, 0
  );
  const progressPercentage = totalSubtopics > 0 
    ? Math.round((completedSubtopics / totalSubtopics) * 100) 
    : 0;

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="pt-32 px-6 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Course Not Found</h1>
          <Link
            to="/enrolments"
            className="inline-block px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Back to My Enrolments
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="pt-28 px-6 md:px-20 pb-20">
        {/* Header with Back Button */}
        <div className="mb-8">
          <Link
            to="/enrolments"
            className="mb-4 text-indigo-600 hover:text-indigo-800 flex items-center gap-2 font-semibold transition hover:underline"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to My Enrolments
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
            {courseData.name}
          </h1>
        </div>

        {/* Progress Overview */}
        <div className="mb-8 bg-white rounded-xl shadow-lg p-6 border border-indigo-200">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Your Progress</h2>
            <span className="text-3xl font-bold text-indigo-600">{progressPercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 mb-3">
            <div
              className="bg-gradient-to-r from-indigo-500 to-purple-600 h-4 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600">
            {completedSubtopics} of {totalSubtopics} subtopics completed
          </p>
        </div>

        {/* Course Sections with Subtopics */}
        <div className="space-y-6">
          {subtopics.map((section) => {
            const sectionCompletedCount = section.subtopics.filter(st => st.completed).length;
            const sectionProgress = section.subtopics.length > 0
              ? Math.round((sectionCompletedCount / section.subtopics.length) * 100)
              : 0;
            const allCompleted = section.subtopics.every(st => st.completed);

            return (
              <div
                key={section.id}
                className={`bg-white rounded-xl shadow-lg border-2 transition-all ${
                  allCompleted ? "border-green-500 bg-green-50" : "border-gray-200"
                }`}
              >
                {/* Section Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {allCompleted ? (
                        <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      ) : (
                        <div className="w-6 h-6 border-2 border-gray-300 rounded-full"></div>
                      )}
                      <h3 className="text-2xl font-bold text-gray-900">
                        {section.title}
                      </h3>
                    </div>
                    <span className="text-sm text-gray-600">
                      {section.lectures} lectures • {section.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          allCompleted ? "bg-green-500" : "bg-indigo-500"
                        }`}
                        style={{ width: `${sectionProgress}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-700">
                      {sectionCompletedCount}/{section.subtopics.length} completed
                    </span>
                  </div>
                </div>

                {/* Subtopics List */}
                <div className="p-6 space-y-3">
                  {section.subtopics.map((subtopic) => (
                    <div
                      key={subtopic.id}
                      onClick={() => toggleSubtopicComplete(subtopic.id)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md ${
                        subtopic.completed
                          ? "bg-green-50 border-green-300"
                          : "bg-gray-50 border-gray-200 hover:border-indigo-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {subtopic.completed ? (
                          <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        ) : (
                          <div className="w-5 h-5 border-2 border-gray-400 rounded flex-shrink-0"></div>
                        )}
                        <span className={`text-lg font-medium ${
                          subtopic.completed ? "text-green-800 line-through" : "text-gray-800"
                        }`}>
                          {subtopic.title}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default CourseLearning;

