# Contact Form

A responsive and interactive contact form built as part of the TechWithChinaza Build Camp. The project focuses on form handling, input validation, accessibility and responsive design.

## Overview

The Contact Form allows users to submit messages by providing their personal details, selecting an enquiry type and giving consent to be contacted.

It includes client side validation with clear error messages and a success notification when the form is submitted successfully.

## Live Demo: https://contact-form-main-six-virid.vercel.app/

## Features

- Responsive design for mobile, tablet and desktop screens.
- First name and last name input fields.
- Email address validation.
- Query type selection using custom radio buttons.
- Message textarea.
- Consent checkbox with a custom check icon.
- Required field validation.
- Error messages and visual error indicators.
- Success notification after successful submission.
- Form resets after successful submission.
- Custom SVG icons.

## Built With

- React.js
- JavaScript
- Tailwind CSS
- Vite
- HTML5
- CSS3

## Getting Started

To run this project locally:

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Navigate into the project directory

```bash
cd contact-form-main
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Project Structure

```text
src/
├── components/
│   ├── ContactForm.jsx
│   └── SuccessMessage.jsx
├── App.jsx
├── index.css
└── main.jsx

public/
└── images/
    ├── icon-checkbox-check.svg
    ├── icon-radio-selected.svg
    └── icon-success-check.svg
```

## What I Learned

While building this project, I practised:

- Managing form data using React's `useState` hook.
- Handling form submissions and input events.
- Implementing client-side form validation.
- Using conditional rendering to display error messages.
- Creating reusable React components.
- Customising form controls with CSS and SVG assets.
- Building responsive interfaces with Tailwind CSS.
- Improving form accessibility.

## Acknowledgements

- Challenge by [Frontend Mentor](https://www.frontendmentor.io/challenges/contact-form--G-hYlqKJj).
- Design assets and project requirements provided by Frontend Mentor.

## Author

**Esther Kentomahun**

Frontend Software Developer

- GitHub: [Esther Kentomahun](https://github.com/esther-kentomahun)