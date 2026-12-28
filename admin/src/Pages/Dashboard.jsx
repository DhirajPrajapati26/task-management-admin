import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../Api/axios';
import { useTasks } from '../Context/TasksContext';
import StatCard from '../Components/StatCard';

const Dashboard = () => {
  const { tasks, loading } = useTasks();
  const [usersCount, setUsersCount] = useState(0);

  useEffect(() => {
    const fetchUsersCount = async () => {
      try {
        const res = await api.get('/users');
        const usersList = res.data.users || res.data || [];
        setUsersCount(usersList.length);
      } catch (err) {
        console.error('Failed to load users count:', err);
      }
    };

    fetchUsersCount();
  }, []);

  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter((t) => t.status === 'Pending').length;
  const completedTasks = tasks.filter((t) => t.status === 'Completed').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">
            Quick overview of your team’s task progress.
          </p>
        </div>
        <Link
          to="/create-task"
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition"
        >
          + New Task
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard title="Total Tasks" value={loading ? '-' : totalTasks} subtitle="All" color="blue" />
        <StatCard title="Pending" value={loading ? '-' : pendingTasks} subtitle="Waiting" color="yellow" />
        <StatCard title="Completed" value={loading ? '-' : completedTasks} subtitle="Done" color="green" />
        <StatCard title="Team Users" value={loading ? '-' : usersCount} subtitle="Active" color="red" />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="font-semibold text-gray-800">Recent Tasks</h2>
          <Link to="/tasks" className="text-sm text-blue-600 hover:underline">
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-6 py-3 font-medium">Task</th>
                <th className="px-6 py-3 font-medium">Assigned To</th>
                <th className="px-6 py-3 font-medium">Priority</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="4" className="px-6 py-6 text-center text-gray-500">
                    Loading...
                  </td>
                </tr>
              ) : tasks.slice(0, 5).length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-6 text-center text-gray-500">
                    No tasks found.
                  </td>
                </tr>
              ) : (
                tasks.slice(0, 5).map((task) => (
                  <tr key={task._id || task.id} className="hover:bg-gray-50">
                    <td className="px-6 py-3 font-medium text-gray-800">{task.title}</td>
                    <td className="px-6 py-3 text-gray-600">
                      {typeof task.assignedTo === 'object' && task.assignedTo !== null
                        ? task.assignedTo.name || task.assignedTo.email || 'Assigned'
                        : task.assignedTo || 'Unassigned'}
                    </td>
                    <td className="px-6 py-3 text-gray-600">{task.priority}</td>
                    <td className="px-6 py-3">
                      <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-700">
                        {task.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;