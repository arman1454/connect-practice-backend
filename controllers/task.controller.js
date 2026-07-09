import { tasksRequestTypes } from "../resources/types/task.js";
import { getTaskReports, createTaskReport, updateTaskReport, deleteTaskReport } from "../services/task.service.js";
import { BadRequestError } from "../utils/error.js";


export const getTasks = async (req, res) =>{
    const {requestType} = req.params;

    if(!requestType){
        throw new BadRequestError("Request type is required.");
    }

    let fetcherHandler = null;
    let args = null;
    let responseName = null;

    const skip = Number(req.query?.skip??0);
    const limit = Number(req.query?.limit??10);

    if(requestType === tasksRequestTypes.getTaskReports){
        args = {skip,limit};
        fetcherHandler = getTaskReports;
        responseName = "tasks";
    }

   if (!fetcherHandler || !responseName || !args) {
    throw new BadRequestError("Invalid request type.");
  }

  const data = await fetcherHandler(args);

  return res.json({
    [responseName]:data,
    skip: skip + limit
  });
}

export const createTask = async (req,res)=>{
    const {requestType} = req.params;

    if (!requestType) {
    throw new BadRequestError("Request type is required.");
  }

  let fetcherHandler = null;
  let args = null;
  let responseName = null;

  if(requestType === tasksRequestTypes.createTaskReport){
    const {projectId, description, durationInMinutes, previewUrl} = req.body;

    args = {
        userId:req.user.id,
        projectId,
        description,
        durationInMinutes,
        previewUrl,
    }
    fetcherHandler = createTaskReport;
    responseName = "task";
  }

  if (!fetcherHandler || !responseName || !args) {
    throw new BadRequestError("Invalid request type.");
  }

  const data = await fetcherHandler(args);

  return res.json({ [responseName]: data });
}


export const updateTask = async (req, res) => {
  const { requestType } = req.params;

  if (!requestType) {
    throw new BadRequestError("Request type is required.");
  }

  let fetcherHandler = null;
  let args = null;
  let responseName = null;

  if (requestType === tasksRequestTypes.updateTaskReport) {
    const { taskId, newTaskData } = req.body;

    if (!taskId) throw new BadRequestError("taskId is required.");
    if (!newTaskData) throw new BadRequestError("newTaskData is required.");

    args = { taskId, userId: req.user.id, newTaskData };
    fetcherHandler = updateTaskReport;
    responseName = "task";
  }

  if (!fetcherHandler || !responseName || !args) {
    throw new BadRequestError("Invalid request type.");
  }

  const data = await fetcherHandler(args);

  return res.json({ [responseName]: data });
};

export const deleteTask = async (req, res) => {
  const { taskIds } = req.body;

  if (!taskIds || !taskIds.length) {
    throw new BadRequestError("taskIds array is required.");
  }

  const args = { taskIds, userId: req.user.id };
  const data = await deleteTaskReport(args);

  return res.json({ task: data });
};

