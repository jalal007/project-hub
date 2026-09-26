import { useState } from "react";

const initialForm = {
  projectName: "",
  clientName: "",
  projectUrl: "",
  category: "",
  budget: "",
};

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
  editingProject,
  setEditingProject,
}) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const clearForm = () => {
    setForm(initialForm);
    setErrors({});
    setEditingProject(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateProject(form);

    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    if (editingProject) {
      const updatedProjects = projects.map((project) =>
        project.id === editingProject.id
          ? {
              ...project,
              ...form,
              budget: Number(form.budget),
            }
          : project,
      );

      setProjects(updatedProjects);
      clearForm();
      return;
    }

    const newProject = {
      id: Date.now(),
      ...form,
      budget: Number(form.budget),
      quantity: 1,
      status: "Pending",
      favorite: false,
    };

    setProjects([newProject, ...projects]);
    clearForm();
  };

  return (
    <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-6">
      <h3 className="font-bold text-lg mb-5">
        {editingProject ? "Edit Project" : "Create Project"}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <InputField
          label="Project Name"
          name="projectName"
          value={form.projectName}
          onChange={handleChange}
          error={errors.projectName}
        />

        <InputField
          label="Client Name"
          name="clientName"
          value={form.clientName}
          onChange={handleChange}
          error={errors.clientName}
        />

        <InputField
          label="Project URL"
          name="projectUrl"
          value={form.projectUrl}
          onChange={handleChange}
          error={errors.projectUrl}
        />

        <div>
          <label className="text-xs text-zinc-300">Category</label>

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full mt-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2"
          >
            <option value="">Select Category</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          {errors.category && (
            <p className="text-rose-400 text-xs mt-1">{errors.category}</p>
          )}
        </div>

        <InputField
          label="Budget"
          name="budget"
          type="number"
          value={form.budget}
          onChange={handleChange}
          error={errors.budget}
        />

        <div className="flex gap-3 pt-2">
          <button className="flex-1 bg-white text-black py-2 rounded-xl font-semibold">
            {editingProject ? "Update" : "Add Project"}
          </button>

          <button
            type="button"
            onClick={clearForm}
            className="px-4 rounded-xl border border-zinc-700"
          >
            Clear
          </button>
        </div>

        {editingProject && (
          <button
            type="button"
            onClick={clearForm}
            className="w-full text-sm text-zinc-400 hover:text-white"
          >
            Cancel Edit
          </button>
        )}
      </form>
    </div>
  );
}

function InputField({ label, error, type = "text", ...props }) {
  return (
    <div>
      <label className="text-xs text-zinc-300">{label}</label>

      <input
        type={type}
        {...props}
        className="w-full mt-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 outline-none focus:border-zinc-500"
      />

      {error && <p className="text-rose-400 text-xs mt-1">{error}</p>}
    </div>
  );
}

export default ProjectForm;
