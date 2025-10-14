# Voting System

A full-stack voting application with role-based authentication built with React, TypeScript, Node.js, and SQLite.

## Features

- **Role-Based Authentication**: Admin and User roles with JWT tokens
- **Admin Capabilities**: Create voting cards with category, title, and description
- **User Capabilities**: Vote on topics (Agree/Neutral/Disagree) and add comments
- **Real-time Vote Counting**: See live vote statistics
- **View All Comments**: See all votes and comments for each voting card
- **Modern UI**: Built with React, TypeScript, and Tailwind CSS
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

### Backend
- **Node.js** + **Express** - Server framework
- **TypeScript** - Type safety
- **SQLite** (better-sqlite3) - Lightweight database
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **React Router** - Client-side routing

## Project Structure

```
voting-system/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   └── database.ts          # Database schema and initialization
│   │   ├── routes/
│   │   │   ├── auth.ts              # Authentication routes
│   │   │   └── voting.ts            # Voting card routes
│   │   ├── middleware/
│   │   │   └── auth.ts              # JWT authentication middleware
│   │   └── server.ts                # Express server setup
│   ├── .env                         # Environment variables
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── VoteForm.tsx         # Reusable vote form component
│   │   │   ├── VoteStats.tsx        # Vote statistics display
│   │   │   └── VotingCardItem.tsx   # Individual voting card component
│   │   ├── contexts/
│   │   │   └── AuthContext.tsx      # Authentication context provider
│   │   ├── pages/
│   │   │   ├── Login.tsx            # Login page
│   │   │   ├── Register.tsx         # Registration page
│   │   │   ├── Dashboard.tsx        # Main dashboard
│   │   │   ├── CreateVotingCard.tsx # Create voting card (admin)
│   │   │   └── VotingCardDetail.tsx # View card details and comments
│   │   ├── services/
│   │   │   └── api.ts               # API service layer
│   │   ├── types/
│   │   │   └── index.ts             # TypeScript type definitions
│   │   ├── App.tsx                  # Main app component with routing
│   │   ├── main.tsx                 # Entry point
│   │   └── index.css                # Global styles with Tailwind
│   ├── package.json
│   ├── tailwind.config.js
│   └── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** (comes with Node.js)
- **Git**

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/omar212/Voting-System.git
cd Voting-System
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Install frontend dependencies**
```bash
cd ../frontend
npm install
```

### Configuration

The backend uses environment variables. A `.env` file is already configured in the `backend` directory with:

```env
PORT=3001
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-12345
```

**Note**: For production deployment, make sure to change the `JWT_SECRET` to a secure random string.

### Running the Application

#### Start the Backend Server

From the `backend` directory:

```bash
npm run dev
```

The backend server will start on `http://localhost:3001`

You should see:
```
Database initialized successfully
Server running on http://localhost:3001
```

#### Start the Frontend

Open a **new terminal** and from the `frontend` directory:

```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

You should see:
```
VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:5173/
```

#### Access the Application

Open your browser and navigate to: **http://localhost:5173**

## Usage Guide

### 1. Creating an Account

**Register as Admin:**
1. Click on "Register here" from the login page
2. Enter your email and password
3. Select **"Admin - Can create and vote"** from the dropdown
4. Click "Create Account"

**Register as User:**
1. Follow the same steps but select **"User - Can vote only"**

### 2. Creating a Voting Card (Admin Only)

1. Login with an admin account
2. Click **"+ Create New Card"** button in the header
3. Fill in:
   - **Category**: e.g., Technology, Politics, Environment
   - **Title**: Clear, concise question or statement
   - **Description**: Detailed context for the voting topic
4. Click **"Create Voting Card"**

### 3. Voting on a Topic

1. Login with any account (admin or user)
2. On the dashboard, you'll see all available voting cards
3. Click **"Vote on This Topic"** on any card
4. Select your vote:
   - 👍 **Agree**
   - 😐 **Neutral**
   - 👎 **Disagree**
5. Optionally add a comment to explain your vote
6. Click **"Submit Vote"**

**Note**: You can change your vote anytime by voting again on the same card.

### 4. Viewing All Comments

1. On any voting card, click **"View All Comments"**
2. You'll see:
   - Vote statistics breakdown
   - List of all votes with user emails
   - Comments from each voter
   - Timestamps for each vote

## API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user and get JWT token | No |

**Register Request:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "role": "user" // or "admin"
}
```

