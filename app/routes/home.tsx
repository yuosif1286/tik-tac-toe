import { useTheme } from "~/Context/ThemeContext";
import type { Route } from "./+types/home";
import { useOnlineStatus } from "~/Hooks/status";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const {theme,ToggleTheme}=useTheme();
  const isOnline =useOnlineStatus();
  return (
    <div>
       <h1>Current Theme: {theme}</h1>
       <button onClick={ToggleTheme}>Toggle {theme==='Dark'?'Light':'Dark'}</button>
       <button disabled={isOnline}>{isOnline?'Online':'Offline'}</button>
    </div>
  );
}
