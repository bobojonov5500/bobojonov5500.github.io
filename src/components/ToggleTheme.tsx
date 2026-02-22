import { RiMoonLine, RiSunLine } from "@remixicon/react";

type ToggleThemeProps = {
  theme: "dark" | "light";
  setTheme: React.Dispatch<React.SetStateAction<"dark" | "light">>;
};

export const ToggleTheme = ({ setTheme, theme }: ToggleThemeProps) => {
  const isDark = theme === "dark";

  const handleChangeTheme = () => {
    const newTheme = isDark ? "light" : "dark";

    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("theme", newTheme);

    setTheme(newTheme);
  };

  return (
    <div className="flex items-center">
      <button onClick={handleChangeTheme} className="cursor-pointer">
        {!isDark ? (
          <RiMoonLine className="" />
        ) : (
          <RiSunLine className="hover:rotate-67 hover:text-amber-300 transition-all duration-300" />
        )}
      </button>
    </div>
  );
};
