---
title: Job application platform on Kubernetes (GKE)
unit: SIT737
team: individual
order: 2
featured: false
summary: The job application microservices and React frontend deployed to Google Kubernetes Engine, with Deployments, Services, a ConfigMap, MongoDB in the cluster and a HorizontalPodAutoscaler, built with Cloud Build.
stack: [Kubernetes, GKE, Docker, Cloud Build, React, Express, MongoDB]
links:
  - { label: Repo, href: "https://github.com/bettycheng14/job-app" }
---

<!-- TODO: confirm individual or team -->

## What it does

Runs the job application platform (auth service, application service and React frontend) as containers on Google Kubernetes Engine, so each part scales and rolls out on its own.

## What I built

- Kubernetes manifests: a Deployment per service, Services to expose them, a ConfigMap for settings and MongoDB running in the cluster.
- A HorizontalPodAutoscaler so the services scale with load.
- A Kubernetes service account for the application service's access to Google Cloud.
- A deploy script that sets the image tag, applies the manifests and waits for each rollout with `kubectl rollout status`.
- Container builds with Cloud Build (`cloudbuild.yaml`).
