# GatherActive

## How to run

### 1. Prerequisites (Things to install on your computer & VS Code)
Before running the project, make sure you have the following installed:
- **Node.js**: [Download Node.js (v20+ or v22 LTS)](https://nodejs.org/) (includes `npm`).
- **PostgreSQL Database**:
  - Install [PostgreSQL](https://www.postgresql.org/download/windows/) locally OR
  - Run via Docker Desktop: `docker run --name gatheractive-db -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres` OR
  - Use a free cloud PostgreSQL service such as [Neon.tech](https://neon.tech) or [Supabase](https://supabase.com).

#### Recommended VS Code Extensions:
Open the Extensions tab (`Ctrl + Shift + X`) in VS Code and install:
- **Prisma** (`Prisma.prisma`) – Syntax highlighting and validation for `schema.prisma`.
- **Tailwind CSS IntelliSense** (`bradlc.vscode-tailwindcss`) – Autocomplete for styling.
- **ESLint** (`dbaeumer.vscode-eslint`) – Linting for TypeScript/Next.js.
- **Prettier - Code formatter** (`esbenp.prettier-vscode`) – Automatic code formatting.
- **Thunder Client** or **Postman** (`rangav.vscode-thunder-client`) – Quick API testing directly within VS Code.

---

### 2. Environment Variables Configuration

#### Backend (`server/.env`)
Create a file named `.env` in the `server/` directory (you can copy `server/.env.example`):
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/gatheractive?schema=public"
JWT_SECRET="gatheractive_super_secret_jwt_key"
JWT_EXPIRES_IN="7d"
FRONTEND_URL="http://localhost:3000"
PORT=3001
```
*(Replace `postgres:password@localhost:5432/gatheractive` with your actual PostgreSQL connection string)*.

#### Frontend (`client/.env.local`)
Create or verify `client/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

---

### 3. Commands to Install and Run the Project

#### Initial Setup (One-time only):
Open a terminal in the root project folder (`GatherActive-main`):
```bash
# 1. Install root dependencies
npm install

# 2. Install client dependencies
cd client
npm install
cd ..

# 3. Install server dependencies & prepare database
cd server
npm install
npx prisma generate
npx prisma migrate dev
npm run seed
cd ..
```

---

#### Running the Project:

**Method 1: Run both frontend and backend together (Single command from root):**
```bash
npm run dev
```
> This uses `concurrently` to start both the NestJS server on port 3001 and Next.js client on port 3000 at the same time.

**Method 2: Run in two separate VS Code terminals:**
- **Terminal 1 (Backend API - NestJS):**
  ```bash
  cd server
  npm run start:dev
  ```
  *(Server runs on: http://localhost:3001)*

- **Terminal 2 (Frontend Web - Next.js):**
  ```bash
  cd client
  npm run dev
  ```
  *(Client runs on: http://localhost:3000)*

---

### 4. Demo Login Credentials (from seed data)
All accounts use the password: **`password123`**
- **Admin**: `admin@gatheractive.dev`
- **Organizer**: `organizer1@gatheractive.dev`
- **Student**: `student1@gatheractive.dev`
