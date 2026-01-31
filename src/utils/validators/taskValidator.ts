
import type { Task } from "../../models/Task";

export const validateTask = (values: Task) => {
  const errors: Partial<Record<keyof Task, string>> = {};

  // title
  if (!values.title.trim()) {
    errors.title = "Title is required";
  } else if (values.title.length < 3) {
    errors.title = "Title must be at least 3 characters";
  }

   // description
  if (!values.description.trim()) {
    errors.description = "Description is required";
  } else if (values.description.length < 3) {
    errors.description = "Description must be at least 3 characters";
      
  }
  // Completed  
  if (values.completed === undefined || values.completed === null) { 
    errors.completed = "Completion status is required"; 
  } else if (typeof values.completed !== "boolean") { 
    errors.completed = "Completion status must be boolean"; 
  }

  return errors;
};
