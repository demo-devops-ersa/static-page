// Copy this file to env.js for local testing, or mount/render it via HashiCorp Vault Agent
// at /usr/share/nginx/html/env.js in containerized deployments.
window.__ENV__ = {
  SITE_NAME: "NovaCloud",
  SITE_TAGLINE: "Next-Gen Cloud & DevOps Platform",
  APP_ENV: "development",
  CONTACT_EMAIL: "hello@novacloud.io",
  LOCATION: "Jakarta & Remote Worldwide",
  API_BASE_URL: "http://localhost:8080",
  CONFIG_SOURCE: "env.example.js"
};
