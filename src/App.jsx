import FilterBar from "./components/FilterBar";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ProjectForm from "./components/ProjectForm";
import ProjectList from "./components/ProjectList";
import ProjectSummary from "./components/ProjectSummary";
import SearchBar from "./components/SearchBar";

import { useState } from "react";
import initialProjects from "./data";

function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [editingProject, setEditingProject] = useState(null);

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <ProjectSummary />

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <ProjectForm
              projects={projects}
              setProjects={setProjects}
              editingProject={editingProject}
              setEditingProject={setEditingProject}
            />
          </div>

          <div className="lg:col-span-8 space-y-5">
            <SearchBar />

            <FilterBar />

            <ProjectList />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
