import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container py-5">
      <div
        className="d-flex flex-column justify-content-center align-items-center text-center"
        style={{ minHeight: "70vh" }}
      >
        <h1 className="display-1 fw-bold text-primary">404</h1>

        <h2 className="fw-bold mt-3">Page Not Found</h2>

        <p className="text-muted mt-3 mb-4" style={{ maxWidth: "600px" }}>
          Sorry, the page you are looking for doesn't exist or may have been
          moved.
        </p>

        <Link to="/" className="btn btn-primary btn-lg">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;