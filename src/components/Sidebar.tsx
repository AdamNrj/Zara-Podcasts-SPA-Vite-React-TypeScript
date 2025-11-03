import { Link } from "react-router-dom";

interface SidebarProps {
  id: string;
  image: string;
  title: string;
  author: string;
  description?: string;
  linkable?: boolean;
}

export default function Sidebar({
  id,
  image,
  title,
  author,
  description,
  linkable,
}: SidebarProps) {
  const Wrapper = ({ children }: { children: React.ReactNode }) =>
    linkable ? (
      <Link
        to={`/podcast/${id}`}
        className="link"
        style={{ textDecoration: "none", color: "inherit" }}
      >
        {children}
      </Link>
    ) : (
      <>{children}</>
    );

  return (
    <aside className="card sticky-aside" style={{ maxWidth: 320 }}>
      <div className="vstack" style={{ gap: "1rem" }}>
        <Wrapper>
          <div
            className="vstack"
            style={{ alignItems: "center", textAlign: "center", gap: ".75rem" }}
          >
            <img
              src={image}
              alt={title}
              style={{
                width: 200,
                height: 200,
                borderRadius: 12,
                objectFit: "cover",
                border: "1px solid #e6e6e6",
                background: "#fff",
              }}
            />
            <strong>{title}</strong>
            <span className="small">by {author}</span>
          </div>
        </Wrapper>
        <hr />
        <div>
          <strong>Descripción</strong>
          <p className="small" style={{ whiteSpace: "pre-wrap" }}>
            {description || "—"}
          </p>
        </div>
      </div>
    </aside>
  );
}
