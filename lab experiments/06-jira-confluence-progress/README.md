# Experiment 06: Linking Jira Issues with Confluence for Progress Tracking

**Student:** P Imran Khan  
**Register number:** 192525062  
**Manual section:** Experiment 6  
**Jira project:** [Task Management Board (TM1925)](https://pimrankhan67890.atlassian.net/jira/software/projects/TM1925/boards/3)

## Aim

Track five Library Management System work items in Jira and link a live status view from Confluence.

## Jira work items

| Jira issue | Work item | Status |
| --- | --- | --- |
| [TM1925-12](https://pimrankhan67890.atlassian.net/browse/TM1925-12) | Develop Book Search Functionality | Done |
| [TM1925-8](https://pimrankhan67890.atlassian.net/browse/TM1925-8) | Create User Login Page | Done |
| [TM1925-11](https://pimrankhan67890.atlassian.net/browse/TM1925-11) | Implement Book Borrowing Module | In Progress |
| [TM1925-17](https://pimrankhan67890.atlassian.net/browse/TM1925-17) | Design Admin Dashboard | To Do |
| [TM1925-9](https://pimrankhan67890.atlassian.net/browse/TM1925-9) | Test Library Management System | To Do |

The sample progress is **2 of 5 Done (40%)**. Filter the board by the `lab-exp06` label. JQL for the issue list:

```jql
project = TM1925 AND labels = "lab-exp06" ORDER BY priority DESC, status ASC
```

## Confluence status

The live [Library Management System – Jira Progress Tracking](https://pimrankhan67890.atlassian.net/wiki/spaces/CSA1024LAB/pages/65793/Library+Management+System+Jira+Progress+Tracking) page contains a Jira Issues macro and links to all five issues. The page was created in the CSA1024LAB space and its saved content was verified through the Confluence connector. The [page draft](confluence-page-draft.md) is retained as a reusable template.

## Result

All five Jira tasks are live and show 40% completion. The linked Confluence page includes the live Jira query and the issue links.
