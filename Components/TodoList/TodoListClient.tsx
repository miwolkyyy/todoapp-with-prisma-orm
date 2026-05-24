"use client";
import { useState } from "react";
import Buttons from "./Buttons";
import { useRouter } from "next/navigation";
import { toggleCompleted } from "@/Api/toggleCompleted";

type TodoItem = {
  id: string;
  tasks: string;
  completed: boolean;
};

type TodoListClientProps = {
  todos: TodoItem[];
};

export default function TodoListClient({ todos }: TodoListClientProps) {
  const [filled, setFilled] = useState<boolean>(false);
  const router = useRouter();

  const handleToggle = async (item: TodoItem, checked: boolean) => {
    await toggleCompleted(item.id, checked);
    setFilled(!filled);
    router.refresh();
  };

  return (
    <div className="w-full h-[55dvh] bg-base-300">
      <ul className="bg-base-200 w-md mx-auto mt-6 p-2 space-y-2">
        {todos ? (
          todos.map((item) => (
            <li key={item.id} className="w-full bg-base-100 p-1.5 shadow-base-content flex items-center gap-2 justify-between">
              <div className="flex items-center gap-2">
                <input
                  checked={item.completed}
                  type="checkbox"
                  className="checkbox rounded-full border-base-content"
                  onChange={(e) => handleToggle(item, e.target.checked)}
                />
                <p className="text-xl">{item.tasks}</p>
              </div>
              <Buttons setFilled={setFilled} filled={filled} item={item} />
            </li>
          ))
        ) : (
          <p className="text-center text-xl text-red-700">no tasks yet</p>
        )}
      </ul>
    </div>
  );
}
