# SkinCare AI

Build a professional, modern, responsive authentication system for my project:

PROJECT NAME:

SkinCare AI

PROJECT DESCRIPTION:

SkinCare AI is an AI-powered skin disease screening application designed especially to make skin healthcare easier for rural, elderly, and low-digital-literacy users.

I need you to create ONLY the authentication flow first:

1. Login Page

2. Registration Page

3. Forgot Password Page

4. Language Selection

5. Redirect to Dashboard after successful login/registration

DESIGN STYLE:

- Premium healthcare + AI design

- Clean and modern

- Mobile-first and fully responsive

- Suitable for both smartphone and desktop

- Use a professional healthcare color palette

- White background with soft blue/green/purple accents

- Rounded cards and buttons

- Large readable fonts

- Large icons

- Minimal text

- Accessible for elderly and low-literacy users

- Do not make the interface crowded

- Use Poppins or a similar modern font

- Add subtle animations and hover effects

- Make the UI look like a real healthcare product, not a basic student form

LOGIN PAGE:

Create a centered authentication card.

Logo:

🩺 SkinCare AI

Subtitle:

"Your AI-powered skin health assistant"

Fields:

- Mobile Number or Email

- Password

Features:

- Show/hide password icon

- Remember me checkbox

- Forgot Password link

- Login button

- Optional "Continue with Google" button

- Link to Registration

Text:

"Don't have an account? Create Account"

IMPORTANT:

Include a prominent voice/help button with microphone and speaker icons.

When clicked, provide simple voice guidance explaining how to log in.

REGISTRATION PAGE:

Title:

"Create your SkinCare AI Account"

Fields:

- Full Name

- Mobile Number

- Email (optional)

- Age

- Gender (optional)

- Preferred Language

- Password

- Confirm Password

Language options:

- English

- తెలుగు

- हिन्दी

Add password strength indicator.

Add:

☐ "I agree to the Terms and Privacy Policy"

Button:

"Create Account"

Below:

"Already have an account? Login"

LANGUAGE SELECTION:

Before the first login/registration, show a simple language selection screen.

Display three large buttons:

🇮🇳 తెలుగు

🇮🇳 हिन्दी

🇬🇧 English

Use large text and voice instructions.

After selecting a language, save the preference and use it throughout the interface.

ACCESSIBILITY:

This is very important.

Design the authentication pages for rural and low-literacy users.

Include:

- Large buttons

- Large readable text

- Clear icons

- Voice instructions

- Speaker button to read instructions aloud

- Microphone button for voice interaction

- Minimal typing wherever possible

- Simple navigation

- High contrast

- Clear error messages

Example voice instruction:

"Please enter your mobile number and password to continue."

VALIDATION:

Registration:

- Name cannot be empty

- Mobile number must be valid

- Email should be validated if entered

- Age should be valid

- Password must meet minimum security requirements

- Password and confirm password must match

- Language must be selected

- Terms must be accepted

Login:

- Validate mobile/email

- Validate password

- Show friendly error messages

Do not expose technical errors to users.

USER EXPERIENCE:

After successful registration:

Registration → Language Preference → Login/Dashboard

After successful login:

Login → SkinCare AI Dashboard

Show a friendly welcome message:

"Welcome to SkinCare AI, [Name]!"

AUTHENTICATION:

If Supabase is already connected to this project, use Supabase Authentication.

Use secure authentication practices.

Do not store passwords in the frontend or database manually.

Create a user profile after registration containing:

- user_id

- full_name

- mobile_number

- email

- age

- gender

- preferred_language

- created_at

Do not collect unnecessary medical information during registration.

ROUTING:

Create these routes:

/login

/register

/forgot-password

/language

/dashboard

Protect /dashboard so unauthenticated users cannot access it.

If a user is not authenticated and tries to access /dashboard, redirect them to /login.

If an authenticated user visits /login, redirect them to /dashboard.

IMPORTANT FOR FUTURE DEVELOPMENT:

Keep the authentication system modular because I will later add:

1. Skin image upload

2. Camera capture

3. AI skin disease prediction

4. Symptom questionnaire

5. Voice input

6. Disease severity detection

7. Disease information

8. Nearby hospital finder

9. Screening history

10. Progress tracking

11. PDF reports

12. Doctor/health-worker support

Do NOT implement the AI prediction yet.

For now, focus on making the Login, Registration, Language Selection, Forgot Password, authentication, routing, validation, accessibility, and responsive UI production-quality.

Before finishing:

- Test all authentication flows

- Test mobile responsiveness

- Test form validation

- Test navigation

- Ensure there are no broken buttons or routes

- Ensure the design is consistent across all authentication pages

- Do not use placeholder functionality for authentication if Supabase is available

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/21066622-6eb9-4103-9391-c7a2635e79f9).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
