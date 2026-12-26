# Experiment 18: Multi-Container Application on Kubernetes with Scaling

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** Experiment 18

## Aim

Deploy frontend, backend and database tiers, monitor them and scale the frontend.

## Procedure

1. Start a cluster and create namespace multiapp
2. Build and publish frontend and backend images
3. Apply the Secret template and tier manifests
4. Check pods and services, visit the NodePort and scale frontend to four
5. Delete the namespace after the lab

## Expected output

The frontend retrieves sample student records and four frontend replicas are Running.

## Result

The hosted Kubernetes run deployed the three tiers, scaled the frontend to four replicas and reached the student API. See [hosted verification](hosted-verification.md).

## Viva voce questions

**Q. How do Kubernetes services find each other?**  
**A.** Through Service DNS names.

**Q. What is a PVC?**  
**A.** A request for persistent storage.

**Q. What does a ReplicaSet ensure?**  
**A.** The desired number of matching pods.

**Q. How does HPA differ from manual scale?**  
**A.** HPA uses metrics; manual scale sets a chosen count.

**Q. Why keep the database ClusterIP?**  
**A.** It should be reachable only inside the cluster.


## Local verification

See [local-verification.md](local-verification.md) for the executed checks and their scope.

## GitHub verification

After the repository changes are published, run [Verify container and Kubernetes labs](../../.github/workflows/container-lab-verification.yml) from the repository Actions tab. The workflow builds and runs the lab images and verifies the Kubernetes deployments on an ephemeral kind cluster. For Experiment 17, enable the optional publish step only after configuring Docker Hub secrets.

## Hosted verification

See [hosted-verification.md](hosted-verification.md) for the run and its scope.
