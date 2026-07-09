import camelcaseKeys from "camelcase-keys";
import { supabaseAdmin } from "../config/supabase.js";
import { BadRequestError, InternalServerError  } from "../utils/error.js";

let taskReports = [
  { id: 1, projectId:123,userId: 1, description: "Fix login bug", durationInMinutes: 45, status: "pending"},
  { id: 2, projectId:534, userId: 1, description: "Write API docs", durationInMinutes: 30, status: "completed"},
];


let nextId = 3;

export async function getTaskReports(args){
    const {skip =0, limit = 10} = args;
const { data, error } = await supabaseAdmin
    .from("task_reports")
    .select("*")
    .range(skip, skip + limit - 1)
    .order("id", { ascending: true });

  if (error) {
    console.log(error);
    throw new InternalServerError("Task data fetch error.");
  }

  return camelcaseKeys(data, { deep: true });
}


export async function createTaskReport(args) {
  const { userId, projectId, description, durationInMinutes, previewUrl } = args;

  if (!userId) throw new BadRequestError("User id is required to create task report.");

  const { data, error } = await supabaseAdmin.rpc("create_task_report", {
    p_user_id: userId,
    p_project_id: projectId ?? null,
    p_description: description,
    p_mins: durationInMinutes,
    p_preview_url: previewUrl ?? null,
  });

  if (error) {
    console.log(error);
    throw new InternalServerError(error.message);
  }

  return camelcaseKeys(data, { deep: true });
}

export async function updateTaskReport(args) {
  const { taskId, userId, newTaskData } = args;

  if (!userId) throw new BadRequestError("User id is required to update task report.");
  if (!taskId) throw new BadRequestError("Task id is required to update task report.");
  if (!newTaskData) throw new BadRequestError("Task data is required to update task report.");

  const updatePayload = {
    ...(newTaskData.description !== undefined ? { description: newTaskData.description } : {}),
    ...(newTaskData.durationInMinutes !== undefined ? { duration_in_minutes: newTaskData.durationInMinutes } : {}),
    ...(newTaskData.status !== undefined ? { status: newTaskData.status } : {}),
    ...(newTaskData.previewUrl !== undefined ? { preview_url: newTaskData.previewUrl } : {}),
  };

  if (Object.keys(updatePayload).length === 0) {
    throw new BadRequestError("At least one field is required to update.");
  }

  const { data, error } = await supabaseAdmin
    .from("task_reports")
    .update(updatePayload)
    .eq("id", taskId)
    .select()
    .single();

  if (error) {
    console.log(error);
    throw new InternalServerError("Task update error.");
  }

  if (!data) {
    throw new BadRequestError(`Task with id ${taskId} not found.`);
  }

  return camelcaseKeys(data, { deep: true });
}


export async function deleteTaskReport(args) {
  const { taskIds, userId } = args;

  if (!userId) throw new BadRequestError("User id is required to delete task report.");
  if (!taskIds || !taskIds.length) throw new BadRequestError("taskIds array is required.");

  const { data, error } = await supabaseAdmin
    .from("task_reports")
    .delete()
    .in("id", taskIds)
    .select();

  if (error) {
    console.log(error);
    throw new InternalServerError("Task delete error.");
  }

  return camelcaseKeys(data, { deep: true });
}