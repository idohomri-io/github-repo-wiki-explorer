const repoSpec = requireEnv("GITHUB_REPO");
const [owner, repo] = repoSpec.split("/");

if (!owner || !repo) {
  throw new Error(
    `Invalid GITHUB_REPO "${repoSpec}". Expected the format "owner/repo".`
  );
}

export const githubConfig = {
  owner,
  repo,
  branch: process.env.GITHUB_BRANCH || "main",
  token: process.env.GITHUB_TOKEN,
};

export const appConfig = {
  name: process.env.APP_NAME || "Wiki",
  description: process.env.APP_DESCRIPTION || "",
};

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing required environment variable ${name}. Copy .env.example to .env.local and set the source GitHub repo.`
    );
  }
  return value;
}
