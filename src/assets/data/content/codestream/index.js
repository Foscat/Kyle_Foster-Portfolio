/**
 * @file src\assets\data\content\codestream\index.js
 * @description Structured case-study sections for CodeStream Online Studio and its classroom workflows.
 * @module src\assets\data\content\codestream\index
 */

import { BlockType } from "types/ui.types.js";
import imgObj from "assets/images/codestream";
import diagrams from "./diagrams.js";
import { CODESTREAM_COPY } from "../portfolioCopy.js";

/**
 * @description CodeStream Case Study Data ------------------------------------------------------------ This file powers the CodeStream portfolio page using a data-driven approach. It is designed to work with: - Sticky Section Nav - AccordionList - InfoSection / ClickableImg / diagramDiagram components All UI layout should be derived from this data structure. /
 */

const codestreamSections = [
  // ============================================================
  // OVERVIEW
  // ============================================================
  {
    id: "overview",
    icon: "eye",
    title: "What I built",
    subtitle:
      "The learning platform began as an urgent internal fix and grew into a major CodeStream product.",

    isScroller: true,
    blocks: [
      /**
       * @description Intro narrative
       */
      {
        id: "what-I-did",
        title: CODESTREAM_COPY.role.heading,
        icon: "home",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [{ type: "text", text: CODESTREAM_COPY.role.body }],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "On a small team, I handled feature design, UI behavior, bug fixes, documentation, and feedback from instructors alongside frontend development.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "💻" },
              {
                type: "text",
                text: "I took responsibility for the experience teachers and students had across the application.",
              },
            ],
          },
        ],
      },
      {
        id: "teaching-platform",
        title: CODESTREAM_COPY.classroom.heading,
        icon: "building",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              { type: "text", text: "While developing the platform, I also " },
              { type: "strong", text: "taught classes on it" },
              {
                type: "text",
                text: ". I created curriculum, managed teachers, onboarded students, and graded assignments. Using the product during class gave me firsthand feedback for the next development changes.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: CODESTREAM_COPY.classroom.body,
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "Users could belong to multiple organizations." }],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Organizations managed their own curriculum and member roles.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Teachers and administrators used project grading, curriculum authoring, and role-based oversight tools.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "overview-why-it-mattered",
        type: BlockType.CARD_GRID,
        title: "The problem and my role",
        subtitle: "What teachers, students, and administrators needed from the platform.",
        items: [
          {
            id: "overview-who-it-served",
            title: "Who used it",
            subtitle: "Students, teachers, and program administrators",
            icon: "users",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Students needed browser-based coding that worked reliably. Teachers needed clear assignment and grading tools, and administrators needed visibility across schools and programs.",
                  },
                ],
              },
            ],
          },
          {
            id: "overview-problem-solved",
            title: "The problem",
            subtitle: "Teaching tools were fragmented",
            icon: "warning",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Teachers and students had to switch between separate tools for lessons, coding, grading, and administration. As programs grew, the inconsistency became harder to manage.",
                  },
                ],
              },
            ],
          },
          {
            id: "overview-solution",
            title: "The platform I helped build",
            subtitle: "One workspace for each role",
            icon: "target",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I helped connect curriculum, coding, grading, and administrative tools in a browser-based system, with permissions tied to each user's role.",
                  },
                ],
              },
            ],
          },
          {
            id: "overview-what-i-owned",
            title: "My responsibilities",
            subtitle: "Frontend development from design through release",
            icon: "home",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "As the sole frontend engineer, I was responsible for component design, feature delivery, UI behavior, bug fixes, and product documentation.",
                  },
                ],
              },
            ],
          },
          {
            id: "overview-what-changed",
            title: "How the platform grew",
            subtitle: "From an internal fix to a multi-organization product",
            icon: "network",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "The platform grew to support multiple organizations. Teachers could manage their day-to-day work in one place, and administrators gained visibility across their programs.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "live-platform-screenshots",
        type: BlockType.IMAGE_GALLERY,
        title: "Screenshots from CodeStream Online Studio",
        items: [imgObj.csos_home, imgObj.csos_profile],
      },
      {
        id: "platform-link",
        type: BlockType.LINKS,
        title: "The live platform",
        items: [
          {
            title: "Visit CodeStream Online Studio",
            url: "https://codestreamonlinestudio.com",
            icon: "monitor",
            ariaLabel: "Visit CodeStream Online Studio website",
            tooltip: "Visit CodeStream Online Studio",
            local: false,
            target: "_blank",
            rel: "noopener noreferrer",
          },
        ],
      },
    ],
  },

  // ============================================================
  // KEY FEATURES
  // ============================================================
  {
    id: "key-features",
    icon: "star",
    title: "Platform features",
    isScroller: true,
    blocks: [
      {
        title: "How the platform worked",
        icon: "eye",
        id: "kf-overview",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              { type: "text", text: "We built CodeStream Online Studio as a " },
              { type: "strong", text: "teaching platform" },
              {
                type: "text",
                text: ". It brought browser-based coding, classroom management, grading, and administration into one application.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The platform began as a COVID-era workaround and grew to support schools, programs, and organizations with different requirements.",
              },
            ],
          },
        ],
      },
      {
        id: "kf-platform",
        type: BlockType.IMAGE_GALLERY,
        title: "CodeStream Online Studio",
        items: [
          {
            ...imgObj.csos_home,
            id: "kf_csos_home_ss",
            caption: "The homepage provides access to classroom and coding workflows.",
          },
          {
            ...imgObj.csos_profile,
            id: "kf_csos_profile_ss",
            caption: "Students can review their account activity on the profile page.",
          },
          {
            ...imgObj.classrooms,
            id: "kf_csos_classrooms_ss",
            caption: "Teachers use the classroom dashboard to manage lessons and enrollments.",
          },
        ],
      },
      {
        id: "kf-pillars",
        type: BlockType.CARD_GRID,
        title: "Core teaching and administration features",
        subtitle:
          "These features support the work teachers, students, and administrators carry out during a course.",
        icon: "building",
        // Reordered to match real user flow:
        // classroom → curriculum → project → grading → admin → licensing

        items: [
          {
            id: "kp-p-virtual-classrooms",
            title: "Virtual classrooms",
            subtitle: "A home for lessons, assignments, and student progress.",
            icon: "monitor",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I structured each virtual classroom around its roster, lesson assignments, student projects, and grades. Each class had its own data, matching the way schools organize instruction.",
                  },
                ],
              },
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Because classrooms had their own records, teachers could manage several cohorts without mixing assignments or student data.",
                  },
                ],
              },
            ],
          },
          {
            id: "kp-p-curriculum-builder",
            title: "Curriculum builder",
            subtitle: "Courses assembled from reusable units and lessons.",
            icon: "layers",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I modeled curriculum independently from classrooms. Courses contain units and reusable lesson templates, so teachers can use the same course materials in more than one class.",
                  },
                ],
              },
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "When a lesson is assigned, each student gets a separate project copy. Instructors can customize classroom delivery while the base template stays intact.",
                  },
                ],
              },
            ],
          },
          {
            id: "kp-p-editor-system",
            title: CODESTREAM_COPY.ide.heading,
            subtitle: "A coding workspace built for students and teachers.",
            icon: "grid",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: CODESTREAM_COPY.ide.body,
                  },
                ],
              },
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I used familiar coding-tool patterns to make the editor easy to learn. Teachers can review work in the same environment students use.",
                  },
                ],
              },
            ],
          },

          {
            id: "kp-p-grades-reports",
            title: "Grading and reporting",
            subtitle: "Review and score student projects within their classroom.",
            icon: "user",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Teachers reviewed saved student submissions, wrote feedback, and recorded grades in the same classroom workflow. Access depended on classroom membership and project state.",
                  },
                ],
              },
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Classroom and organization metrics updated automatically, saving administrators from compiling the same reports by hand.",
                  },
                ],
              },
            ],
          },

          {
            id: "kp-p-admin-monitoring",
            title: "Administrative tools",
            subtitle: "Organization and platform oversight through the application.",
            icon: "search",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Organization Admins could view their own organization's classrooms. Super Admins had platform-wide oversight, with actions restricted by their permissions.",
                  },
                ],
              },
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Privileged actions passed through audited APIs with standard validation, so support staff could trace changes they made through the application.",
                  },
                ],
              },
            ],
          },

          {
            id: "kp-p-orgs-licensing",
            title: "Organizations and licensing",
            subtitle: "Membership, permissions, seats, and license terms.",
            icon: "users",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Each customer organization had its own boundaries. Students, teachers, and administrators held scoped roles, while organization licenses controlled seats, expiration, and feature access.",
                  },
                ],
              },
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "When a license expired, new instructional activity was restricted and students retained their existing work.",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // ============================================================
  // 3-PANEL EDITOR SYSTEM
  // ============================================================
  {
    id: "panel-editor",
    icon: "code",
    title: "Three-panel editor",
    subtitle: "A browser coding workspace for classroom assignments and project review.",
    isScroller: true,
    blocks: [
      {
        id: "pe-problem",
        type: BlockType.RICH_TEXT,
        title: "Reviewing projects during class",
        icon: "warning",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Students needed one workspace where they could read instructions, write code, and see the results without installing local tools.",
              },
            ],
          },
          {
            type: "p",
            children: [{ type: "text", text: "The available options caused several problems." }],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "Students had to switch between several tools." }],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Some tools were too technical for middle and high school students.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Teachers could not manage them consistently across classrooms.",
                  },
                ],
              },
            ],
          },
        ],
      },
      diagrams.panelEditor, // 3 Panel Editor Architecture
      {
        id: "pe-solution",
        type: BlockType.RICH_TEXT,
        title: "Building the integrated project workspace",
        icon: "sparkles",
        content: [
          {
            type: "p",
            children: [
              { type: "text", text: "I designed and built a " },
              { type: "strong", text: "three-panel browser-based IDE" },
              {
                type: "text",
                text: " so students can read instructions, write code, and see output at the same time. Teachers can inspect projects in that same workspace.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  { type: "text", text: "Markdown-based lesson instructions (ReactMarkdown)" },
                ],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Ace Editor with language-aware editing" }],
              },
              {
                type: "li",
                children: [
                  { type: "text", text: "Sandboxed Web iframe or in-browser Python execution" },
                ],
              },
            ],
          },
          {
            type: "pre",
            language: "txt",
            text: "Ctrl+S → Save project\nRun → Execute code safely\nReview → Grade saved work",
          },
        ],
      },
      {
        id: "pe-screenshots",
        type: BlockType.IMAGE_GALLERY,
        title: "Editor screenshots",
        items: [imgObj.editor_web, imgObj.editor_python],
      },
    ],
  },

  // ============================================================
  // ORGANIZATIONS & LICENSING
  // ============================================================
  {
    id: "organizations",
    icon: "users",
    title: "Organizations and licensing",
    subtitle: "Scoped roles and licenses for schools, bootcamps, and training programs.",
    isScroller: true,
    blocks: [
      {
        id: "org-problem",
        type: BlockType.RICH_TEXT,
        title: "Managing access across organizations",
        icon: "warning",
        content: [
          {
            type: "p",
            children: [
              {
                type: "strong",
                children: [
                  {
                    type: "text",
                    text: "Schools and training programs were the paying customers.",
                  },
                ],
              },
              {
                type: "text",
                text: " They purchased licenses centrally, and individual users participated through organization memberships.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Each organization needed one place to manage its records.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "Teachers and administrative roles" }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Student enrollments" }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Classroom composition and course assignments" }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "License allocation and expiration control" }],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I needed to enforce each organization's access rules while preserving individual project ownership.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Students needed to keep their projects even after an organization's license expired or their access was revoked.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Organization membership controls access to instruction, while students retain ownership of their work.",
                  },
                ],
              },
            ],
          },
        ],
      },
      diagrams.organizationLicenseModel, // Organization & License Model
      {
        id: "org-solution",
        icon: "sparkles",
        type: BlockType.RICH_TEXT,
        title: "An organization-scoped role model",
        content: [
          {
            type: "p",
            children: [
              {
                type: "strong",
                children: [
                  {
                    type: "text",
                    text: "I built the access layer around organization memberships.",
                  },
                ],
              },
              {
                type: "text",
                text: " A user keeps one account, with permissions determined by the organization they are working in.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Identity, project ownership, and organization access are separate parts of the model.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Users maintain a single persistent account across the platform.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Organization membership assigns contextual roles (teacher, student, admin).",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "The platform checks permissions within the active organization.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Student projects belong to their user account independently of the organization license.",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "When a license expires, access to organization resources ends and the student's existing work remains accessible.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "inlineIcon",
                icon: "🔐",
              },
              {
                type: "text",
                text: "Students keep the work they have created when their organization access changes.",
              },
            ],
          },
        ],
      },
      {
        id: "org-outcomes",
        type: BlockType.BULLETED_LIST,
        title: "Organization and licensing features",
        subtitle:
          "With scoped memberships and licenses, CodeStream could support additional schools within one application while keeping their records separate.",
        icon: "map",
        items: [
          {
            id: "org-o-scalable-multi-tenancy",
            title: "Multi-organization support",
            subtitle: "Separate customer records on shared infrastructure.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I implemented organization boundaries so each customer's data stayed isolated within one application.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Separate organizational data" }],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Shared deployments for all customer organizations" },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Consistent onboarding as schools joined" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Each new school could use the existing application infrastructure.",
                  },
                ],
              },
            ],
          },
          {
            id: "org-o-role-based-access",
            title: "Role-based access",
            subtitle: "Permissions based on the user's organization membership.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I established consistent definitions for student, teacher, and administrator permissions.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Permissions are scoped to student, teacher, or administrator roles",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Routes enforce those permissions" }],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Users can see the actions available for their role" },
                    ],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Role checks follow the same organization model across the platform.",
                  },
                ],
              },
            ],
          },
          {
            id: "org-o-license-enforcement",
            title: "License enforcement",
            subtitle: "Licenses control instructional access at the activity level.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I enforced license rules at the classroom and activity level, allowing students to retain their existing work.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Restricts new instructional activity when a license expires",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Preserves ownership of student projects" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Supports license renewals" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "A student's saved projects remain tied to their account.",
                  },
                ],
              },
            ],
          },
          {
            id: "org-o-flexible-org-model",
            title: "Flexible organization model",
            subtitle: "New roles and programs can use the existing organization structure.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Shared organization boundaries let the platform support additional roles and program structures using the existing data model.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Supports new roles and classroom types" }],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Supports after-school programs and full academic courses",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Consistent rules across program types" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  { type: "text", text: "New programs can reuse the same organization model." },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // ============================================================
  // VIRTUAL CLASSROOMS
  // ============================================================
  {
    id: "virtual-classrooms",
    icon: "monitor",
    title: "Virtual classrooms",
    subtitle:
      "A single place for teachers to deliver lessons and students to find projects, resources, and grades.",
    isScroller: true,
    blocks: [
      {
        id: "vc-problem",
        type: BlockType.RICH_TEXT,
        title: "Connecting lessons, projects, and grades",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Once organizations and licenses were in place, I needed a consistent way for teachers to ",
              },
              { type: "strong", text: "run their classes" },
              {
                type: "text",
                text: ". They needed a place to present curriculum, share resources, and track progress.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Students needed a predictable path from joining class to opening a lesson and working on a project. Inconsistent workflows slowed instruction and increased support work.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "One entry point for each user's classrooms",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Separate views for teachers and enrolled students",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "text", text: "A consistent path from lesson to project to grade" },
                ],
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "🏫" },
              {
                type: "text",
                text: " I wanted the classroom dashboard to be the main workspace for a course.",
              },
            ],
          },
        ],
      },
      diagrams.classroomFlow, // Classroom Flow
      {
        id: "vc-solution",
        type: BlockType.RICH_TEXT,
        title: "Building the classroom workspace",
        content: [
          {
            type: "p",
            children: [
              {
                type: "strong",
                children: [
                  { type: "text", text: "I modeled classrooms as their own application records." },
                ],
              },
              {
                type: "text",
                text: " Classroom membership became a primary navigation path for each user.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The Classrooms page lists every classroom associated with the signed-in user's account.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Distinguishes classrooms a teacher owns from those a student attends.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Teacher views include student counts and management tools.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Student views show actions needed to participate in class.",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Selecting a classroom opens the ",
              },
              {
                type: "strong",
                children: [{ type: "text", text: "Classroom Dashboard" }],
              },
              {
                type: "text",
                text: ". This is the workspace teachers and students use throughout a course.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "Course metadata and instructor context." }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Attached resources and supporting materials." }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Complete ordered lesson list." }],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "When a student opens a lesson, the platform creates or opens their individual project.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "If the student has no project, the platform clones the lesson template.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "The student's project is saved in their own project space.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "The platform initializes a grade record for later evaluation.",
                  },
                ],
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Each student's project remains separate from the reusable curriculum template.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "vc-screenshots",
        type: BlockType.IMAGE_GALLERY,
        title: "Classroom screenshots",
        items: [imgObj.classrooms, imgObj.classroom_dashboard],
      },
      {
        id: "vc-benefits",
        type: BlockType.BULLETED_LIST,
        title: "Classroom features",
        subtitle:
          "The classroom model gives each teacher and student a consistent place to work throughout a course.",
        items: [
          {
            id: "vc-b-unified-classroom-access",
            title: "Access to all classrooms",
            subtitle: "One dashboard for classrooms the user teaches or attends.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "The dashboard shows the user's classroom memberships and available actions.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Distinguishes classroom ownership from enrollment",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Shows all memberships in one list" }],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Supports teachers responsible for multiple cohorts",
                      },
                    ],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "The available actions depend on the user's role in each classroom.",
                  },
                ],
              },
            ],
          },
          {
            id: "vc-b-centralized-lesson-hub",
            title: "Course workspace",
            subtitle: "Lessons, projects, and resources organized by class.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Each classroom brings its course resources and lesson projects together.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "New projects cloned from lesson templates",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Consistent submission structure for grading",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Original lessons remain reusable" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Teachers can review student work using a consistent project structure.",
                  },
                ],
              },
            ],
          },
          {
            id: "vc-b-resource-management",
            title: "Project management",
            subtitle: "A student's work stays linked to its lesson and grade.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Projects, resources, and grades are connected to the student's classroom.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Shared instructional materials" }],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Saved project state",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Reduced risk of accidental data loss" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Students can return to their saved work from the classroom.",
                  },
                ],
              },
            ],
          },
          {
            id: "vc-b-enhanced-learning-experience",
            title: "The student experience",
            subtitle: "A consistent path from opening a lesson to receiving feedback.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Students can read instructions, work on a project, and check their evaluation in the same system.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Fewer navigation steps" }],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Lesson and project context available together" },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Consistent classroom workflow across cohorts" },
                    ],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Students know where to find their next assignment and feedback.",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // ============================================================
  // GRADES & REPORTS
  // ============================================================
  {
    id: "grades-and-reports",
    icon: "user",
    title: "Grades and reports",
    subtitle: "Grading and exportable reports built around classroom activity.",
    isScroller: true,
    blocks: [
      {
        id: "gr-problem",
        type: BlockType.RICH_TEXT,
        title: "The classroom grading bottleneck",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "When I taught multiple cohorts, a failed student project often meant stopping class for screen sharing. It interrupted instruction and limited the feedback I could give other students.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Leadership also needed a consistent view of classroom outcomes. We needed to solve several recurring problems.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "Assigning grades in a repeatable way" }],
              },
              {
                type: "li",
                children: [
                  { type: "text", text: "Leaving written feedback tied to specific work" },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "text", text: "Viewing classroom-level progress across lessons" },
                ],
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "❕" },
              {
                type: "text",
                text: " I needed a way for teachers to review and grade student work within the platform.",
              },
            ],
          },
        ],
      },
      {
        id: "gr-solution",
        type: BlockType.RICH_TEXT,
        title: "Building grading into the classroom",
        content: [
          {
            type: "p",
            children: [
              {
                type: "strong",
                children: [
                  {
                    type: "text",
                    text: "I connected grading to classroom membership, role permissions, and saved student projects.",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Authorized teachers and organization administrators can open the grading view for a classroom.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  { type: "text", text: "Open a student's submitted project in isolation." },
                ],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Execute and review project code safely." }],
              },
              {
                type: "li",
                children: [
                  { type: "text", text: "Leave structured feedback tied to the grade record." },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "text", text: "Operate without disrupting other classroom sessions." },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The grading model supports the methods different institutions use, with all results stored in one schema.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "Pass / Fail mode" }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Numeric grading (0–100)" }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Letter grades derived from numeric ranges" }],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The data model stores each grading state as an integer.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "-2 → ungraded" }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "-1 → fail" }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "101 → pass" }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "0–100 → numeric / derived letter grades" }],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The interface can display pass/fail, numeric, or letter grades from the same storage model.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "One integer model supports all grading formats.",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Students can see assignment grades and calculated class averages directly in the Classroom view.",
              },
            ],
          },
        ],
      },
      {
        id: "gr-screenshots",
        type: BlockType.IMAGE_GALLERY,
        title: "Roster and grading screenshots",
        items: [imgObj.grader_web, imgObj.classroom_roster, imgObj.classroom_reports],
      },
      {
        id: "gr-features",
        type: BlockType.BULLETED_LIST,
        title: "Grading features",
        subtitle: "The tools teachers and students use to evaluate work during a course.",
        items: [
          {
            id: "gr-f-secure-grading",
            title: "Secure grading view",
            subtitle: "Authorized roles can review saved project snapshots.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Teachers and organization administrators can access grading through role-based permission checks.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Read-only view of a saved submission" }],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Code execution without modifying the original submission",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Permission checks across roles" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Access to saved submissions follows classroom authorization.",
                  },
                ],
              },
            ],
            icon: "shield-check",
          },
          {
            id: "gr-f-inline-feedback",
            title: "Review and feedback",
            subtitle: "Teachers evaluate projects directly in the classroom workflow.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "The grading view puts project review and feedback in one workspace.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Review a project, leave feedback, and assign a grade",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Fewer tool switches during grading" }],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Feedback linked to the reviewed submission" },
                    ],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Teachers can complete a project review without moving between separate tools.",
                  },
                ],
              },
            ],
            icon: "clipboard-check",
          },
          {
            id: "gr-f-flexible-grading-models",
            title: "Grading methods",
            subtitle: "Pass/fail, numeric, and letter grades use one data model.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Pass/fail and numeric/letter grading share the same integer-based storage model.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Choose the grading method in the UI" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Consistent integer-based storage" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Shared calculations for reports" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Reports can use the same stored values regardless of grading method.",
                  },
                ],
              },
            ],
            icon: "clipboard-check",
          },
          {
            id: "gr-f-real-time-feedback",
            title: "Timely feedback",
            subtitle: "Saved grade changes appear in related classroom views.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Teachers and students see saved grade changes in their classroom views.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  { type: "li", children: [{ type: "text", text: "Updated scores" }] },
                  { type: "li", children: [{ type: "text", text: "Visible written feedback" }] },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Recalculated class averages" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Students can check their updated progress after a grade is saved.",
                  },
                ],
              },
            ],
            icon: "building",
          },
          {
            id: "gr-f-student-visibility",
            title: "Student progress",
            subtitle: "Assignment grades and overall performance on the Classroom dashboard.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "The Classroom dashboard shows assignment results and overall progress together.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "See which work has been evaluated" }],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Review individual results and class averages" },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Understand overall standing" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Students can find their grades and feedback in one place.",
                  },
                ],
              },
            ],
            icon: "message",
          },
        ],
      },
      {
        id: "gr-reports",
        icon: "network",
        title: "Classroom reports",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "To give educators and coordinators a higher-level view, I built a reporting layer using ",
              },
              { type: "strong", text: "RSuite tables" },
              {
                type: "text",
                text: " to give educators and coordinators a reliable view of completion, averages, and trends.",
              },
            ],
          },
          {
            type: "p",
            children: [
              { type: "text", text: "Reports could be exported as a simple " },
              { type: "code", text: ".txt" },
              {
                type: "text",
                text: " summary for archival use or as a fully styled, color-coded ",
              },
              { type: "code", text: "PDF" },
              {
                type: "text",
                text: " for presentations and parent meetings. Educators could share the same data outside the app.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "📈" },
              {
                type: "text",
                text: " Reports give teachers and coordinators a record of classroom activity and student outcomes.",
              },
            ],
          },
        ],
      },
      {
        id: "gr-capabilities",
        type: BlockType.BULLETED_LIST,
        title: "Reporting features",
        subtitle: "Classroom progress, calculated metrics, and reports that can be shared.",
        items: [
          {
            id: "gr-c-classroom-reports",
            title: "Classroom-level reports",
            subtitle: "Student and lesson progress in one classroom view.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Teachers can review completion, scores, and lesson progress without assembling separate spreadsheets.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Individual classroom progress" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Trends across lessons" }],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Identify students or assignments that need attention",
                      },
                    ],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "The reports use the same classroom data as the grading view.",
                  },
                ],
              },
            ],
            icon: "table",
          },
          {
            id: "gr-c-automated-averages",
            title: "Automatic averages and completion rates",
            subtitle: "Calculated metrics that update as teachers grade projects.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "The platform calculates averages, completion rates, and grade distributions from submitted work.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Recalculation after grade updates" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Metrics available inside the classroom" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Consistent calculations across classes" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Teachers can review results without calculating them separately.",
                  },
                ],
              },
            ],
            icon: "list",
          },
          {
            id: "gr-c-export-reports",
            title: "Export reports as PDF or text",
            subtitle: "Both report formats use current classroom data.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Reports are generated from the aggregated classroom results.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Text exports for archival records" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Styled PDF reports for meetings" }],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Shared report calculations across both formats" },
                    ],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  { type: "text", text: "The two formats report the same classroom results." },
                ],
              },
            ],
            icon: "file-text",
          },
          {
            id: "gr-c-presentation-ready-pdfs",
            title: "PDF reports",
            subtitle: "Formatted reports for parent and leadership meetings.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "PDF reports organize results into sections and use color-coded performance indicators.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Color-coded performance indicators" }],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Sections for classroom performance metrics" },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Reports ready for parent or leadership review",
                      },
                    ],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Educators can share results in a format that is easy to read.",
                  },
                ],
              },
            ],
            icon: "file-text",
          },
        ],
      },
    ],
  },

  // ============================================================
  // ADMIN MONITORING & SUPER ADMIN
  // ============================================================
  {
    id: "admin-monitoring",
    icon: "search",
    title: "Organization and platform administration",
    subtitle:
      "Role-based tools for managing classrooms, memberships, and licenses without opening the database.",
    isScroller: true,
    blocks: [
      {
        id: "am-problem",
        type: BlockType.RICH_TEXT,
        title: "Administrative support as the platform grew",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "As more schools adopted the platform, coordinators needed to manage classroom setup, enrollment, and support without holding platform-wide privileges.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "We needed tools to manage licensing, organization onboarding, and unusual support cases. Direct database edits were slow and carried operational risk.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "Reduce direct database edits" }],
              },
              {
                type: "li",
                children: [
                  { type: "text", text: "Provide tools scoped to each administrative role" },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Log changes and apply the application's validation rules",
                  },
                ],
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "🏁" },
              {
                type: "text",
                text: " I wanted support staff to resolve routine issues through the product itself.",
              },
            ],
          },
        ],
      },
      {
        id: "am-solution",
        type: BlockType.RICH_TEXT,
        title: "Building role-based admin tools",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I implemented a role hierarchy to support the growing platform. The roles included ",
              },
              { type: "strong", text: "Teacher" },
              { type: "text", text: ", " },
              { type: "strong", text: "Organization Admin" },
              { type: "text", text: ", and " },
              { type: "strong", text: "Super Admin" },
              {
                type: "text",
                text: ", with controlled interfaces for support, licensing, reporting, and exceptional cases.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Teachers managed their classrooms, Organization Admins managed one organization, and Super Admins handled platform-wide operations. Each role had explicit permissions.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I treated administrative functionality as ",
              },
              { type: "strong", text: "part of the product" },
              {
                type: "text",
                text: " . Privileged actions used the same request validation and permission checks as the rest of the application.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  { type: "strong", text: "Scoped permissions" },
                  {
                    type: "text",
                    text: " are enforced through role and organization checks at route and API boundaries.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Audited operations" },
                  {
                    type: "text",
                    text: " provide a record of sensitive actions for support and compliance.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Administrative workflows" },
                  {
                    type: "text",
                    text: " handle license adjustments, membership changes, and reporting through controlled application flows.",
                  },
                ],
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "🛡️" },
              {
                type: "text",
                text: "Privileged actions use the application's audited API paths.",
              },
            ],
          },
        ],
      },
      {
        id: "am-role",
        type: BlockType.BULLETED_LIST,
        title: "Organization Admin",
        subtitle:
          "Organization Admins can manage classrooms and members within their organization.",
        items: [
          {
            id: "am-r-capabilities",
            title: "Organization oversight",
            subtitle: "Manage classrooms, teachers, and students within one organization.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Admins can view classrooms, teachers, and student memberships across their organization.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Organization-scoped access" }],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Permissions limited to the assigned organization" },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Visibility into classroom and enrollment records" },
                    ],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "An Organization Admin can see the records needed for their own organization.",
                  },
                ],
              },
            ],
            icon: "eye",
          },
          {
            id: "am-r-view-rosters",
            title: "Classroom and roster inspection",
            subtitle: "Admins can review classroom information and enrollment records.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "The roster inspection view provides read-only access to classroom structure and enrollment.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  { type: "li", children: [{ type: "text", text: "View classroom rosters" }] },
                  { type: "li", children: [{ type: "text", text: "Review enrollment records" }] },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Teacher-owned content protected by default" },
                    ],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Coordinators can inspect enrollment records while teachers retain their instructional content.",
                  },
                ],
              },
            ],
            icon: "monitor",
          },
          {
            id: "am-r-manage-classrooms",
            title: "Classroom settings",
            subtitle: "Update classroom metadata and logistical settings.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Admins can update classroom-level settings through controlled application flows.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Meeting links and classroom metadata" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Resource adjustments" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Validation through the shared APIs" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Setting changes use the same application APIs as other classroom operations.",
                  },
                ],
              },
            ],
            icon: "settings",
          },
          {
            id: "am-r-edit-students",
            title: "Classroom membership",
            subtitle: "Add or remove teachers and students from classrooms.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Organization Admins manage classroom membership within their own organization's permissions.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  { type: "li", children: [{ type: "text", text: "Add and remove users" }] },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Support onboarding and enrollment transitions" },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Log membership changes" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Membership records stay tied to the organization and classroom.",
                  },
                ],
              },
            ],
            icon: "ban",
          },
          {
            id: "am-r-override-grades",
            title: "Student grade corrections",
            subtitle: "Admins can override a grade when an exceptional case requires it.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Organization Admins can make rare corrections for disputes or clerical errors.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Explicit grade override process" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Restricted to authorized roles" }],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Instructors retain grading authority in ordinary cases",
                      },
                    ],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Administrative grade corrections have a dedicated permission-controlled flow.",
                  },
                ],
              },
            ],
            icon: "sparkles",
          },
          {
            id: "am-r-retrieve-reports",
            title: "Access classroom reports",
            subtitle: "Retrieve active and archived reports for review.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Admins can retrieve classroom reports within their organization.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Access archived classroom records" }],
                  },
                  { type: "li", children: [{ type: "text", text: "Review records for audits" }] },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Review completed terms" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Archived reports remain available after classroom activity ends.",
                  },
                ],
              },
            ],
            icon: "archive",
          },
          {
            id: "am-r-troubleshoot-projects",
            title: "Troubleshoot student projects",
            subtitle: "Inspect student work directly during support.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Admins can open a student's saved project to diagnose technical problems.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Review the project in its execution environment" },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Less reliance on screen sharing" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Faster investigation of support cases" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Support staff can reproduce the problem in the student's project.",
                  },
                ],
              },
            ],
            icon: "search",
          },
          {
            id: "am-r-logistical-support",
            title: "Classroom logistics",
            subtitle:
              "Manage classroom logistics while protecting instructional materials and student work.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Admins handle logistical configuration, leaving teachers responsible for instruction.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Manage scheduling and configuration" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Reduce teacher administrative work" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Keep classroom settings consistent" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Teachers can focus on instruction while administrators handle classroom logistics.",
                  },
                ],
              },
            ],
            icon: "truck",
          },
        ],
      },
      {
        id: "am-screenshots",
        type: BlockType.IMAGE_GALLERY,
        title: "Organization Admin screenshots",
        items: [imgObj.org_roster],
      },
      {
        id: "am-super",
        type: BlockType.RICH_TEXT,
        title: "Super Admin dashboard",
        content: [
          {
            type: "p",
            children: [
              { type: "text", text: "To support platform operations, I built a " },
              { type: "strong", text: "Super Admin dashboard" },
              {
                type: "text",
                text: " for a small group of trusted users. We could inspect organizations, classrooms, and licensing through the product.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Administrative actions used the same APIs and validation as regular usage. That made changes predictable and traceable, with fewer manual database edits.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "🛡️" },
              {
                type: "text",
                text: " The Super Admin dashboard gave our team a consistent way to support the platform.",
              },
            ],
          },
        ],
      },
      {
        id: "am-super-capabilities",
        type: BlockType.BULLETED_LIST,
        title: "Super Admin capabilities",
        subtitle:
          "These tools support platform-wide oversight and organization management using the application's audited APIs.",
        items: [
          {
            id: "am-s-platform-oversight",
            title: "Platform-wide oversight",
            subtitle: "Monitor organizations, license usage, and related operational records.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Super Admins could inspect organization health, monitor license usage, and run diagnostics through the application.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Review organization health" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Monitor license counts and quotas" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Run diagnostics through the UI" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Trusted users can inspect operational records across organizations.",
                  },
                ],
              },
            ],
            icon: "user",
          },
          {
            id: "am-s-organization-management",
            title: "Organization management",
            subtitle: "Create organizations, assign administrators, and configure their structure.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Super Admins could create organizations, assign administrators, and configure their structure through flows that applied standard validation.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Centralized organization onboarding" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Consistent updates through shared APIs" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Fewer backend scripts required" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Organization setup follows the same application validation rules as other operations.",
                  },
                ],
              },
            ],
            icon: "pen-tool",
          },
          {
            id: "am-s-classroom-inspection",
            title: "Classroom inspection",
            subtitle: "Inspect a classroom or saved project directly to diagnose support issues.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Super Admins can inspect classroom environments to reproduce reported problems.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Reproduce problems in the classroom context" },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Read-only inspection by default" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Limit changes during support work" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Support users can investigate a classroom before making a change.",
                  },
                ],
              },
            ],
            icon: "bug",
          },
          {
            id: "am-s-license-adjustments",
            title: "License adjustments",
            subtitle:
              "Resolve exceptional licensing issues through controlled application workflows.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Super Admins can adjust license records through audited APIs.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Adjust seat counts and expiration dates" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Review logged license changes" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Reduce risk during manual corrections" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  { type: "text", text: "Each license adjustment has a traceable record." },
                ],
              },
            ],
            icon: "database",
          },
          {
            id: "am-s-auditability-security",
            title: "Auditability and security",
            subtitle: "Role-enforced API checks and logging for critical actions.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Administrative actions used the same permission checks and logging as other platform workflows.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  { type: "li", children: [{ type: "text", text: "Traceable state changes" }] },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Consistent privilege checks" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Logged administrative actions" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Support personnel can trace the changes made through privileged workflows.",
                  },
                ],
              },
            ],
            icon: "edit",
          },
        ],
      },
      {
        id: "am-architecture",
        type: BlockType.CARD_GRID,
        title: "Administrative architecture",
        subtitle:
          "Super Admin tools shared the API validation and permission model used throughout the platform.",
        items: [
          {
            id: "am-a-platform-oversight",
            title: "Centralized operational visibility",
            subtitle: "Review organization health, license records, and support information.",
            icon: "user",
            variant: "primary",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Trusted users could inspect operational records through the dashboard, keeping support work within the application.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Organization health checks" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "License usage and quota monitoring" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Diagnostics through the UI" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "The dashboard provides the information needed to investigate platform issues.",
                  },
                ],
              },
            ],
          },
          {
            id: "am-a-tenant-isolation",
            title: "Organization isolation",
            subtitle: "Organization boundaries apply even when support users have broad access.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Organization setup and administrator assignments followed shared API rules, keeping boundaries consistent during onboarding and licensing.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Centralized organization onboarding" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Validated updates through shared APIs" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Fewer one-off scripts" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Administrative updates follow the application's organization rules.",
                  },
                ],
              },
            ],
            icon: "users",
          },
          {
            id: "am-a-super-admin-ui",
            title: "Support changes",
            subtitle: "Support tools follow the platform's validation and logging rules.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "License and support corrections use UI workflows with the same validation as regular product actions.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Correct seat counts and expiration windows" },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Log and trace corrections" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Reduce risk during support updates" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Staff can review a record of changes made during support.",
                  },
                ],
              },
            ],
            icon: "briefcase",
          },
          {
            id: "am-a-api-driven-modifications",
            title: "API-driven administration",
            subtitle: "Role-enforced APIs handle critical administrative changes.",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Privileged actions use permission checks, consistent validation, and logged updates.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Record state changes" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Validate privileges consistently" }],
                  },
                  { type: "li", children: [{ type: "text", text: "Log administrative updates" }] },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "All administrative operations follow the same API contract as ordinary workflows.",
                  },
                ],
              },
            ],
            icon: "server",
          },
        ],
      },
    ],
  },

  // ============================================================
  // CURRICULUM BUILDER
  // ============================================================
  {
    id: "curriculum-builder",
    icon: "file-text",
    title: "Curriculum builder",
    subtitle: "Create and reuse courses, units, lessons, and resources across organizations.",
    isScroller: true,
    blocks: [
      {
        id: "cb-problem",
        type: BlockType.RICH_TEXT,
        title: "Keeping reusable curriculum consistent",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "As more schools joined, teachers and content teams needed to build courses from shared units and lessons without recreating the same material for each classroom.",
              },
            ],
          },
          {
            type: "p",
            children: [
              { type: "text", text: "We also needed to separate " },
              { type: "em", text: "curriculum design" },
              { type: "text", text: " and " },
              { type: "em", text: "classroom delivery" },
              {
                type: "text",
                text: ". A course could be taught across several organizations, with customized resources or presentation while retaining the underlying lesson templates.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "Reuse lessons across courses" }],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Attach organization-specific resources while protecting templates",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Assemble courses from units and lessons",
                  },
                ],
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "📚" },
              {
                type: "text",
                text: " I wanted curriculum to be built from reusable course and lesson records.",
              },
            ],
          },
        ],
      },
      diagrams.curriculumModel, // Curriculum Data Model
      {
        id: "cb-solution",
        type: BlockType.RICH_TEXT,
        title: "Designing the modular curriculum builder",
        content: [
          {
            type: "p",
            children: [
              { type: "text", text: "I built a " },
              { type: "strong", text: "Curriculum Builder" },
              {
                type: "text",
                text: " that lets authorized users assemble courses from reusable components. The model has three main levels.",
              },
            ],
          },
          {
            type: "ol",
            children: [
              { type: "li", children: [{ type: "text", text: "Courses contain units" }] },
              { type: "li", children: [{ type: "text", text: "Units contain lessons" }] },
              {
                type: "li",
                children: [{ type: "text", text: "Lessons can include attached resources" }],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "After a lesson was added to a course, organizations could attach resources or update metadata independently of the base template.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "A dedicated dashboard lets authorized users browse courses, units, and lessons in their active organization. I used a searchable RSuite table picker so instructors could find ",
              },
              { type: "em", text: "reusable lessons" },
              { type: "text", text: " already in the library." },
            ],
          },
          {
            type: "pre",
            language: "txt",
            text: "Lesson template\n+ Organization resources\n→ Assemble course\n→ Reuse in classrooms",
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "📚" },
              {
                type: "text",
                text: " The curriculum model lets content teams assemble a course from existing lessons.",
              },
            ],
          },
        ],
      },
      {
        id: "cb-screenshots",
        type: BlockType.IMAGE_GALLERY,
        title: "Curriculum builder screenshots",
        items: [
          imgObj.org_library,
          imgObj.org_myContent,
          imgObj.course_builder,
          imgObj.lesson_attacher,
        ],
      },
      {
        id: "cb-benefits",
        type: BlockType.CARD_GRID,
        title: "Curriculum features",
        subtitle: "Tools for content teams to assemble lessons and instructors to deliver courses.",
        icon: "heart",
        items: [
          {
            id: "cb-b-reusable-curriculum",
            icon: "map",
            title: "Reusable course structure",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Courses and units reference reusable lesson records.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Share lessons and units across courses" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Reuse shared content across organizations" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Apply template improvements deliberately" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Content teams can maintain a lesson used in several courses.",
                  },
                ],
              },
            ],
          },
          {
            id: "cb-b-separation-of-concerns",
            icon: "tile",
            title: "Authoring and delivery",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Curriculum authoring is separate from classroom delivery.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Content teams can develop instructional materials" },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Instructors can focus on teaching" }],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Organizations can attach resources to shared lessons",
                      },
                    ],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Teachers can customize delivery while content teams manage the underlying curriculum.",
                  },
                ],
              },
            ],
          },
          {
            id: "cb-b-centralized-management",
            icon: "target",
            title: "Curriculum management",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "The curriculum dashboard is used to browse, attach, and manage course materials.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Review course structure" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Find shared content through the library" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Avoid orphaned or duplicate lessons" }],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "The dashboard gives content teams one place to see how courses are assembled.",
                  },
                ],
              },
            ],
          },
          {
            id: "cb-b-efficiency-gains",
            icon: "building",
            title: "Course setup",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Reusing course material reduces manual setup and makes shared updates easier to manage.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Update the shared source material" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Reduce setup work for new organizations" }],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Reuse the same content management process as programs grow",
                      },
                    ],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "Additional organizations can use the existing course and lesson library.",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];
Object.freeze(codestreamSections);

export default codestreamSections;
