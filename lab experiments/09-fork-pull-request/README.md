# Experiment 09: Fork-and-Pull-Request Collaboration Workflow using Git and GitHub

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** Experiment 9

## Aim

Demonstrate contribution through a fork, feature branch and pull request.

## Procedure

1. Fork a partner's or approved public repository.
2. Clone the fork and add the original repository as `upstream`.
3. Create a feature branch and make a focused change.
4. Push the branch and open a pull request to the original repository.

## Current state

The course repository belongs to the student. I prepared the exercise locally using [First Contributions](https://github.com/firstcontributions/first-contributions), a training repository that explicitly invites beginner pull requests. Its instructions are in the upstream README.

The local clone has `upstream` pointing to the training repository and `origin` pointing to the [student fork](https://github.com/pimrankhan67890-lang/first-contributions). Branch `add-p-imran-khan` contains commit `8ac4c2e`, which adds the student's GitHub profile to `Contributors.md`.

## Result

The branch was pushed to the fork and [pull request 130678](https://github.com/firstcontributions/first-contributions/pull/130678) was opened against the upstream repository. The request was open at verification time.

## Viva voce questions

**Q. What is a fork?**  
**A.** A hosted copy of a repository under another account or organization.

**Q. What is a pull request?**  
**A.** A request to review and merge proposed changes.

**Q. Why add upstream?**  
**A.** It names the original repository separately from the fork.

**Q. What does `git push -u` do?**  
**A.** Pushes a branch and sets its tracking remote.

**Q. Who approves a PR?**  
**A.** The repository maintainer or an authorized reviewer.
