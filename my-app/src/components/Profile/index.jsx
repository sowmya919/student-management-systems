import "./index.css";

const Profile = () => {
	const student = JSON.parse(localStorage.getItem("user"));

	return (
		<div className="profile-container">
			<img
				src="https://randomuser.me/api/portraits/men/32.jpg"
				alt="profile"
				className="profile-image"
			/>

			<h1>{student.name}</h1>

			<p>{student.email}</p>
		</div>
	);
};

export default Profile;
