import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ContactIcon = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
    setIsOpen(false);
  };

  const handleFeedback = () => {
    window.open("https://forms.gle/yourfeedbackformlink", "_blank");
    setIsOpen(false);
  };

  return (
    <>
      {/* ⭐ Floating Contact Icon Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed right-6 bottom-6 z-50 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 hover:scale-110"
        aria-label="Contact Menu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
          />
        </svg>
      </button>

      {/* ⭐ Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* ⭐ SLIDE WHITE FULL HEIGHT MENU */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white z-50 shadow-2xl border-l border-gray-200 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b">
          <h2 className="text-2xl font-bold text-gray-800">Menu</h2>

          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* ⭐ Menu Items - FULL WHITE, CLEAN, SPACED */}
        <div className="p-6 flex flex-col space-y-6">
          {/* Profile */}
          <button
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-4 p-4 w-full bg-white border rounded-xl hover:bg-gray-100 transition"
          >
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xl">
              👤
            </div>
            <div>
              <p className="font-bold text-gray-900 text-lg">Profile</p>
              <p className="text-sm text-gray-500">View your details</p>
            </div>
          </button>

          {/* Feedback */}
          <button
            onClick={handleFeedback}
            className="flex items-center gap-4 p-4 w-full bg-white border rounded-xl hover:bg-gray-100 transition"
          >
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xl">
              📝
            </div>
            <div>
              <p className="font-bold text-gray-900 text-lg">Feedback</p>
              <p className="text-sm text-gray-500">Help us improve</p>
            </div>
          </button>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-4 p-4 w-full bg-white border rounded-xl hover:bg-red-50 transition"
          >
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-xl">
              🚪
            </div>
            <div>
              <p className="font-bold text-red-600 text-lg">Logout</p>
              <p className="text-sm text-gray-500">End session</p>
            </div>
          </button>
        </div>
      </div>
    </>
  );
};

export default ContactIcon;
