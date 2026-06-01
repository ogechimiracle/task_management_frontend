import AnalyticCard from "@/components/analytic";



function Dashboard(){
    return(
        <div>
            <p className="text-2xl font-bold text-black mt-4">Analytics</p>
            <div className="mt-4 mb-4 w-full grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-5">
                <AnalyticCard title="Total Task" value={12} link="/dashboard/tasks" / >
                <AnalyticCard title="Completed Task" value={6} link="/dashboard/tasks" />
                <AnalyticCard title="Pending Task" value={6} link="/dashboard/tasks" />
            </div>
        </div>
    )
}

export default Dashboard;