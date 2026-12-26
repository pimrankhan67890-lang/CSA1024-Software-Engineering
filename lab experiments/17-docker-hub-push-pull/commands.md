# Image transfer commands

```powershell
docker build -t csa10-static .
docker login -u <dockerhub-username>
docker tag csa10-static <dockerhub-username>/csa10-static:1.0
docker push <dockerhub-username>/csa10-static:1.0
docker pull <dockerhub-username>/csa10-static:1.0
docker run --rm -p 8080:80 --name csa10-static-run <dockerhub-username>/csa10-static:1.0
```

Use a Docker Hub access token as the login password. Do not commit it.
