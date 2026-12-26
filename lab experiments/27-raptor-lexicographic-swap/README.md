# Experiment 27: Lexicographically Smallest String by Swapping Two Characters using RAPTOR

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** 5 (matched by title)

## Aim

Choose at most one pair of lowercase letters, globally swap them and find the smallest result.

## Procedure

1. Enumerate pairs of distinct characters present in the input
2. For each pair, create a simultaneous global swap and compare it with the best result
3. Validate with the included Python reference on ccad
4. Mirror the pair search with RAPTOR loops and test the expected case

## Expected output

Input ccad returns aacd using the a/c swap; no-op is allowed if no swap helps.

## Result

Python reference is included; RAPTOR is unavailable for native flowchart execution.

## Viva voce questions

**Q. What is lexicographic order?**  
**A.** Dictionary-style order from left to right.

**Q. What does at most once mean?**  
**A.** No swap or one chosen pair swap.

**Q. Why global swap?**  
**A.** Every occurrence of both letters changes.

**Q. Why compare all pairs?**  
**A.** A local choice may not minimize the whole string.

**Q. What is pair-search cost?**  
**A.** At most 325 pairs for 26 letters, each scanning the input.

