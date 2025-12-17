import type { RootState } from "@/store";
import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";
import type { Todo } from "@/types/todoTypes";

function TodoList() {
  const { todos } = useSelector((store: RootState) => store.todos);

  return (
    <div className="mt-4">
      {todos &&
        todos.map((value: Todo) => {
          return <TodoItem key={value.id} todoData={value} />;
        })}
    </div>
  );
}

export default TodoList;
