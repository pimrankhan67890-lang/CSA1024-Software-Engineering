# Experiment 12: Flask API Containerized with Docker, Pushed to Docker Hub and Deployed on Kubernetes

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** 17 (matched by title)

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

Code and manifests are ready; Docker, kubectl, cluster and registry credentials are unavailable.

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

