# Note Nest

A modern, cloud-synced note-taking application built with React and Firebase. Organize your thoughts, ideas, and tasks with a beautiful, intuitive interface.

## Problem Statement

Keeping notes organized across devices can be challenging. Note Nest provides a seamless, cloud-synced experience that allows users to access their notes from anywhere while maintaining a clean, distraction-free writing environment.

## Features

- Real-time cloud synchronization with Firebase
- Rich text formatting options
- Folder and tag organization
- Search functionality
- Note pinning and favorites
- Date-based organization
- Dark/Light mode support
- Offline capability
- Responsive design for all devices

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | Frontend framework |
| TypeScript | Type-safe development |
| Vite | Build tool and dev server |
| Tailwind CSS 4 | Utility-first styling |
| Firebase | Backend-as-a-Service |
| date-fns | Date manipulation |
| Lucide React | Icon library |
| Radix UI | Accessible UI primitives |

## Folder Structure

```
Note-nest/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   └── ui/
│   ├── lib/
│   ├── firebase/
│   ├── hooks/
│   ├── App.tsx
│   ├── App.css
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── components.json
├── eslint.config.js
└── README.md
```

## Setup and Installation

### Prerequisites

- Node.js 18 or higher
- npm or yarn package manager
- Firebase account

### Steps

```bash
# Clone the repository
git clone https://github.com/Vinoth-46/note-nest.git

# Navigate to project directory
cd note-nest

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

## Firebase Setup

1. Create a new Firebase project at [Firebase Console](https://console.firebase.google.com)
2. Enable Firestore Database
3. Enable Authentication (Email/Password)
4. Copy your Firebase config to the `.env` file

## Screenshots

_Screenshots will be added here_

## Future Enhancements

- Collaborative note editing
- Note sharing and export
- Markdown support
- Voice notes
- Image attachments
- Reminders and notifications

## Author

**Vinoth**

- GitHub: [@Vinoth-46](https://github.com/Vinoth-46)
- LinkedIn: [Vinoth](https://www.linkedin.com/in/vinoth465/)

---

_Built with React, TypeScript, and Firebase_
