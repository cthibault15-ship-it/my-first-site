# How the phrase app works

Type a name, click **Get my phrase**, and the page shows a random oilfield one-liner with that name in it. This guide explains how, in plain English.

Live address once merged: **https://cthibault15-ship-it.github.io/my-first-site/greeter/**

## The three files

| File | Job | Analogy |
|------|-----|---------|
| `index.html` | What is on the page: the name box, the button, and an empty spot for the phrase. | The control panel layout. |
| `greeter.css` | How those pieces look. Colors come from the main `style.css`, so the theme matches. | The paint and labels on the panel. |
| `greeter.js` | The logic: reads the name, picks a phrase, shows it. | The PLC program behind the panel. |

The folder is named `greeter`, and it has its own `index.html`. Browsers open `index.html` automatically, so the web address `.../my-first-site/greeter/` lands on this app.

## Input to output, step by step

Think of it like a simple control loop: **input, logic, output.**

1. **Input.** The `<input id="name-input">` box in `index.html` holds whatever you type.
2. **Trigger.** The box and button sit inside a `<form>`. Clicking the button, or pressing Enter, fires a **submit** event. In `greeter.js`, `form.addEventListener("submit", ...)` means "when that happens, run this code."
3. **Read.** `nameInput.value.trim()` grabs the typed text and strips extra spaces. If it's empty, the app asks for a name and stops.
4. **Pick.** `Math.random()` gives a random number between 0 and 1. Multiply by the number of phrases (12) and round down with `Math.floor`, and you get a list position from 0 to 11. (Lists in JavaScript count from 0.) A small loop re-rolls so you don't get the same phrase twice in a row.
5. **Swap.** Each phrase has the placeholder `{name}`. `replaceAll("{name}", name)` swaps in the real name, like a mail merge in Word.
6. **Output.** `phraseArea.textContent = finished` writes the result into the empty `<p id="phrase">` on the page. The **Give me another one** button then appears.

## Why `textContent` and not `innerHTML`

`textContent` shows exactly what was typed as plain text. `innerHTML` would treat it as HTML code, so someone could type code into the name box and have the page run it. Using `textContent` closes that door. It's a good habit for any app that shows what a user typed.

## Try it yourself

- **Add a phrase:** open `greeter.js`, copy any line in the `phrases` list, change the words, keep `{name}` where the name goes, and keep the quotes and the comma at the end.
- **Change the button text:** in `index.html`, find `Get my phrase` and change it.
- **See it without GitHub:** download the repo as a ZIP, unzip it, and double-click `greeter/index.html`.

If something breaks after an edit, the usual cause is a missing quote or comma in the list. In Chrome, press F12 and look at the **Console** tab: it shows the line with the error.

## Install it on your phone

This app is also a PWA, so you can put it on your iPhone home screen and use it offline. Steps and an explanation of the extra files are in [INSTALL-ON-IPHONE.md](INSTALL-ON-IPHONE.md).
