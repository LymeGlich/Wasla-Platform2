import { users, bookings, type User, type UpsertUser, type Booking, type InsertBooking } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getHelpers(): Promise<User[]>;
  updateUser(id: string, user: Partial<UpsertUser>): Promise<User | undefined>;
  
  getBookingsByUserId(userId: string): Promise<Booking[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBookingStatus(id: string, status: string): Promise<Booking | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getHelpers(): Promise<User[]> {
    return await db.select().from(users).where(eq(users.userType, 'helper'));
  }

  async updateUser(id: string, userData: Partial<UpsertUser>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set(userData)
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async getBookingsByUserId(userId: string): Promise<Booking[]> {
    // Return bookings where user is either helper or seeker
    const allBookings = await db.select().from(bookings);
    return allBookings.filter(b => b.helperId === userId || b.seekerId === userId);
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    // Check for duplicate booking (same seeker, helper, and start time)
    const [existing] = await db
      .select()
      .from(bookings)
      .where(
        eq(bookings.seekerId, booking.seekerId) && 
        eq(bookings.helperId, booking.helperId) && 
        eq(bookings.scheduledStart, booking.scheduledStart)
      );
    
    if (existing) {
      throw new Error("DUPLICATE_BOOKING");
    }

    const [newBooking] = await db.insert(bookings).values(booking).returning();
    return newBooking;
  }

  async updateBookingStatus(id: string, status: string): Promise<Booking | undefined> {
    const [booking] = await db
      .update(bookings)
      .set({ status })
      .where(eq(bookings.id, id))
      .returning();
    return booking;
  }
}

export const storage = new DatabaseStorage();
