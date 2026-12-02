---
title: ShipCalc
unit: SIT707
team: individual
order: 5
featured: false
summary: Flask shipping-cost estimator built test-first, with boundary and decision-table tests and Selenium UI tests, deployed via Cloud Build to Cloud Run.
stack: [Flask, Pytest, Selenium, Docker, Cloud Run]
links:
  - { label: Repo, href: "https://github.com/bettycheng14/shipcalc" }
---

## What it does

Estimates shipping fees, taxes and totals for orders to Australia, the USA and Europe. All money maths uses Python's `Decimal`.

## How it was tested

- Boundary value analysis, equivalence classes, Right-BICEP and decision tables.
- Unit and integration tests with pytest + coverage, written test-first.
- Selenium browser tests against the running app.
- Cloud Build runs the tests, builds the Docker image and deploys to Cloud Run.
