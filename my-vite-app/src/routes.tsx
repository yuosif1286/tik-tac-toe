
import type { RouteObject } from "react-router-dom";
import App from "./App";
import About from "./about";
import DashboardLayout from "./dashboard/layout";
import DashboardIndex from "./dashboard/index";
import UsersIndex from "./dashboard/users/index";
import UserDetails from "./dashboard/users/[id]";
import Settings from "./dashboard/settings";
import TestQuery from "./pages/PostPage";

export const routes: RouteObject[] = [
  { path: "/", element: <App /> },
  { path: "/about", element: <About /> },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      { index: true, element: <DashboardIndex /> },
      {
        path: "users",
        children: [
          { index: true, element: <UsersIndex /> },
          { path: ":id", element: <UserDetails /> },
        ],
      },
      { path: "settings", element: <Settings /> },
    ],
  },
  {
  path: "/test-query",
  element: <TestQuery />
}
];
