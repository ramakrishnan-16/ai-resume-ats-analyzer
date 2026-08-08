function About() {

    const technologies = {
        Frontend: [
            "React.js",
            "Vite",
            "Bootstrap",
            "React Router",
            "Axios",
        ],

        Backend: [
            "Python",
            "FastAPI",
            "Uvicorn",
            "REST APIs",
        ],

        "AI & NLP": [
            "Google Gemini",
            "LLMs",
            "Natural Language Processing (NLP)",
            "Prompt Engineering",
            "LangChain",
        ],

        "Document Processing": [
            "PDF Parsing",
            "DOCX Parsing",
            "Resume Parsing",
            "Job Description Parsing",
        ],

        Deployment: [
            "Docker",
            "Docker Compose",
            "Nginx",
            "GitHub Actions",
        ],
    };

    return (
        <div className="container py-5">

            {/* Header */}

            <div className="text-center mb-5">

                <span className="badge bg-primary mb-3">
                    AI-Powered Career Tool
                </span>

                <h1 className="fw-bold">
                    About AI Resume ATS Analyzer
                </h1>

                <p
                    className="lead text-secondary mx-auto mt-3"
                    style={{ maxWidth: "750px" }}
                >
                    An AI-powered application that analyzes resumes against
                    job descriptions to evaluate ATS compatibility and provide
                    personalized improvement suggestions.
                </p>

            </div>


            {/* Project Overview */}

            <div className="card shadow-sm border-0 mb-5">

                <div className="card-body p-4 p-lg-5">

                    <h3 className="fw-bold mb-3">
                        Project Overview
                    </h3>

                    <p className="text-secondary mb-0">
                        AI Resume ATS Analyzer helps job seekers understand
                        how well their resumes match a specific job description.
                        The system extracts and processes resume content,
                        analyzes job requirements, identifies matching and
                        missing skills and keywords, and uses Large Language
                        Models to generate an ATS compatibility score and
                        personalized recommendations.
                    </p>

                </div>

            </div>


            {/* Key Features */}

            <div className="card shadow-sm border-0 mb-5">

                <div className="card-body p-4 p-lg-5">

                    <h3 className="fw-bold mb-4">
                        Key Features
                    </h3>

                    <div className="row">

                        <div className="col-md-6">

                            <ul className="text-secondary">

                                <li className="mb-2">
                                    ATS Score Prediction
                                </li>

                                <li className="mb-2">
                                    Resume Parsing
                                </li>

                                <li className="mb-2">
                                    Job Description Analysis
                                </li>

                                <li className="mb-2">
                                    Keyword Matching
                                </li>

                                <li className="mb-2">
                                    Missing Skills Detection
                                </li>

                                <li className="mb-2">
                                    Missing Keywords Detection
                                </li>

                            </ul>

                        </div>


                        <div className="col-md-6">

                            <ul className="text-secondary">

                                <li className="mb-2">
                                    Resume Strengths Analysis
                                </li>

                                <li className="mb-2">
                                    Resume Weaknesses Analysis
                                </li>

                                <li className="mb-2">
                                    Experience and Education Feedback
                                </li>

                                <li className="mb-2">
                                    Project and Formatting Feedback
                                </li>

                                <li className="mb-2">
                                    AI Improvement Suggestions
                                </li>

                                <li className="mb-2">
                                    ATS-Optimized Resume Rewrite
                                </li>

                            </ul>

                        </div>

                    </div>

                </div>

            </div>


            {/* Technology Stack */}

            <div className="card shadow-sm border-0 mb-5">

                <div className="card-body p-4 p-lg-5">

                    <h3 className="fw-bold mb-4">
                        Technology Stack
                    </h3>

                    <div className="row">

                        {Object.entries(technologies).map(
                            ([category, items]) => (

                                <div
                                    className="col-lg-4 col-md-6 mb-4"
                                    key={category}
                                >

                                    <h5 className="fw-semibold text-primary">
                                        {category}
                                    </h5>

                                    <ul className="text-secondary mb-0">

                                        {items.map((item) => (

                                            <li key={item}>
                                                {item}
                                            </li>

                                        ))}

                                    </ul>

                                </div>

                            )
                        )}

                    </div>

                </div>

            </div>


            {/* Application Workflow */}

            <div className="card shadow-sm border-0">

                <div className="card-body p-4 p-lg-5">

                    <h3 className="fw-bold mb-4">
                        Application Workflow
                    </h3>

                    <ol className="text-secondary mb-0">

                        <li className="mb-2">
                            Upload a resume in PDF or DOCX format.
                        </li>

                        <li className="mb-2">
                            Provide the target job description.
                        </li>

                        <li className="mb-2">
                            Extract and preprocess resume content.
                        </li>

                        <li className="mb-2">
                            Clean and normalize the job description.
                        </li>

                        <li className="mb-2">
                            Analyze the resume against job requirements
                            using AI and NLP techniques.
                        </li>

                        <li className="mb-2">
                            Identify matching and missing skills and keywords.
                        </li>

                        <li className="mb-2">
                            Generate ATS score, feedback, and improvement
                            suggestions.
                        </li>

                        <li>
                            Generate an ATS-optimized resume for the user
                            to review and copy.
                        </li>

                    </ol>

                </div>

            </div>

        </div>
    );
}

export default About;