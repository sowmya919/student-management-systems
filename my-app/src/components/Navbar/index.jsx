import { Link, useNavigate } from "react-router-dom";
import "./index.css";

const Navbar = () => {
	const navigate = useNavigate();

	const onLogout = () => {
		localStorage.removeItem("user");
		navigate("/login", { replace: true });
	};
	return (
		<nav className="navbar">
			<h2 className="logo">TaskFlow</h2>

			<div className="nav-links">
				<Link to="/">Home</Link>
				<Link to="/contact">Contact Us</Link>
				<Link to="/profile">Profile</Link>
				<button type="button" className="logout-btn" onClick={onLogout}>
					Logout
				</button>
			</div>
		</nav>
	);
};

export default Navbar;
