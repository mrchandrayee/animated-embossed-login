# Animated Embossed Login

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/animated-embossed-login/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A standalone recreation of the uploaded 18-second, 540×960 screen recording.

## What appears in the video

- Heading: **Animated Embossed Login**
- Pale blue-gray background
- Large circular login panel with raised neumorphic/embossed shadows
- `SIGN IN` heading
- Rounded inset Username and Password fields
- Raised blue-text Login button
- On submit, the form transitions to a success state:
  - Green check mark inside a raised circular badge
  - **Welcome Back!**
  - **Login Successful**
- A dark HTML code panel outlined in blue
- The screen recording types into the fields, submits the form, shows the success state, and returns to the login view.

## HTML transcribed from the visible code panel

The recording visibly shows this success and form markup:

```html
<div class="success-content" id="successContent">
    <div class="check-circle">✓</div>
    <h2>Welcome Back!</h2>
    <p>Login Successful</p>
</div>

<div class="form-content" id="formContent">
    <h2>SIGN IN</h2>
    <p class="hint"></p>
    <div class="input-group">
        <input type="text" id="username"
               placeholder="Username" required>
    </div>
    <div class="input-group">
        <input type="password" id="password"
               placeholder="Password" required>
    </div>
    <button class="btn-submit"
            onclick="handleLogin()">Login</button>
</div>
```

The code panel in the video does not show the entire CSS or JavaScript. The visible HTML structure, IDs, class names, text, input types and `handleLogin()` call are preserved. The neumorphic shadows, responsive styling, transitions and demo validation are reconstructed to make the project functional.

## Run

1. Extract the ZIP.
2. Open `index.html` in a modern browser.
3. Enter any non-empty username and password.
4. Press **Login** to see the success animation.
5. Click the success panel to reset and try again.

No npm, framework, external assets, backend, or internet connection is required.

## Files

- `index.html` — login markup and visible HTML source snippet
- `style.css` — embossed card, inset fields, button and success transition
- `script.js` — form validation, success state and reset interaction
- `README.md` — source notes and run instructions

## Authentication note

This is a front-end interaction demo only. Any non-empty username and password displays the success state. It does not verify credentials or authenticate against a server.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
