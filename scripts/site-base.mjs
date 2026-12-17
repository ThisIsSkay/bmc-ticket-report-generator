// The site's path on GitHub Pages: https://<owner>.github.io/<repository name>/.
// GitHub Actions sets GITHUB_REPOSITORY ("owner/name"), so a build in CI always matches the
// repository's current name: renaming the repository needs no code change, only a new
// deploy. Local builds and the browser checks (scripts/verify-*.mjs, golden, guide) use the
// fallback name below; keep it equal to the repository's name.
const fromCi = (process.env.GITHUB_REPOSITORY || '').split('/')[1];

export const REPO_NAME = fromCi || 'bmc-ticket-report-generator';
export const SITE_BASE = `/${REPO_NAME}/`;
