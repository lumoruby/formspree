# Project Blueprint

## Overview
This project sets up a basic web page within the Firebase Studio environment, demonstrating modern web development practices including Web Components, modern CSS, and ES Modules. It features a simple affiliate inquiry form integrated with Formspree and a custom `<simple-greeting>` web component.

## Project Features and Design

### HTML (`index.html`)
-   Basic HTML5 structure with `lang="en"`.
-   Links to `style.css` and `main.js`.
-   Includes an `<h1>` tag for a main title.
-   Integrates a custom Web Component `<simple-greeting name="Formspree User"></simple-greeting>`.
-   Provides an affiliate inquiry `<form>` with:
    -   `action` set to `https://formspree.io/f/maqqqvqg` and `method="POST"`.
    -   Input fields for `Name` (text), `Email` (email), and `Message` (textarea). All are `required`.
    -   A `Submit Inquiry` button.
    -   A `div` with `id="form-status"` for displaying submission messages.

### CSS (`style.css`)
-   Applies general body styling (font, margin, background, color).
-   Styles headings (`h1`, `h2`).
-   Styles the `<form>`:
    -   Background, padding, border-radius, box-shadow.
    -   Max-width and margin for centering.
-   Styles form `div` elements for spacing.
-   Styles `label` elements (display, margin, font-weight).
-   Styles `input[type="text"]`, `input[type="email"]`, `textarea`:
    -   Full width, padding, border, border-radius, box-sizing.
    -   Focus styles (border-color, outline, box-shadow).
-   Styles the `button`:
    -   Background, color, padding, border-radius, cursor.
    -   Hover effect.
-   Styles the `#form-status` div:
    -   Margin, padding, border-radius.
    -   Default hidden (`display: none`).
    -   Conditional background, border, and color for success/error messages.
-   Basic host styling for `simple-greeting` web component.

### JavaScript (`main.js`)
-   **`SimpleGreeting` Web Component:**
    -   Defined as a custom element extending `HTMLElement`.
    -   Uses Shadow DOM (`mode: 'open'`) for encapsulation.
    -   Renders a `<span>` wrapper with a `<p>` tag displaying "Hello, [name]!" where `[name]` is taken from the `name` attribute.
    -   Includes internal styling for the wrapper and text.
    -   Registered as `<simple-greeting>`.
-   **Form Submission Handler:**
    -   Listens for `DOMContentLoaded` event.
    -   Selects the affiliate form by `id="affiliate-form"` and the status div by `id="form-status"`.
    -   Adds an `async` event listener for the form's `submit` event.
    -   `event.preventDefault()` to stop default browser submission.
    -   Collects form data using `FormData` and converts it to JSON.
    -   Uses `fetch` to send a `POST` request to the form's `action` URL (`https://formspree.io/f/maqqqvqg`).
    -   Sets `Content-Type` and `Accept` headers to `application/json`.
    -   Handles successful response (`response.ok`):
        -   Displays a success message in `#form-status`.
        -   Clears the form using `form.reset()`.
    -   Handles error responses:
        -   Parses error data from Formspree's JSON response.
        -   Displays an error message in `#form-status`.
    -   Handles network errors during `fetch`.

## Current Task Plan
**Objective:** Implement a simple affiliate inquiry form integrated with Formspree, styled with modern CSS, and incorporate a custom Web Component.

**Steps Completed:**
1.  Read `index.html` to understand its current structure.
2.  Created the HTML for the inquiry form and decided on its placement in `index.html`.
3.  Inserted the form HTML and the `simple-greeting` web component into `index.html`.
4.  Added basic CSS to `style.css` for form presentation and web component host styling.
5.  Added JavaScript to `main.js` for `SimpleGreeting` web component definition and for handling form submission (prevent default, send data via fetch, display confirmation/error).
