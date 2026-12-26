# Experiment 17: Pushing and Pulling Docker Images using Docker Hub

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** Experiment 17

## Aim

Build, tag, publish, retrieve and run an image from Docker Hub.

## Procedure

1. Build the included Nginx image and inspect docker images
2. Authenticate with an access token and tag it as `imran4511/static-web:1.0`
3. Push, pull and run on port 8080
4. Verify the page and remove the container

## Expected output

Docker Hub lists tag 1.0 and the pulled image serves the included site.

## Result

The [hosted verification run](hosted-verification.md) pushed and pulled both tags from [Docker Hub](https://hub.docker.com/r/imran4511/static-web) and served the pulled image.

## Viva voce questions

**Q. What is Docker Hub?**  
**A.** A registry for storing and sharing container images.

**Q. Why tag before pushing?**  
**A.** The name identifies the destination repository and version.

**Q. What is latest?**  
**A.** A conventional tag, not a promise of freshness.

**Q. What does docker pull do?**  
**A.** Downloads an image from a registry.

**Q. What should replace a Docker password?**  
**A.** A revocable access token.


## GitHub verification

After the repository changes are published, run [Verify container and Kubernetes labs](../../.github/workflows/container-lab-verification.yml) from the repository Actions tab. The workflow builds and runs the lab images and verifies the Kubernetes deployments on an ephemeral kind cluster. For Experiment 17, enable the optional publish step only after configuring Docker Hub secrets.

## Hosted verification

See [hosted-verification.md](hosted-verification.md) for the run and its scope.
