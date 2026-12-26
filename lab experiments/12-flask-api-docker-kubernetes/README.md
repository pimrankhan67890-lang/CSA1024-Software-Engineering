# Experiment 12: Flask API with Docker, Docker Hub and Kubernetes

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** Experiment 12

## Aim

Build and publish a Flask API image and deploy it through Kubernetes.

## Procedure

1. Build and locally run the included API
2. Log in to Docker Hub with an access token and push a versioned image
3. Replace the USERNAME placeholder and apply the deployment and service
4. Check readiness and call the endpoint, then clean resources

## Expected output

The API returns healthy JSON locally and through a Kubernetes Service.

## Result

The Flask image was published to [Docker Hub](https://hub.docker.com/r/imran4511/csa10-flask-api), pulled, and verified in a two-replica Kubernetes deployment. See [hosted verification](hosted-verification.md).

## Viva voce questions

**Q. What does a Deployment do?**  
**A.** Keeps the requested pod count running.

**Q. What does a Service provide?**  
**A.** A stable network endpoint for selected pods.

**Q. Why use a registry?**  
**A.** It stores images for deployment nodes.

**Q. Why avoid committing tokens?**  
**A.** They grant access and may remain in repository history.

**Q. What does /health verify?**  
**A.** That the API is responding.


## Local verification

See [local-verification.md](local-verification.md) for the executed checks and their scope.

## GitHub verification

After the repository changes are published, run [Verify container and Kubernetes labs](../../.github/workflows/container-lab-verification.yml) from the repository Actions tab. The workflow builds and runs the lab images and verifies the Kubernetes deployments on an ephemeral kind cluster. For Experiment 17, enable the optional publish step only after configuring Docker Hub secrets.

## Hosted verification

See [hosted-verification.md](hosted-verification.md) for the run and its scope.
