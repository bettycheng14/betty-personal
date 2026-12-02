---
title: Job application platform with CI/CD
unit: SIT753
team: individual
order: 1
featured: true
summary: Two Node.js/Express microservices (JWT authentication, and job applications with resume upload) behind a React frontend, delivered by a Jenkins CI/CD pipeline that builds, tests, scans, deploys to staging and releases with monitoring.
stack: [React, Express, MongoDB, Jest, Jenkins, SonarQube, Trivy, Prometheus, Grafana]
links:
  - { label: Repo, href: "https://github.com/bettycheng14/job-app-ci" }
---

## What it does

Candidates register, log in and submit job applications with a resume. The auth service issues JWTs; the application service stores submissions in MongoDB and resumes in Google Cloud Storage (or on disk locally).

## What I built

- `auth-service` and `jobapp-service` in Node.js / Express, with Jest + Supertest tests and JUnit reports.
- A React + Vite frontend served by nginx.
- A Jenkins pipeline: Build → Test → Code quality (SonarQube) → Security (Trivy) → Deploy to staging → Release → Monitoring (Prometheus + Grafana).
- Separate Docker Compose stacks for staging and production.

The same platform was later taken cloud-native for SIT737: [see that project](/projects/job-platform-kubernetes).
