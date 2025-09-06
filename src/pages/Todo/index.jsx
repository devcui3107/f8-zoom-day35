import { useState } from "react";
import styles from "./Todo.module.scss";
import clsx from "clsx";

// Biến tạm lưu ID
let uniqId = 0;

function Todo() {
  const strJSON = JSON.parse(localStorage.getItem("tasks"));

  const [inputValue, setInputValue] = useState("");
  const [todoList, setTodoList] = useState(strJSON ? strJSON : []);

  // Function Support:
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (inputValue.trim()) {
      setTodoList([
        ...todoList,
        {
          id: ++uniqId,
          label: inputValue,
          completed: false,
        },
      ]);

      setInputValue("");
    }
  };

  // Lưu mảng Tasks vào localStorage
  const temp = JSON.stringify(todoList);
  localStorage.setItem("tasks", temp);

  const handleCheckbox = (todoId) => {
    setTodoList(
      todoList.map((item) =>
        item.id === todoId ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const totalTaskAll = () => {
    return todoList.length;
  };

  const totalTaskCompleted = () => {
    let count = 0;
    todoList.forEach((item) => {
      if (item.completed) {
        count++;
      }
    });
    return count;
  };

  const totalTaskDoing = () => {
    const numTask = Number(totalTaskAll()) - Number(totalTaskCompleted());
    return numTask;
  };

  const handleDeleteTask = (taskId, taskName) => {
    const isConfirm = confirm(`Bạn có chắc muốn xoá task "${taskName}" không?`);
    if (!isConfirm) return;

    setTodoList(
      todoList.filter((item) => {
        return item.id !== taskId;
      })
    );
  };

  return (
    <main>
      <h1>Todo PAGE</h1>
      <div className={styles.todo}>
        <form action="" className={styles.todoForm} onSubmit={handleSubmit}>
          <input
            value={inputValue}
            type="text"
            className={styles.todoInput}
            onChange={handleInputChange}
            placeholder="Nhập task mới..."
          />
          <button type="submit" className={styles.todoSubmit}>
            Thêm
          </button>
        </form>
        {todoList.length !== 0 ? (
          <div className={styles.todoContent}>
            <ul className={styles.todoList}>
              {todoList.map((todo) => (
                <li
                  key={todo.id}
                  className={clsx(styles.todoItem, {
                    [styles.done]: todo.completed,
                  })}
                >
                  <input
                    type="checkbox"
                    name=""
                    id=""
                    className={styles.todoCheckbox}
                    onChange={() => handleCheckbox(todo.id)}
                    checked={todo.completed ? true : false}
                  />
                  <label className={styles.todoLabel}>{todo.label}</label>
                  <button
                    className={styles.todoDelete}
                    onClick={() => handleDeleteTask(todo.id, todo.label)}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M9 3v1H4v2h16V4h-5V3H9zm1 6h2v9h-2V9zm4 0h2v9h-2V9zM6 7h12v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7z" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
            <div className={styles.todoStatistics}>
              <div className={styles.todoStatistic}>
                Tổng:
                <span className={styles.todoStatisticNum}>
                  {totalTaskAll()}
                </span>
                {totalTaskAll() > 1 ? "tasks" : "task"}
              </div>
              <div className={styles.todoStatistic}>
                Hoàn thành:
                <span className={styles.todoStatisticNum}>
                  {totalTaskCompleted()}
                </span>
                {totalTaskCompleted() > 1 ? "tasks" : "task"}
              </div>
              <div className={styles.todoStatistic}>
                Còn lại:
                <span className={styles.todoStatisticNum}>
                  {totalTaskDoing()}
                </span>
                {totalTaskDoing() > 1 ? "tasks" : "task"}
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.todoEmpty}>
            Chưa có task nào. Hãy thêm task đầu tiên!
          </div>
        )}
      </div>
    </main>
  );
}

export default Todo;
