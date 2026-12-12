# Deadlines Tracker

A small web app for keeping track of deadlines, dues and tasks. It looks like a printed planner, not a dashboard: warm paper, deep green ink, one amber button, red only when something is urgent.

No account and no server. Everything you add stays in your own browser.

## What it does

- **List view** — every deadline sorted by date, with a plain "3 days left" count. The next deadline sits at the top so you see it first.
- **Alerts** — overdue, due today, due tomorrow, and reminders you set per deadline.
- **Types and priority** — Assignment, Lab Report, Project, Exam / Quiz, Fees / Dues, Personal, Work. Filter by type or status, or just search.
- **Calendar view** — a month at a glance, with deadlines written on their dates.
- **Sheet view** — a clean table you can print or save as PDF.
- **Connect your apps** — quick links to Google Classroom, Calendar, Sheets, Drive, Gmail, Notion and Trello, with an "Add from..." button that opens the form already filled in. The tracker cannot sign in to your accounts, so nothing syncs on its own; the links just save you the typing.
- **Attach your work** — attach a calendar file (.ics) or a spreadsheet (.csv) and everything in it shows up in the tracker. You can also paste a list, one deadline per line.

## Run it

Open `index.html` in any browser. That is all.

To put it online, enable GitHub Pages for this repository (Settings → Pages → deploy from the `main` branch). No build step.

## Import formats

**Calendar (.ics)** — Google Calendar → Settings → Import & export → Export, then attach the file. Event titles become deadlines; the type is guessed from words like "lab", "exam" or "fees".

**Spreadsheet (.csv)** — Google Sheets → File → Download → CSV. Columns named title, date, subject and type work best, but a simple two-column sheet (title, date) works too.

**Pasted list** — one per line:

```
DBMS Lab 11 - 13 Dec 2026
Semester fees - 5 Jan 2027
```

Duplicates (same title, same date) are skipped, and the tracker tells you how many were added.

## Built with

Plain HTML, CSS and JavaScript. No frameworks, no build tools. Data is kept in `localStorage`.

## Author

Muhammad Talha — Computer Engineering student at NUTECH, Islamabad.
Part of a series of small projects across web development, AI/ML, cloud, embedded systems and circuit design.

## License

MIT. Use it, change it, share it.
