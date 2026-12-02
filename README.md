# Raahi Cane website

A responsive static website for the Raahi Cane student innovation project.

## Files
- `index.html` — page content and metadata
- `styles.css` — responsive layout and visual design
- `script.js` — mobile navigation, feedback link handling and footer year
- `assets/favicon.svg` — custom Raahi favicon
- `assets/Raahi_feedback_form.png` — add your feedback-form QR image here

## Add your feedback QR image
Copy your PNG into the `assets` folder and keep this exact filename:

`Raahi_feedback_form.png`

The page is already configured to display it.

## Add the cane photograph
The hero section references `assets/raahi-cane-studio.png`. Add that image to the `assets` folder if you have it; it was not included with the source files supplied for this update.

## Preview locally
Open `index.html` in a browser, or run a local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy on Vercel
1. Create a Git repository and add all files in this folder.
2. Import the repository into Vercel.
3. Choose **Other** as the framework preset (no build command needed).
4. Set the output directory to `.` and deploy.

## Before publishing
- In `script.js`, replace `PASTE_YOUR_GOOGLE_FORM_LINK_HERE` with the published Google Forms responder link.
- Check the email address and personal website link in `index.html`.
- Add `assets/Raahi_feedback_form.png` as described above.
- Keep the prototype disclaimer: this site does not claim that the cane is a certified or independently validated safety device.

## Feature illustrations
The three feature illustrations are editable SVG assets in `assets/`:
- `voice-navigation.svg`
- `lidar-awareness.svg`
- `fall-detection.svg`
