import EmptyState from "./components/EmptyState";
import FilterBar from "./components/FilterBar";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ProjectForm from "./components/ProjectForm";
import ProjectList from "./components/ProjectList";
import ProjectSummary from "./components/ProjectSummary";
import SearchBar from "./components/SearchBar";

import { useState } from "react";

const App = () => {
  const defaultProject = {
    id: crypto.randomUUID(),
    projectName: "E-Commerce Platform Redesign",
    clientName: "Apex Retailers Ltd",
    projectUrl: "https://apexretail.shop",
    category: "Web Development",
    budget: 12500,
    quantity: 3,
    status: "Completed",
    favorite: false,
  };

  const [projects, setProjets] = useState([defaultProject]);
  const [projectToUpdate, setProjectToUpdate] = useState(null);

  function handleAddProject(newProject, isAdd) {
    if (isAdd) {
      setProjets([...projects, newProject]);
    } else {
      setProjets(
        projects.map((project) => {
          if (project.id === newProject.id) {
            return newProject;
          }
          return project;
        }),
      );
    }
    setProjectToUpdate(null);
  }

  function handleEditProject(project) {
    setProjectToUpdate(project);
  }

  function handleDeleteProject(projectId) {
    setProjets(projects.filter((item) => item.id !== projectId));
  }

  return (
    <>
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        <ProjectSummary />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <ProjectForm
            key={projectToUpdate ? projectToUpdate.id : "new"}
            onSave={handleAddProject}
            projectToUpdate={projectToUpdate}
            setProjectToUpdate={setProjectToUpdate}
          />
          <section className="lg:col-span-8 w-full space-y-4 sm:space-y-6">
            <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-4 space-y-3 shadow-sm">
              <SearchBar />
              <FilterBar />
            </div>
            <ProjectList
              projects={projects}
              onEdit={handleEditProject}
              onDelete={handleDeleteProject}
            />
            <EmptyState />
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default App;
