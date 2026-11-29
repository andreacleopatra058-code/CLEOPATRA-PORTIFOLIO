import { useCallback, useEffect, useState } from "react";
import { projects as curatedProjects } from "../data/projects";
import { siteConfig } from "../data/siteConfig";

const githubUsername = new URL(siteConfig.github).pathname
  .split("/")
  .filter(Boolean)[0];
const repositoryApiUrl = `https://api.github.com/users/${githubUsername}/repos?type=owner&sort=updated&per_page=100`;
const cacheKey = `portfolio:github-projects:${githubUsername}:v1`;
const cacheDuration = 10 * 60 * 1000;

const verifiedDeployments = {
  "andreacleopatra058-code/cleopatra-portifolio":
    "https://cleopatra-portifolio-nu.vercel.app/",
  "andreacleopatra058-code/project-management-system": "http://147.182.164.148/",
};
const descriptionTechnologies = [
  "Laravel Reverb",
  "Tailwind CSS",
  "Ant Design",
  "PostgreSQL",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Socket.IO",
  "React",
  "Vite",
  "Laravel",
  "Django",
  "Python",
  "PHP",
  "Blade",
  "CSS",
  "HTML",
  "C++",
];

function canonicalRepositoryUrl(url) {
  return typeof url === "string"
    ? url.replace(/\.git\/?$/, "").replace(/\/+$/, "").toLowerCase()
    : "";
}

function readCache() {
  try {
    const stored = window.localStorage.getItem(cacheKey);
    if (!stored) return null;

    const cache = JSON.parse(stored);
    if (
      !Array.isArray(cache.repositories) ||
      !Number.isFinite(cache.cachedAt)
    ) {
      console.warn("Ignoring invalid cached GitHub repository data.");
      return null;
    }

    return cache;
  } catch (error) {
    console.warn("GitHub repository cache could not be read.", error);
    return null;
  }
}

function writeCache(repositories) {
  try {
    window.localStorage.setItem(
      cacheKey,
      JSON.stringify({ repositories, cachedAt: Date.now() })
    );
  } catch (error) {
    console.warn("GitHub repository cache could not be saved.", error);
  }
}

function getPublicRepositories(repositories) {
  const seen = new Set();
  return repositories.filter((repository) => {
    if (
      !repository ||
      repository.fork ||
      repository.private ||
      repository.owner?.login?.toLowerCase() !== githubUsername.toLowerCase() ||
      !repository.name ||
      !repository.html_url
    ) {
      return false;
    }

    const url = canonicalRepositoryUrl(repository.html_url);
    if (!url || seen.has(url)) return false;
    seen.add(url);
    return true;
  });
}

function getDescriptionTechnologies(description) {
  const text = description?.toLowerCase() ?? "";
  return descriptionTechnologies.filter((technology) =>
    text.includes(technology.toLowerCase())
  );
}

function mergeProjects(repositories) {
  const publicRepositories = getPublicRepositories(repositories);
  const repositoryUrls = new Set(
    publicRepositories.map((repository) =>
      canonicalRepositoryUrl(repository.html_url)
    )
  );

  const fetchedProjects = publicRepositories.map((repository) => {
    const repositoryUrl = canonicalRepositoryUrl(repository.html_url);
    const curated = curatedProjects.find(
      (project) => canonicalRepositoryUrl(project.github) === repositoryUrl
    );
    const repositoryKey = (
      repository.full_name ??
      `${repository.owner.login}/${repository.name}`
    ).toLowerCase();
    const technologies = [
      ...(curated?.technologies ?? []),
      ...(repository.topics ?? []),
      ...getDescriptionTechnologies(repository.description),
      repository.language,
    ].filter((technology, index, list) => list.indexOf(technology) === index);

    return {
      ...curated,
      id: curated?.id ?? `github-${repository.id}`,
      type:
        curated?.type ??
        (repository.language === "C++" ? "iot" : "web"),
      featured: curated?.featured ?? false,
      name: curated?.name ?? repository.name,
      description: repository.description ?? curated?.description ?? "",
      images: curated?.images ?? ["/placeholder-project.svg"],
      technologies,
      features: curated?.features ?? [],
      github: repository.html_url,
      demo: verifiedDeployments[repositoryKey] ?? null,
      repositoryName: repository.name,
      createdAt: repository.created_at,
      updatedAt: repository.updated_at,
    };
  });

  const projectsWithoutPublicRepositories = curatedProjects.filter(
    (project) =>
      !project.github ||
      !repositoryUrls.has(canonicalRepositoryUrl(project.github))
  );

  return [...fetchedProjects, ...projectsWithoutPublicRepositories];
}

export default function useGitHubProjects() {
  const [projectList, setProjectList] = useState(curatedProjects);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [repositoryCount, setRepositoryCount] = useState(0);
  const [retryCount, setRetryCount] = useState(0);
  const retry = useCallback(() => setRetryCount((count) => count + 1), []);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const cached = readCache();

    if (cached) {
      const cachedRepositories = getPublicRepositories(cached.repositories);
      setProjectList(mergeProjects(cachedRepositories));
      setRepositoryCount(cachedRepositories.length);

      if (retryCount === 0 && Date.now() - cached.cachedAt < cacheDuration) {
        setStatus("success");
        setError("");
        return () => {
          active = false;
        };
      }

      setStatus("loading");
    }

    const loadRepositories = async () => {
      try {
        const response = await fetch(repositoryApiUrl, {
          headers: {
            Accept: "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
          },
          signal: controller.signal,
        });

        if (!response.ok) {
          if (response.status === 403 || response.status === 429) {
            throw new Error(
              "GitHub API rate limit reached. Please try again later."
            );
          }
          throw new Error(`GitHub returned HTTP ${response.status}.`);
        }

        const repositories = await response.json();
        if (!Array.isArray(repositories)) {
          throw new Error("GitHub returned an unexpected repository list.");
        }

        const publicRepositories = getPublicRepositories(repositories);
        if (!active) return;

        writeCache(publicRepositories);
        setProjectList(mergeProjects(publicRepositories));
        setRepositoryCount(publicRepositories.length);
        setStatus("success");
        setError("");
      } catch (requestError) {
        if (
          !active ||
          (requestError instanceof Error && requestError.name === "AbortError")
        ) {
          return;
        }
        setStatus("error");
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load public GitHub repositories."
        );
      }
    };

    loadRepositories();
    return () => {
      active = false;
      controller.abort();
    };
  }, [retryCount]);

  return {
    projects: projectList,
    status,
    error,
    repositoryCount,
    retry,
  };
}
