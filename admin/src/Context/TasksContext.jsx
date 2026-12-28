import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../Api/axios";
import socket from "../Api/socket";

const TasksContext = createContext();

export const TasksProvider = ({ user, children }) => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    // 1. Fetch tasks once when user logs in
    useEffect(() => {
        if (!user?._id) {
            setTasks([]);
            setLoading(false);
            return;
        }

        const fetchTasks = async () => {
            setLoading(true);
            try {
                const res = await api.get("/tasks");
                setTasks(res.data.tasks || res.data || []);
            } catch (err) {
                console.error("Failed to fetch tasks:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchTasks();
    }, [user?._id]);

    // 2. Single global Socket.IO listener set (never unmounts on page switch)
    useEffect(() => {
        if (!user?._id) return;

        const handleTaskCreated = (newTask) => {
            setTasks((prev) => {
                const newId = String(newTask._id || newTask.id);
                if (prev.some((t) => String(t._id || t.id) === newId)) return prev;
                return [newTask, ...prev];
            });
        };

        const handleTaskStatusUpdated = (updatedTask) => {
            const updatedId = String(updatedTask._id || updatedTask.id);
            setTasks((prev) =>
                prev.map((task) =>
                    String(task._id || task.id) === updatedId
                        ? {
                            ...task,
                            ...updatedTask,
                            assignedTo:
                                typeof updatedTask.assignedTo === "object" && updatedTask.assignedTo !== null
                                    ? updatedTask.assignedTo
                                    : task.assignedTo,
                        }
                        : task
                )
            );
        };

        socket.on("taskCreated", handleTaskCreated);
        socket.on("taskStatusUpdated", handleTaskStatusUpdated);

        return () => {
            socket.off("taskCreated", handleTaskCreated);
            socket.off("taskStatusUpdated", handleTaskStatusUpdated);
        };
    }, [user?._id]);

    return (
        <TasksContext.Provider value={{ tasks, setTasks, loading }}>
            {children}
        </TasksContext.Provider>
    );
};

export const useTasks = () => useContext(TasksContext);