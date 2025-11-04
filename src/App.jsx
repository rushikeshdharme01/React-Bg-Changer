import React, { useState } from 'react';
import './App.css'; // Ensure you have your CSS reset here

const App = () => {
  // Use hex codes for dynamic styles
  const [color, setColor] = useState("#94a3b8"); // slate-400 as a default

  // A component for a single color button
  const ColorButton = ({ colorName, bgColor, textColor = 'white' }) => (
    <button
      onClick={() => setColor(bgColor)}
      // Dynamically generated class names like `bg-red-500` will not work with
      // Tailwind JIT compiler unless they are present elsewhere in your code
      // or added to the safelist in tailwind.config.js.
      // We use inline styles here for dynamic background color application.
      style={{ backgroundColor: bgColor, color: textColor }}
      className={`outline-none px-4 py-2 rounded-full shadow-lg hover:scale-105 transition duration-150 ease-in-out font-medium`}
    >
      {colorName}
    </button>
  );

  return (
    <div
      // Main container with smooth transition
      className="w-full h-screen duration-500 transition-colors flex items-center justify-center"
      style={{ backgroundColor: color }}
    >
      {/* Optional: Add a title in the center */}
      <div className="absolute top-10 text-3xl font-bold text-white shadow-sm p-4 rounded-lg bg-black bg-opacity-30 backdrop-blur-sm">
        Background Changer
      </div>

      {/* Control Panel: Modern Glassmorphism effect */}
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-4 py-4 gap-4 bg-white/20 backdrop-blur-md rounded-xl shadow-xl border border-white/30 max-w-4xl mx-auto">
        
        {/* Basic Colors */}
        <ColorButton colorName="Red" bgColor="#ef4444" /> {/* red-500 */}
        <ColorButton colorName="Green" bgColor="#22c55e" /> {/* green-500 */}
        <ColorButton colorName="Blue" bgColor="#3b82f6" /> {/* blue-500 */}
        <ColorButton colorName="Yellow" bgColor="#eab308" textColor='black' /> {/* yellow-500, uses black text for better contrast */}
        <ColorButton colorName="Purple" bgColor="#a855f7" /> {/* purple-500 */}
        <ColorButton colorName="Pink" bgColor="#ec4899" /> {/* pink-500 */}

        {/* Neutrals */}
        <ColorButton colorName="White" bgColor="#ffffff" textColor='black' /> {/* white, uses black text */}
        <ColorButton colorName="Black" bgColor="#000000" /> {/* black */}
        <ColorButton colorName="Grey" bgColor="#64748b" /> {/* slate-500 */}

        {/* Add more colors as desired */}
        <ColorButton colorName="Teal" bgColor="#14b8a6" /> {/* teal-500 */}
        <ColorButton colorName="Indigo" bgColor="#6366f1" /> {/* indigo-500 */}
      </div>
    </div>
  );
};

export default App;
