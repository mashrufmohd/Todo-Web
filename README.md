# TaskFlow - Modern Task Management Platform

A beautiful, full-stack task management application with Kanban board, calendar view, analytics dashboard, and real-time collaboration features.

## 🎯 Features

- **Kanban Board** - Organize tasks in columns with drag-and-drop functionality
- **Calendar View** - Visualize tasks and deadlines on an interactive calendar
- **Analytics Dashboard** - Track productivity with charts and KPI metrics
- **Task Management** - Create, edit, delete, and prioritize tasks
- **User Profiles** - Personalized settings and preferences
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Modern UI** - Built with shadcn/ui components and Tailwind CSS

## 📁 Project Structure

```
Todoweb/
├── frontend/              # React + TypeScript + Vite frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utility functions and API client
│   │   ├── types/         # TypeScript type definitions
│   │   └── test/          # Unit tests
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
└── backend/               # Node.js + Express backend
    ├── server.js          # Express server setup
    ├── package.json
    └── DEPLOY_RENDER.md   # Deployment instructions
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or higher
- **npm** or **yarn** package manager
- **MongoDB** (optional - app works with local storage fallback)

### Installation

#### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:8080`

#### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
MONGODB_URI=
NODE_ENV=
PORT=
```

Start the backend:

```bash
npm run dev
```

The backend API will run on `http://localhost:5000`

## 📝 Available Scripts

### Frontend

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run unit tests |
| `npm run test:watch` | Run tests in watch mode |

### Backend

| Command | Description |
|---------|-------------|
| `npm start` | Start production server |
| `npm run dev` | Start with nodemon (auto-reload) |

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18+ with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI)
- **Form Handling**: React Hook Form
- **State Management**: React Query (@tanstack/react-query)
- **Testing**: Vitest
- **Linting**: ESLint
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **CORS**: Enabled for frontend integration
- **Environment**: dotenv for configuration

## 📚 API Endpoints

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/:id` - Get task by ID
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Users/Profiles
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users` - Get all users

## 🔄 Project Workflow

1. **Design Phase**: Components are designed using shadcn/ui
2. **Development**: Features implemented with React hooks and custom logic
3. **Testing**: Unit tests ensure reliability
4. **Building**: Vite optimizes the code for production
5. **Deployment**: 
   - Frontend can be deployed to Vercel, Netlify, or similar
   - Backend can be deployed to Render, Heroku, or similar

## 📱 Component Structure

### Pages
- `DashboardPage` - Main dashboard with analytics
- `TasksPage` - Kanban board view
- `CalendarPage` - Calendar task view
- `AnalyticsPage` - Detailed analytics and reports
- `SettingsPage` - User preferences

### Components
- **Kanban Components**: Columns, cards, drag-and-drop
- **Dashboard Components**: Charts, KPI cards, activity widgets
- **Layout Components**: Navbar, sidebar navigation
- **UI Components**: Custom styled Radix UI components

## 🔒 Environment Variables

### Frontend
No environment variables required by default. Configure API endpoint in `lib/api.ts` if needed.

### Backend
```
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=development|production
PORT=5000
```

## 🚢 Deployment

### Frontend Deployment
1. Build: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Set environment variables for API endpoints if needed

### Backend Deployment
Refer to `backend/DEPLOY_RENDER.md` for detailed deployment instructions to Render.com

## 🐛 Troubleshooting

### MongoDB Connection Issues
If MongoDB connection fails, the app falls back to local storage. To connect:
1. Add your IP address to MongoDB Atlas whitelist
2. Ensure connection string is correct in `.env`
3. Check firewall settings

### Port Already in Use
- Frontend (8080): Change in `frontend/vite.config.ts`
- Backend (5000): Change in `backend/.env`

### Build Issues
```bash
# Clear node_modules and reinstall
rm -r node_modules
npm install
```

## 📖 Documentation

- [Frontend README](./frontend/README.md)
- [Backend Deployment Guide](./backend/DEPLOY_RENDER.md)

## 👤 Author

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Happy Task Managing! 🎉**
