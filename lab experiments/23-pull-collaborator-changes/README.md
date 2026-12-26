# Experiment 23: Pulling Collaborator Changes from GitHub

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** Experiment 23

## Aim

Fetch and integrate a collaborator commit in a local clone.

## Procedure

1. Clone the shared repository and record its current commit
2. Have a collaborator push a small README edit
3. Run `git pull --ff-only origin main` if histories have not diverged
4. Verify the pulled line and clean status

## Expected output

The collaborator commit appears locally and the working tree is clean.

## Result

Two local working copies shared a bare Git remote. A change was committed and pushed from one copy, then pulled into the other with a successful fast-forward. Both copies used the student identity. A teammate’s GitHub commit remains unverified. See [git-session.txt](git-session.txt).

## Viva voce questions

**Q. What does git pull combine?**  
**A.** Fetch and integration of remote commits.

**Q. What is fast-forward?**  
**A.** Moving a branch pointer when histories have not diverged.

**Q. Why use --ff-only?**  
**A.** It refuses an unexpected merge commit.

**Q. What causes conflicts?**  
**A.** Overlapping local and remote edits.

**Q. How verify sync?**  
**A.** Check status and compare with upstream.

