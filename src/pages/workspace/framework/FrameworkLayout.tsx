import { Outlet, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useNexusStore } from '../../../store/useStore';

export default function FrameworkLayout() {
  const { projectId } = useParams();
  const projects = useNexusStore((s) => s.projects);
  const setCurrentProject = useNexusStore((s) => s.setCurrentProject);

  useEffect(() => {
    const project = projects.find((p) => p.projectId === projectId);
    if (project) setCurrentProject(project);
  }, [projectId, projects, setCurrentProject]);

  return <Outlet />;
}
