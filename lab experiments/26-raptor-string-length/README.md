# Experiment 26: Flowchart to Find the Length of a String using RAPTOR

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** Experiment 26

## Aim

Read a string, calculate its character count and display the result.

## Procedure

1. Use Start → Input → length assignment → Output → End
2. Enter SoftwareEngineering in RAPTOR
3. Run and compare the result with expected-output.txt

## Expected output

Input SoftwareEngineering produces Total Number of Characters = 19.

## Result

The Python reference returned 19 for SoftwareEngineering. The native flowchart also passed headless sample execution using RAPTOR Avalonia's loader, parser and runtime.

## Viva voce questions

**Q. What is string length?**  
**A.** The number of characters under the language string model.

**Q. Length of an empty string?**  
**A.** Zero.

**Q. Do spaces count?**  
**A.** Yes.

**Q. Are character count and byte length always equal?**  
**A.** No, Unicode characters can span multiple bytes.

**Q. What is the flow order?**  
**A.** Input, calculate length, output, end.


## Native flowchart

Open [string-length.rap](string-length.rap) in RAPTOR Avalonia and run it. This XML format may not open in older Windows-only RAPTOR editions.

The rendered [flowchart](flowchart.png) and its [PlantUML source](flowchart.puml) show the algorithm. The image is a diagram rendering, not a RAPTOR screenshot.

The [native verification run](https://github.com/pimrankhan67890-lang/CSA1024-Software-Engineering/actions/runs/52006218669) loaded and executed the chart using RAPTOR Avalonia's parser and runtime through the included headless harness. Inputs included SoftwareEngineering, an empty string and a string with a space. The desktop interface was not used.
