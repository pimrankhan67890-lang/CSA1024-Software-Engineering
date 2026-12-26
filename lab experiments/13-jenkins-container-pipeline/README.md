# Experiment 13: CI/CD Pipeline with Jenkins for a Containerized Application

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** 18 (matched by title)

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

Jenkinsfile and demo app are ready; Jenkins and Docker are unavailable here.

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

