# AP Performance Sports

Minimal black-and-white website and athlete portal starter.

## Design direction
- Black background, white type, restrained grey secondary text.
- Minimal layouts and typography; no gradients, glow effects, or decorative AI-style graphics.
- Brand is written as **AP** — never “AP.”.

## Deploy
1. Upload the contents of this folder to the root of your GitHub repository.
2. Connect the repository to Cloudflare Pages.
3. Set the build output directory to `.`.
4. Create a Cloudflare D1 database.
5. Add a D1 binding named `DB` in Pages project settings.
6. Apply `migrations/0001_initial.sql` to that database.
7. Add runtime variables `ACCESS_TEAM_DOMAIN` (for example `your-team.cloudflareaccess.com`) and `ACCESS_AUD` (the Access application audience tag).
8. Configure Cloudflare Access to protect `/portal/*` and `/api/*`.
9. Insert your admin user into the `users` table using the email address authenticated by Cloudflare Access.

## Example admin record
Replace the values before running:
```sql
INSERT INTO users (id,email,name,role,active)
VALUES ('admin-001','you@example.com','AP Admin','admin',1);
```

## Roles
- `athlete`: personal portal access; cannot list the athlete roster.
- `coach`: can list only athletes assigned through `coach_assignments`.
- `admin`: can list all active athletes.

## Bridge Athletic
Bridge Athletic remains the training delivery system. Add your approved team or invite URL to the portal once you have it. This starter does not assume Bridge has a public API. API or webhook integration should only be added after Bridge confirms the supported integration method.

## Before launch
This is a starter implementation, not a finished production portal. Add account provisioning, athlete-specific dashboard data, coach/admin editing routes, audit logging, error handling, backups, and privacy review before inviting athletes. Keep all athlete data behind Cloudflare Access and enforce authorization in server-side functions.
