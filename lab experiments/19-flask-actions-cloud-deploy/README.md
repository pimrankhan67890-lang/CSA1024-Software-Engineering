# Experiment 19: Flask CI/CD with GitHub Actions and Vercel

**Student:** P Imran Khan  
**Register number:** 192525062

## Aim

Test the Flask application in GitHub Actions, publish its Docker image, and deploy the Flask application to Vercel after the required test check passes.

## Live deployment

- [Flask application](https://csa1024-flask-lab.vercel.app/)
- [Addition endpoint](https://csa1024-flask-lab.vercel.app/add/2/3)
- [Docker Hub image](https://hub.docker.com/r/imran4511/csa10-flask)
- [Vercel project](https://vercel.com/imran-1365/csa1024-flask-lab)

## Procedure

1. Run `python -m pip install -r requirements.txt` and `python -m pytest -q` in this folder.
2. Build the container with `docker build -t csa10-flask .`.
3. Run the [software engineering workflow](../../.github/workflows/software-engineering-labs.yml) with experiment 19 and publishing enabled to push the versioned Docker Hub image.
4. Push changes to main. The [Experiment 19 tests](../../.github/workflows/experiment-19-verification.yml) check must pass before Vercel assigns the production domain to a new Git deployment.
5. Verify the home route and `/add/2/3`, which should return `{"result":5}`.

## Configuration

The Vercel project uses the Flask preset and this folder as its Git root directory. Its GitHub deployment check is recorded in [vercel-deployment-check.json](vercel-deployment-check.json). Vercel runs the Flask app as a Python function. The Docker image is published separately for the container exercise.

Docker Hub publishing uses the `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` GitHub Actions secrets. No credentials are stored in this repository.

## Evidence

See [hosted verification](hosted-verification.md) and [local verification](local-verification.md).
