const categories = [
  "Web Development",
  "Mobile App",
  "UI/UX Design",
  "Cloud / DevOps",
  "AI & ML",
  "Branding & Growth",
];

const validateProject = (form) => {
  const errors = {};

  if (!form.projectName.trim()) {
    errors.projectName = "Project name is required.";
  }

  if (!form.clientName.trim()) {
    errors.clientName = "Client name is required.";
  }

  if (!form.projectUrl.trim()) {
    errors.projectUrl = "Project URL is required.";
  } else {
    try {
      new URL(form.projectUrl);
    } catch {
      errors.projectUrl = "Please enter a valid URL.";
    }
  }

  if (!form.category) {
    errors.category = "Please select a category.";
  }

  if (!form.budget || Number(form.budget) <= 0) {
    errors.budget = "Budget must be greater than 0.";
  }

  return errors;
};

function ProjectForm({
  projects,
  setProjects,
  formData,
  setFormData,
  editingId,
  setEditingId,
  errors,
  setErrors,
  emptyForm,
}) {
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const clearForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateProject(formData);

    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    if (editingId) {
      const updatedProjects = projects.map((project) =>
        project.id === editingId
          ? {
              ...project,
              ...formData,
              budget: Number(formData.budget),
            }
          : project,
      );

      setProjects(updatedProjects);
      clearForm();
      return;
    }

    const newProject = {
      id: Date.now(),
      ...formData,
      budget: Number(formData.budget),
      quantity: 1,
      status: "Pending",
      favorite: false,
    };

    setProjects([newProject, ...projects]);
    clearForm();
  };

  return (
    <aside className="lg:col-span-4 w-full lg:sticky lg:top-20">
      <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-5 sm:p-6 shadow-xl">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800/80 mb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              <h3
                id="formTitle"
                className="text-sm sm:text-base font-bold text-white uppercase tracking-tight"
              >
                {editingId ? "Edit Project" : "Create Project"}
              </h3>
            </div>
            <p id="formSubtitle" className="text-xs text-zinc-400 mt-0.5">
              Enter details to add a new project
            </p>
          </div>

          <span
            id="formModeBadge"
            className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300 border border-zinc-700"
          >
            New Entry
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField
            label="Project Name"
            name="projectName"
            value={formData.projectName}
            onChange={handleChange}
            error={errors.projectName}
          />

          <InputField
            label="Client Name"
            name="clientName"
            value={formData.clientName}
            onChange={handleChange}
            error={errors.clientName}
          />

          <InputField
            label="Project URL"
            name="projectUrl"
            value={formData.projectUrl}
            onChange={handleChange}
            error={errors.projectUrl}
          />

          <div>
            <label className="text-xs text-zinc-300">Category</label>
            <div className="relative">
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3 py-2 sm:py-2.5 text-xs bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-100 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400/20 transition-all appearance-none cursor-pointer"
              >
                <option value="">Select Category</option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-zinc-400">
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
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </div>
            </div>

            {errors.category && (
              <p className="text-rose-400 text-xs mt-1">{errors.category}</p>
            )}
          </div>

          <InputField
            label="Budget"
            name="budget"
            type="number"
            value={formData.budget}
            onChange={handleChange}
            error={errors.budget}
          />

          <div className="pt-3 flex items-center gap-2.5">
            <button className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 sm:py-2.5 text-xs font-semibold rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 shadow-sm active:scale-98 transition-all cursor-pointer">
              {editingId ? "Update" : "Add Project"}
            </button>

            <button
              type="button"
              onClick={clearForm}
              className="px-3.5 py-2 sm:py-2.5 text-xs font-medium rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-all cursor-pointer"
            >
              Clear
            </button>
          </div>
        </form>
      </div>
    </aside>
  );
}

function InputField({ label, error, type = "text", ...props }) {
  return (
    <div>
      <label className="block text-xs font-medium text-zinc-300 mb-1">
        {label} <span className="text-rose-400">*</span>
      </label>

      <input
        type={type}
        {...props}
        className="w-full px-3 py-2 sm:py-2.5 text-xs bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400/20 transition-all"
      />

      {error && (
        <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
          {error}
        </p>
      )}
    </div>
  );
}

export default ProjectForm;
