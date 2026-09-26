import ProjectCard from "./ProjectCard";

const ProjectList = ({ projects, onEdit, onDelete }) => {
  return (
    <>
      <div id="projectsGrid" className="space-y-3.5 sm:space-y-4">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            {...project}
            project={project}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </>
  );
};

export default ProjectList;
