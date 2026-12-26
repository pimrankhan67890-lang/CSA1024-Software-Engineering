# Experiment 19: CI/CD Pipeline for Flask with GitHub Actions and Cloud Deployment

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** Experiment 19

## Aim

Gate a Flask cloud deployment on validation and image publication using GitHub Actions.

## Deliverables

The folder includes a Flask application, Dockerfile, requirements, CI workflow and sample tests. Deployment secrets are referenced by name and are not stored in the repository.

## Required secrets

Set the container registry username, token and cloud deployment hook in repository Actions secrets before enabling the deploy job.

## Result

The pipeline source is prepared. A live cloud deployment cannot be claimed until the account supplies registry and hosting credentials and a deployment target.

## Local verification

See [local-verification.md](local-verification.md) for the executed checks and their scope.

GitHub runs workflows from the repository root. The active workflow is [Software engineering labs](../../.github/workflows/software-engineering-labs.yml). Run it manually with the experiment selected and publishing enabled after configuring the required secrets.

## Hosted verification

See [hosted-verification.md](hosted-verification.md) for the run and its scope.
