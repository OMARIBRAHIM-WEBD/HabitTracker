export function HabitList() {
  const habit = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" },
    { id: 3, name: "Tv" },
  ];
  if (habit.length === 0) {
    return (
      <p className="text-center text-zinc-500 py-12">
        No habits yet. Add one above to get started!
      </p>
    );
  }
  return (
    <p>
      {habit.map((h) => (
        <p>{h.name}</p>
      ))}
    </p>
  );
}
