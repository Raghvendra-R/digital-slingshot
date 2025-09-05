// Loginpage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Loginpage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [text, setText] = useState(""); // new state for text input

  const navigate = useNavigate();

  // Function to count words
  const countWords = (str) => {
    return str.trim() === "" ? 0 : str.trim().split(/\s+/).length;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name && email) {
      // Store in localStorage
      localStorage.setItem("userName", name);
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userGender", gender);
      localStorage.setItem("userText", text);

      // Navigate to CaptureImage page
      navigate("/capture");
    } else {
      alert("Please enter both name and email");
    }
  };

  return (
    <div
      className="h-screen w-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1508780709619-79562169bc64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80')",
      }}
    >
      <div className="bg-white/80 p-8 rounded-2xl shadow-xl w-96">
        <h2 className="text-2xl font-bold text-center mb-6"></h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Name */}
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Gender */}
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          {/* Email */}
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Text with word limit */}
          <textarea
            placeholder="Enter your message"
            value={text}
            onChange={(e) => {
              if (countWords(e.target.value) <= 200) {
                setText(e.target.value);
              }
            }}
            rows="4"
            className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          ></textarea>
          <p className="text-sm text-gray-600 text-right">
            {countWords(text)}/200 words
          </p>

          {/* Submit */}
          <button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Loginpage;
