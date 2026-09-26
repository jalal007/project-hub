import { getDomain } from "../data.js";

function ProjectCard({
  project,
  projects,
  setProjects,
  setEditingId,
  setFormData,
}) {
  const total = project.budget * project.quantity;
  const updateProject = (updatedData) => {
    const updatedProjects = projects.map((item) =>
      item.id === project.id ? { ...item, ...updatedData } : item,
    );
    setProjects(updatedProjects);
  };
  const handleEdit = () => {
    setEditingId(project.id);

    setFormData({
      projectName: project.projectName,
      clientName: project.clientName,
      projectUrl: project.projectUrl,
      category: project.category,
      budget: project.budget,
    });
  };
  const increase = () => {
    updateProject({
      quantity: project.quantity + 1,
    });
  };

  const decrease = () => {
    if (project.quantity === 1) return;

    updateProject({
      quantity: project.quantity - 1,
    });
  };

  const toggleFavorite = () => {
    updateProject({
      favorite: !project.favorite,
    });
  };

  const toggleStatus = () => {
    updateProject({
      status: project.status === "Pending" ? "Completed" : "Pending",
    });
  };

  const remove = () => {
    const confirmDelete = window.confirm("Delete this project?");

    if (!confirmDelete) return;

    setProjects(projects.filter((item) => item.id !== project.id));
  };

  return (
    <article className="project-card bg-[#121215] border border-zinc-800 hover:border-zinc-700 rounded-2xl p-4 sm:p-5 transition-all relative group shadow-sm">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          <span className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-violet-500/10 text-violet-400 border border-violet-500/20">
            {project.category}
          </span>
          <span
            className={`status-indicator px-2 py-0.5 text-[11px] font-medium rounded-md border inline-flex items-center gap-1 ${
              project.status === "Completed"
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                : "bg-amber-500/10 text-amber-400 border-amber-500/20"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                project.status === "Completed"
                  ? "bg-emerald-400"
                  : "bg-amber-400"
              }`}
            ></span>
            <span>{project.status}</span>
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={toggleFavorite}
            className="favorite-btn p-1.5 rounded-lg text-zinc-500 hover:text-amber-400 hover:bg-zinc-800 transition-colors cursor-pointer"
            title="Favorite"
          >
            {project.favorite ? "★" : "☆"}
          </button>

          <button
            onClick={handleEdit}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
            title="Edit"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              ></path>
            </svg>
          </button>

          <button
            onClick={remove}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-zinc-800 transition-colors cursor-pointer"
            title="Delete"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              ></path>
            </svg>
          </button>
        </div>
      </div>

      <div className="space-y-1 mb-3.5">
        <h4 className="text-sm sm:text-base font-bold text-white tracking-tight group-hover:text-zinc-200 transition-colors">
          {project.projectName}
        </h4>
        <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-1 text-zinc-300">
            Client:
            <strong className="text-zinc-200 font-semibold">
              {project.clientName}
            </strong>
          </span>
          <span className="text-zinc-700 hidden sm:inline">•</span>
          <a
            href={project.projectUrl}
            target="_blank"
            className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 hover:underline font-mono-code"
          >
            <span>{getDomain(project.projectUrl)}</span>
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              ></path>
            </svg>
          </a>
        </div>
      </div>

      <div className="pt-3 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
        <div className="flex items-center gap-1.5 bg-zinc-950 px-2 py-1 rounded-xl border border-zinc-800">
          <span className="text-[11px] text-zinc-400">Qty:</span>
          <div className="flex items-center gap-1">
            <button
              onClick={decrease}
              className="w-5 h-5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center text-xs font-bold transition-all active:scale-90 cursor-pointer"
            >
              -
            </button>
            <span className="qty-display text-xs font-mono-code font-bold text-white px-1.5">
              {project.quantity}
            </span>
            <button
              onClick={increase}
              className="w-5 h-5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center text-xs font-bold transition-all active:scale-90 cursor-pointer"
            >
              +
            </button>
          </div>
        </div>

        <div className="text-right">
          <div className="text-[10px] text-zinc-500 font-mono-code">
            Unit: ${project.budget} × {project.quantity}
          </div>
          <div className="text-xs sm:text-sm font-bold text-white font-mono-code total-card-budget">
            ${total}
          </div>
        </div>

        <button
          onClick={toggleStatus}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg border border-zinc-800 bg-zinc-950 hover:bg-zinc-900 text-zinc-300 hover:text-white transition-all cursor-pointer"
          title="Toggle status"
        >
          <span>
            {project.status === "Completed" ? "Mark Pending" : "Mark Complete"}
          </span>
          <svg
            className="w-3.5 h-3.5 text-zinc-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            ></path>
          </svg>
        </button>
      </div>
    </article>
  );
}

export default ProjectCard;
