# Random User Directory

A modern React application that fetches and displays random user profiles in a beautifully designed directory interface with pagination and detailed profile modals.

## Features

- 🎯 **Browse Random Users** - Explore a collection of 45 randomly generated user profiles
- 📱 **Responsive Grid Layout** - Display users in an elegant 3-column grid
- 📄 **Pagination** - Navigate through user profiles with easy pagination controls
- 👤 **Detailed Profiles** - View comprehensive user information in an interactive modal
- 🎨 **Modern UI** - Sleek dark theme with smooth animations and hover effects
- ⚡ **Fast Performance** - Built with Vite for instant HMR and optimized builds

## Tech Stack

- **React 19** - Latest React version
- **Vite 8** - Lightning-fast build tool with HMR
- **Tailwind CSS 4** - Utility-first CSS framework
- **Vite Tailwind Plugin** - Seamless Tailwind integration

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`


## Project Structure

```
src/
├── App.jsx                 # Main app component with grid and pagination
├── main.jsx               # Application entry point
├── App.css                # App styles
├── index.css              # Global styles
├── components/
│   ├── UserCard.jsx       # Individual user card component
│   └── Popup.jsx          # Detailed user profile modal
└── api/
    └── randomUser.js      # API service for fetching users
```

## How It Works

1. **Data Fetching** - On app load, 45 random user profiles are fetched from the Random User API
2. **Pagination** - Users are displayed 9 per page with navigation buttons
3. **User Cards** - Each card shows basic information (name, email, phone, country)
4. **Profile Modal** - Click "View Profile" to see detailed information including address, timezone, registration date, and more

## API

The app uses the [Random User API](https://randomuser.me/) via [FreeAPI](https://api.freeapi.app/) to fetch user data.

### Endpoint
```
https://api.freeapi.app/api/v1/public/randomusers?page={page}&limit={limit}
```

## Features Breakdown

### User Card Component
- Display user avatar with gender indicator
- Show name, email, phone, and country
- Hover animation effects
- "View Profile" button

### Popup Component
- Full user details (address, timezone, registration date, etc.)
- Username display
- Gender and nationality tags
- Close button and backdrop dismiss

### Pagination
- Navigate between pages
- Disable previous button on first page
- Disable next button on last page
- Current page indicator

---
Made with ❤️ By Ritik