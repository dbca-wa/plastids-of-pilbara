# syntax=docker/dockerfile:1
# Stage 1: Install dependencies and build the static site into dist/.
FROM oven/bun:1-alpine AS build
WORKDIR /src
ARG APP_VERSION=dev
# Manifests first, so the install layer caches when only app code changes.
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY index.html tsconfig.json tsconfig.app.json tsconfig.node.json vite.config.ts ./
COPY public/ ./public/
COPY src/ ./src/
# The version is baked into the bundle and shown in the app.
RUN APP_VERSION="${APP_VERSION}" bun run build
# Stage 2: Production nginx image with only the built site. dist/ is the only
# thing copied across, so repository metadata (Dockerfile, nginx.conf, README,
# source) can't end up in the webroot whatever .dockerignore says.

# The official nginx image is used rather than nginxinc/nginx-unprivileged, which
# lags behind nginx security releases. The steps below reproduce the unprivileged
# image's setup: no user directive, pid file and temp paths under /tmp (the only
# writable path with readOnlyRootFilesystem), port 8080, and group-writable cache
# and config directories for uid 101. Switch back once the unprivileged image
# publishes the same nginx version.
FROM nginx:1.31.11-alpine
# Also applies Alpine security updates the base image has not picked up yet
# (e.g. brotli-libs 1.2.1-r0 for CVE-2026-111497, curl, expat).
# APK_CACHE_BUST is set per CI run so the GHA layer cache can't replay an old
# upgrade: the base tag's digest rarely changes, so without it this layer stays
# cached and new Alpine fixes never get installed.
ARG APK_CACHE_BUST=
USER root
RUN echo "apk cache bust: ${APK_CACHE_BUST}" && apk upgrade --no-cache \
    && sed -i -e '/^user /d' -e 's,/run/nginx.pid,/tmp/nginx.pid,' \
    -e '/^http {/a proxy_temp_path /tmp/proxy_temp;' \
    -e '/^http {/a client_body_temp_path /tmp/client_temp;' \
    -e '/^http {/a fastcgi_temp_path /tmp/fastcgi_temp;' \
    -e '/^http {/a uwsgi_temp_path /tmp/uwsgi_temp;' \
    -e '/^http {/a scgi_temp_path /tmp/scgi_temp;' \
    /etc/nginx/nginx.conf \
    && sed -i 's/listen\(.*\)80;/listen\18080;/' /etc/nginx/conf.d/default.conf \
    && chown -R 101:0 /var/cache/nginx /etc/nginx/conf.d \
    && chmod -R g+w /var/cache/nginx /etc/nginx/conf.d
ENV HOME=/var/cache/nginx
EXPOSE 8080 8081
USER 101
LABEL org.opencontainers.image.authors=asi@dbca.wa.gov.au
LABEL org.opencontainers.image.source=https://github.com/dbca-wa/plastids-of-pilbara
LABEL org.opencontainers.image.description="Plastids of the Pilbara"
LABEL org.opencontainers.image.licenses=MIT
LABEL org.opencontainers.image.title=plastidsofthepilbara
LABEL org.opencontainers.image.url="https://github.com/dbca-wa/plastids-of-pilbara"
LABEL org.opencontainers.image.version=1.1.0

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /src/dist/ /usr/share/nginx/html/
