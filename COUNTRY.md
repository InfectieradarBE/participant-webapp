# Infectieradar.be: country notes

Owned by this repo: `copier update` never touches this file. The shared setup is in [README.md](README.md).

## Pages and integrations

- Three languages: `nl-be`, `fr-be`, `de-be` (`public/assets/locales/`, date locales in `src/index.tsx`).
- Videos are served from the Infectieradar website: `media-src https://infectieradar.be/wp-content/`
  in `nginx/snippets/csp.conf`.
- API and websockets on `*.infectieradar.be` (`connect-src`).
- Third parties: reCAPTCHA only.
- No kit extensions in use. The Streamlit dashboard iframe that is on staging was not merged into
  master; when it is, use `iframeEmbed` with a trailing-slash URL (`/dashboard/?lang={lang}`) and
  add `dev_ws_proxy_paths` for `yarn start`, as influweb does.

## Country code

- `src/assets/` (icons, images used by `index.scss`); no country components.
- `.env` keeps a commented PRODUCTION / STAGING toggle for local runs.

## Deploy

- Image `infectieradarbe/participant-webapp`; cluster-management `svcWebParticipant` needs
  `unprivileged: true` for the nginx-unprivileged image (port 8080).
