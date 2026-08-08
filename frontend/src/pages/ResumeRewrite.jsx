import { useLocation, useNavigate } from "react-router-dom";

function ResumeRewrite() {

    const location = useLocation();
    const navigate = useNavigate();

    const rewrittenResume =
        location.state?.rewritten_resume || "";

    const handleCopy = async () => {

        try {

            await navigator.clipboard.writeText(
                rewrittenResume
            );

            alert(
                "ATS optimized resume copied successfully."
            );

        } catch {

            alert(
                "Unable to copy the resume."
            );

        }

    };

    if (!rewrittenResume) {

        return (

            <div className="container py-5 text-center">

                <h2>No Rewritten Resume Found</h2>

                <p>
                    Please analyze your resume first.
                </p>

                <button
                    className="btn btn-primary mt-3"
                    onClick={() => navigate("/analyze")}
                >
                    Analyze Resume
                </button>

            </div>

        );

    }

    return (

        <div className="container py-5">

            <div className="text-center mb-5">

                <h2>
                    AI ATS Resume Rewrite
                </h2>

                <p className="text-muted">

                    This resume has been rewritten to improve
                    ATS compatibility while keeping your
                    original experience truthful.

                </p>

            </div>

            <div className="card shadow-sm">

                <div className="card-body">

                    <textarea
                        className="form-control"
                        rows={28}
                        value={rewrittenResume}
                        readOnly
                    />

                </div>

            </div>

            <div className="text-center mt-4">

                <button
                    className="btn btn-success me-3"
                    onClick={handleCopy}
                >
                    Copy Resume
                </button>

                <button
                    className="btn btn-outline-primary"
                    onClick={() =>
                        navigate("/analyze")
                    }
                >
                    Analyze Another Resume
                </button>

            </div>

        </div>

    );

}

export default ResumeRewrite;