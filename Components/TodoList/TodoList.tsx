import { GetData } from "@/Api/GetData";
import TodoListClient from "./TodoListClient";

export default async function TodoList() {
  const todos = await GetData();
  return <TodoListClient todos={todos} />;
}
