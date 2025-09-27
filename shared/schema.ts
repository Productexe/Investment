import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, boolean, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Enums
export const userRoleEnum = pgEnum("user_role", ["founder", "investor", "admin"]);
export const userStatusEnum = pgEnum("user_status", ["pending", "approved", "suspended"]);
export const raiseStatusEnum = pgEnum("raise_status", ["draft", "live", "closed"]);
export const raiseStageEnum = pgEnum("raise_stage", ["pre_seed", "seed", "series_a", "series_b", "series_c", "series_d"]);
export const investmentStatusEnum = pgEnum("investment_status", ["committed", "received", "verified"]);

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  role: userRoleEnum("role").notNull().default("founder"),
  status: userStatusEnum("status").notNull().default("pending"),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  profilePicture: text("profile_picture"),
  bio: text("bio"),
  linkedIn: text("linkedin"),
  twitter: text("twitter"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Companies/Startups table
export const companies = pgTable("companies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  founderId: varchar("founder_id").notNull().references(() => users.id),
  name: text("name").notNull(),
  description: text("description").notNull(),
  industry: text("industry").notNull(),
  website: text("website"),
  logo: text("logo"),
  foundedYear: integer("founded_year"),
  location: text("location"),
  teamSize: integer("team_size"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Raises table
export const raises = pgTable("raises", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  companyId: varchar("company_id").notNull().references(() => companies.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  targetAmount: decimal("target_amount", { precision: 15, scale: 2 }).notNull(),
  currentAmount: decimal("current_amount", { precision: 15, scale: 2 }).notNull().default("0"),
  preMoneyValuation: decimal("pre_money_valuation", { precision: 15, scale: 2 }),
  equityPercentage: decimal("equity_percentage", { precision: 5, scale: 2 }),
  stage: raiseStageEnum("stage").notNull(),
  status: raiseStatusEnum("status").notNull().default("draft"),
  minimumInvestment: decimal("minimum_investment", { precision: 15, scale: 2 }),
  pitchDeck: text("pitch_deck"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Documents table for supporting documents
export const documents = pgTable("documents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  raiseId: varchar("raise_id").notNull().references(() => raises.id),
  fileName: text("file_name").notNull(),
  fileUrl: text("file_url").notNull(),
  fileType: text("file_type").notNull(),
  fileSize: integer("file_size"),
  uploadedAt: timestamp("uploaded_at").notNull().defaultNow(),
});

// Investments table (admin records these)
export const investments = pgTable("investments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  raiseId: varchar("raise_id").notNull().references(() => raises.id),
  investorId: varchar("investor_id").notNull().references(() => users.id),
  amount: decimal("amount", { precision: 15, scale: 2 }).notNull(),
  status: investmentStatusEnum("status").notNull().default("committed"),
  recordedAt: timestamp("recorded_at").notNull().defaultNow(),
  verifiedAt: timestamp("verified_at"),
});

// Wishlist table for investors
export const wishlist = pgTable("wishlist", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  investorId: varchar("investor_id").notNull().references(() => users.id),
  raiseId: varchar("raise_id").notNull().references(() => raises.id),
  addedAt: timestamp("added_at").notNull().defaultNow(),
});

// Notifications table
export const notifications = pgTable("notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  title: text("title").notNull(),
  message: text("message").notNull(),
  isRead: boolean("is_read").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Platform settings table
export const platformSettings = pgTable("platform_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  password: true,
  role: true,
  firstName: true,
  lastName: true,
  bio: true,
  linkedIn: true,
  twitter: true,
});

export const insertCompanySchema = createInsertSchema(companies).pick({
  name: true,
  description: true,
  industry: true,
  website: true,
  foundedYear: true,
  location: true,
  teamSize: true,
});

export const insertRaiseSchema = createInsertSchema(raises).pick({
  title: true,
  description: true,
  targetAmount: true,
  preMoneyValuation: true,
  equityPercentage: true,
  stage: true,
  minimumInvestment: true,
});

export const insertInvestmentSchema = createInsertSchema(investments).pick({
  raiseId: true,
  investorId: true,
  amount: true,
  status: true,
});

export const insertWishlistSchema = createInsertSchema(wishlist).pick({
  raiseId: true,
});

export const insertNotificationSchema = createInsertSchema(notifications).pick({
  title: true,
  message: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertCompany = z.infer<typeof insertCompanySchema>;
export type Company = typeof companies.$inferSelect;

export type InsertRaise = z.infer<typeof insertRaiseSchema>;
export type Raise = typeof raises.$inferSelect;

export type InsertInvestment = z.infer<typeof insertInvestmentSchema>;
export type Investment = typeof investments.$inferSelect;

export type InsertWishlist = z.infer<typeof insertWishlistSchema>;
export type Wishlist = typeof wishlist.$inferSelect;

export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type Notification = typeof notifications.$inferSelect;

export type Document = typeof documents.$inferSelect;
export type PlatformSetting = typeof platformSettings.$inferSelect;

// Extended types with relations
export type RaiseWithCompany = Raise & {
  company: Company & {
    founder: User;
  };
};

export type InvestmentWithDetails = Investment & {
  raise: Raise & {
    company: Company;
  };
  investor: User;
};

export type UserWithCompany = User & {
  company?: Company;
};