**Login Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Login Response:**
```json
{
  "token": "jwt-token-here",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "role": "user"
  }
}
```

### Voting Cards

| Method | Endpoint | Description | Auth Required | Admin Only |
|--------|----------|-------------|---------------|------------|
| GET | `/api/voting/cards` | Get all voting cards with vote counts | Yes | No |
| GET | `/api/voting/cards/:id` | Get single card with all votes/comments | Yes | No |
| POST | `/api/voting/cards` | Create new voting card | Yes | Yes |
| POST | `/api/voting/cards/:id/vote` | Submit or update vote | Yes | No |
| GET | `/api/voting/cards/:id/my-vote` | Get current user's vote for a card | Yes | No |

**Create Card Request (Admin only):**
```json
{
  "category": "Technology",
  "title": "Should we adopt remote work permanently?",
  "description": "Detailed description of the topic..."
}
```

**Submit Vote Request:**
```json
{
  "vote_type": "agree", // or "neutral", "disagree"
  "comment": "Optional comment text"
}
```

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('admin', 'user')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Voting Cards Table
```sql
CREATE TABLE voting_cards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  created_by INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id)
);
```

### Votes Table
```sql
CREATE TABLE votes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  voting_card_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  vote_type TEXT NOT NULL CHECK(vote_type IN ('agree', 'neutral', 'disagree')),
  comment TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(voting_card_id, user_id),
  FOREIGN KEY (voting_card_id) REFERENCES voting_cards(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

## Development

### Backend Development

```bash
cd backend
npm run dev  # Runs with nodemon for hot reload
```

### Frontend Development

```bash
cd frontend
npm run dev  # Runs with Vite HMR
```

### Building for Production

**Backend:**
```bash
cd backend
npm run build  # Compiles TypeScript to JavaScript
npm start      # Runs the compiled code
```

**Frontend:**
```bash
cd frontend
npm run build  # Creates optimized production build in /dist
```

## Security Features

- **Password Hashing**: All passwords are hashed using bcryptjs before storage
- **JWT Authentication**: Secure token-based authentication with 24-hour expiration
- **Role-Based Access Control**: Admin-only routes are protected with middleware
- **SQL Injection Prevention**: Using parameterized queries with better-sqlite3
- **CORS Configuration**: Configured to allow requests from the frontend

## Troubleshooting

### Backend won't start / Port already in use

If port 3001 is already in use, you can change it in `backend/.env`:
```env
PORT=5000
```

Then update the frontend API URL in `frontend/src/services/api.ts`:
```typescript
const API_URL = 'http://localhost:5000/api';
```

### Frontend styles not loading

Make sure Tailwind CSS is properly installed:
```bash
cd frontend
npm install -D tailwindcss@3 postcss autoprefixer
```

### Database errors

Delete the existing database and restart the backend to recreate it:
```bash
cd backend
rm voting.db
npm run dev
```

## Future Enhancements

Potential features to add:
- [ ] Edit/Delete voting cards (admin)
- [ ] Delete own votes
- [ ] Search and filter voting cards
- [ ] Pagination for large numbers of cards
- [ ] User profiles with voting history
- [ ] Email notifications
- [ ] Export results to CSV/PDF
- [ ] Vote analytics and charts
- [ ] Dark mode
- [ ] Multi-language support

## License

MIT License - feel free to use this project for learning or as a starting point for your own applications.

## Contributing

This is a take-home assignment project. If you'd like to suggest improvements:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Contact

For questions or feedback, please open an issue on GitHub.

---

**Built with ❤️ using React, TypeScript, Node.js, and Tailwind CSS**
