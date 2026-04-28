# PictoTweets — Frontend (next_sig)

The **Next.js** frontend for the **PictoTweets** social posting platform. Users can register, log in, create posts/tweets, browse all public tweets, like them, and manage their own posts (edit/delete).

Built with **Next.js 15**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

---

## 📁 Project Structure

```
next_sig/
├── src/
│   ├── apis/
│   │   ├── auth.js          # Axios functions for signup, login, logout
│   │   └── post.js          # Axios functions for all post operations
│   │
│   ├── app/
│   │   ├── layout.tsx        # Root layout wrapping all pages
│   │   ├── page.tsx          # Home page — shows AllTweets (auth guarded)
│   │   ├── signin/
│   │   │   └── page.jsx      # Sign In page
│   │   ├── signup/
│   │   │   └── page.jsx      # Sign Up / Registration page
│   │   ├── create/
│   │   │   └── page.jsx      # Create a new tweet/post
│   │   └── myposts/
│   │       └── page.jsx      # View, edit, and delete your own tweets
│   │
│   └── components/
│       ├── Navbar.jsx        # Top navigation bar with logout
│       ├── AllTweets.jsx     # Displays all public tweets with like button
│       └── MyTweets.jsx      # Displays user's own tweets with edit/delete
│
├── public/                   # Static assets
├── next.config.ts            # Next.js configuration
├── tsconfig.json             # TypeScript configuration
├── postcss.config.mjs        # PostCSS / Tailwind configuration
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+
- The **backend** server running at `http://localhost:5001` (see `../backend/README.md`)

### Installation

```bash
cd next_sig
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> ⚠️ The backend must be running before you start the frontend, or API calls will fail.

### Other Scripts

```bash
npm run build   # Build for production
npm run start   # Start the production server
npm run lint    # Run ESLint checks
```

---

## 📄 Pages

### `/signup` — Sign Up

- Collects `username`, `name`, `age`, `email`, and `password`
- Calls `POST /api/user/signup` on the backend
- On success, redirects to `/signin`
- Displays inline error messages on failure

---

### `/signin` — Sign In

- Collects `email` and `password`
- Calls `POST /api/user/login` on the backend
- On success, stores the JWT token in `localStorage` as `token` and redirects to `/`
- Displays "Invalid username or password" on failure
- Provides a link to `/signup` for new users

---

### `/` — Home (All Tweets)

- **Auth guarded**: checks `localStorage` for a `token`. Redirects to `/signin` if not found.
- Renders the `<AllTweets />` component, which fetches and displays all public tweets
- Each tweet shows the author's username, content, like count, and a ❤️ button

---

### `/create` — Create a Tweet

- **Auth guarded** (implicitly via API — backend will reject requests without a token)
- Provides a textarea for writing a new tweet
- "Post" button is disabled until the user types something
- On success, redirects back to `/`

---

### `/myposts` — My Posts

- Renders the `<MyTweets />` component with the authenticated user's posts
- Supports **inline editing**: clicking Edit reveals a textarea pre-filled with the current content, with Save and Cancel buttons
- Supports **deletion**: clicking Delete immediately removes the post from the UI and database
- Supports **liking** your own posts (for testing purposes)

---

## 🧩 Components

### `Navbar`

Fixed top navigation bar present on all authenticated pages.

| Link     | Route      |
|----------|------------|
| Home     | `/`        |
| My Posts | `/myposts` |
| Create   | `/create`  |
| Logout   | Clears token from `localStorage`, redirects to `/signin` |

---

### `AllTweets`

- Fetches all posts via `GET /api/post/tweets` on mount
- Renders each tweet with the author's `username`, `content`, and like count
- Clicking ❤️ calls `POST /api/post/like/:id` and updates the UI optimistically

---

### `MyTweets`

- Fetches the logged-in user's posts via `GET /api/post/yourtweets` on mount (uses token from `localStorage`)
- Each tweet card has:
  - **Like** (❤️): calls `POST /api/post/like/:id`
  - **Edit**: expands an inline textarea editor; calls `PUT /api/post/update/:id` on save
  - **Delete**: calls `DELETE /api/post/delete/:id` and removes the card from state

---

## 🔌 API Layer (`src/apis/`)

All HTTP requests are made using **Axios**. The base URL points to the backend server.

### `auth.js`

| Function       | HTTP Call                   | Description               |
|----------------|-----------------------------|---------------------------|
| `signupUser`   | `POST /api/user/signup`     | Register a new user       |
| `loginUser`    | `POST /api/user/login`      | Log in and receive token  |
| `logoutUser`   | *(local)* removes token     | Clear session from browser|

### `post.js`

| Function       | HTTP Call                        | Auth Required | Description                    |
|----------------|----------------------------------|---------------|--------------------------------|
| `getAllPosts`  | `GET /api/post/tweets`           | No            | Fetch all public posts         |
| `getYourPosts` | `GET /api/post/yourtweets`      | Yes           | Fetch authenticated user's posts |
| `createPost`  | `POST /api/post/post`            | Yes           | Create a new post              |
| `likePost`    | `POST /api/post/like/:id`        | Yes           | Like a post                    |
| `updatePost`  | `PUT /api/post/update/:id`       | Yes           | Update a post's content        |
| `deletePost`  | `DELETE /api/post/delete/:id`    | Yes           | Delete a post                  |

An Axios **request interceptor** automatically reads the JWT token from `localStorage` and attaches it as the `auth-token` header on every request made through the `post.js` API instance.

---

## 🔐 Authentication Flow

1. User logs in → backend returns a **JWT token**
2. Frontend stores the token in **`localStorage`** under the key `token`
3. All protected API calls include the token in the `auth-token` request header (handled automatically by the Axios interceptor in `post.js`)
4. On **logout**, the token is removed from `localStorage` and the user is redirected to `/signin`
5. The **Home** page checks for a token on load and redirects unauthenticated users to `/signin`

---

## 🛠️ Tech Stack

| Technology        | Purpose                            |
|-------------------|------------------------------------|
| Next.js 15        | React framework with App Router    |
| React 19          | UI library                         |
| TypeScript        | Type safety                        |
| Tailwind CSS v4   | Utility-first styling              |
| Axios             | HTTP client for API requests       |
| ESLint            | Code linting                       |

---

## 🔗 Backend Connection

This frontend connects to the **backend** Express.js API located at `../backend/`.

- **Auth API base URL:** `http://localhost:5001/api/user`
- **Post API base URL:** `http://localhost:5001/api/post`

To change the backend URL (e.g. for production), update the `baseURL` values in:
- `src/apis/auth.js`
- `src/apis/post.js`