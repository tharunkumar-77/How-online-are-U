# How Online Are U?

**A privacy-first Chrome extension for understanding where your browsing time goes.**

![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?logo=javascript&logoColor=000)
![Chrome](https://img.shields.io/badge/Chrome-Manifest_V3-4285F4?logo=googlechrome&logoColor=fff)
![Storage](https://img.shields.io/badge/Storage-Local-0F766E)
![Status](https://img.shields.io/badge/Status-Prototype-475569)

## Overview

How Online Are U? tracks time spent on websites and turns daily browsing into a useful overview: top domains, time totals, a productivity score, and a calendar of daily activity. It is designed to work **locally in Chrome**, without account creation or a separate backend.

**Important distinction:** the "AI" analysis in `ai.js` is currently a **rule-based classification and scoring system**, not a machine-learning model or hosted AI API.

## Features

- **Per-site time tracking:** records elapsed time by domain when the active tab changes.
- **Idle awareness:** pauses tracking when Chrome reports that the user is idle or the screen is locked.
- **Daily productivity verdict:** estimates productive, mixed, or low-productivity days from categorized domains.
- **Calendar history:** colors past days according to the recorded verdict.
- **On-device data:** stores day summaries and tracking state in `chrome.storage.local`.
- **Background updates:** uses Chrome alarms to periodically flush elapsed time and refresh analysis.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Extension runtime | Chrome Extensions, Manifest V3 |
| Application logic | JavaScript ES modules |
| Background processing | Chrome service worker, tabs / idle / alarms APIs |
| Persistence | `chrome.storage.local` |
| User interface | HTML and CSS |

## Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/tharunkumar-77/How-online-are-U.git
   cd How-online-are-U
   ```

2. Open **Google Chrome** and navigate to `chrome://extensions`.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the cloned repository folder (the one containing `manifest.json`).
5. Pin the extension, browse normally, and open its popup to review activity.

No package installation, API key, or build step is required.

## How It Works

```text
Active tab and window events
           |
           v
  Background service worker
    + Chrome idle detection
           |
           v
  Daily per-domain time totals
    in chrome.storage.local
           |
           v
  Local scoring and categories
           |
           v
 Popup dashboard + calendar
```

The categorization and productivity score are **heuristics**, not an assessment of a person's real productivity. Site classification may be imperfect and can be improved with user-customizable rules.

## Repository Guide

```text
manifest.json      Chrome extension configuration and permissions
background.js      Tab events, idle state, tracking and alarms
ai.js              Local website categorization and daily scoring
popup.js           Popup data rendering and interactions
popup.html/.css    Popup layout and styling
calendar.js        Daily verdict calendar
icons/             Extension icons
```

## Privacy and Limitations

- This repository's tracking logic is local; there is no configured remote account or data-sync service.
- The extension requests broad `<all_urls>` host access. Review permissions before installation.
- Timing is based on browser activity signals and may not perfectly reflect attention or actual work.
- Scores are rules-based and should be treated as feedback, not objective judgments.

## Potential Improvements

- Configurable productive / distracting domain lists
- Exportable reports and better history filters
- Automated tests for tab switching, idle transitions, and date boundaries
- More transparent score explanations

---

**Built by [Tharun Kumar S](https://github.com/tharunkumar-77)** · [More projects](https://github.com/tharunkumar-77?tab=repositories)
