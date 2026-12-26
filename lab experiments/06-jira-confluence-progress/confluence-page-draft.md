# Library Management System Project Overview

## Goal
Provide reliable book discovery, borrowing and administrative reporting.

## Linked Jira work
Insert a Jira Issues macro configured with this JQL (replace LMS with the actual Jira project key):

```jql
project = LMS AND issuetype = Task ORDER BY priority DESC, status ASC
```

Display key, summary, assignee, priority and status. Create these five issues from `jira-issues.csv`.

## Sprint progress
**2 / 5 issues Done (40%)**

Use a Confluence progress bar set to 40%. Update this value when Jira statuses change. The local draft is a sample; only the Jira macro in a connected Confluence space is live.
