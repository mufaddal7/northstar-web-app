# Next.js Application

A modern web application built with **Next.js** and managed using **Yarn**.

## Prerequisites

Before getting started, make sure you have the following installed:

- **Node.js:** LTS version recommended
- **Yarn:** package manager
- **Git**

Check your installed versions:

```bash
node --version
yarn --version
git --version
```

---

## 1. Install Node.js

Download and install the latest **LTS version of Node.js** from:

https://nodejs.org/

Verify the installation:

```bash
node --version
npm --version
```

> It is recommended to use an active LTS version of Node.js for development and deployment.

### Using nvm (Recommended)

If you work with multiple Node.js projects, using `nvm` is recommended.

Install and verify `nvm`, then install Node.js:

```bash
nvm install --lts
nvm use --lts
```

Verify:

```bash
node --version
npm --version
```

---

## 2. Configure Yarn

This project uses **Yarn** as its package manager.

### Option A: Corepack (Recommended)

Modern Node.js versions include Corepack.

Enable it:

```bash
corepack enable
```

Verify Yarn:

```bash
yarn --version
```

If the project specifies a Yarn version in `package.json`, Corepack will use the configured version.

For example:

```json
{
  "packageManager": "yarn@4.9.4"
}
```

If a specific version is required, activate it with:

```bash
corepack prepare yarn@4.9.4 --activate
```

Replace `4.9.4` with the version required by the project.

### Option B: Install Yarn globally

If Corepack is not available:

```bash
npm install --global yarn
```

Verify:

```bash
yarn --version
```

> Use the Yarn version specified by the project's `package.json` whenever possible.

---

## 3. Clone the Repository

Clone the project:

```bash
git clone <repository-url>
```

Move into the project directory:

```bash
cd <project-directory>
```

---

## 4. Install Dependencies

Install all project dependencies using Yarn:

```bash
yarn install
```

This installs the packages defined in:

```text
package.json
```

and uses the project's lock file:

```text
yarn.lock
```

### Important

If `yarn.lock` already exists, do not delete it unnecessarily.

The lock file ensures that developers and CI/CD environments install consistent dependency versions.

---

## 5. Environment Variables

Create a local environment file:

```bash
cp .env.example .env.local
```

If `.env.example` does not exist, create:

```text
.env.local
```

Add the required environment variables.

Example:

```env
DATABASE_URL=replace-with-database-url
GOOGLE_OAUTH_CLIENT_ID=replace-with-google-oauth-client-id
GOOGLE_OAUTH_CLIENT_SECRET=replace-with-google-oauth-client-secret
GOOGLE_OAUTH_REFRESH_TOKEN=replace-with-hello-mailbox-refresh-token
EMAIL_FROM=hello@northstar53.com
EMAIL_REPLY_TO=hello@northstar53.com
CONTACT_NOTIFICATION_EMAIL=burhanuddin@northstar53.com
```

Contact inquiries are stored as text records in the private Neon Postgres
database, and `CONTACT_NOTIFICATION_EMAIL` receives internal contact
notifications. The Gmail API credentials must belong to a Google Cloud OAuth client with the
Gmail API enabled. Authorize the `hello@northstar53.com` mailbox with the
`https://www.googleapis.com/auth/gmail.send` scope and retain its refresh token.
`EMAIL_FROM` must be that mailbox or a configured Gmail send-as alias. The app
uses distinct display names for newsletter, scan-report and contact emails.
`CONTACT_NOTIFICATION_EMAIL` receives internal contact and scan notifications.

Set these values in `.env.local` for development and in your hosting
provider’s server-side environment for deployment. Never use a `NEXT_PUBLIC_`
prefix for credentials or tokens.

### Environment File Usage

Next.js commonly uses:

```text
.env
.env.local
.env.development
.env.production
.env.test
```

For local development, `.env.local` is generally recommended.

### Important Security Rule

Never commit secrets to Git.

Do **not** commit:

```text
.env.local
.env.production
```

Make sure sensitive environment files are included in `.gitignore`.

Only variables prefixed with:

```text
NEXT_PUBLIC_
```

are exposed to the browser.

Therefore, never put passwords, API secrets, private keys, or other sensitive credentials in `NEXT_PUBLIC_*` variables.

---

## 6. Run the Application in Development

Start the Next.js development server:

```bash
yarn dev
```

By default, the application will be available at:

```text
http://localhost:3000
```

Open the URL in your browser.

### Run on a Different Port

```bash
yarn dev -p 3001
```

The application will then be available at:

```text
http://localhost:3001
```

---

## 7. Available Yarn Commands

The exact commands depend on the project's `package.json`.

Typical commands include:

| Command                 | Description                  |
| ----------------------- | ---------------------------- |
| `yarn dev`              | Start development server     |
| `yarn build`            | Create production build      |
| `yarn start`            | Start production server      |
| `yarn lint`             | Run ESLint                   |
| `yarn test`             | Run tests, if configured     |
| `yarn install`          | Install dependencies         |
| `yarn add <package>`    | Add a dependency             |
| `yarn add -D <package>` | Add a development dependency |
| `yarn remove <package>` | Remove a dependency          |

---

## 8. Add a Dependency

To install a production dependency:

```bash
yarn add <package-name>
```

Example:

```bash
yarn add axios
```

To install a development dependency:

```bash
yarn add -D <package-name>
```

Example:

```bash
yarn add -D prettier
```

---

## 9. Remove a Dependency

```bash
yarn remove <package-name>
```

Example:

```bash
yarn remove axios
```

---

## 10. Build the Application

Before creating a production deployment, create a production build:

```bash
yarn build
```

Next.js will:

1. Compile the application
2. Optimize the application
3. Generate the production output
4. Perform build-time validation

The production build is generated in:

```text
.next/
```

Do not manually modify the `.next` directory.

---

## 11. Run the Production Build Locally

After successfully running:

```bash
yarn build
```

start the production server:

```bash
yarn start
```

## Styling and theme

The app uses Tailwind CSS v4. Shared layout primitives are in
`components/ui.tsx`; page-specific responsive styling is written with Tailwind
utilities in each route. `app/globals.css` is intentionally limited to the
Tailwind entry point, design tokens and browser-level defaults.

The Northstar palette and font tokens are defined in `app/globals.css`. Light
and dark surface tokens respond to the system preference and can be overridden
with the theme control in the header; the preference is stored in the browser.

## Back-office operations portal

The restricted back office lives at `/back-office/login` and is intentionally
not linked from the public website. It uses Neon Postgres for users, roles,
permissions, revocable sessions and audit-ready identity records. Sessions use
an HTTP-only, same-site cookie containing a random token whose SHA-256 hash is
stored server-side. Passwords are salted and hashed with `scrypt`.

Set these server-only variables before first login:

```env
BACK_OFFICE_BOOTSTRAP_EMAIL=owner@example.com
BACK_OFFICE_BOOTSTRAP_PASSWORD=use-a-unique-password-of-at-least-16-characters
```

On the first back-office authentication request, the bootstrap credentials
create one `owner` account if no back-office user exists. The bootstrap
password is never returned or displayed. Remove or rotate the bootstrap
variables after the initial account is created. Additional users must be
created from the protected Users screen and receive a least-privilege role
from the permission registry.

New users receive their sign-in details by email and must replace the temporary
password on first sign-in. Existing users can reset their password from the
back-office header or request a single-use reset email from the sign-in page.
Reset requests only issue links for active accounts and never create accounts.

The current portal provides the secure shell, permission checks, user
management and a unified lead inbox. The inbox reads inquiries, maturity scans
and newsletter subscriptions from the existing private stores without exposing
stored submissions through public routes.
