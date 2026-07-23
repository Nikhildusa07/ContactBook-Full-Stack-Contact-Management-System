import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate("/");
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <nav className="navbar navbar-expand-lg bg-primary navbar-dark shadow">

            <div className="container-fluid">

                <Link
                    className="navbar-brand fw-bold"
                    to="/dashboard"
                >
                    <i className="bi bi-person-lines-fill me-2"></i>
                    ContactBook
                </Link>

                <div className="d-flex align-items-center gap-2">

                    <button
                        className="btn btn-outline-light"
                        onClick={toggleTheme}
                    >
                        {theme === "light" ? (
                            <>
                                <i className="bi bi-moon-fill me-2"></i>
                                Dark Mode
                            </>
                        ) : (
                            <>
                                <i className="bi bi-sun-fill me-2"></i>
                                Light Mode
                            </>
                        )}
                    </button>

                    <div className="dropdown">

                        <button
                            className="btn btn-primary dropdown-toggle border-0"
                            data-bs-toggle="dropdown"
                        >
                            <i className="bi bi-person-circle me-2"></i>
                            {user?.username || "User"}
                        </button>

                        <ul className="dropdown-menu dropdown-menu-end">

                            <li>
                                <Link
                                    className="dropdown-item"
                                    to="/profile"
                                >
                                    <i className="bi bi-person me-2"></i>
                                    Profile
                                </Link>
                            </li>

                            <li>
                                <hr className="dropdown-divider" />
                            </li>

                            <li>
                                <button
                                    className="dropdown-item text-danger"
                                    onClick={handleLogout}
                                >
                                    <i className="bi bi-box-arrow-right me-2"></i>
                                    Logout
                                </button>
                            </li>

                        </ul>

                    </div>

                </div>

            </div>

        </nav>
    );
}

export default Navbar;