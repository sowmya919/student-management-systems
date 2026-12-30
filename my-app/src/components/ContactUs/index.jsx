import "./index.css";

const Contact = () => {
	return (
		<div className="contact-container">
			<h1>Contact Us</h1>
			<p>We would love to hear from you!</p>

			<div className="contact-details">
				<h3>Name: Rahul Kumar</h3>
				<h3>Email: rahul@gmail.com</h3>
				<h3>Phone: 9876543210</h3>
				<h3>Address: Hyderabad, India</h3>
			</div>

			<div className="contact-message">
				<h3>About Us</h3>
				<p>
					Welcome to TaskFlow! We help you organize your daily tasks, manage
					your time and improve your productivity. Feel free to contact us
					anytime.
				</p>
			</div>
		</div>
	);
};

export default Contact;
