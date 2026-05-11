import { HabitForm } from "./components/HabitForm";
import { HabitList } from "./components/HabitList";
import { Header } from "./components/Header";

export default function App() {
  return (
    <div className="max-2xl mx-auto p-4 flex flex-col">
      <Header />
      <HabitForm />
      <HabitList />
    </div>
  );
}
