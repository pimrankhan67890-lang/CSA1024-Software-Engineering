# Experiment 24: Feature Branch and Pull Request for Login

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** 29 (matched by title)

## Aim

Implement a small login function on feature-login and prepare a PR to main.

## Procedure

1. Create and switch to branch feature-login
2. Add login.py, which accepts credentials from the caller and does not hard-code them
3. Run the sample calls, commit and push the branch
4. Open and review a PR into main before merging

## Expected output

The branch contains one login module and the PR diff contains only that feature.

## Result

Login source and branch steps are ready; GitHub push and PR require account access.

## Viva voce questions

**Q. Why use a feature branch?**  
**A.** It isolates a change from shared main.

**Q. Why not hard-code passwords?**  
**A.** They can leak and cannot be changed safely.

**Q. What does a PR review?**  
**A.** The proposed diff, checks and discussion.

**Q. What should login return?**  
**A.** A clear success or failure result without exposing secrets.

**Q. Why use hmac.compare_digest?**  
**A.** It reduces timing leakage in string comparison.

