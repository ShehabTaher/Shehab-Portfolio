import { useEffect, useState } from "react";

const PREFER_DARK_QUERY = "(prefers-color-scheme: dark)";

const applyTheme = (theme) => {
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
};

const useThemeSwitcher = () => {
  const [mode, setMode] = useState("");

  useEffect(() => {
    const mediaQuery = window.matchMedia(PREFER_DARK_QUERY);
    const userPref = window.localStorage.getItem("theme");

    const resolveTheme = () => {
      if (userPref === "dark" || userPref === "light") {
        return userPref;
      }
      return mediaQuery.matches ? "dark" : "light";
    };

    const handleChange = () => {
      const nextMode = resolveTheme();
      setMode(nextMode);
      applyTheme(nextMode);
    };

    handleChange();
    mediaQuery.addEventListener("change", handleChange);

    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (mode !== "dark" && mode !== "light") return;

    window.localStorage.setItem("theme", mode);
    applyTheme(mode);
  }, [mode]);

  return [mode, setMode];
};

export default useThemeSwitcher;
