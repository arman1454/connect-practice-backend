import { BadRequestError } from "../utils/error.js";

let taskReports = [
  { id: 1, description: "Fix login bug", durationInMinutes: 45, status: "pending", userId: 1 },
  { id: 2, description: "Write API docs", durationInMinutes: 30, status: "completed", userId: 1 },
];


let nextId = 3;

export async function getTaskReports(args){
    const {skip =0, limit = 10} = args;

    return taskReports.slice(skip,skip+limit);
}


export async function createTaskReport(args){
    const {userId, description, durationInMinutes} = args;

    const newTask = {
        id: nextId++,
        description,
        durationInMinutes,
        status:"pending",
        userId,
    }

    taskReports.push(newTask);
    return newTask;
}

export async function updateTaskReport(args) {
  const { taskId, userId, newTaskData } = args;

  const task = taskReports.find((t) => t.id === taskId);
  if (!task) {
    throw new BadRequestError(`Task with id ${taskId} not found.`);
  }

  if (newTaskData.description !== undefined) task.description = newTaskData.description;
  if (newTaskData.durationInMinutes !== undefined) task.durationInMinutes = newTaskData.durationInMinutes;
  if (newTaskData.status !== undefined) task.status = newTaskData.status;

  return task;
}


export async function deleteTaskReport(args) {
  const { taskIds } = args;

  const deleted = [];
  taskReports = taskReports.filter((t) => {
    if (taskIds.includes(t.id)) {
      deleted.push(t);
      return false; // remove it
    }
    return true; // keep it
  });

  return deleted;
}