<div align="center">

# 🚚 MigTool

### One portal for running website migrations, from first request to final sign-off

![React](https://img.shields.io/badge/React_16-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Redux](https://img.shields.io/badge/Redux-593D88?style=for-the-badge&logo=redux&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router_4-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Material UI](https://img.shields.io/badge/Material_UI-0081CB?style=for-the-badge&logo=mui&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)

[Overview](#-overview) • [Features](#-features) • [Workflow](#-workflow) • [Architecture](#%EF%B8%8F-architecture) • [Code tour](#-code-tour)

<br />

<img src="docs/images/home.png" alt="Project queue with status filters, domain and mailbox counts, and owners" width="92%" />

</div>

---

## 📖 Overview

MigTool is an internal web app for a hosting company's **Professional Services** team, which moves customers' websites, databases, and mailboxes from other hosts.

**The problem:** the details of each migration, such as its owner, its status, and what the customer had been told, were not in one easy place to work from.

**The solution:** a React app with two screens. The first shows every project in the queue. The second has everything needed to work on one project, including its notes, customer emails, status, and links to the customer's hosting tools.

> 💼 **My role:** I designed and built the original application in spring 2018. I was a Systems Administrator at the time and built it to help out the Professional Services team, where I had worked before. After the initial release, I handed it over to the team for continued improvements. They used it every day.

---

## ✨ Features

| | Feature | What it does |
|:---:|---|---|
| 📋 | **Project queue** | Lists each migration with its domain and mailbox counts, date, status, and owner |
| 🎚️ | **Status filters** | Six switches choose which queues to show, and the browser remembers them between visits |
| 🔍 | **Live search** | Searches projects through the back end as you type |
| 🙋 | **Ownership** | Take or release a project with one click |
| ✉️ | **Email templates** | Six customer emails, several prefilled with the project's sites, mailboxes, and agent name, with an editable preview before sending |
| 📝 | **Notes timeline** | Agent notes, customer replies, and sent emails in one history that refreshes itself, with important notes highlighted |
| 🧭 | **Status stepper** | Moves a project from New to In Progress to Done |
| 🧹 | **Stale project scan** | One click finds projects idle for 7 or more days and moves them to Agent Review |
| 🔗 | **Hosting shortcuts** | Opens the customer's cPanel, file manager, phpMyAdmin, email, MySQL, and FTP pages directly |
| ✅ | **Completion and refund tracking** | Records how each project ended, added after the initial release |

<div align="center">
<br />
<img src="docs/images/project.png" alt="Project page with hosting shortcuts, notes, email templates, and status stepper" width="92%" />
<br />
<sub>The project page. Both screenshots are from an early release and use fictional customer and agent names.</sub>
</div>

---

## 🔄 Workflow

```mermaid
flowchart LR
    A([🆕 New]) --> B([📨 Info Received])
    B --> C([🔧 In Progress])
    C <--> D([⏳ Waiting for Customer])
    C --> E([👀 Customer Review])
    E --> F([✅ Complete])

    A -. idle 7+ days .-> G([🧹 Agent Review])
    D -. idle 7+ days .-> G
    E -. idle 7+ days .-> G
    G --> H{Follow up<br/>or close}
```

The dotted lines are the **stale project scan**. For new projects it checks the project's age. For projects waiting on a customer it checks the date of the latest note. An agent then decides whether to contact the customer again or close the project.

---

## 🏗️ Architecture

```mermaid
flowchart LR
    subgraph Browser
        UI[React + Material UI] -->|dispatch| T[Redux Thunk actions]
        T --> S[(Redux store)]
        S -->|connect| UI
        S -. middleware .-> L[(localStorage)]
    end
    T -->|Axios| API[Existing back-end API]
    UI -->|Axios| API
```

- 🔌 **Built on an existing system.** I had no access to the original server, so I loaded the app into the existing admin pages with **Tampermonkey** and connected it to the back-end APIs already in use.
- 🧩 **Containers separate from UI.** `containers/` connects components to Redux, and `ui/` handles what appears on screen.
- 💾 **Preferences saved in middleware.** A small custom Redux middleware writes filter choices to `localStorage`.
- ♻️ **Data stays current.** The project page checks for new project details every 10 seconds and new notes every 20.

---

## 🗂️ Code Tour

```text
src/
├── index.js          # Routes, theme, and saved preferences
├── actions.js        # Redux actions and API calls
├── constants.js      # Action types
├── store/            # Reducers, store setup, and localStorage middleware
├── home/             # Project queue
│   ├── containers/   #   Redux connections
│   └── ui/           #   Table, filters, search, and menu with the stale scan
└── project/          # Single project page
    ├── containers/   #   Redux connections
    └── ui/           #   Notes, tasks, emails, status, and tracking
```

---

## 🔒 Running It

This repository is a **portfolio piece**. The app depends on the company's private back end, so it won't load project data outside that network. The code is here to read, and the screenshots show it in use.

---

<div align="center">

**Built by [Marcus Hancock-Gaillard](https://github.com/m8mz)**

</div>
