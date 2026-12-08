THE TRAILS OF THE BRAVE — DIRECT HTML ARCHIVE
================================================

Every section now has its own standalone HTML page. Its content is written
directly in that page. The Story Bible and other sections do not depend on
JavaScript fetching TXT or JSON files.

FILES (ALL IN ONE FOLDER)
-------------------------
index.html          Homepage
storybible.html     Story Bible page — paste Record 1 here
volumes.html        Volumes page
characters.html     Characters page
dimensions.html     Dimensions page
seals.html          Nine Seals page
timeline.html       Timeline page
wars.html           Wars and conflicts page
locations.html      Locations page
relationships.html  Relationships page
archives.html       Archives page
updates.html        Updates page
style.css           Shared design

HOW TO ADD CONTENT
------------------
1. Open the relevant .html file in VS Code or another text editor.
2. Find: <!-- PASTE THIS SECTION'S CONTENT BELOW -->
3. Inside <div class="document-text">, replace the placeholder with your
   actual content.
4. Save and publish the changed file to GitHub Pages.

STORY BIBLE AND VOLUMES
----------------------
Paste Record 1 into storybible.html and volume information into volumes.html.
For plain text with preserved line breaks, use:
<pre class="document-text">PASTE YOUR TEXT HERE</pre>
Replace the existing document-text div with that pre element.
For formatted content, use:
<h2>Section heading</h2>
<p>Your paragraph goes here.</p>

ALL OTHER SECTIONS
------------------
Every category has its own HTML file. Add content directly in that file using
headings, paragraphs, lists or tables. No separate JSON files are required.

PUBLISHING
----------
Upload all files to the root of the same GitHub Pages repository.
Keep filenames unchanged. Each page will be available at /filename.html.

This package contains placeholders only. It does not invent or pre-fill canon.
