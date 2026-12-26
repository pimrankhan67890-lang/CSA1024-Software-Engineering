# Experiment 19 hosted verification

- [GitHub Actions publishing run](https://github.com/pimrankhan67890-lang/CSA1024-Software-Engineering/actions/runs/52009528166) passed the tests and published the [Docker Hub image](https://hub.docker.com/r/imran4511/csa10-flask).
- [GitHub Actions failing test run](https://github.com/pimrankhan67890-lang/CSA1024-Software-Engineering/actions/runs/52010682388) failed the addition test and skipped publishing on an isolated branch.
- [Restored branch run](https://github.com/pimrankhan67890-lang/CSA1024-Software-Engineering/actions/runs/52010746380) passed and published the corrected image.
- [Experiment 19 tests](https://github.com/pimrankhan67890-lang/CSA1024-Software-Engineering/actions/runs/52010864976) passed on main. Vercel reported the deployment check succeeded and assigned the production domain.
- [Live Flask application](https://csa1024-flask-lab.vercel.app/) returned HTTP 200. [Addition endpoint](https://csa1024-flask-lab.vercel.app/add/2/3) returned HTTP 200 with `{"result":5}`.
- [Vercel project](https://vercel.com/imran-1365/csa1024-flask-lab) hosts the Python function from the course repository.
