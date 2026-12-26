# Experiment 10: Working with Git Branches and Resolving Merge Conflicts

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** 15 (matched by title)

## Aim

Create diverging edits and resolve a Git merge conflict safely.

## Procedure

1. Commit a baseline README
2. Change the same line differently on main and feature-login
3. Merge and inspect conflict markers
4. Choose final text, remove markers, commit and verify clean status

## Expected output

The merge ends with one resolved line and a clean working tree.

## Result

Conflict sequence and reproducible content are included in conflict-demo.md.

## Viva voce questions

**Q. What causes a merge conflict?**  
**A.** Overlapping edits cannot be combined automatically.

**Q. What do conflict markers show?**  
**A.** The competing versions of a file region.

**Q. What is a three-way merge?**  
**A.** Comparison of both branch tips with their common ancestor.

**Q. Why check status after merge?**  
**A.** It shows unresolved paths and merge completion.

**Q. What must be removed before committing?**  
**A.** All conflict markers.

