# Deploying sam.haorgrix.com

Production runs on the HaorGrix server `188.245.205.213` (login `sampanna`, sudo).

| Piece | Value |
|---|---|
| URL | https://sam.haorgrix.com (Let's Encrypt via certbot, auto-renew) |
| DNS | Cloudflare `A sam → 188.245.205.213`, DNS-only |
| OS user | `samapp`, PM2 daemon under systemd unit `pm2-samapp` |
| App | `sam-portfolio`, Next.js on `127.0.0.1:3210` |
| Files | `/var/www/sam/{releases,current,shared}` |
| nginx | `/etc/nginx/sites-available/sam.haorgrix.com` |

## Ship an update

From the repo on `main`, after `npm run build` passes locally:

```bash
SHA=$(git rev-parse --short HEAD)
git archive --format=tar.gz -o /tmp/portfolio-$SHA.tgz HEAD
scp -i ~/.ssh/haorgrix_sampanna /tmp/portfolio-$SHA.tgz sampanna@188.245.205.213:/tmp/
ssh -i ~/.ssh/haorgrix_sampanna sampanna@188.245.205.213 \
  "sudo chmod 644 /tmp/portfolio-$SHA.tgz && sudo -u samapp bash -c 'cd ~ && /var/www/sam/shared/deploy.sh /tmp/portfolio-$SHA.tgz'"
```

`deploy.sh` builds a new release, switches `current`, reloads PM2, health-checks
`127.0.0.1:3210` and rolls back on its own if the check fails. It keeps the last 3 releases.

Always package with `git archive`: it ships the committed tree with LF line endings
(`.gitattributes`), so the shell scripts run on Linux.

## Roll back by hand

```bash
ssh ... "sudo -u samapp bash -c 'cd ~ && /var/www/sam/shared/rollback.sh'"
```

## Changing the deploy scripts

`deploy/*.sh` and `deploy/ecosystem.config.cjs` are copied into `/var/www/sam/shared/` once.
After editing them, copy them there again (owner `samapp`, scripts mode 750).
