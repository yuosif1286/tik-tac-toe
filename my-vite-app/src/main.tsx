import React from "react";
import ReactDOM from "react-dom/client";
import {
  BrowserRouter,
  useRoutes,
} from "react-router-dom";
import { routes } from "./routes";

function Router() {
  const element = useRoutes(routes);
  return element;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Router />
  </BrowserRouter>
);
