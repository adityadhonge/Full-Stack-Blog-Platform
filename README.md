# Full Stack Blog Platform

A React blog application where users can sign up, sign in, browse posts, and create, edit, or delete their own posts. Appwrite provides authentication, database, and image storage services.

## Features

- Email and password sign-up and sign-in
- Protected routes for authenticated users
- Create and manage posts with a rich-text editor
- Upload and display featured images
- Browse posts and view individual post pages
- Redux Toolkit for authentication state

## Screenshots

### Home page

![Blog platform home page](./screenshots/home.png)

### Sign-in page

![Blog platform sign-in page](./screenshots/login.png)

### Create a post

![Post editor page](./screenshots/AddPost.png)

### Post management

![Post page with edit and delete actions](./screenshots/EditPost.png)

### Guest view

![Home page shown to a signed-out visitor](./screenshots/unAuthorise.png)

## Tech stack

- React 19 and Vite
- React Router
- Redux Toolkit and React Redux
- Appwrite
- TinyMCE
- Tailwind CSS

## Getting started

### Prerequisites

- Node.js and npm
- An Appwrite project with authentication, a database table, and a storage bucket configured
- A TinyMCE API key

### Install and configure

```bash
git clone <your-repository-url>
cd BLOG_Platform
npm install
```

Copy `.env.sample` to `.env` and fill in the values:

```dotenv
VITE_APPWRITE_URL="https://<your-appwrite-endpoint>/v1"
VITE_APPWRITE_PROJECT_ID="<your-appwrite-project-id>"
VITE_APPWRITE_BUCKET_ID="<your-appwrite-storage-bucket-id>"
VITE_APPWRITE_DATABASE_ID="<your-appwrite-database-id>"
VITE_APPWRITE_COLLECTION_ID="<your-appwrite-table-id>"
VITE_TINYMCE_API_KEY="<your-tinymce-api-key>"
```

In Appwrite, configure a table with columns named `title`, `content`, `status`, `featuredImage`, and `userID`. The post slug is used as the row ID when it fits Appwrite's ID length limit. Create a storage bucket for featured images and configure Appwrite permissions for the operations your app should allow.

> Values prefixed with `VITE_` are included in the browser bundle. Do not put server secrets in these variables. Keep Appwrite permissions restrictive; hiding edit/delete controls in the UI is not a substitute for backend authorization.

### Run locally

```bash
npm run dev
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Main routes

| Route | Description |
| --- | --- |
| `/` | Home page |
| `/login` | Sign in |
| `/signup` | Create an account |
| `/all-posts` | Browse posts (sign-in required) |
| `/add-post` | Create a post (sign-in required) |
| `/edit-post/:slug` | Edit a post (sign-in required) |
| `/post/:slug` | View a post |
