import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../Api/axios';
import { useTasks } from '../Context/TasksContext';

const STATUS_FILTERS = ['All', 'Pending', 'In Progress', 'Completed'];

const statusBadgeClasses = {
  Pending: 'bg-yellow-100 text-yellow-700',
  'In Progress': 'bg-blue-100 text-blue-700',
  Completed: 'bg-green-100 text-green-700',
};

const Tasks = () => {
  const { tasks, setTasks, loading } = useTasks();
  const [filter, setFilter] = useState('All');
  const [error, setError] = useState('');

  const filteredTasks = useMemo(() => {
    if (filter === 'All') return tasks;
    return tasks.filter((task) => task.status === filter);
  }, [tasks, filter]);

  const handleDeleteTask = async (taskId) => {
    try {
      setError('');
      await api.delete(`/tasks/${taskId}`);
      setTasks((prev) =>
        prev.filter((t) => String(t._id || t.id) !== String(taskId))
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete task.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Tasks</h1>
          <p className="text-sm text-gray-500 mt-1">
            View, filter, and manage all assigned tasks.
          </p>
        </div>
        <Link
          to="/create-task"
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition"
        >
          + Create Task
        </Link>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {STATUS_FILTERS.map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              filter === status
                ? 'bg-blue-600 text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-6 py-3 font-medium">Title</th>
                <th className="px-6 py-3 font-medium">Assigned To</th>
                <th className="px-6 py-3 font-medium">Priority</th>
                <th className="px-6 py-3 font-medium">Due Date</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-6 py-6 text-center text-gray-500">
                    Loading...
                  </td>
                </tr>
              ) : filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-6 text-center text-gray-500">
                    No tasks found.
                  </td>
                </tr>
              ) : (
                filteredTasks.map((task) => {
                  const taskId = task._id || task.id;
                  return (
                    <tr key={taskId} className="hover:bg-gray-50">
                      <td className="px-6 py-3 font-medium text-gray-800">
                        {task.title}
                      </td>
                      <td className="px-6 py-3 text-gray-600">
                        {typeof task.assignedTo === 'object' && task.assignedTo !== null
                          ? task.assignedTo.name || task.assignedTo.email || 'Assigned'
                          : task.assignedTo || 'Unassigned'}
                      </td>
                      <td className="px-6 py-3 text-gray-600">{task.priority}</td>
                      <td className="px-6 py-3 text-gray-600">
                        {task.dueDate
                          ? new Date(task.dueDate).toLocaleDateString()
                          : '-'}
                      </td>
                      <td className="px-6 py-3">
                        <span
                          className={`px-2.5 py-0.5 text-xs font-medium rounded-full ${
                            statusBadgeClasses[task.status] || 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {task.status}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-right">
                        <button
                          onClick={() => handleDeleteTask(taskId)}
                          className="text-red-600 hover:underline font-medium"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Tasks;