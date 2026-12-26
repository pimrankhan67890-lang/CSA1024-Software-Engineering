# Merge conflict exercise

Start with this committed line on `main`:

```text
Login page: pending
```

On `feature-login`, change it to `Login page: form designed`. On `main`, change it to `Login page: review required`. Merge `feature-login` into `main`; Git should report a conflict. A resolved version could be:

```text
Login page: form designed and reviewed
```

Delete the conflict markers, run `git diff --check`, then stage and commit the resolution. Verify `git status` is clean.
