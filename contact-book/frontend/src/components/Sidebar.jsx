import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Sidebar() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const menuItems = [
        {
            path: "/dashboard",
            icon: "bi-speedometer2",
            label: "Dashboard",
        },
        {
            path: "/contacts",
            icon: "bi-people-fill",
            label: "Contacts",
        },
        {
            path: "/add-contact",
            icon: "bi-person-plus-fill",
            label: "Add Contact",
        },
        {
            path: "/favorites",
            icon: "bi-star-fill",
            label: "Favorites",
        },
        {
            path: "/profile",
            icon: "bi-person-circle",
            label: "Profile",
        },
    ];

    const handleLogout = async () => {
        try {
            await logout();
            navigate("/");
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="sidebar">

            <div className="sidebar-logo">
                <i className="bi bi-person-lines-fill fs-2"></i>
                <h4 className="mt-2">ContactBook</h4>
            </div>

            <div className="sidebar-menu">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            isActive
                                ? "sidebar-link active-link"
                                : "sidebar-link"
                        }
                    >
                        <i className={`bi ${item.icon}`}></i>
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </div>

            <div className="sidebar-footer">

                <small className="text-light">
                    Logged in as
                </small>

                <h6 className="text-white mb-3">
                    {user?.username || "User"}
                </h6>

                <button
                    className="btn btn-danger w-100"
                    onClick={handleLogout}
                >
                    <i className="bi bi-box-arrow-right me-2"></i>
                    Logout
                </button>

            </div>

        </div>
    );
}

export default Sidebar;