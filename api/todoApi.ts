
import api from "./api";

export const getAllCategories = async () => {
  const res = await api.get("todo/get-category")
  return res;
}

export const CreateTask = async (data:any)=>{
  const res = await api.post("todo/create-task",data)
  return res;
}

export const getUserTasks = async ()=>{
  const res = await api.get('todo/get-tasks')
  return res
}

export const markAsInProgress = async(id:string)=>{
  const res = await api.put('todo/update-task',{id})
  return res
}

export const markAsCompleted = async(id:string)=>{
  const res = await api.put('todo/update-task-completed',{id})
  return res
}


export const deleteTask = async(id:any)=>{
  const res = await api.post('todo/delete-task',{id})
  return res
}

export const stats = async()=>{
  const res = await api.get('todo/stats')
  return res
}