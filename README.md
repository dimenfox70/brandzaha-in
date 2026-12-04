# brandzaha.in

BrandZaha's global website (UAE, US and worldwide). Built from the brandzaha.com codebase (same design: orbit hero, globe, laptop queue, chain, chat wall) with its own US/UAE content. Hosted on the same VPS as brandzaha.com but fully separate: own folder, own service, own port.

- Copy lives in `lib/global.js` (markets, steps, FAQ) and `lib/servicePages.js` (services).
- Pages: `/`, `/uae`, `/usa`, `/services`, `/contact`; `/about` and `/privacy-policy` point their canonical at brandzaha.com. Work, shop, blog etc. redirect to brandzaha.com.
- No admin here: projects, reviews and uploads are read from brandzaha.com's content folder (`CONTENT_DIR` in `shared/.env`).

Every push to `main` goes live in about 2 minutes (`brandzaha-in-deploy.timer` checks GitHub every 2 minutes, builds a new release and switches to it only if the build succeeds).

## Server layout
- `/var/www/brandzaha-in/repo` — git clone of this repo
- `/var/www/brandzaha-in/releases/<sha>` — built releases (newest 3 kept)
- `/var/www/brandzaha-in/current` — the live release
- `brandzaha-in.service` — runs the site on 127.0.0.1:3020
- nginx: `/etc/nginx/sites-available/brandzaha.in` → `deploy/nginx-brandzaha-in.conf`

## shared/.env
Copy brandzaha.com's settings (SMTP, API keys) and read its content:
```
cp /var/www/brandzaha-site/shared/.env /var/www/brandzaha-in/shared/.env
echo 'CONTENT_DIR=/var/www/brandzaha-site/shared/content' >> /var/www/brandzaha-in/shared/.env
```

## Handy commands (on the VPS)
- Deploy now: `bash /var/www/brandzaha-in/repo/deploy/deploy.sh --force`
- Logs: `journalctl -u brandzaha-in -n 50`
- Deploy logs: `journalctl -u brandzaha-in-deploy -n 50`
