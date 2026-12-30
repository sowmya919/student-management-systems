import { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "./index.css";

const Login = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [errorMsg, setErrorMsg] = useState("");

	const navigate = useNavigate();

	// Check login status

	const user = localStorage.getItem("user");

	if (user !== null) {
		return <Navigate to="/" replace />;
	}

	const onSubmitLogin = async (event) => {
		event.preventDefault();

		setErrorMsg("");

		if (email.trim() === "") {
			setErrorMsg("Email is required");
			return;
		} else if (password.trim() === "") {
			setErrorMsg("Password is required");
			return;
		}

		const loginDetails = {
			email: email,
			password: password,
		};

		try {
			const response = await fetch("http://localhost:3000/login", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(loginDetails),
			});

			const data = await response.json();

			if (response.ok) {
				setEmail("");
				setPassword("");

				const userData = {
					id: data.student.userId,
					name: data.student.name,
					email: data.student.email,
				};

				localStorage.setItem("user", JSON.stringify(userData));

				// Navigate to Home page
				navigate("/");
			} else {
				setErrorMsg(data.message);
			}
		} catch (error) {
			console.log(error);
			setErrorMsg("Something went wrong!");
		}
	};

	return (
		<div className="login-container">
			<h1>Login</h1>

			<form onSubmit={onSubmitLogin}>
				<input
					type="email"
					placeholder="Enter your email"
					className="input-style"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
				/>

				<input
					type="password"
					placeholder="Enter your password"
					className="input-style"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
				/>

				<button type="submit" className="button-style">
					Login
				</button>

				<p className="error-message">{errorMsg}</p>

				<p>
					Don't have an account? <Link to="/register">Register</Link>
				</p>
			</form>
		</div>
	);
};

export default Login;
