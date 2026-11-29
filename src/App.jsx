import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import useGitHubProjects from "./hooks/useGitHubProjects";

export default function App() {
  const githubProjects = useGitHubProjects();

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero projectCount={githubProjects.projects.length} />
        {/* wrapper only adds the section divider; About itself is untouched */}
        <div className="border-t border-[var(--color-line)]">
          <About />
        </div>
        <Projects
          projects={githubProjects.projects}
          githubStatus={githubProjects.status}
          githubError={githubProjects.error}
          githubRepositoryCount={githubProjects.repositoryCount}
          onRetry={githubProjects.retry}
        />
        <Skills />
        <Services />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
