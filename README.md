# Plastids of the Pilbara

An interactive web site presenting plastid (chloroplast genome) sequence data and
phylogenetic trees for plant species of the Pilbara region of Western Australia.

## Modernised

The site has been rebuilt on a current stack: React, TypeScript, Vite and Tailwind
CSS, built with bun and served by nginx. It keeps the same pages and content as
before and has no backend.

It started life as a hand-assembled static site with browser libraries copied into
the repository. Dependencies are now installed and updated with one command, the
code is typed and tested, and the build, image and CI follow the same pattern as
the Ecoinformatics' other web applications.

The similarity tree is drawn with a Canvas 2D renderer that paints only the visible
area, replacing Fabric.js. Collapse All now folds the tree to its top level and
Expand All restores it. The sequence search page validates a pasted or uploaded
FASTA sequence, but searching the database is not available yet.

## Pages

| Path               | Content                                                    |
| ------------------ | ---------------------------------------------------------- |
| `/`                | Introduction and project partners                          |
| `/sequence-search` | Sequence entry form with FASTA validation and file upload  |
| `/data-explorer`   | Sample table with FASTA downloads, and the similarity tree |
| `/learn-more`      | Background, methods and acknowledgements                   |

Old `.html` addresses such as `/data_explorer.html` redirect to the matching path.

## How it works

The site is static. The sample table (`public/data/table.tsv`) and tree
(`public/data/tree.tsv`) are tab-separated files loaded in the browser, and FASTA
files live in `public/data/sequences`. A sample links to its FASTA file only when
that file exists. There is no server side code and no database.

To update the data, replace the TSV files with the same column layout and release.

## Development

Requires [bun](https://bun.sh/).

```bash
bun install
bun run dev
```

| Command               | Purpose                                                    |
| --------------------- | ---------------------------------------------------------- |
| `bun run dev`         | Dev server with hot reload                                 |
| `bun run lint`        | ESLint                                                     |
| `bun run typecheck`   | TypeScript project build                                   |
| `bun run test`        | Unit tests (Vitest)                                        |
| `bun run build`       | Production build into `dist/`                              |
| `bun run deps:check`  | Show outdated dependencies                                 |
| `bun run deps:update` | Update dependencies, then lint, type check, test and build |

## Updating dependencies

Dependabot opens weekly pull requests for npm packages, GitHub Actions and the
Docker base images. To update locally:

```bash
bun run deps:update
```

This runs `bun update` (within the ranges in `package.json`) and then the full
check and build, so a green run means the update is safe to commit. Commit
`package.json` and `bun.lock` together. To move to new major versions, run
`bun update --latest` and then `bun run deps:update` to check the result.

The app builds with TypeScript 7. ESLint's TypeScript support (typescript-eslint)
does not yet run on TypeScript 7, so linting uses a TypeScript 6 copy
(`typescript-6` in `package.json`, wired in by `scripts/use-ts6.cjs`). This is why
`bun run deps:check` lists TypeScript 6 as outdated; leave that entry until
typescript-eslint supports TypeScript 7, then remove the alias, the script and the
`NODE_OPTIONS` part of the `lint` command.

## Container

```bash
docker build -t plastids-of-pilbara --build-arg APP_VERSION=local .
docker run --rm -p 8080:8080 --read-only --tmpfs /tmp plastids-of-pilbara
```

The image builds with bun, then copies `dist/` into the official nginx image,
configured to run as uid 101 on port 8080 with a read-only root filesystem. A second
listener on port 8081 answers `/healthz` for the Kubernetes probes. `nginx.conf`
sets the security headers (strict content security policy, HSTS), compression and
cache policy: hashed bundles under `/static/` are immutable, data and images are
cached for an hour, and the app shell is never cached.

`docker-bake.hcl` builds the multi-architecture image used by CI.

## Deployment

Kubernetes manifests are in `kustomize/` with `uat` and `prod` overlays. CI
(`.github/workflows`) runs lint, type check, unit tests and a build in `test.yml`,
builds and scans the image in `multi-build.yml`, and pins the prod overlay to each
release tag.

## Licence

MIT. See `LICENSE`.

- Original Work: copyright (c) 2017 Julian Tonti-Filippini
- Modernisation: copyright (c) 2026 Jarid Prince
