import { Outlet, Link } from "react-router";

export default function UsersPage() {
  return (
    <>
      <h1>Users Page</h1>

      <Link to="1">User 1</Link>
      <br />
      <Link to="2">User 2</Link>

      <Outlet />
    </>
  );
}
