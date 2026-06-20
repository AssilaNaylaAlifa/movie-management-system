import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/");

    }

    return (

        <nav className="navbar">

            <div className="logo">

                🎬 Movie Management

            </div>

            <ul>

                <li>
                    <Link to="/dashboard">Dashboard</Link>
                </li>

                <li>
                    <Link to="/film">Data Film</Link>
                </li>

                <li>
                    <Link to="/profile">Profile</Link>
                </li>

                <li>

                    <button
                        className="logout-btn"
                        onClick={logout}
                    >
                        Logout
                    </button>

                </li>

            </ul>

        </nav>

    );

}

export default Navbar;