import React from "react";

export default function LoadingEffect() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      {/* Animated dots */}
      <div className="flex space-x-2 mb-4">
        <span className="w-3 h-3 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
        <span className="w-3 h-3 bg-yellow-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
        <span className="w-3 h-3 bg-yellow-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
      </div>
      {/* Shimmer bar */}
      <div className="relative w-40 h-3 bg-yellow-100 rounded overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 animate-shimmer" />
      </div>
      <style jsx>{`
        @keyframes shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        .animate-shimmer {
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, #fde68a, transparent);
          animation: shimmer 1.5s infinite;
        }
      `}</style>
      <div className="mt-4 text-yellow-700 font-semibold text-lg tracking-wide">Loading...</div>
    </div>
  );
} 