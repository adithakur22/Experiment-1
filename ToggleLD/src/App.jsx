import { useEffect, useState } from "react";

function App() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
  }, [theme]);

  return (
    <div className="theme-wrapper">
      <h1>{theme === "dark" ? "Dark Mode" : "Light Mode"}</h1>
      <p>Click the button below to change the theme.</p>
      <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
        Switch to {theme === "dark" ? "Light" : "Dark"}
      </button>
    </div>
  );
}

export default App;
