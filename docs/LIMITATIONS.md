# Known limitations

These are deliberate trade offs or current gaps. None of them puts stored data at risk.

## Data and sync

- Data is stored per device and per browser. There is no automatic cloud sync; devices are kept in step with backup files (Settings, Backup and sync). This keeps client information off any server.
- On iPhone and iPad, the Home Screen app and Safari tabs have separate storage.
- Safari may clear website data that has not been used for several weeks. Installing the app to the Home Screen or Dock avoids this, and regular backups protect against it. The app reminds you when a backup is overdue.
- Merging backups uses the newest edit of each record. Removing a bookmark on one device does not remove it on another after a merge; bookmarks are combined.

## Reminders

- Web apps cannot send reminders when closed on iPhone without a push server, which this app deliberately does not have. Reminders show when you open the app. For timed alerts, use the calendar file from Settings.

## Information

- Job posts are not listed inside the app. Marketplaces do not allow copying their listings, and they change by the minute. The app opens the official searches instead.
- Regulatory and fee information is a snapshot reviewed on 10 December 2026. Items marked Verify or Reported need confirming with the official source before you act.
- Market scores, service scores and rate ranges are editorial estimates, not survey data.
- Saphal Mentor without AI answers from fixed rules and the app's own content. It cannot answer questions outside that content.

## Features

- PDF export uses the browser's print dialog (choose Save as PDF). Word export is a .doc file that Word, Pages and Google Docs open.
- Excel export is an .xls workbook (SpreadsheetML). Excel may warn that the format and extension differ the first time; choose Yes to open it.
- The Obsidian link needs the Obsidian app on the same device.
- The exchange rate fetch needs a connection. Entries keep the rate you recorded.

## Testing

- No testing was done on physical devices. Layouts were checked by emulating the screen sizes of each target device in WebKit (Safari's engine) and Chromium. See [TESTING.md](TESTING.md).
