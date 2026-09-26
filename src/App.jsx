import FilterBar from "./components/FilterBar";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ProjectForm from "./components/ProjectForm";
import ProjectList from "./components/ProjectList";
import ProjectSummary from "./components/ProjectSummary";
import SearchBar from "./components/SearchBar";

import { useState } from "react";
import { initialProjects } from "./data.js";
const emptyForm = {
  projectName: "",
  clientName: "",
  projectUrl: "",
  category: "",
  budget: "",
};
function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [status, setStatus] = useState("ALL");
  const [sort, setSort] = useState("default");
  const [favoriteOnly, setFavoriteOnly] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <ProjectSummary projects={projects} />

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <ProjectForm
              projects={projects}
              setProjects={setProjects}
              formData={formData}
              setFormData={setFormData}
              editingId={editingId}
              setEditingId={setEditingId}
              errors={errors}
              setErrors={setErrors}
              emptyForm={emptyForm}
            />
          </div>

          <div className="lg:col-span-8 w-full space-y-4 sm:space-y-6">
            <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-4 space-y-3 shadow-sm">
              <SearchBar
                search={search}
                setSearch={setSearch}
                projects={projects}
              />

              <FilterBar
                category={category}
                setCategory={setCategory}
                status={status}
                setStatus={setStatus}
                sort={sort}
                setSort={setSort}
                favoriteOnly={favoriteOnly}
                setFavoriteOnly={setFavoriteOnly}
              />
            </div>

            <ProjectList
              projects={projects}
              setProjects={setProjects}
              search={search}
              category={category}
              status={status}
              sort={sort}
              favoriteOnly={favoriteOnly}
              setEditingId={setEditingId}
              setFormData={setFormData}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
