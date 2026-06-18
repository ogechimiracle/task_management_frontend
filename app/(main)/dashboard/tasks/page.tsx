"use client";

import { CreateTask, deleteTask, getAllCategories, getUserTasks, markAsCompleted, markAsInProgress } from "@/api/todoApi";
import Modal from "@/components/modal";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState,useEffect } from "react";
import { toast } from "react-toastify";
import {useRouter} from "next/navigation"
import {MdMoreVert} from "react-icons/md"



function Tasks() {
  const [isModelOpen, setIsModelOpen]= useState<boolean>(false)
  const [categories, setCategories] = useState<any>([])
  const [category, SetCatgory]= useState<string>("")
  const [taskName, setTaskName] = useState<string>("")
  const [description, setDescription] = useState<string>("")
  const [todo, setTodo]= useState<any>([])
  const [refresh, setRefresh] = useState<boolean>(false)
  const [showViewModal, setShowViewModal] = useState<boolean>(false)
  const [selectedTask, setSelectedTask]= useState<any>([])

  const router = useRouter();

  const openModal=()=>{
    setIsModelOpen(true)
  }

  const closeModal=()=>{
    setIsModelOpen(false)
  }

  const openViewModal = () => {
    setShowViewModal(true);
  };

  const closeViewModal = () => {
    setShowViewModal(false);
  };

  useEffect(()=>{

    const getCat = async ()=>{
      const res = await getAllCategories();
      setCategories(res.data.data)
    }

    getCat()
  },[])


  useEffect(()=>{
    const getTasks = async ()=>{
      const res = await getUserTasks()
      setTodo(res.data.data)
      console.log(res)
    }
    getTasks()
  },[refresh])

  const handleCreateTask = async (e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    const data = {
      name: taskName,
      description,
      category_id: category
    }
    try {
      const res = await CreateTask(data);
      toast.success("Task created successfully")
      setTodo((prev:any)=>[...prev,res.data.data])
      setRefresh(true)
      setTaskName("")
      setDescription("")
      closeModal()
    } catch (error:any) {
      if (error.response?.status === 401) {
        localStorage.removeItem("user");
        router.push("/"); // Works perfectly here!
        toast.error("Session expired. Please log in again.");
      }
    }
   
  }


  const handleInProgress = async(id:string)=>{
    const result = await markAsInProgress(id)
    if(result?.data?.status){
      setRefresh(!refresh)
      toast.success(result.data.message)
    }else{
      toast.error(result.data.message)
    }
  }

  const handleCompleted = async (id: string) => {
    const result = await markAsCompleted(id);
    if (result?.data?.status) {
      setRefresh(!refresh);
      toast.success(result.data.message);
    } else {
      toast.error(result.data.message);
    }
  };


 const handleDeleteTask = async (id:string)=>{
  const result = await deleteTask(id);
  if (result?.data?.status) {
    setRefresh(!refresh);
    toast.success(result.data.message);
  } else {
    toast.error(result.data.message);
  }
 }


 const handleViewTask = (item:any)=>{
    setSelectedTask(item)
    setShowViewModal(true)
 }

  return (
    <div>
      <div className="mt-8 flex items-center justify-between">
        <div className="flex items-center gap-x-2">
          <p className="font-bold text-xl text-black ">Your Tasks</p>
          <div className="size-8 rounded-full bg-gray-800 grid place-content-center text-amber-400 ">
            {todo.length || 0}
          </div>
        </div>

        <button
          className="px-5 py-2.5 rounded-lg bg-black text-white font-semibold"
          onClick={openModal}
        >
          Create Task
        </button>
      </div>

      <div className="mt-6 bg-white shadow-sm rounded-lg ">
        <Table>
          <TableCaption>A list of your recent tasks.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-25">S/N</TableHead>
              <TableHead>Task Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created At</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {todo.length > 0 ? (
              todo.map((items: any, index: number) => (
                <TableRow key={items.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell
                    className={`${items?.status === "completed" && "line-through text-gray-500"}`}
                  >
                    {items?.name}
                  </TableCell>
                  <TableCell>{items.category?.name}</TableCell>
                  <TableCell>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${items.status === "pending" && "bg-red-300 text-black"} ${items.status === "completed" && "bg-green-500 text-black"} ${items.status === "in-progress" && "bg-yellow-400 text-black"}`}
                    >
                      {items.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    {new Date(items.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="px-3 py-1 rounded-lg bg-blue-500 text-white text-sm font-semibold">
                          <MdMoreVert size={25} />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuLabel>Task Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleViewTask(items)}>
                          View Task
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => handleDeleteTask(items.id)} disabled={items.status !=="completed"}
                        >
                          Delete
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          disabled={
                            items.status === "in-progress" ||
                            items.status === "completed"
                          }
                          onClick={() => handleInProgress(items.id)}
                        >
                          Mark as In-Progress
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          disabled={items.status === "completed"}
                          onClick={() => handleCompleted(items.id)}
                        >
                          Mark as Completed
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center py-10 font-bold text-red-600 dark:text-white text-lg"
                >
                  No tasks found. Create your first task!
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <Modal
        title="Create Task"
        onClose={closeModal}
        openModal={openModal}
        width="w-[600px]"
        isOpen={isModelOpen}
      >
        <form className="flex flex-col gap-5 mt-3" onSubmit={handleCreateTask}>
          <div>
            <label>Task Name</label>
            <input
              name="taskName"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              type="text"
              placeholder="Task Name"
              className="w-full border border-gray-300 rounded-md py-2.5 px-4"
            />
          </div>
          <div>
            <label>Task Category</label>
            <select
              name="category"
              value={category}
              onChange={(e) => SetCatgory(e.target.value)}
              className="w-full border border-gray-300 rounded-md py-2.5 px-4"
            >
              <option value="">Select Category</option>
              {categories.map((cat: any) => (
                <option key={cat.category_id} value={cat.category_id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Task Description</label>
            <textarea
              name="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Task Description"
              className="w-full border border-gray-300 rounded-md py-2.5 px-4"
            ></textarea>
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-lg bg-black text-white font-semibold"
          >
            Create Task
          </button>
        </form>
      </Modal>

      <Modal
        isOpen={showViewModal}
        title="View Task"
        width="w-[600px]"
        onClose={closeViewModal}
        openModal={openViewModal}
      >
        <div className="my-8 flex flex-col items-center gap-y-5">
          <div className="flex flex-row gap-x-4">
            <span className="font-bold text-black">Task Name</span>
            <span className="text-gray-500 font-bold">
              {selectedTask?.name}
            </span>
          </div>

          <div className="flex flex-row gap-x-4">
            <span className="font-bold text-black">Task Category</span>
            <span className="text-gray-500 font-bold">
              {selectedTask?.category?.name}
            </span>
          </div>

          <div className="flex flex-row gap-x-4">
            <span className="font-bold text-black">Task Details</span>
            <span className="text-gray-500 font-bold">
              {selectedTask?.description}
            </span>
          </div>

          <div className="flex flex-row gap-x-4">
            <span className="font-bold text-black">Status</span>
            <span className="text-gray-500 font-bold">
              {selectedTask?.status}
            </span>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default Tasks;
