import express from 'express';
import { PrismaClient } from '@prisma/client';
import cors from "cors";

const app = express();
const prisma = new PrismaClient();

app.use(
  cors({
    origin: "http://localhost:5173", // allow Vite frontend
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());

// Get all users
// for testing
// app.get("/api/users", (req, res) => {
//   res.json([{ id: 1, name: "Alice" }]);
// });

// app.listen(3001, () => {
//   console.log("Server running on http://localhost:3001");
// });
app.get('/api/users', async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

// Get user by id
app.get('/api/users/:id', async (req, res) => {
  const { id } = req.params;
  const user = await prisma.user.findUnique({
    where: { id: String(id) },
  });
  res.json(user);
});

// Create user
app.post('/api/users', async (req, res) => {
  const { fullName, email, phoneNumber, bio, avatarUrl, dateOfBirth, location } = req.body;
  const user = await prisma.user.create({
    data: {
      fullName,
      email,
      phoneNumber,
      bio,
      avatarUrl,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
      location,
    },
  });
  res.json(user);
});

// Update user
app.put('/api/users/:id', async (req, res) => {
  const { id } = req.params;
  const { fullName, email, phoneNumber, bio, avatarUrl, dateOfBirth, location } = req.body;
  const user = await prisma.user.update({
    where: { id: String(id) },
    data: {
      fullName,
      email,
      phoneNumber,
      bio,
      avatarUrl,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
      location,
    },
  });
  res.json(user);
});

// Delete user
app.delete('/api/users/:id', async (req, res) => {
  const { id } = req.params;
  await prisma.user.delete({
    where: { id: String(id) },
  });
  res.json({ message: 'User deleted successfully' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
