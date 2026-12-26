# Experiment 11: Static Website Served with Docker and Nginx

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** Experiment 11

## Aim

Package a static CSA10 page into an Nginx container.

## Procedure

1. Build the image from Dockerfile and index.html
2. Run it with host port 8080 mapped to container port 80
3. Open localhost:8080 and verify course text
4. Stop and remove the container

## Expected output

Nginx serves the course page on port 8080.

## Result

The Nginx image built and served the static page in the [hosted verification run](hosted-verification.md).

## Viva voce questions

**Q. What does a Docker image contain?**  
**A.** A filesystem and metadata for creating containers.

**Q. What does `-p 8080:80` mean?**  
**A.** Host port 8080 forwards to container port 80.

**Q. Why use Nginx?**  
**A.** It serves static files.

**Q. What does Dockerfile COPY do?**  
**A.** Copies build-context files into an image.

**Q. How do you stop a container?**  
**A.** Use `docker stop` with its name or ID.


## GitHub verification

After the repository changes are published, run [Verify container and Kubernetes labs](../../.github/workflows/container-lab-verification.yml) from the repository Actions tab. The workflow builds and runs the lab images and verifies the Kubernetes deployments on an ephemeral kind cluster. For Experiment 17, enable the optional publish step only after configuring Docker Hub secrets.

## Hosted verification

See [hosted-verification.md](hosted-verification.md) for the run and its scope.
