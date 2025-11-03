import { Link } from "react-router-dom";

interface PodcastCardProps {
  id: string;
  image: string;
  title: string;
  author: string;
}

export default function PodcastCard({
  id,
  image,
  title,
  author,
}: PodcastCardProps) {
  return (
    <Link
      to={`/podcast/${id}`}
      className="card"
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div
        className="vstack"
        style={{ alignItems: "center", textAlign: "center" }}
      >
        <img
          src={image}
          alt={title}
          style={{
            width: 120,
            height: 120,
            borderRadius: "50%",
            objectFit: "cover",
            marginTop: -56,
            border: "1px solid #e6e6e6",
            background: "#fff",
          }}
        />
        <strong>{title}</strong>
        <span className="small">Autor: {author}</span>
      </div>
    </Link>
  );
}
