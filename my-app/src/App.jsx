import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import "./index.css";
import Register from "./components/RegisterPage";
import Login from "./components/LoginPage";
import Home from "./components/Home";
import Contact from "./components/ContactUs";
import Profile from "./components/Profile";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import NotFound from "./components/NotFound/NotFound";

function App() {
	const location = useLocation();
	return (
		<>
			{location.pathname !== "/register" && location.pathname !== "/login" && (
				<Navbar />
			)}
			<Routes>
				<Route
					path="/register"
					element={
						<PublicRoute>
							<Register />
						</PublicRoute>
					}
				/>
				<Route
					path="/login"
					element={
						<PublicRoute>
							<Login />
						</PublicRoute>
					}
				/>
				<Route
					path="/"
					element={
						<ProtectedRoute>
							<Home />
						</ProtectedRoute>
					}
				/>
				<Route
					path="/contact"
					element={
						<ProtectedRoute>
							<Contact />
						</ProtectedRoute>
					}
				/>
				<Route
					path="/profile"
					element={
						<ProtectedRoute>
							<Profile />
						</ProtectedRoute>
					}
				/>
				<Route path="*" element={<NotFound />} />
			</Routes>
		</>
	);
}

export default App;
