import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// TODO: add feature queries here as your schema grows.

// Reservation queries
export async function createReservation(data: {
  name: string;
  phone: string;
  branch: string;
  date: string;
  time: string;
  guests: number;
  occasion?: string;
  specialRequests?: string;
}) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const { reservations } = await import("../drizzle/schema");
  const result = await db.insert(reservations).values(data);
  return result;
}

export async function getReservations(branch?: string) {
  const db = await getDb();
  if (!db) {
    return [];
  }

  const { reservations } = await import("../drizzle/schema");
  if (branch) {
    return db.select().from(reservations).where(eq(reservations.branch, branch));
  }

  return db.select().from(reservations);
}

// Review queries
export async function createReview(data: {
  name: string;
  branch: string;
  rating: number;
  title: string;
  comment: string;
  sessionId: string;
}) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const { reviews } = await import("../drizzle/schema");
  const result = await db.insert(reviews).values(data);
  return result;
}

export async function getReviews(branch?: string) {
  const db = await getDb();
  if (!db) {
    return [];
  }

  const { reviews } = await import("../drizzle/schema");
  if (branch) {
    return db.select().from(reviews).where(eq(reviews.branch, branch));
  }

  return db.select().from(reviews);
}

export async function getReviewsBySessionId(sessionId: string) {
  const db = await getDb();
  if (!db) {
    return [];
  }

  const { reviews } = await import("../drizzle/schema");
  return db.select().from(reviews).where(eq(reviews.sessionId, sessionId));
}

export async function deleteReview(id: number, sessionId: string) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const { reviews } = await import("../drizzle/schema");
  // Only allow deletion if the sessionId matches (user can only delete their own reviews)
  const review = await db.select().from(reviews).where(eq(reviews.id, id)).limit(1);
  
  if (!review[0] || review[0].sessionId !== sessionId) {
    throw new Error("Unauthorized to delete this review");
  }

  return db.delete(reviews).where(eq(reviews.id, id));
}
