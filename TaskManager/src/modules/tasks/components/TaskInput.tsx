import { useState } from "react";

interface TaskInputProps {
  addTask: (text: string) => void;
}

/*
DUMB COMPONENT

Responsibilities:
• Capture user input
• Send value to parent
*/

function TaskInput({ addTask }: TaskInputProps) {

  const [input, setInput] = useState<string>("");

  const handleSubmit = () => {
    if (!input.trim()) return;

    addTask(input);
    setInput("");
  };

  return (

    <div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleSubmit}>
        Add Task
      </button>

    </div>

  );

}

export default TaskInput;