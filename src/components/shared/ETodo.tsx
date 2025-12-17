import { Button } from "../ui/button";
import { Edit } from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store";
import { useState } from "react";
import type { Todo } from "@/types/todoTypes";
import { editItem } from "@/store/slices/todoSlice";

type EditProps = {
  id: number;
};

function ETodo({ id }: EditProps) {
  const { todos } = useSelector((store: RootState) => store.todos);

  const todoData: Todo | undefined = todos.find((value) => value.id == id);

  const [name, setName] = useState<string>(todoData?.title ?? "");

  const [show, setShow] = useState<boolean>(false);

  const dispatch = useDispatch();

  const updateTodo = () => {
    const _payload = {
      id: id,
      title: name,
    };
    dispatch(editItem(_payload));
    setShow(false);
  };

  return (
    <Dialog open={show} onOpenChange={setShow}>
      <DialogTrigger asChild>
        <Button className="bg-green-500">
          <Edit />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Todo</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="grid gap-3">
            <Label htmlFor="name-1">Title</Label>
            <Input
              id="name-1"
              name="name"
              value={name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setName(e.currentTarget.value)
              }
            />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button onClick={updateTodo} type="button">
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ETodo;
