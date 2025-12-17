import type { Todo } from "@/types/todoTypes";
import { Button } from "../ui/button";
import { Trash } from "lucide-react";
import { useDispatch } from "react-redux";
import { removeTodo } from "@/store/slices/todoSlice";
import ETodo from "./ETodo";

interface TodoProps {
  todoData: Todo;
}

function TodoItem({ todoData }: TodoProps) {
  const { title, id } = todoData;

  const dispatch = useDispatch();

  const deleteTodo = () => {
    const _payload = {
      id,
      title,
    };
    dispatch(removeTodo(_payload));
  };

  return (
    <div className="flex justify-between items-center mb-3 last:mb-0">
      <div>{title}</div>
      <div className="flex items-center gap-3">
        <Button onClick={deleteTodo} className="bg-red-500">
          <Trash />
        </Button>
        <ETodo id={id} />
      </div>
    </div>
  );
}

export default TodoItem;
