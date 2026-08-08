import { Link } from "react-router-dom";

function Home() {
    return (
        <>
            {/* Hero Section */}

            <section className="py-5">
                <div className="container">
                    <div className="row align-items-center justify-content-center min-vh-75">

                        <div className="col-lg-8 text-center">

                            <span className="badge bg-primary mb-3">
                                AI-Powered Resume Analyzer
                            </span>

                            <h1 className="display-4 fw-bold mb-3">
                                Improve Your Resume with AI
                            </h1>

                            <p className="lead text-secondary mb-4">
                                Analyze your resume against a job description
                                using NLP, semantic similarity, and LLMs to
                                receive an ATS score, missing skills, and
                                personalized improvement suggestions.
                            </p>

                            <div className="d-flex justify-content-center gap-3">

                                <Link
                                    to="/analyze"
                                    className="btn btn-primary btn-lg"
                                >
                                    Analyze Resume
                                </Link>

                            </div>

                        </div>

                    </div>
                </div>
            </section>

            {/* Workflow */}

            <section className="py-5">

                <div className="container">

                    <div className="text-center mb-5">

                        <h2 className="fw-bold">
                            How It Works
                        </h2>

                    </div>

                    <div className="row text-center g-4">

                        <div className="col-md-3">

                            <div className="card border-0 shadow-sm h-100">

                                <div className="card-body">

                                    <h1 className="fw-bold text-primary">
                                        1
                                    </h1>

                                    <h5>
                                        Upload Resume
                                    </h5>

                                    <p className="text-secondary mb-0">
                                        Upload your PDF or DOCX resume.
                                    </p>

                                </div>

                            </div>

                        </div>


                        <div className="col-md-3">

                            <div className="card border-0 shadow-sm h-100">

                                <div className="card-body">

                                    <h1 className="fw-bold text-primary">
                                        2
                                    </h1>

                                    <h5>
                                        Add Job Description
                                    </h5>

                                    <p className="text-secondary mb-0">
                                        Paste or provide the target job
                                        description.
                                    </p>

                                </div>

                            </div>

                        </div>


                        <div className="col-md-3">

                            <div className="card border-0 shadow-sm h-100">

                                <div className="card-body">

                                    <h1 className="fw-bold text-primary">
                                        3
                                    </h1>

                                    <h5>
                                        AI Analysis
                                    </h5>

                                    <p className="text-secondary mb-0">
                                        Compare your resume using NLP
                                        and LLMs.
                                    </p>

                                </div>

                            </div>

                        </div>


                        <div className="col-md-3">

                            <div className="card border-0 shadow-sm h-100">

                                <div className="card-body">

                                    <h1 className="fw-bold text-primary">
                                        4
                                    </h1>

                                    <h5>
                                        Get Results
                                    </h5>

                                    <p className="text-secondary mb-0">
                                        View your ATS score and personalized
                                        improvements.
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* CTA */}

            <section className="py-5 text-center">

                <div className="container">

                    <div className="card border-0 shadow">

                        <div className="card-body py-5">

                            <h2 className="fw-bold mb-3">
                                Ready to Improve Your Resume?
                            </h2>

                            <p className="text-secondary mb-4">
                                Analyze your resume and receive AI-powered
                                feedback within seconds.
                            </p>

                            <Link
                                to="/analyze"
                                className="btn btn-primary btn-lg"
                            >
                                Get Started
                            </Link>

                        </div>

                    </div>

                </div>

            </section>
        </>
    );
}

export default Home;