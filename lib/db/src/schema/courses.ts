import { pgTable, text, serial, integer, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const coursesTable = pgTable("courses", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  code: text("code").notNull().unique(),
  department: text("department").notNull(),
  semester: integer("semester").notNull(),
  credits: integer("credits").notNull().default(3),
  facultyId: integer("faculty_id").notNull(),
  enrolledCount: integer("enrolled_count").notNull().default(0),
  avgAttendance: real("avg_attendance"),
  avgGrade: real("avg_grade"),
  passRate: real("pass_rate"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertCourseSchema = createInsertSchema(coursesTable).omit({ id: true, createdAt: true });
export type InsertCourse = z.infer<typeof insertCourseSchema>;
export type Course = typeof coursesTable.$inferSelect;
