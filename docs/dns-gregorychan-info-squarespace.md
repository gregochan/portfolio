# gregorychan.info — DNS records while on Squarespace

Snapshot of the Cloudflare DNS for `gregorychan.info` on 16 December 2026, before the domain
moved to the new Cloudflare Worker site. Keep this to point the domain back at Squarespace
(the plan runs for about another year).

Some values were cut off in the dashboard screenshot this was copied from; they are marked
"truncated". For an exact copy, use Cloudflare → DNS → Records → Import and Export → Export,
and keep the file it gives you next to this one.

## Website (Squarespace) — these get replaced when the new site goes live

| Name | Type | Content | Proxy |
|---|---|---|---|
| `gregorychan.info` | A | `198.185.159.144` | Proxied |
| `gregorychan.info` | A | `198.185.159.145` | Proxied |
| `gregorychan.info` | A | `198.49.23.144` | Proxied |
| `gregorychan.info` | A | `198.49.23.145` | Proxied |
| `www` | CNAME | `ext-sq.squarespace.com` | Proxied |
| `_domainconnect` | CNAME | `_domainconnect.domains.squarespace.com` (truncated in screenshot) | Proxied |

To go back to Squarespace: remove the Worker's custom domains (Workers → the Worker →
Settings → Domains & Routes), then add the four A records and the `www` CNAME above again.

## Email (Google Workspace) — do not change

| Name | Type | Content | Priority |
|---|---|---|---|
| `gregorychan.info` | MX | `aspmx.l.google.com` | 1 |
| `gregorychan.info` | MX | `alt1.aspmx.l.google.com` | 5 |
| `gregorychan.info` | MX | `alt2.aspmx.l.google.com` | 5 |
| `gregorychan.info` | MX | `alt3.aspmx.l.google.com` | 10 |
| `gregorychan.info` | MX | `alt4.aspmx.l.google.com` | 10 |

All DNS only, TTL Auto.

## Other records — keep as they are

| Name | Type | Content | Proxy |
|---|---|---|---|
| `holiday2025` | CNAME | `6abd7abc7d80f158.vercel-dns-017.com` (Vercel project) | Proxied |
| `_github-pages-challenge-…` (name truncated) | TXT | `"3b98a823fd67d5fea9ae29a222c7fc"` | DNS only |
| `gregorychan.info` | TXT | `"openai-domain-verification=dv-VmU…"` (truncated) | DNS only |
