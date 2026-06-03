"use client";

import { getAllCategories } from "@/api/todoApi";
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
import { useState,useEffect } from "react";



function Tasks() {
  const [isModelOpen, setIsModelOpen]= useState<boolean>(false)
  const [categories, setCategories] = useState<any>([])

  const openModal=()=>{
    setIsModelOpen(true)
  }

  const closeModal=()=>{
    setIsModelOpen(false)
  }

  useEffect(()=>{
    const getCat = async ()=>{
      const res = await getAllCategories();
      setCategories(res.data.data)
    }

    getCat()
  },[])

  return (
    <div>
      <div className="mt-8 flex items-center justify-between">
        <div className="flex items-center gap-x-2">
          <p className="font-bold text-xl text-black ">Your Tasks</p>
          <div className="size-8 rounded-full bg-gray-800 grid place-content-center text-amber-400 ">
            3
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
              <TableHead className="w-[100px]">S/N</TableHead>
              <TableHead>Task Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created At</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">1</TableCell>
              <TableCell>Task 1</TableCell>
              <TableCell>Category 1</TableCell>
              <TableCell>Paid</TableCell>
              <TableCell>2023-01-01</TableCell>
              <TableCell>
                <button className="px-3 py-1 bg-blue-500 text-white rounded-md">
                  Edit
                </button>
              </TableCell>
            </TableRow>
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
        <form className="flex flex-col gap-5 mt-3">
          <div>
            <label>Task Name</label>
            <input
              type="text"
              placeholder="Task Name"
              className="w-full border border-gray-300 rounded-md py-2.5 px-4"
            />
          </div>
          <div>
            <label>Task Category</label>
            <select className="w-full border border-gray-300 rounded-md py-2.5 px-4">
              {categories.map((cat: any) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Task Description</label>
            <textarea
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
    </div>
  );
}

export default Tasks;
