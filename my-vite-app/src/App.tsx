import { Outlet, Link } from "react-router-dom";

export default function App() {
  return (
    <div>
          <div className="bg-blue-500 text-white p-4">
          <h1 className="text-6xl font-bold">Tailwind is working! <a className="underline decoration-pink-500">watch pod-racing</a></h1>
    </div>

<h1 className="text-3xl font-bold underline text-blue-600">
  Tailwind is Working!
</h1>
      <nav>
        <Link to="/about">About</Link> |{" "}
        <Link to="/dashboard">Dashboard</Link>
      </nav>
      <Outlet />
    </div>
  );
}
