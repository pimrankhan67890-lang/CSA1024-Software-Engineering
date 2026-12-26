# Experiment 12: Prioritizing Task Management System Requirements using MoSCoW and Kano in Jira

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** Experiment 12  
**Jira project:** [Task Management Board (TM1925)](https://pimrankhan67890.atlassian.net/jira/software/projects/TM1925/boards/3)

## Aim

Classify task management requirements with both MoSCoW release priority and Kano satisfaction category, then store the tags on Jira issues.

## Live Jira requirements

| Issue | Requirement | MoSCoW | Kano |
| --- | --- | --- | --- |
| [TM1925-16](https://pimrankhan67890.atlassian.net/browse/TM1925-16) | User Login and Role Assignment | Must Have | Basic |
| [TM1925-15](https://pimrankhan67890.atlassian.net/browse/TM1925-15) | Task Creation and Assignment | Must Have | Basic |
| [TM1925-10](https://pimrankhan67890.atlassian.net/browse/TM1925-10) | Task Prioritization and Deadlines | Should Have | Performance |
| [TM1925-21](https://pimrankhan67890.atlassian.net/browse/TM1925-21) | Progress Tracking and Reporting | Could Have | Excitement |

Every Jira task has the `lab-exp12` label and its corresponding `MoSCoW-*` and `Kano-*` labels. Filter with:

```jql
project = TM1925 AND labels = "lab-exp12" ORDER BY priority DESC
```

## Result

Four live Jira tasks are labeled and their descriptions contain the prioritization rationale and acceptance criteria. This site has only team-managed Kanban boards, so the supplied spreadsheet is the authoritative classification source; no Scrum sprint is claimed.
