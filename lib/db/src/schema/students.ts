import { pgTable, text, serial, timestamp, integer, real, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const riskLevelEnum = pgEnum("risk_level", ["low", "medium", "high", "critical"]);
export const studentStatusEnum = pgEnum("student_status", ["active", "inactive", "graduated", "dropped"]);

export const studentsTable = pgTable("students", {
  id: serial("id").primaryKey(),
  userId: integer("user_id"),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  rollNumber: text("roll_number").notNull().unique(),
  department: text("department").notNull(),
  semester: integer("semester").notNull().default(1),
  cgpa: real("cgpa").notNull().default(0),
  attendancePercent: real("attendance_percent").notNull().default(0),
  riskLevel: riskLevelEnum("risk_level").notNull().default("low"),
  status: studentStatusEnum("status").notNull().default("active"),
  phone: text("phone"),
  guardianName: text("guardian_name"),
  avatarUrl: text("avatar_url"),
  engagementScore: real("engagement_score"),
  predictedCgpa: real("predicted_cgpa"),
  dropoutRisk: real("dropout_risk"),
  joinedAt: timestamp("joined_at").defaultNow().notNull(),
});

export const insertStudentSchema = createInsertSchema(studentsTable).omit({ id: true, joinedAt: true });
export type InsertStudent = z.infer<typeof insertStudentSchema>;
export type Student = typeof studentsTable.$inferSelect;
