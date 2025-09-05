import React, { useRef, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CaptureImage = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const navigate = useNavigate();
  
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stream, setStream] = useState(null);

  const name = localStorage.getItem("userName");
  const email = localStorage.getItem("userEmail");

  useEffect(() => {
    let currentStream = null;

    const startCamera = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Stop any existing stream first
        if (currentStream) {
          currentStream.getTracks().forEach(track => track.stop());
        }

        // Request camera access with specific constraints
        const constraints = {
          video: {
            width: { ideal: 640 },
            height: { ideal: 480 },
            facingMode: "user" // Use front camera
          }
        };

        currentStream = await navigator.mediaDevices.getUserMedia(constraints);
        setStream(currentStream);

        if (videoRef.current) {
          videoRef.current.srcObject = currentStream;
          
          // Wait for video metadata to load
          videoRef.current.onloadedmetadata = () => {
            videoRef.current.play()
              .then(() => {
                setIsLoading(false);
                console.log("Camera started successfully");
              })
              .catch((playError) => {
                console.error("Video play error:", playError);
                setError("Failed to start video playback");
                setIsLoading(false);
              });
          };

          // Handle video errors
          videoRef.current.onerror = (videoError) => {
            console.error("Video error:", videoError);
            setError("Video playback error");
            setIsLoading(false);
          };
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
        setIsLoading(false);
        
        if (err.name === 'NotAllowedError') {
          setError("Camera access denied. Please allow camera permissions and refresh the page.");
        } else if (err.name === 'NotFoundError') {
          setError("No camera found on this device.");
        } else if (err.name === 'NotReadableError') {
          setError("Camera is already in use by another application.");
        } else {
          setError("Failed to access camera: " + err.message);
        }
      }
    };

    startCamera();

    // Cleanup function
    return () => {
      if (currentStream) {
        currentStream.getTracks().forEach((track) => {
          track.stop();
          console.log("Camera track stopped");
        });
      }
    };
  }, []);

  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas) {
      alert("Camera or canvas not available");
      return;
    }

    // Check if video is ready and has dimensions
    if (video.readyState >= 2 && video.videoWidth > 0 && video.videoHeight > 0) {
      const context = canvas.getContext("2d");
      
      // Set canvas dimensions to match video
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      // Draw the current video frame to canvas
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Convert to base64 image data
      const imageData = canvas.toDataURL("image/png");
      localStorage.setItem("capturedImage", imageData);

      console.log("Image captured successfully");
      
      // Stop the camera stream before navigating
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      
      // Navigate to display page instead of home
      navigate("/display");
    } else {
      alert("Camera not ready yet, please wait a moment and try again.");
    }
  };

  const handleRetry = () => {
    window.location.reload(); // Simple retry by reloading
  };

  if (error) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-4 p-4">
        <h1 className="text-2xl font-bold text-red-600">Camera Error</h1>
        <p className="text-center text-gray-700">{error}</p>
        <button
          onClick={handleRetry}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Try Again
        </button>
        <button
          onClick={() => navigate("/")}
          className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-4 p-4">
      <h1 className="text-2xl font-bold">Welcome, {name}!</h1>
      <p className="text-gray-600">Your email: {email}</p>

      <div className="relative">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-80 h-60 rounded-lg shadow bg-black"
        />
        
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg">
            <div className="text-white text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-2"></div>
              <p>Loading camera...</p>
            </div>
          </div>
        )}
      </div>

      <canvas 
        ref={canvasRef} 
        className="hidden"
      />

      <div className="flex gap-4">
        <button
          onClick={handleCapture}
          disabled={isLoading}
          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isLoading ? "Loading..." : "Capture Image"}
        </button>
        
        <button
          onClick={() => navigate("/")}
          className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
};

export default CaptureImage;