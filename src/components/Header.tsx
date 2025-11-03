import { Link } from "react-router-dom";
import { useLoading } from "../context/LoadingContext";
import LoadingDot from "./LoadingDot";

export default function Header() {
  const { pending } = useLoading();

  return (
    <header>
      <div
        className="container hstack"
        style={{ justifyContent: "space-between" }}
      >
        <h1 style={{ margin: 0, fontSize: "1.25rem" }}>
          <Link className="link" to="/">
            Podcaster
          </Link>
        </h1>
        {pending > 0 && <LoadingDot />}
      </div>
    </header>
  );
}
