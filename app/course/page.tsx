import { CourseHome } from "@/components/course-home";
import { CourseShell } from "@/components/course-shell";

export default function CoursePage() {
  return (
    <CourseShell>
      <CourseHome />
    </CourseShell>
  );
}
