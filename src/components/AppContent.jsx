import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function AppContent() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  

  return (
    <div style={{marginTop:"50px"}}>
      <button onClick={toggleTheme}
        style={{borderRadius:"5px",
          height:"30px",
          width:"100px",
          fontSize:"12px",
          fontWeight:"bold",
        }}
        >
        switch to {theme === "light" ? "Dark": "Light"}
      </button>
    </div>
  );
}

export default AppContent;