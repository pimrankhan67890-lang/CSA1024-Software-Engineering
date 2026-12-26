# Build, deploy and scale

Build and push the two images after replacing the registry owner:

```sh
docker build -t docker.io/USERNAME/csa10-backend:1.0 backend
docker build -t docker.io/USERNAME/csa10-frontend:1.0 frontend
docker push docker.io/USERNAME/csa10-backend:1.0
docker push docker.io/USERNAME/csa10-frontend:1.0
```

Set a strong local lab password in `k8s/mysql.yaml` before applying it. Do not commit the filled Secret. Then run:

```sh
kubectl apply -f k8s/app.yaml
kubectl apply -f k8s/mysql.yaml
kubectl get pods -n multiapp
kubectl scale deployment/frontend -n multiapp --replicas=4
kubectl get pods -n multiapp -l app=frontend
```

The browser reaches the frontend NodePort, which proxies `/api/students` to the Flask Service; Flask reads rows from MySQL. Delete the namespace after the lab.
