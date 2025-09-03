import React from "react";
import logo from "../assets/codeinsire_translogo.png";

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-white/80 z-10">
      {/* Company Logo */}
      <img
        src={logo}
        alt="Company Logo"
        className="w-40 h-40 object-contain mb-8"
      />

      {/* Bouncing Dots Container */}
      <div className="flex space-x-4">
        {[0, 1, 2, 3, 4].map((index) => (
          <div key={index} className="relative">
            <div
              className="w-5 h-5 bg-color-1 rounded-full"
              style={{
                animation: "bounce-dot 1.5s infinite",
                animationDelay: `${index * 0.2}s`
              }}
            />
            {/* Dot shadow */}
            <div
              className="absolute -bottom-4 left-1/2 w-4 h-1 bg-gray-300 rounded-full -translate-x-1/2 opacity-30"
              style={{
                animation: "shadow-pulse 1.5s infinite",
                animationDelay: `${index * 0.2}s`
              }}
            />
          </div>
        ))}
      </div>

      {/* Animation keyframes */}
      <style jsx>{`
        @keyframes bounce-dot {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes shadow-pulse {
          0%,
          100% {
            transform: translateX(-50%) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translateX(-50%) scale(0.7);
            opacity: 0.1;
          }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
