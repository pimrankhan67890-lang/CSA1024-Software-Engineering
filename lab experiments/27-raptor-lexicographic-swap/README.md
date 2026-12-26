# Experiment 27: Lexicographically Smallest String by Swapping Two Characters using RAPTOR

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** Experiment 27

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

The Python reference returned aacd for ccad. The native flowchart also passed headless sample execution using RAPTOR Avalonia's loader, parser and runtime.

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


## Native flowchart

Open [lexicographic-swap.rap](lexicographic-swap.rap) in RAPTOR Avalonia and run it. This XML format may not open in older Windows-only RAPTOR editions.

The rendered [flowchart](flowchart.png) and its [PlantUML source](flowchart.puml) show the algorithm. The image is a diagram rendering, not a RAPTOR screenshot.

The [native verification run](https://github.com/pimrankhan67890-lang/CSA1024-Software-Engineering/actions/runs/52006218669) loaded and executed the chart using RAPTOR Avalonia's parser and runtime through the [headless harness](../26-raptor-string-length/native-check/Program.cs). Inputs included ccad, abc, bba, z, dcba and an empty string. The desktop interface was not used.

The flowchart enumerates position pairs, builds each global swap from the original string, and retains the smallest candidate. Repeated letters may cause duplicate candidates, which do not change the result.
