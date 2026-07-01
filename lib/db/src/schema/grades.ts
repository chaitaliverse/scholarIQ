import { pgTable, serial, integer, real, text, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const examTypeEnum = pgEnum("exam_type", ["assignment", "midterm", "final", "quiz", "project"]);

export const gradesTable = pgTable("grades", {
  id: serial("id").primaryKey(),
  studentId: integer("student_id").notNull(),
  courseId: integer("course_id").notNull(),
  examType: examTypeEnum("exam_type").notNull(),
  score: real("score").notNull(),
  maxScore: real("max_score").notNull().default(100),
  grade: text("grade").notNull(),
  semester: integer("semester").notNull(),
  recordedAt: timestamp("recorded_at").defaultNow().notNull(),
});

export const insertGradeSchema = createInsertSchema(gradesTable).omit({ id: true, recordedAt: true });
export type InsertGrade = z.infer<typeof insertGradeSchema>;
export type Grade = typeof gradesTable.$inferSelect;
