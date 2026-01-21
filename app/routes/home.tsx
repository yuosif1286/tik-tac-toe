import { useTheme } from "~/Context/ThemeContext";
import type { Route } from "./+types/home";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const {theme,ToggleTheme}=useTheme();
  return (
    <div>
       <h1>Current Theme: {theme}</h1>
       <button onClick={ToggleTheme}>Toggle {theme==='Dark'?'Light':'Dark'}</button>
    </div>
  );
}
