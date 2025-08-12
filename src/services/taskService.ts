import Task, { ITask } from '@models/taskModel';

export const createTaskService = async (data: Partial<ITask>) => {
  return await Task.create(data);
};

export const getTasksService = async () => {
  return await Task.find();
};

export const getTaskService = async (id: string) => {
  return await Task.findById(id);
};

export const updateTaskService = async (id: string, data: Partial<ITask>) => {
  return await Task.findByIdAndUpdate(id, data, { new: true });
};

export const deleteTaskService = async (id: string) => {
  return await Task.findByIdAndDelete(id);
};
