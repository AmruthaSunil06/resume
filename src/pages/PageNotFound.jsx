import React from "react";

function PageNotFound() {
  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="text-center p-4">
        <h1 className="display-1 fw-bold text-primary">404</h1>
        <p className="fs-3">
          <span className="text-danger">Oops!</span> Page not found
        </p>
        <p className="lead">
          The page you’re looking for doesn’t exist or has been moved.
        </p>

        {/* Illustration (optional) */}
        <div className="mb-4">
          <span style={{ fontSize: "4rem" }}>🔍</span>
        </div>

        <a href="/" className="btn btn-primary btn-lg px-4 shadow-sm">
          ⬅ Back to Homepage
        </a>
      </div>
    </div>
  );
}

export default PageNotFound;
