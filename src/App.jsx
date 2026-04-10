import React, { createContext, useContext, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Search } from "./components/Search";

export const ThemeContext = createContext();
export const useTheme = () => useContext(ThemeContext);

const App = () => {
  const [dark, setDark] = useState(false);

  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      <div className={dark ? "dark" : ""}>
        <div
          className={`min-h-screen transition-colors duration-300 font-sans ${
            dark
              ? "bg-gray-900 text-[#e6edf3]"
              : "bg-gray-200 text-[#24292f]"
          }`}
        >
          <Navbar />
          <main className="max-w-3xl mx-auto px-4">
            <Search />
          </main>
        </div>
      </div>
    </ThemeContext.Provider>
  );
};

export default App;