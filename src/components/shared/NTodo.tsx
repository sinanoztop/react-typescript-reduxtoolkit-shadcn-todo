import React, { useState } from "react";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import { Input } from "../ui/input";
import type { Todo } from "@/types/todoTypes";
import { useDispatch } from "react-redux";
import { createTodo } from "@/store/slices/todoSlice";

function NTodo() {
  const [name, setName] = useState<string>("");

  const dispatch = useDispatch();

  const addNewTodo = () => {
    const _payload: Todo = {
      id: Math.floor(Math.random() * 99999),
      title: name,
    };

    dispatch(createTodo(_payload));

    setName("");
  };

  return (
    <div className="">
      <div className="mb-4 font-medium text-lg text-gray-900">Todo List</div>
      <div className="flex justify-between gap-4 items-center">
        <Input
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setName(e.target.value)
          }
          value={name}
        />
        <Button
          onClick={addNewTodo}
          className="flex items-center gap-1 cursor-pointer"
        >
          Add
          <Plus />
        </Button>
      </div>
    </div>
  );
}

export default NTodo;
