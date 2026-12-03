import { useParams } from "react-router-dom";

export default function Planet() {
  const { planetName } = useParams();

  return <h1>{planetName}</h1>;
}