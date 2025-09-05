// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Loginpage from "./Components/Loginpage";
import CaptureImage from "./Components/CaptureImage";
import DisplayPage from "./Components/DisplayPage ";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Loginpage />} />
        <Route path="/capture" element={<CaptureImage />} />
        <Route path="/display" element={<DisplayPage/>} />
      </Routes>
    </Router>
  );
};

export default App;