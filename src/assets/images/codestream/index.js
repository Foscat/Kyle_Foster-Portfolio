/**
 * @file src\assets\images\codestream\index.js
 * @description Accessible image descriptions and captions for CodeStream Online Studio screenshots.
 * @module src\assets\images\codestream\index
 */

import ss12 from "./csos-home.png";
import ss13 from "./csos-profile.png";
import ss14 from "./csos-classrooms-dashboard.png";
import ss15 from "./csos-organization-library.png";
import ss16 from "./csos-organization-roster.png";
import ss17 from "./csos-my-content.png";
import ss30 from "./csos-editor-web.png";
import ss31 from "./csos-classroom-dashboard-teacher.png";
import ss32 from "./csos-classroom-roster.png";
import ss33 from "./csos-editor-python.png";
import ss35 from "./csos-grader-web.png";
import ss36 from "./csos-classroom-reports.png";
import ss37 from "./csos-course-builder.png";
import ss38 from "./csos-lesson-attacher.png";

const imgObjs = {
  csos_home: {
    id: "csos_home_ss",
    src: ss12,
    alt: "CodeStream Online Studio homepage with its introductory content and main action",
    title: "CodeStream Online Studio homepage",
    caption: "The homepage introduces the coding platform and gives users a direct way to begin.",
    ariaLabel: "CodeStream Online Studio homepage",
  },
  csos_profile: {
    id: "csos_profile_ss",
    src: ss13,
    alt: "CodeStream user profile with account information, activity, and settings",
    title: "User profile",
    caption:
      "Students can review their account details, recent activity, and profile settings here.",
    ariaLabel: "CodeStream user profile and activity",
  },
  classrooms: {
    id: "csos_classrooms_ss",
    src: ss14,
    alt: "CodeStream classrooms dashboard listing coding classes and their statuses",
    title: "Classrooms dashboard",
    caption:
      "Teachers use this view to manage their classes, track progress, and organize lessons.",
    ariaLabel: "CodeStream classrooms dashboard",
  },
  org_library: {
    id: "csos_org_library_ss",
    src: ss15,
    alt: "Shared courses, lessons, and resources in the CodeStream organization library",
    title: "Organization library",
    caption:
      "Organizations can share and manage curriculum across several classes and instructors.",
    ariaLabel: "Organization library with shared courses and resources",
  },
  org_roster: {
    id: "csos_org_roster_ss",
    src: ss16,
    alt: "CodeStream organization roster showing teachers and administrators",
    title: "Organization roster management",
    caption:
      "Organization Admins manage the teachers and administrators assigned to their institution.",
    ariaLabel: "Organization roster with teachers and administrators",
  },
  org_myContent: {
    id: "csos_org_myContent_ss",
    src: ss17,
    alt: "CodeStream My Content view showing curriculum created by an instructor",
    title: "My Content",
    caption: "Instructors use My Content to review and edit their own curriculum materials.",
    ariaLabel: "My Content view of instructor-created curriculum",
  },
  editor_web: {
    id: "csos_editor_web_ss",
    src: ss30,
    alt: "Three-panel web editor with lesson instructions, code tabs, and browser preview",
    title: "Web development project (HTML, CSS, and JavaScript)",
    caption:
      "Students read the lesson on the left, edit HTML, CSS, or JavaScript in the middle, and preview the result in a sandboxed iframe on the right.",
    ariaLabel:
      "Three-panel editor with lesson instructions, code editor, and live browser preview.",
  },
  classroom_dashboard: {
    id: "csos_classroom_dashboard_ss",
    src: ss31,
    alt: "Teacher classroom dashboard with course introduction, units, and resources",
    title: "Classroom dashboard for teachers",
    caption:
      "Teachers can find the course introduction, ordered units, and teaching resources in one view.",
    ariaLabel: "Teacher classroom dashboard with course units and resources",
  },
  classroom_roster: {
    id: "csos_classroom_roster_ss",
    src: ss32,
    alt: "CodeStream classroom roster listing enrolled students",
    title: "Classroom roster",
    caption: "Teachers can review classroom enrollment and track student progress from the roster.",
    ariaLabel: "Classroom roster with enrolled students",
  },
  editor_python: {
    id: "csos_editor_python_ss",
    src: ss33,
    alt: "Three-panel Python editor with lesson instructions, code, and terminal output",
    title: "Python project with terminal output",
    caption:
      "Students follow the lesson in the left panel, write Python in the center, and see the program's terminal output on the right.",
    ariaLabel:
      "Three-panel editor configured for Python with instructions, code editor, and terminal output.",
  },
  grader_web: {
    id: "csos_grader_web_ss",
    src: ss35,
    alt: "CodeStream grading interface for a student's web development submission",
    title: "Web development project grading",
    caption:
      "Teachers can open submitted web development projects and leave written feedback and a grade.",
    ariaLabel: "Grading interface for a web development submission",
  },
  classroom_reports: {
    id: "csos_classroom_reports_ss",
    src: ss36,
    alt: "CodeStream classroom report with assignment scores and completion rates",
    title: "Classroom reports",
    caption: "The reports show assignment scores, completion rates, and student progress.",
    ariaLabel: "Classroom report with scores and student progress",
  },
  course_builder: {
    id: "csos_course_builder_ss",
    src: ss37,
    alt: "CodeStream course builder with units and lessons",
    title: "Course builder",
    caption: "Instructors assemble courses from units, lessons, and reusable curriculum resources.",
    ariaLabel: "Course builder with curriculum organization tools",
  },
  lesson_attacher: {
    id: "csos_lesson_attacher_ss",
    src: ss38,
    alt: "Lesson attachment dialog listing lessons available to add to a course unit",
    title: "Attaching lessons to a unit",
    caption:
      "Instructors can preview available lessons and attach them to a course unit directly from the curriculum builder.",
    ariaLabel: "Lesson attachment dialog for a course unit",
  },
};

export { ss12, ss13, ss14, ss15, ss16, ss17, ss30, ss31, ss32, ss33, ss35, ss36, ss37, ss38 };

export default imgObjs;
