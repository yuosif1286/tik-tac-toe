import { useParams } from "react-router";

export default function UserDetails() {
  const { id } = useParams();

  return <h1>User Details ID: {id}</h1>;
}
