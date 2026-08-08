import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="bg-dark text-light mt-5">

            <div className="container py-5">

                <div className="row g-4">

                    {/* Brand */}

                    <div className="col-lg-7">

                        <h5 className="fw-bold mb-3">
                            AI Resume ATS Analyzer
                        </h5>

                        <p className="text-light-emphasis mb-0"
                            style={{ maxWidth: "600px" }}
                        >
                            An AI-powered platform that analyzes resumes
                            against job descriptions to evaluate ATS
                            compatibility, identify missing skills and
                            keywords, and provide personalized resume
                            improvement suggestions.
                        </p>

                    </div>


                    {/* Quick Links */}

                    <div className="col-lg-5">

                        <h6 className="fw-semibold mb-3">
                            Quick Links
                        </h6>

                        <div className="d-flex flex-column gap-2">

                            <Link
                                className="text-decoration-none text-light-emphasis"
                                to="/"
                            >
                                Home
                            </Link>

                            <Link
                                className="text-decoration-none text-light-emphasis"
                                to="/analyze"
                            >
                                Analyze Resume
                            </Link>

                            <Link
                                className="text-decoration-none text-light-emphasis"
                                to="/about"
                            >
                                About
                            </Link>

                        </div>

                    </div>

                </div>


                <hr className="border-secondary my-4" />


                {/* Copyright */}

                <div className="text-center">

                   <small className="text-white">
                        AI Resume ATS Analyzer developed by
                        <span className="text-primary fw-semibold">
                            {" "} Ramakrishnan J.
                        </span>
                    </small>

                </div>

            </div>

        </footer>
    );
}

export default Footer;