import EmptyState from "./components/EmptyState";
import FilterBar from "./components/FilterBar";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ProjectForm from "./components/ProjectForm";
import ProjectList from "./components/ProjectList";
import ProjectSummary from "./components/ProjectSummary";
import SearchBar from "./components/SearchBar";

const App = () => {
  return (
    <>
      <Header />

      <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        <ProjectSummary />

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <ProjectForm />
          <section class="lg:col-span-8 w-full space-y-4 sm:space-y-6">
            <div class="bg-[#121215] border border-zinc-800 rounded-2xl p-4 space-y-3 shadow-sm">
              <SearchBar />
              <FilterBar />
            </div>
            <ProjectList />
            <EmptyState />
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default App;
