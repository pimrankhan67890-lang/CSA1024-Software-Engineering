# Experiment 16: Containerizing a Python Flask To-Do Application using Docker

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** Experiment 16

## Aim

Run a small Flask to-do app from a Docker image.

## Procedure

1. Install requirements and run Flask on port 5000
2. Build from the included Dockerfile
3. Run the container with a port mapping and add or complete a task
4. Stop and remove the container

## Expected output

The web app lists tasks and supports adding and completing one.

## Result

The Flask application passed its local checks and its container served the page in the [hosted verification run](hosted-verification.md).

## Viva voce questions

**Q. What is a Flask route?**  
**A.** A URL rule mapped to Python code.

**Q. Why bind to 0.0.0.0 in a container?**  
**A.** It allows network access to the app.

**Q. What is a Dockerfile?**  
**A.** Instructions for building an image.

**Q. Why use a volume?**  
**A.** To keep data beyond a container lifetime.

**Q. What is port mapping?**  
**A.** Forwarding a host port to a container port.


## Local verification

See [local-verification.md](local-verification.md) for the executed checks and their scope.

## GitHub verification

After the repository changes are published, run [Verify container and Kubernetes labs](../../.github/workflows/container-lab-verification.yml) from the repository Actions tab. The workflow builds and runs the lab images and verifies the Kubernetes deployments on an ephemeral kind cluster. For Experiment 17, enable the optional publish step only after configuring Docker Hub secrets.

## Hosted verification

See [hosted-verification.md](hosted-verification.md) for the run and its scope.
