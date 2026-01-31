import type { Task } from "../models/Task"; 
 
interface TaskCardProps { 
  task: Task; 
  onEdit: (task: Task) => void; 
  onToggle: (id: number) => void; 
  onDelete: (id: number) => void; 
} 
 
const TaskCard = ({ task, onEdit, onToggle, onDelete }: TaskCardProps) => { 
  return ( 
    <div className="card"> 
      <div className="flex justify-between items-center mb-3"> 
        <h3 className="text-xl font-bold text-gray-800">{task.title}</h3> 
        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full"> 
          {task.completed ? "Completed" : "Not completed"} 
        </span> 
      </div> 
 
      <p className="text-gray-600 mb-3">🏬 {task.description}</p> 
 
      <button 
        onClick={() => task.id && onToggle(task.id)} 
        className="btn-secondary w-full mb-3" 
      > 
        {task.completed ? "Mark as Not Completed" : "Mark as Completed"} 
      </button> 
      <div className="flex flex-col gap-3 mt-4"> 
       
        <button 
          onClick={() => onEdit(task)} 
          className={`btn-secondary w-full ${ 
            task.completed ? "opacity-50 cursor-not-allowed" : "" 
          }`} 
          disabled={task.completed} 
          title={task.completed ? "Cannot edit completed task" : "Edit Task"} 
        > 
          Edit Task 
        </button> 
 
      
        <button 
          onClick={() => task.id && onDelete(task.id)} 
          className={`btn-secondary w-full bg-red-500 ${ 
            task.completed ? "opacity-50 cursor-not-allowed mt-0" : "mt-3" 
          }`} 
          disabled={task.completed} 
          title={ 
            task.completed ? "Cannot delete completed task" : "Delete Task" 
          } 
        > 
          Delete Task 
        </button> 
      </div> 
    </div> 
  ); 
}; 
 
export default TaskCard;