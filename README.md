# 🎨 PictoTweets - Frontend

A modern social media frontend application built with Next.js 14, featuring a clean UI for posting tweets, liking content, and managing your posts. Built with React, TypeScript, and Tailwind CSS.

## ✨ Features

- 🔐 **User Authentication**: Complete signup and login system with JWT tokens
- 📝 **Post Management**: Create, edit, and delete your tweets
- 🏠 **Home Feed**: View all public posts from users
- 👤 **Personal Dashboard**: Manage your own tweets in one place
- ❤️ **Like System**: Like posts from other users
- ✏️ **Inline Editing**: Edit tweets directly from your posts page
- 📱 **Responsive Design**: Mobile-friendly interface with Tailwind CSS
- 🔒 **Protected Routes**: Automatic authentication checks and redirects

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: JavaScript/TypeScript
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **State Management**: React Hooks (useState, useEffect)
- **Routing**: Next.js App Router with client-side navigation

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend API running on `http://localhost:5001` (see backend repository)

## 🚀 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <project-directory>
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Update API base URLs (if needed):
Edit the base URLs in the API files:
- `src/apis/auth.js` - Line 4: `baseURL: "http://localhost:5001/api/user"`
- `src/apis/post.js` - Line 4: `baseURL: "http://localhost:5001/api/post"`

4. Run the development server:
```bash
npm run dev
# or
yarn dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
project/
├── src/
│   ├── app/
│   │   ├── page.jsx              # Home page (all tweets)
│   │   ├── layout.jsx            # Root layout
│   │   ├── signup/
│   │   │   └── page.jsx          # Signup page
│   │   ├── signin/
│   │   │   └── page.jsx          # Login page
│   │   ├── myposts/
│   │   │   └── page.jsx          # User's own posts
│   │   └── create/
│   │       └── page.jsx          # Create new post
│   ├── components/
│   │   ├── Navbar.jsx            # Navigation bar
│   │   ├── AllTweets.jsx         # Display all public tweets
│   │   └── MyTweets.jsx          # Display user's tweets with edit/delete
│   └── apis/
│       ├── auth.js               # Authentication API calls
│       └── post.js               # Post-related API calls
├── public/                       # Static assets
└── tailwind.config.js            # Tailwind configuration
```

## 🌐 Pages & Routes

### Public Routes
- `/signup` - User registration page
- `/signin` - User login page

### Protected Routes (require authentication)
- `/` - Home feed with all public tweets
- `/myposts` - Your personal tweets with edit/delete options
- `/create` - Create a new tweet

## 🔑 API Integration

### Authentication APIs (`src/apis/auth.js`)
```javascript
- signupUser(formData)     // Register new user
- loginUser(formData)       // Login and get JWT token
- logoutUser()              // Clear token from localStorage
```

### Post APIs (`src/apis/post.js`)
```javascript
- createPost(content)              // Create a new post
- getAllPosts()                    // Get all public posts
- getYourPosts()                   // Get user's own posts
- likePost(postId)                 // Like a post
- updatePost(postId, newContent)   // Update a post
- deletePost(postId)               // Delete a post
```

All post APIs automatically attach the JWT token from localStorage via Axios interceptors.

## 🎨 Key Features Explained

### 🔐 Authentication Flow
1. Users sign up with username, name, age, email, and password
2. On login, JWT token is stored in localStorage
3. Protected routes check for token and redirect to `/signin` if missing
4. Token is automatically sent with all API requests via interceptors

### ❤️ Like System
- Click the heart emoji (❤️) to like any post
- Like count updates in real-time
- Users can like their own posts

### ✏️ Post Editing
- Click "Edit" button on your posts
- Inline textarea appears for editing
- Save or cancel changes
- UI updates immediately on save

### 🗑️ Post Deletion
- Click "Delete" button to remove your post
- Post is removed from the UI instantly
- Only your own posts can be deleted

## 🎨 UI/UX Features

- **Gradient Backgrounds**: Fuchsia-themed color scheme
- **Hover Effects**: Interactive buttons and links with hover states
- **Responsive Layout**: Adapts to mobile, tablet, and desktop screens
- **Loading States**: Button states and loading indicators
- **Error Handling**: User-friendly error messages
- **Form Validation**: Required fields and input validation

## 🔒 Security Features

- JWT token-based authentication
- Protected routes with automatic redirects
- Token stored in localStorage (client-side)
- Automatic token attachment to API requests
- Authorization checks on edit/delete operations

## 🚧 Future Enhancements

- [ ] Add user profile pages
- [ ] Implement comments on posts
- [ ] Add image upload functionality
- [ ] Include search and filter options
- [ ] Add follow/unfollow feature
- [ ] Implement real-time updates with WebSockets
- [ ] Add dark mode toggle
- [ ] Include post timestamps
- [ ] Add pagination for posts
- [ ] Implement password reset functionality
- [ ] Add user avatars
- [ ] Include notification system

## 🐛 Known Issues

- localStorage is used for token storage (consider httpOnly cookies for production)
- No token refresh mechanism
- Limited error handling for network failures

## 📦 Build for Production

```bash
npm run build
# or
yarn build
```

Then start the production server:
```bash
npm start
# or
yarn start
```

## 🧪 Development Tips

- Use React DevTools for debugging components
- Check browser console for API errors
- Ensure backend is running before starting frontend
- Clear localStorage if experiencing auth issues: `localStorage.clear()`