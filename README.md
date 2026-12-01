# RoomieMatch — Roommate Finder

A responsive front-end prototype for a student roommate matching app.

## Files
- `index.html` — page structure and questionnaire
- `style.css` — layout and responsive styling
- `script.js` — sample roommate profiles and compatibility calculation

## Run locally
1. Download or extract this project.
2. Keep all three files in the same folder.
3. Open `index.html` in a modern browser.
4. Enter a nickname, answer all six lifestyle questions and submit.

## Features
- Student lifestyle questionnaire
- Sleep schedule, study habits, cleanliness, social preferences, guest preferences and noise preferences
- Weighted-by-equal-question compatibility percentage
- Ranked sample matches
- Side-by-side lifestyle comparison
- Responsive layout for mobile and desktop

## Publish with GitHub Pages
1. Upload `index.html`, `style.css`, `script.js` and `README.md` to the root of a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/(root)`, then save.
5. Wait for the deployment to finish. GitHub will show the published website URL in the Pages section.

## Prototype limitations
- The app uses fictional sample profiles, not a real student directory.
- The compatibility score is a simple estimate: each matching answer contributes equally.
- Answers are processed in the browser and are not sent to a server.
- A production version needs a secure backend/database, authentication, consent and privacy controls, and real student profiles before matching real users.
- Compatibility scores are not guarantees of a successful roommate relationship.
