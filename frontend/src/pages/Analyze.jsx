import { useState } from "react";
import { useNavigate } from "react-router-dom";

import useAnalysis from "../hooks/useAnalysis";
import LoadingOverlay from "../components/common/LoadingOverlay";
import ErrorAlert from "../components/common/ErrorAlert";

function Analyze() {

    const navigate = useNavigate();

    const {
        analyze,
        loading,
        error,
    } = useAnalysis();

    const [resume, setResume] = useState(null);

    const [jobDescription, setJobDescription] =
        useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!resume) {
            alert("Please upload your resume.");
            return;
        }

        if (!jobDescription.trim()) {
            alert("Please paste the Job Description.");
            return;
        }

        const result = await analyze(
            resume,
            jobDescription
        );

        if (result) {

            navigate("/results", {
                state: result,
            });

        }
    };

    return (
        <>

            {/* Loading Overlay */}

            {loading && (
                <LoadingOverlay
                    message="Analyzing your resume..."
                />
            )}
            
            <div className="container py-5">

                <div className="row justify-content-center">

                    <div className="col-lg-8">

                        <div className="card shadow">

                            <div className="card-body p-4">

                                <h2 className="text-center mb-4">
                                    Resume ATS Analysis
                                </h2>

                                <form onSubmit={handleSubmit}>

                                    {/* Resume Upload */}

                                    <div className="mb-4">

                                        <label
                                            className="form-label fw-semibold"
                                            htmlFor="resume"
                                        >
                                            Upload Resume
                                        </label>

                                        <input
                                            id="resume"
                                            type="file"
                                            className="form-control"
                                            accept=".pdf,.doc,.docx"
                                            onChange={(e) =>
                                                setResume(
                                                    e.target.files?.[0] || null
                                                )
                                            }
                                            disabled={loading}
                                        />

                                        <div className="form-text">
                                            Supported formats: PDF, DOC, DOCX
                                        </div>

                                        {resume && (
                                            <div className="mt-2 text-muted small">
                                                Selected file:{" "}
                                                <strong>
                                                    {resume.name}
                                                </strong>
                                            </div>
                                        )}

                                    </div>

                                    {/* Job Description */}

                                    <div className="mb-4">

                                        <label
                                            className="form-label fw-semibold"
                                            htmlFor="jobDescription"
                                        >
                                            Job Description
                                        </label>

                                        <textarea
                                            id="jobDescription"
                                            className="form-control"
                                            rows={12}
                                            placeholder="Paste the complete Job Description here..."
                                            value={jobDescription}
                                            onChange={(e) =>
                                                setJobDescription(
                                                    e.target.value
                                                )
                                            }
                                            disabled={loading}
                                        />

                                        <div className="form-text">
                                            Paste the complete job description
                                            for better ATS analysis.
                                        </div>

                                    </div>

                                    {/* Professional Error */}

                                    <ErrorAlert
                                        error={error}
                                    />

                                    {/* Submit Button */}

                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100"
                                        disabled={loading}
                                    >
                                        {loading
                                            ? "Analyzing..."
                                            : "Analyze Resume"}
                                    </button>

                                </form>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </>
    );
}

export default Analyze;