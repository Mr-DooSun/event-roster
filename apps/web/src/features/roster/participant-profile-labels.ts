import type { ParticipantRole } from "@event-roster/contracts";

export const ROLE_LABEL = {
  STUDENT: "학생",
  TEACHER: "담당교사",
} satisfies Record<ParticipantRole, string>;

export { STUDENT_GRADE_LABEL as GRADE_LABEL } from "@event-roster/contracts";
