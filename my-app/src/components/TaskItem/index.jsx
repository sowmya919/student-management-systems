import "./index.css";

const TaskItem = (prop) => {
	const { eachItem, onChangeStatus, onDeleteItem } = prop;
	const { todoId, todoName, active } = eachItem;

	const changeStatusClick = () => {
		onChangeStatus(todoId);
	};

	const deleteItem = () => {
		onDeleteItem(todoId);
	};

	return (
		<div className="todo-item">
			<input type="checkbox" checked={active} onChange={changeStatusClick} />
			<h3 className={active ? "completed" : ""}>{todoName}</h3>
			<div className="button-container">
				<button type="button" onClick={deleteItem} className="delete-button">
					Delete
				</button>
			</div>
		</div>
	);
};

export default TaskItem;
