import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "./themeSlice";
import type { RootState } from "./store";

const ThemeApp: React.FC = () => {
  const theme = useSelector((state: RootState) => state.theme.mode);
  const dispatch = useDispatch();

  const themeStyles = {
    light: {
      backgroundColor: "#ffffff",
      color: "#000000",
    },
    dark: {
      backgroundColor: "#333333",
      color: "#ffffff",
    },
  };

  return (
    <div
      className="p-4 min-h-screen"
      style={themeStyles[theme]}
    >
      <h2 className="text-2xl font-bold mb-4">Theme Switcher</h2>
      <p className="mb-4">Current theme: {theme}</p>
      <button
        onClick={() => dispatch(toggleTheme())}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Toggle Theme
      </button>
      
    </div>
  );
};

export default ThemeApp;
