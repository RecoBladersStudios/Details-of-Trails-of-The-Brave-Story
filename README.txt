THE TRAILS OF THE BRAVE — WEBSITE ARCHIVE
==========================================

CONTENTS
--------
index.html              Main website
style.css               Visual design and responsive layout
script.js               Navigation and content loader
storybible.txt           Complete Story Bible (normal text)
volumes.txt              Volume archive (normal text)
characters.json          Character records
dimensions.json          Dimension records
seals.json               Seal records
timeline.json            Timeline records
wars.json                War and conflict records
locations.json           Location records
relationships.json       Relationship records
archives.json             Books and document records
updates.json              Archive updates

IMPORTANT: KEEP ALL FILES TOGETHER
----------------------------------
Every file belongs in this one folder. Do not rename files unless you also
change the matching filename in script.js.

HOW TO OPEN THE WEBSITE
-----------------------
Do not double-click index.html if your browser blocks local file requests.
The site uses fetch() to load its text and JSON data files.

EASY METHOD — PYTHON
1. Install Python if it is not already installed.
2. Open this folder in File Explorer.
3. Click the address bar, type cmd, and press Enter.
4. Run: python -m http.server 8000
5. Open Chrome and visit: http://localhost:8000

ALTERNATIVE — VS CODE
1. Open this folder in VS Code.
2. Install the Live Server extension.
3. Right-click index.html.
4. Select "Open with Live Server".

EDITING THE STORY BIBLE AND VOLUMES
-----------------------------------
Open storybible.txt or volumes.txt in Notepad, VS Code, or another text editor.
Write normally. Paragraphs, line breaks and blank lines are supported.
Save the file, then refresh the website.

EDITING THE JSON CATEGORIES
---------------------------
Each JSON category currently starts with:
{
  "items": []
}

Add records inside the items array. Example:

{
  "items": [
    {
      "title": "Example Character",
      "category": "Character",
      "description": "Write the established character details here.",
      "status": "Active"
    }
  ]
}

Separate records with commas. Use double quotes around JSON keys and text.
Do not put an extra comma after the final record. JSON files must remain valid.

The website automatically displays common fields such as title, name, event,
description, details, summary, category, date, dimension and status. Other
simple text fields are also displayed.

DESIGN NOTES
------------
- Responsive layout for desktop, tablet and mobile.
- Animated/ambient visual styling.
- Main Story Bible and Volumes use plain TXT files.
- Structured categories load independently from their own JSON files.
- If one category file has an error, other categories can still load.

This is a starter archive. Add your own canon and records; the empty databases
are intentionally left for you to fill.
