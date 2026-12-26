# Experiment 30: Cyclomatic Complexity of a Flow Graph

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** 8 (matched by title)

## Aim

Calculate complexity from 17 edges, 13 nodes and five predicate nodes.

## Procedure

1. Use the included graph with 13 nodes, 17 edges and five decisions
2. Compute V(G) = E - N + 2 = 17 - 13 + 2 = 6 for one component
3. Verify V(G) = predicate nodes + 1 = 5 + 1 = 6
4. Record six basis paths

## Expected output

Both formulas return V(G) = 6.

## Result

Graph counts and calculations are complete; the Mermaid graph can be rendered in a compatible viewer.

## Viva voce questions

**Q. What does cyclomatic complexity measure?**  
**A.** Independent paths in a control-flow graph.

**Q. What are E and N?**  
**A.** Edges and nodes.

**Q. What is a predicate node?**  
**A.** A node containing a decision condition.

**Q. What is the single-component formula?**  
**A.** V(G) = E - N + 2.

**Q. How many basis paths here?**  
**A.** Six.

