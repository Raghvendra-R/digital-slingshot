import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const DisplayPage = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    name: "",
    text: "",
    image: ""
  });
  const [selectedColor, setSelectedColor] = useState("blue");

  const colorOptions = [
    { name: "blue", value: "from-blue-400 to-blue-600", bg: "bg-blue-500" },
    { name: "purple", value: "from-purple-400 to-purple-600", bg: "bg-purple-500" },
    { name: "pink", value: "from-pink-400 to-pink-600", bg: "bg-pink-500" },
    { name: "green", value: "from-green-400 to-green-600", bg: "bg-green-500" },
    { name: "orange", value: "from-orange-400 to-orange-600", bg: "bg-orange-500" },
    { name: "red", value: "from-red-400 to-red-600", bg: "bg-red-500" },
    { name: "yellow", value: "from-yellow-400 to-yellow-600", bg: "bg-yellow-500" },
    { name: "indigo", value: "from-indigo-400 to-indigo-600", bg: "bg-indigo-500" },
  ];

  useEffect(() => {
    const name = localStorage.getItem("userName");
    const text = localStorage.getItem("userText");
    const image = localStorage.getItem("capturedImage");

    if (!name || !image) {
      navigate("/");
      return;
    }

    setUserData({
      name: name || "",
      text: text || "",
      image: image || ""
    });
  }, [navigate]);

  const handleStartOver = () => {
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userGender");
    localStorage.removeItem("userText");
    localStorage.removeItem("capturedImage");
    navigate("/");
  };

  const handleTakeNewPhoto = () => {
    localStorage.removeItem("capturedImage");
    navigate("/capture");
  };

  const currentColorGradient =
    colorOptions.find((color) => color.name === selectedColor)?.value ||
    "from-blue-400 to-blue-600";

  if (!userData.name) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
            Profile Complete!
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Here's your information and captured image
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
          <div className="bg-gray-50 rounded-lg p-4 sm:p-6">
            {/* User Image with Dots */}
            <div className="flex justify-center mb-0">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
                <div className="absolute inset-0 z-0">
                  {/* Large Dot Ring */}
                  {[...Array(24)].map((_, index) => {
                    const angle = index * 15 * (Math.PI / 180);
                    const radius = 120;
                    const x = Math.cos(angle) * radius;
                    const y = Math.sin(angle) * radius;

                    return (
                      <div
                        key={`large-${index}`}
                        className={`absolute w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 rounded-full bg-gradient-to-r ${currentColorGradient} shadow-lg`}
                        style={{
                          left: "50%",
                          top: "50%",
                          transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                        }}
                      />
                    );
                  })}

                  {/* Small Dot Ring */}
                  {[...Array(36)].map((_, index) => {
                    const angle = index * 10 * (Math.PI / 180);
                    const radius = 90;
                    const x = Math.cos(angle) * radius;
                    const y = Math.sin(angle) * radius;

                    return (
                      <div
                        key={`small-${index}`}
                        className={`absolute w-2 h-2 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 rounded-full bg-gradient-to-r ${currentColorGradient} shadow-md`}
                        style={{
                          left: "50%",
                          top: "50%",
                          transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                        }}
                      />
                    );
                  })}
                </div>

                {/* User Image */}
                <img
                  src={userData.image}
                  alt="Captured"
                  className="mb-6  absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 
                  w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 object-cover rounded-full shadow-xl border-4 border-white"
                />
              </div>
            </div>

            {/* Name + Message card */}
            <div className=" mt-2 text-center mt-2 mb-1">
              <div
                className={`inline-block px-4 py-3 rounded-xl text-white shadow-md bg-gradient-to-r ${currentColorGradient}`}
              >
                <p className="text-lg sm:text-xl font-semibold">{userData.name}</p>
                {userData.text && (
                  <p className="text-sm sm:text-base opacity-90">{userData.text}</p>
                )}
              </div>
            </div>

            {/* Color Selection */}
            <div className="flex justify-center mb-4 mt-2">
              <div className="flex gap-2 p-2 bg-white rounded-full shadow-sm">
                {colorOptions.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-6 h-6 rounded-full ${color.bg} transition-all duration-200 ${
                      selectedColor === color.name
                        ? "ring-2 ring-gray-400 ring-offset-2 scale-110"
                        : "hover:scale-105"
                    }`}
                    title={`${color.name} theme`}
                  />
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-4 border-t border-gray-200">
              <button
                onClick={handleTakeNewPhoto}
                className="flex-1 bg-blue-600 text-white py-3 px-4 sm:px-6 rounded-xl font-semibold hover:bg-blue-700 transition duration-200 flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                📷 Take New Photo
              </button>

              <button
                onClick={handleStartOver}
                className="flex-1 bg-gray-600 text-white py-3 px-4 sm:px-6 rounded-xl font-semibold hover:bg-gray-700 transition duration-200 flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                🔄 Start Over
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="text-center mt-4 text-xs sm:text-sm text-gray-500">
            <p>Your data is stored locally and will be cleared when you start over.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisplayPage;
