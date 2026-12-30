import { useState } from "react";
import { Link } from "react-router-dom";
import "./index.css";

const Register = () => {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [errorMsg, setErrorMsg] = useState("");

	const onSubmitRegister = async (event) => {
		event.preventDefault();

		if (name.trim() === "") {
			setErrorMsg("Name is Empty");
			return;
		} else if (email.trim() === "") {
			setEmail("Email is Empty");
			return;
		} else if (password.trim() === "") {
			setPassword("Password is Empty");
			return;
		} else if (!email.trim().endsWith("@gmail.com")) {
			setEmail("Email ends with @gmail.com");
			return;
		} else if (password.trim().length < 8) {
			setPassword("Password must greater than 8 length");
			return;
		}

		const studentDetails = {
			userId: crypto.randomUUID(),
			name: name,
			email: email,
			password: password,
		};

		try {
			const response = await fetch("http://localhost:3000/addStudent", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(studentDetails),
			});

			const data = await response.json();

			if (response.ok) {
				alert(data.message);

				setName("");
				setEmail("");
				setPassword("");
				setErrorMsg("");
			} else {
				setErrorMsg(data.message);
			}
		} catch (error) {
			console.log("Error:", error);
			alert("Something went wrong!");
		}
	};

	return (
		<div className="register-container">
			<h1 className="register-heading">Student Registration</h1>

			<form onSubmit={onSubmitRegister}>
				<input
					type="text"
					placeholder="Enter your name"
					className="input-style"
					value={name}
					onChange={(e) => setName(e.target.value)}
				/>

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
					Register
				</button>

				<p className="error-message">{errorMsg}</p>

				<p>
					Already have an account? <Link to="/login">Login</Link>
				</p>
			</form>
		</div>
	);
};

export default Register;
