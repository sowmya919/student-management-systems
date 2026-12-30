import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
	const user = localStorage.getItem("user");

	if (user !== null) {
		return <Navigate to="/" replace />;
	}

	return children;
};

export default PublicRoute;
