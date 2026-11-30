import { z } from "zod";

export const ParticipantRoleSchema = z.enum(["STUDENT", "TEACHER"]);
export type ParticipantRole = z.infer<typeof ParticipantRoleSchema>;

export const StudentGradeSchema = z.enum([
  "E6",
  "M1",
  "M2",
  "M3",
  "H1",
  "H2",
  "H3",
]);
export type StudentGrade = z.infer<typeof StudentGradeSchema>;

export const STUDENT_GRADE_LABEL = {
  E6: "초6",
  M1: "중1",
  M2: "중2",
  M3: "중3",
  H1: "고1",
  H2: "고2",
  H3: "고3",
} as const satisfies Record<StudentGrade, string>;

export const GenderSchema = z.enum(["MALE", "FEMALE"]);
export type Gender = z.infer<typeof GenderSchema>;
