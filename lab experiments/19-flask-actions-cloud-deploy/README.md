# Experiment 19: CI/CD Pipeline for Flask with GitHub Actions and Cloud Deployment

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** 24 (matched by title)

## Aim

Gate a cloud deployment on passing Flask tests and image publication.

## Procedure

1. Add the included Flask app, Dockerfile and workflow to a repository
2. Store registry credentials and deploy hook as GitHub secrets
3. Push a passing change and verify test → publish → deploy order
4. Push a deliberately failing change and confirm deploy is skipped

## Expected output

Passing main changes trigger publish and deploy; failing tests stop deployment.

## Result

Pipeline files are prepared; GitHub, registry and cloud actions need connected accounts and a chosen destination.

## Viva voce questions

**Q. What is CI?**  
**A.** Automated integration checks such as tests.

**Q. What is a deploy hook?**  
**A.** A secret URL that requests a hosted deployment.

**Q. Why gate deployment on tests?**  
**A.** To avoid releasing code that failed validation.

**Q. How should secrets be protected?**  
**A.** Store them in the CI platform secret store.

**Q. What is a rollback?**  
**A.** Returning a service to a known-good version.

