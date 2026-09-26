import ProjectCard from "./ProjectCard";
import EmptyState from "./EmptyState";

function ProjectList({
  projects,
  setProjects,
  search,
  category,
  status,
  sort,
  favoriteOnly,
  setEditingId,
  setFormData,
}) {
  let filtered = [...projects];

  /* Search */
  filtered = filtered.filter((project) =>
    (project.projectName || "")
      .toLowerCase()
      .includes((search || "").toLowerCase()),
  );

  /* Category */
  if (category !== "ALL") {
    filtered = filtered.filter((project) => project.category === category);
  }

  /* Status */
  if (status !== "ALL") {
    filtered = filtered.filter((project) => project.status === status);
  }

  /* Favorite */
  if (favoriteOnly) {
    filtered = filtered.filter((project) => project.favorite);
  }

  /* Sort */
  switch (sort) {
    case "name-asc":
      filtered.sort((a, b) => a.projectName.localeCompare(b.projectName));
      break;

    case "name-desc":
      filtered.sort((a, b) => b.projectName.localeCompare(a.projectName));
      break;

    case "budget-asc":
      filtered.sort((a, b) => a.budget - b.budget);
      break;

    case "budget-desc":
      filtered.sort((a, b) => b.budget - a.budget);
      break;

    default:
      break;
  }

  if (!filtered.length) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-4">
      {filtered.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          projects={projects}
          setProjects={setProjects}
          setEditingId={setEditingId}
          setFormData={setFormData}
        />
      ))}
    </div>
  );
}

export default ProjectList;
