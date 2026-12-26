# Experiment 13: Jenkins CI/CD Pipeline for a Containerized Application

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** Experiment 13

## Aim

Define a Jenkins pipeline that validates source and builds a container image.

## Procedure

1. Install Jenkins and Docker integration in the lab
2. Create a Pipeline job for the included Jenkinsfile
3. Run checkout, validation and Docker build stages
4. Configure a Jenkins credential before adding registry publishing

## Expected output

Jenkins reports successful checkout, validation and image build stages.

## Result

The isolated Jenkins pipeline checked out the source, built the image and passed its smoke check. See [hosted verification](hosted-verification.md).

## Viva voce questions

**Q. What is a Jenkinsfile?**  
**A.** A pipeline definition stored with source code.

**Q. What is a stage?**  
**A.** A named group of related steps.

**Q. Why use Jenkins credentials?**  
**A.** To inject secrets without storing them in source.

**Q. What does an agent provide?**  
**A.** A worker environment for pipeline steps.

**Q. Why clean up containers?**  
**A.** To release resources and keep runs repeatable.


## Local verification

See [local-verification.md](local-verification.md) for the executed checks and their scope.

## GitHub verification

After the repository changes are published, run [Verify container and Kubernetes labs](../../.github/workflows/container-lab-verification.yml) from the repository Actions tab. The workflow builds and runs the lab images and verifies the Kubernetes deployments on an ephemeral kind cluster. For Experiment 17, enable the optional publish step only after configuring Docker Hub secrets.

## Jenkins verification

Run [Verify Jenkins lab](../../.github/workflows/jenkins-lab-verification.yml) from the Actions tab. It builds an isolated Jenkins container, loads this repository's Jenkinsfile, and checks the pipeline result. The container has access to the runner's Docker socket and is bound to loopback. The workflow removes it after the run. The bootstrap disables authentication only for this disposable verification environment.

## Hosted verification

See [hosted-verification.md](hosted-verification.md) for the run and its scope.
