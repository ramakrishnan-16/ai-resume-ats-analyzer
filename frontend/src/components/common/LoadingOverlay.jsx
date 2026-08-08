function LoadingOverlay({ message = "Analyzing your resume..." }) {
    return (
        <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
            style={{
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                zIndex: 9999,
            }}
        >
            <div className="text-center">

                <div
                    className="spinner-border text-primary mb-4"
                    role="status"
                    style={{
                        width: "3rem",
                        height: "3rem",
                    }}
                >
                    <span className="visually-hidden">
                        Loading...
                    </span>
                </div>

                <h4 className="fw-bold">
                    AI Resume Analysis
                </h4>

                <p className="text-muted mb-0">
                    {message}
                </p>

                <p className="text-muted small mt-2">
                    Please wait while our AI analyzes your resume.
                </p>

            </div>
        </div>
    );
}

export default LoadingOverlay;