import Project, { IProject } from '@models/projectModel';

export const createProjectService = async (data: Partial<IProject>) => {
  return await Project.create(data);
};

export const getProjectsService = async () => {
  return await Project.find();
};

export const getProjectService = async (id: string) => {
  return await Project.findById(id);
};

export const updateProjectService = async (id: string, data: Partial<IProject>) => {
  return await Project.findByIdAndUpdate(id, data, { new: true });
};

export const deleteProjectService = async (id: string) => {
  return await Project.findByIdAndDelete(id);
};
