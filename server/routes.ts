import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { isAuthenticated } from "./replit_integrations/auth";

async function seedDatabase() {
  const helpers = await storage.getHelpers();
  if (helpers.length === 0) {
    // Add dummy helpers
    const h1 = await storage.updateUser("mock-helper-1", {
      id: "mock-helper-1",
      email: "ahmed@example.com",
      firstName: "Ahmed",
      lastName: "Samir",
      userType: "helper",
      isVerified: true,
      bio: "Senior software engineer with 10 years of experience. I can help you with React, Node.js, and system design.",
      skills: ["React", "Node.js", "System Design", "Arabic", "English"],
      hourlyRate: 150,
      profileImageUrl: "https://i.pravatar.cc/150?u=ahmed",
    } as any);
    
    const h2 = await storage.updateUser("mock-helper-2", {
      id: "mock-helper-2",
      email: "mona@example.com",
      firstName: "Mona",
      lastName: "Ali",
      userType: "helper",
      isVerified: true,
      bio: "Math and Physics tutor. Specialized in helping high school students achieve top grades.",
      skills: ["Mathematics", "Physics", "Algebra", "Arabic"],
      hourlyRate: 80,
      profileImageUrl: "https://i.pravatar.cc/150?u=mona",
    } as any);

    console.log("Database seeded with sample helpers");
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed the database
  await seedDatabase().catch(console.error);

  app.get(api.users.listHelpers.path, async (req, res) => {
    const helpers = await storage.getHelpers();
    res.json(helpers);
  });

  app.put(api.users.updateProfile.path, isAuthenticated, async (req: any, res) => {
    try {
      const input = api.users.updateProfile.input.parse(req.body);
      const userId = req.user.claims.sub;
      const updatedUser = await storage.updateUser(userId, input);
      res.json(updatedUser);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.bookings.list.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const userBookings = await storage.getBookingsByUserId(userId);
    res.json(userBookings);
  });

  app.post(api.bookings.create.path, isAuthenticated, async (req: any, res) => {
    try {
      const input = api.bookings.create.input.parse(req.body);
      const booking = await storage.createBooking({
        ...input,
        seekerId: req.user.claims.sub
      });
      res.status(201).json(booking);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.patch(api.bookings.updateStatus.path, isAuthenticated, async (req: any, res) => {
    try {
      const { status } = api.bookings.updateStatus.input.parse(req.body);
      const booking = await storage.updateBookingStatus(req.params.id, status);
      if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
      }
      res.json(booking);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}
