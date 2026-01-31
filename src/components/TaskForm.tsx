import { useEffect } from "react";
import { useForm } from "../hooks/useForm";
import { validateTask } from "../utils/validators/taskValidator";
import type { Task } from "../models/Task";

interface TaskFormProps {
  onSubmit: (task:Task) => void;
  selectedTask: Task | null;
}

const TaskForm = ({ onSubmit, selectedTask }: TaskFormProps) => {
  const { values, setValues, errors, handleChange, handleSubmitValidation } =
    useForm<Task>(
      {
        title: "",
        description: "",
        completed: false,
      },
      validateTask,
    );

  useEffect(() => {
    if (selectedTask) {
      setValues(selectedTask);
    }
  }, [selectedTask, setValues]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (handleSubmitValidation()) {
      const formattedTask: Task = {
        ...values,
   
      };
      onSubmit(formattedTask);
      setValues({ title: "", description: "", completed: false });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2 className="text-2xl font-bold mb-4">
        {selectedTask ? "✏️ Edit Task" : "➕ Add Task"}
      </h2>

      <input
        name="title"
        placeholder="Title"
        value={values.title}
        onChange={handleChange}
        className={`input ${errors.title ? "border-red-500 ring-red-300" : ""}`}
      />
      {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}

      <input
        name="description"
        placeholder="Description"
        value={values.description}
        onChange={handleChange}
        className={`input ${errors.description ? "border-red-500 ring-red-300" : ""}`}
      />
      {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}

     

      <button className="btn-primary w-full mt-4">Save Task</button>
    </form>
  );
};

export default TaskForm;
