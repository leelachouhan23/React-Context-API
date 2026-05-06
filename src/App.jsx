import { useState } from "react";
import { ThemeContext } from "./components/ThemeContext.jsx";
import AppContent from "./components/AppContent.jsx";
import Counter from "./components/counter.jsx";

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prevTheme) =>
      prevTheme === "light" ? "dark" : "light"
    );
  };
  const appStyles = {
    backgroundColor:theme === "light" ? "#ffffff": "#222222",
    color :theme === "light" ? "#000000" : "#ffffff",
    minHeight: "100vh",
    display:"flex",
     flexDirection: "column",
     alignItems: "center",
     gap:"10px",
     transition:"all 0.3s ease"
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div style ={appStyles}>
        <AppContent />
        <Counter /> 
      </div>
      
    </ThemeContext.Provider>
         
  );
}

export default App;