
import { Link } from "react-router-dom";

export default function UsersIndex() {
  const users = [
    { id: 1, name: "User One" },
    { id: 2, name: "User Two" },
  ];

  return (
    <div>
      <h2>Users List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <Link to={`${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
