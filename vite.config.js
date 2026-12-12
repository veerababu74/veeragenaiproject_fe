import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/* Dev proxies, one per backend — deliberately mirroring the rewrites in
 * vercel.json.
 *
 * Every API client uses the same relative path in both modes: in production
 * Vercel rewrites it, in development this proxy forwards it. That keeps
 * requests same-origin either way, so the auth cookie travels without any CORS
 * or SameSite negotiation, and a path bug cannot hide in one mode and not the
 * other.
 *
 * See BACKENDS.md for which repository is behind each prefix.
 */
const BACKENDS = {
  // Core API: use the deployed backend so `npm run dev` works without starting
  // veeragenai_projects_be locally. Switch back to http://localhost:8000 when
  // you are developing against a local core API.
  '/api': 'https://veeragenaiproject-be.vercel.app',
  '/orchestrator-api': 'http://localhost:8003', // agent_orchestration_backend
  '/agents-api': 'http://localhost:8004',       // veeragenaiproject_agents_be
  '/labs-api': 'http://localhost:8001',         // veeragenaiproject_be2
  '/portfolio-api': 'https://veeraportfoliobe.vercel.app', // veeraportfoliobe
}

const proxy = Object.fromEntries(
  Object.entries(BACKENDS).map(([prefix, target]) => [
    prefix,
    {
      target,
      changeOrigin: true,
      // The prefix is a routing label, not part of the backend's own paths.
      rewrite: (path) => path.replace(new RegExp(`^${prefix}`), ''),
    },
  ]),
)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { proxy },
})
