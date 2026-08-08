import { Link, NavLink } from "react-router-dom";

function Navbar() {

    const navLinkClass = ({ isActive }) =>
        `nav-link px-3 fw-medium ${
            isActive
                ? "text-primary"
                : "text-dark"
        }`;

    return (
        <nav
            className="navbar navbar-expand-lg bg-white sticky-top border-bottom"
            style={{
                backdropFilter: "blur(10px)",
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            }}
        >

            <div className="container">

                {/* Brand */}

                <Link
                    className="navbar-brand fw-bold fs-4 text-primary"
                    to="/"
                >
                    AI Resume ATS Analyzer
                </Link>


                {/* Mobile Toggle */}

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbar"
                    aria-controls="navbar"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>


                {/* Navigation */}

                <div
                    className="collapse navbar-collapse"
                    id="navbar"
                >

                    <ul className="navbar-nav ms-auto align-items-lg-center">

                        <li className="nav-item">

                            <NavLink
                                to="/"
                                end
                                className={navLinkClass}
                            >
                                Home
                            </NavLink>

                        </li>

                        <li className="nav-item">

                            <NavLink
                                to="/about"
                                className={navLinkClass}
                            >
                                About
                            </NavLink>

                        </li>

                        <li className="nav-item">

                            <NavLink
                                to="/analyze"
                                className={navLinkClass}
                            >
                                Analyze Resume
                            </NavLink>

                        </li>

                    </ul>

                </div>

            </div>

        </nav>
    );
}

export default Navbar;