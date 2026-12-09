# Site art

The site draws the bird and the battle scene from these two files. Replace either one and the site uses the new art within about a minute.

## sprite.png — the bird
- Frames sit side by side in one row. Every frame is a square.
- The current file is 4 frames of 60×60 pixels = 240×60. The site plays them in a loop (about 6 frames a second).
- Any square size works (for example 4 frames of 32×32 = 128×32). The site scales each frame to 60×60 on screen, so keep the same frame count per row and use whole-pixel art.
- Use a transparent background.
- The bird stands at the bottom of each frame, facing right.
- The rare "shiny" version tints your art automatically, so there is nothing extra to draw.

## background.png — the scene
- 320×136 pixels. The bird is drawn on top at about x 58–118, y 62–122, so leave the grassy spot there clear.

## How to edit
1. Download the file from GitHub (open it, then click the download button).
2. Open it in Piskel (piskelapp.com, free): Import → choose the file → "Import as spritesheet", frame size 60×60.
3. Draw, then Export → PNG → Spritesheet (1 row), same frame size.
4. On GitHub, open the images folder → Add file → Upload files → drop in the new file with the same name → Commit changes.

To undo, open the file's History on GitHub and restore an older version.
