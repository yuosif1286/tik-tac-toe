
import { useParams } from "react-router-dom";

export default function UserDetails() {
  const { id } = useParams<{ id: string }>();

  return <h2>User Details for ID: {id}</h2>;
}
