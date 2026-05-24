import AddTask from "@/Components/AddTask/AddTask";
import Modal from "@/Components/Modal/Modal";
import TodoList from "@/Components/TodoList/TodoList";

export default function Home() {
  return (
    <div className="w-full min-h-screen">
      <AddTask />
      <TodoList />
    </div>
  );
}
