---
title: Canary releases on Azure Kubernetes
unit: SIT722
team: individual
order: 3
featured: false
summary: Extended a microservices app with a canary release. v1 and v2 run side by side, a GitHub Actions workflow logs in with OIDC, and an automatic error-rate check in Log Analytics runs before promoting.
stack: [GitHub Actions, AKS, Terraform, KQL, PostgreSQL]
links:
  - { label: Repo, href: "https://github.com/bettycheng14/SIT722-week08" }
---

## What I built

- Split the production enrollment service into a stable v1 and a canary v2 deployment.
- A canary release workflow in GitHub Actions using OIDC federated login (no stored secrets).
- A Log Analytics (KQL) error-rate check that gates promotion, with a data collection rule so Container Insights ingests logs.
- A demo traffic generator and a custom monitoring dashboard for the canary.
- Infrastructure on Azure with Terraform: AKS, Azure Container Registry and storage, plus staging → production promotion that reuses the tested images.
