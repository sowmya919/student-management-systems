import { Component } from "react";
import "./index.css";
import TaskItem from "../TaskItem";

class TaskManagement extends Component {
	state = {
		todos: [],
		taskName: "",
	};

	onChangeInputValue = (event) => {
		this.setState({ taskName: event.target.value });
	};

	onChangeStatus = async (todoId) => {
		const { todos } = this.state;

		const selectedTodo = todos.find((eachItem) => eachItem.todoId === todoId);

		const updatedStatus = !selectedTodo.active;

		try {
			const response = await fetch(
				`http://localhost:3000/updateTodo/${todoId}`,
				{
					method: "PUT",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify({
						active: updatedStatus,
					}),
				},
			);

			const data = await response.json();

			if (response.ok) {
				const updatedTodos = todos.map((eachItem) => {
					if (eachItem.todoId === todoId) {
						return {
							...eachItem,
							active: updatedStatus,
						};
					}
					return eachItem;
				});

				this.setState({ todos: updatedTodos });
			} else {
				alert(data.message);
			}
		} catch (error) {
			console.log(error);
			alert("Something went wrong!");
		}
	};

	onSubmitTodo = async () => {
		const { taskName, todos } = this.state;

		// Check whether task is empty
		if (taskName.trim() === "") {
			alert("Task should not be empty");
			return;
		}

		const newTodo = {
			todoId: crypto.randomUUID(),
			todoName: taskName,
			active: false,
		};

		try {
			const response = await fetch("http://localhost:3000/addTodo", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(newTodo),
			});

			const data = await response.json();

			if (response.ok) {
				const newList = [...todos, newTodo];

				this.setState({
					todos: newList,
					taskName: "",
				});

				alert(data.message);
			} else {
				alert(data.message);
			}
		} catch (error) {
			console.log("Error:", error);
			alert("Something went wrong!");
		}
	};

	onDeleteItem = async (todoId) => {
		try {
			const response = await fetch(
				`http://localhost:3000/deleteTodo/${todoId}`,
				{
					method: "DELETE",
				},
			);

			const data = await response.json();

			if (response.ok) {
				const updatedTodos = this.state.todos.filter(
					(eachItem) => eachItem.todoId !== todoId,
				);

				this.setState({ todos: updatedTodos });
			} else {
				alert(data.message);
			}
		} catch (error) {
			console.log(error);
			alert("Something went wrong!");
		}
	};

	filterActiveElements = () => {
		const { todos } = this.state;
		const filteredTodos = todos.filter((ele) => ele.active === false);
		return filteredTodos.length;
	};

	filterCompleteElements = () => {
		const { todos } = this.state;
		const filteredTodos = todos.filter((ele) => ele.active === true);
		return filteredTodos.length;
	};

	componentDidMount = async () => {
		try {
			const response = await fetch("http://localhost:3000/allTodos");

			const data = await response.json();

			if (response.ok) {
				this.setState({
					todos: data.todos,
				});
			} else {
				alert(data.message);
			}
		} catch (error) {
			console.log("Error:", error);
		}
	};

	render() {
		const { taskName, todos } = this.state;

		return (
			<div className="todo-container">
				<div className="text-container">
					<h1 className="main-heading">TASK FLOW APPLICATION</h1>
					<ul className="list-items">
						<li>Plan</li>
						<li>Organize</li>
						<li>Get Things Done</li>
					</ul>
				</div>
				<div className="input-container">
					<input
						type="text"
						placeholder="Enter a new todo..."
						className="input-todo"
						onChange={this.onChangeInputValue}
						value={taskName}
					/>
					<button
						type="button"
						className="button-style"
						onClick={this.onSubmitTodo}
					>
						+ Add Task
					</button>
				</div>
				<div className="count-buttons-container">
					<div className="inner-buttons-container">
						<button type="button" className="button-style sort-button all">
							All({todos.length})
						</button>
						<button type="button" className="button-style sort-button pending">
							Active({this.filterActiveElements()})
						</button>
						<button
							type="button"
							className="button-style sort-button completed-btn"
						>
							Completed({this.filterCompleteElements()})
						</button>
					</div>
				</div>
				<hr />
				<ul className="unordered-container">
					{todos.length === 0 ? (
						<div className="no-todos-container">
							<img
								src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxivFBPGgZ-71iFvM6T3_IERZqZ_aczixL9SWyYAP0pQ&s=10"
								alt="no-todos"
								className="not-found"
							/>
						</div>
					) : (
						todos.map((ele) => (
							<TaskItem
								eachItem={ele}
								onChangeStatus={this.onChangeStatus}
								onDeleteItem={this.onDeleteItem}
								key={ele.todoId}
							/>
						))
					)}
				</ul>
			</div>
		);
	}
}

export default TaskManagement;
