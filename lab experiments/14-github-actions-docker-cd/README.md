# Experiment 14: Continuous Deployment of a Dockerized Application using GitHub Actions

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** Experiment 14

## Aim

Automate validation and Docker image publishing for a containerized application.

## Procedure

1. Add the Flask app, Dockerfile and workflow
2. Configure Docker Hub username and token as repository secrets
3. Push to main and verify tests finish before image publishing
4. Inspect the image tag and Actions logs

## Expected output

Pull requests validate code; successful main pushes publish a versioned image.

## Result

GitHub Actions passed the tests and Docker build, then published the image to [Docker Hub](https://hub.docker.com/r/imran4511/csa10-actions). See [hosted verification](hosted-verification.md).

## Viva voce questions

**Q. What is continuous deployment?**  
**A.** Automatic release of a validated change.

**Q. Why test before publishing?**  
**A.** To keep failing code out of release images.

**Q. Where should tokens live?**  
**A.** In repository or organization secrets.

**Q. What does `needs` do?**  
**A.** Makes a job wait for another job.

**Q. Why tag by commit SHA?**  
**A.** It ties an image to its exact source revision.


## Local verification

See [local-verification.md](local-verification.md) for the executed checks and their scope.

GitHub runs workflows from the repository root. The active workflow is [Software engineering labs](../../.github/workflows/software-engineering-labs.yml). Run it manually with the experiment selected and publishing enabled after configuring the required secrets.

## Hosted verification

See [hosted-verification.md](hosted-verification.md) for the run and its scope.
