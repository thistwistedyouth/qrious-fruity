# The data folder

The server makes its database here (`qrious-fruity.sqlite`), by itself, the first time it is needed (leg 5). The salt for the rate limit is made by the server too and kept inside that database, never in the repo. No database file is ever put in the repo, and the upload never touches what the server makes.

The file beside this one (`.htaccess`) refuses every request, so nothing in this folder can be opened from the web. Only the site's own server scripts read it.

Since relay 2, leg 3 the server also keeps its own dated copies here (`qrious-fruity-copy-<date>-<why>.sqlite`): before a database step (a new version, emptying the bin, putting a backup back) and before the day's first change at the desk. It keeps the last three and removes older ones itself. They are made on the server only, never put in the repo, and refused to every web request like everything else in this folder.
