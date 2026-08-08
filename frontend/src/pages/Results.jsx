import { useLocation, useNavigate } from "react-router-dom";

import ATSScoreCard from "../components/results/ATSScoreCard";
import MissingSkills from "../components/results/MissingSkills";
import MissingKeywords from "../components/results/MissingKeywords";
import ResumeSections from "../components/results/ResumeSections";
import Suggestions from "../components/results/Suggestions";

function Results() {

    const location = useLocation();
    const navigate = useNavigate();

    const data = location.state;

    if (!data) {
        return (
            <div className="container py-5 text-center">

                <h2>No Analysis Found</h2>

                <p>Please analyze a resume first.</p>

                <button
                    className="btn btn-primary mt-3"
                    onClick={() => navigate("/analyze")}
                >
                    Analyze Resume
                </button>

            </div>
        );
    }

    const analysis = data.analysis;

    return (

        <div className="container py-5">

            <h2 className="text-center mb-5">
                ATS Analysis Report
            </h2>

            <ATSScoreCard
                analysis={analysis}
            />

            <MissingSkills
                skills={analysis?.missing_skills}
            />

            <MissingKeywords
                keywords={analysis?.missing_keywords}
            />

            <ResumeSections
                analysis={analysis}
            />

            <Suggestions
                suggestions={analysis?.suggestions}
            />

            <div className="text-center mt-5">

                <button
                    className="btn btn-primary me-3"
                    onClick={() => navigate("/analyze")}
                >
                    Analyze Another Resume
                </button>

                <button
                    className="btn btn-success"
                    onClick={() =>
                        navigate("/resume-rewrite", {
                            state: {
                                rewritten_resume: data.rewritten_resume,
                            },
                        })
                    }
                >
                    Rewrite Resume
                </button>

            </div>

        </div>

    );
}

export default Results;