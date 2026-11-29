// PM2 process for production. Copied to /var/www/sam/shared/ecosystem.config.cjs and run in
// the samapp user's own PM2 daemon (systemd unit pm2-samapp). It always runs whatever
// `current` points to, so deploy.sh and rollback.sh only swap that link and reload.
module.exports = {
  apps: [
    {
      name: "sam-portfolio",
      cwd: "/var/www/sam/current",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3210 -H 127.0.0.1",
      instances: 1,
      exec_mode: "fork",
      env: { NODE_ENV: "production", PORT: 3210, NEXT_TELEMETRY_DISABLED: 1 },
      node_args: "--max-old-space-size=384",
      max_memory_restart: "500M",
      kill_timeout: 8000,
      listen_timeout: 15000,
    },
  ],
};
