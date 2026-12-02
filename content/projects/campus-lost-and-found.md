---
title: Campus Lost & Found
unit: SIT725
team: team of 6
order: 4
featured: false
summary: Express + MongoDB app for reporting lost and found items. I containerised it (Dockerfile, Compose with a DB health check), wrote the Swagger API docs and seeded the login user.
stack: [Express, MongoDB, Docker, Swagger, Mocha]
links:
  - { label: Repo, href: "https://github.com/bettycheng14/SIT725-Group-88-Campus-Lost-and-Found" }
---

## My part (team project)

- Dockerfile and Docker Compose setup: the app waits for a healthy MongoDB container before starting.
- Swagger / OpenAPI docs for the item and authentication routes, served at `/api-docs`.
- Seeded a mock login user on first start, so markers could log in straight away.
- Environment config (`.env.example`, session secret) and the run-from-scratch README.
