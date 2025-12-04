# GitHub Activity CLI

A lightweight command-line tool that displays recent GitHub user activity in a clean and readable format.
Built with Node.js, this CLI fetches events from the GitHub REST API and transforms them into simple human-friendly messages.

It supports grouping consecutive push events, optional GitHub token authentication, and global installation via `npm link`.

---

# Features

### Fetch recent public activity for any GitHub user

Example output:

```
- Started Watching WesamAboAqel/github-activity (2 hours ago)
- Started Watching WesamAboAqel/task-tracker (2 hours ago)
- Pushed 2 commits to WesamAboAqel/task-tracker (5 hours ago)
- Created WesamAboAqel/task-tracker (5 hours ago)
```

### Groups consecutive PushEvents

If a user pushes multiple times in a row, the CLI combines them into one line.

### Human-readable time formatting

Example:
`10 minutes ago`, `2 hours ago`, `1 day ago`.

### Supports authenticated and unauthenticated GitHub requests

If `GITHUB_TOKEN` is set, the CLI uses it automatically and avoids rate limits.
If not set, it gracefully falls back to normal mode.

### Works as a global terminal command

After linking, the command becomes:

```
github-activity <username>
```

---

# Installation

### 1. Clone the repository

```bash
git clone https://github.com/WesamAboAqel/github-activity.git
cd github-activity
```

### 2. Install globally

```bash
npm link
```

This makes the CLI available system-wide:

```bash
github-activity wesamaboaqel
```

---

# Optional: Using a GitHub Token

To avoid hitting GitHub rate limits, set an environment variable:

### Windows PowerShell:

```powershell
setx GITHUB_TOKEN "your_token_here"
```

The CLI automatically detects and uses it.

---

# Usage

### Fetch recent activity

```bash
github-activity <username>
```

Example:

```bash
github-activity wesamaboaqel
```

If no username is provided:

```
Error: No username provided.
Usage: github-activity <username>
```

---

# How It Works

### Fetches events from:

```
https://api.github.com/users/<username>/events
```

### Converts GitHub event types into readable messages

Examples:

| GitHub Event Type | Output Example                         |
| ----------------- | -------------------------------------- |
| WatchEvent        | "- Started Watching repo-name"         |
| PushEvent         | "- Pushed X commits to repo-name"      |
| CreateEvent       | "- Created repo-name"                  |
| DeleteEvent       | "- Deleted repo-name"                  |
| IssueCommentEvent | "- Commented on an Issue in repo-name" |
| IssuesEvent       | "- Worked on an Issue in repo-name"    |


### Human-friendly time formatting

Converts ISO timestamps to relative time.

---

# Project Structure

```
github-activity/
│
├── app.js           # Main CLI logic
├── package.json     # CLI configuration and binary mapping
└── README.md        # Documentation
```

---

# Limitations

* Only public activity is available through the Events API.
* GitHub only returns the most recent 30 events for a user.

---

# Challenge Source

This project is based on the GitHub User Activity challenge from roadmap.sh:

https://roadmap.sh/projects/github-user-activity

---

# Future Improvements

* Optional colored output
* CLI flags such as `--limit`, `--json`, or `--raw`
* Caching API responses
* Publish the tool as an npm package
* Error formatting improvements
* Repository grouping options

---

# License

MIT License

---

