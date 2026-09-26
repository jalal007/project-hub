import ProjectCard from "./ProjectCard";

const ProjectList = ({ projects, onEdit, onDelete, favoriteOnly }) => {
  let filtered = [...projects];
  if (favoriteOnly) {
    filtered = filtered.filter((project) => project.favorite);
  }

  return (
    <>
      <div id="projectsGrid" className="space-y-3.5 sm:space-y-4">
        {filtered.map((project) => (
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
