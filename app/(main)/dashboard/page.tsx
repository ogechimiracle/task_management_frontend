'use client'

import { getUserTasks, stats } from "@/api/todoApi";
import AnalyticCard from "@/components/analytic";
import { useState, useEffect } from "react";
import { Bar, BarChart, Cell, Legend, Pie, PieChart, Tooltip, XAxis } from "recharts";
import { ChartContainer, type ChartConfig } from "@/components/ui/chart";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";



function Dashboard(){
    const [inProgressTask, setInProgressTask] = useState<any | number>(0)
    const [completedTask, setCompletedTask] = useState<any | number>(0);
    const [pendingTask, setPendingTask] = useState<any | number>(0);

    const [statsData, setStatData] = useState<any[]>([])
    const [pieChart, setPieChart] = useState<any[]>([])

    const [todo, setTodo] = useState<any []>([])

    useEffect(()=>{
        const getAllStats = async ()=>{
            const res = await stats()
            setCompletedTask(res.data.data.completed)
            setInProgressTask(res.data.data["in-progress"]);
            setPendingTask(res.data.data.pending)

            const completed = res.data.data.completed || 0;
            const inProgress = res.data.data["in-progress"] || 0;
            const pending = res.data.data.pending || 0;

            const formattedChartData = [
              { status: "Completed", count: res.data.data.completed || 0 },
              { status: "In Progress", count: res.data.data["in-progress"] || 0 },
              { status: "Pending", count: res.data.data.pending || 0 },
            ];


            setStatData(formattedChartData)

            setPieChart([
              { name: "Completed", value: completed },
              { name: "Remaining", value: pending + inProgress },
            ]);

        }
        getAllStats()
    },[])


    useEffect(()=>{
        const getTasks = async ()=>{
          const res = await getUserTasks()
          setTodo(res.data.data)
          console.log(res)
        }
        getTasks()
      },[])


    const chartData = statsData

   const chartConfig = {
     count: {
       label: "Tasks",
       color: "#2563eb",
     },
     completed: {
       label: "Completed",
       color: "#10b981", // Green
     },
     remaining: {
       label: "Remaining",
       color: "#f59e0b", // Amber/Orange
     },
   } satisfies ChartConfig;

    return (
      <div>
        <p className="text-2xl font-bold text-black mt-4">Dashboard</p>
        <div className="mt-4 mb-4 w-full grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-5">
          <AnalyticCard
            title="Completed Task"
            value={completedTask | 0}
            link="/dashboard/tasks"
          />
          <AnalyticCard
            title="In-progress Task"
            value={inProgressTask | 0}
            link="/dashboard/tasks"
          />
          <AnalyticCard
            title="Pending Task"
            value={pendingTask | 0}
            link="/dashboard/tasks"
          />
        </div>

        <div className="mt-8 px-5 rounded-lg bg-white shadow-sm">
          <p className="text-2xl font-bold text-black mt-4">Analytics</p>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-5">
            <div>
              <ChartContainer
                config={chartConfig}
                className="min-h-[200px] w-full"
              >
                <BarChart accessibilityLayer data={chartData}>
                  {/* Added XAxis so users know which bar is which */}
                  <XAxis dataKey="status" tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Bar dataKey="count" fill="var(--color-count)" radius={4} />
                </BarChart>
              </ChartContainer>
            </div>

            <div className=" grid place-content-center">
              <ChartContainer
                config={chartConfig}
                className="min-h-[270px] w-full max-w-[300px] mx-auto lg:mx-0"
              >
                <PieChart>
                  <Tooltip />
                  <Pie
                    data={pieChart}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={80}
                    outerRadius={100}
                    paddingAngle={12}
                    cornerRadius="50%"
                  >
                    <Cell fill="var(--color-completed)" />
                    <Cell fill="var(--color-remaining)" />
                  </Pie>
                  <Legend
                    layout="horizontal"
                    verticalAlign="bottom"
                    align="center"
                    iconType="circle"
                    iconSize={10}
                    wrapperStyle={{
                      paddingTop: "20px",
                      fontSize: "12px",
                      fontWeight: 500,
                    }}
                  />
                </PieChart>
              </ChartContainer>
            </div>
          </div>
        </div>

        <div className="px-5 py-2 rounded-lg bg-gray-50 shadow mt-8">
          <p className="text-2xl font-bold text-black py-1">Recents Tasks</p>

          <div className="mt-3">
            <Table>
              <TableCaption>A list of your recent tasks.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-25">S/N</TableHead>
                  <TableHead>Task Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Time Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {todo.length > 0 ? (
                  todo.slice(0,5).map((items: any, index: number) => (
                    <TableRow key={items.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>{items?.name}</TableCell>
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
        </div>
      </div>
    );
}

export default Dashboard;