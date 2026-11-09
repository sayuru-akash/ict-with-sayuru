import { SITE } from "@/lib/site";
import { AL_2027, OL_TWENTY_DAY_PLAN as PLAN } from "@/lib/programmes";

export type LearningPage = {
  path: string;
  label: string;
  title: string;
  description: string;
  heading: string;
  sinhala: string;
  intro: string;
  facts: { label: string; value: string }[];
  sections: { title: string; paragraphs: string[] }[];
  questions: { question: string; answer: string }[];
  enquiry: string;
  cta: string;
  level?: string;
  isPlan?: boolean;
  isProfile?: boolean;
};

const enquiry = (text: string) =>
  `${SITE.whatsapp}?text=${encodeURIComponent(`${SITE.messageGreeting} ${text}`)}`;

export const LEARNING_PAGES: LearningPage[] = [
  {
    path: "/al-ict",
    label: "A/L ICT classes",
    title: "2027 A/L ICT Enrolment Open | Sayuru Amarasinghe",
    description:
      "Enrol in 2027 A/L ICT online classes with Sayuru Amarasinghe in Sri Lanka. Theory, revision and past-paper practice. Contact us for fees and the timetable.",
    heading: "2027 A/L ICT Online Classes",
    sinhala: "2027 උසස් පෙළ ICT සඳහා සයුරු අමරසිංහ සමඟ දැන් ලියාපදිංචි වන්න.",
    intro:
      "Enrolment is open for 2027 G.C.E. A/L ICT online classes with Sayuru Amarasinghe. Build your examination preparation through theory, revision and past-paper practice, joining from anywhere in Sri Lanka.",
    facts: [
      { label: "Featured intake", value: "2027 A/L · Enrolment open" },
      { label: "Format", value: "Online" },
      { label: "Focus", value: "Theory, revision & papers" },
    ],
    level: "G.C.E. Advanced Level",
    sections: [
      {
        title: "Join the 2027 A/L ICT online class",
        paragraphs: [
          "Our current enrolment focus is the 2027 A/L ICT class. Contact us with your exam year and learning needs to receive the timetable, fees and joining instructions. If you are preparing for 2028, class enquiries remain available separately.",
          "Contact us for the current timetable, joining instructions and fees before registering. A timetable is not published here because the details should be confirmed for your exam-year group.",
        ],
      },
      {
        title: "Connect theory with exam practice",
        paragraphs: [
          "Theory builds the understanding needed to explain ICT concepts. Revision brings those ideas together, while past-paper practice helps you apply your learning to examination questions. These are the three learning areas represented in the A/L programme.",
          "For your own study routine, try answering a question before looking at an explanation. Keep a list of the ideas you find difficult, revisit the relevant theory and attempt the question again. Use that list when asking for class guidance.",
        ],
      },
      {
        title: "Before you join an online class",
        paragraphs: [
          "Have your exam year, current learning stage and questions ready when you contact us. Ask about the lesson schedule, the next topic, class access and any materials you will need. This makes it easier to decide whether the class fits your schoolwork and available study time.",
          "If you are preparing for Ordinary Level instead, use the O/L ICT programme page. The O/L 20 Day Plan is a separate programme with its own duration and fee.",
        ],
      },
    ],
    questions: [
      {
        question: "Are there 2027 and 2028 A/L ICT classes?",
        answer:
          "Enrolment is open for 2027 A/L ICT. You can also enquire about 2028 classes. Contact us with your exam year to confirm the timetable and joining details.",
      },
      {
        question: "Can I join from outside Colombo?",
        answer:
          "These are online classes for students across Sri Lanka. Contact us to confirm the joining instructions and the access requirements for your class.",
      },
      {
        question: "What is the A/L ICT class fee?",
        answer:
          "Contact us for the fee for your chosen A/L class. The Rs. 3,000 fee advertised for the O/L 20 Day Plan is specific to that programme.",
      },
    ],
    enquiry: AL_2027.registrationUrl,
    cta: "Enrol for 2027 on WhatsApp",
  },
  {
    path: "/ol-ict",
    label: "O/L ICT classes",
    title: "O/L ICT Classes Online in Sri Lanka | Sayuru Amarasinghe",
    description:
      "Learn about online O/L ICT classes with Sayuru Amarasinghe in Sri Lanka. Contact us about regular classes. The current 20 Day Plan batch is fully booked.",
    heading: "Online O/L ICT Classes in Sri Lanka",
    sinhala:
      "සාමාන්‍ය පෙළ ICT ඉගෙනගන්න, සයුරු අමරසිංහ සමඟ මුළු දිවයිනටම online පන්ති.",
    intro:
      "Explore G.C.E. Ordinary Level Information and Communication Technology classes with Sayuru Amarasinghe. Contact us about regular O/L ICT lessons. The current 20 Day Plan batch is fully booked and closed for registration.",
    facts: [
      { label: "Exam level", value: "G.C.E. O/L ICT" },
      { label: "Format", value: "Online" },
      { label: "20 Day Plan", value: PLAN.statusLabel },
    ],
    level: "G.C.E. Ordinary Level",
    sections: [
      {
        title: "Regular O/L ICT class enquiries",
        paragraphs: [
          "If you want to learn ICT alongside your school studies, contact us about regular O/L classes. Share your examination year, the topics you are working on and the areas where you need support. Ask for the current timetable and fees before choosing your class.",
          "Students can enquire from anywhere in Sri Lanka because the classes are online. Confirm the joining instructions and the materials needed for your particular class when you register.",
        ],
      },
      {
        title: "O/L 20 Day Plan: fully booked",
        paragraphs: [
          `The ${PLAN.campaignName} is a separate ${PLAN.durationDays}-day programme. It includes ${PLAN.shortNotes} short notes, special theory sessions and discussion of ${PLAN.pastPaperYears} years of past papers and exam-target questions. The full programme fee is Rs. ${PLAN.fee.toLocaleString("en-LK")}.`,
          "The current batch is fully booked and registration is closed. You can still read the plan details or contact us about regular O/L lessons. The programme name describes its study goal; an individual examination grade depends on the student's preparation and performance.",
        ],
      },
      {
        title: "Plan your O/L ICT revision",
        paragraphs: [
          "As a personal study method, keep a checklist of topics you can explain and questions you still find difficult. Attempt past-paper questions, review your mistakes and return to the relevant theory instead of only memorising answers.",
          "When choosing between regular classes and a focused revision programme, consider how much theory you have already studied and how much time you can set aside. Tell us about those needs when you enquire so you can discuss the suitable option.",
        ],
      },
    ],
    questions: [
      {
        question: "How do I get the O/L class timetable?",
        answer:
          "Contact us on WhatsApp with your O/L exam year and ask about the current lessons, timetable and registration details.",
      },
      {
        question: "Is the 20 Day Plan the same as regular O/L classes?",
        answer: `It is a separate ${PLAN.durationDays}-day programme with a full fee of Rs. ${PLAN.fee.toLocaleString("en-LK")}. Regular class details and fees should be confirmed separately.`,
      },
      {
        question: "I am still learning the basics. Can I ask about the plan?",
        answer:
          "The 20 Day Plan was designed for students at different learning levels, but this batch is now fully booked. Contact us about regular O/L ICT classes and share the areas where you need support.",
      },
    ],
    enquiry: enquiry(
      "I would like to know about O/L ICT online lessons, fees and the class timetable.",
    ),
    cta: "Contact us about O/L ICT",
  },
  {
    path: "/ol-20-day-plan",
    label: "O/L 20 Day Plan",
    title: "O/L ICT 20 Day Plan Fully Booked | Sayuru Amarasinghe",
    description: `The O/L ICT ${PLAN.durationDays} Day F to A Plan with Sayuru Amarasinghe is fully booked. Registration is closed. Read the programme details and explore current ICT classes.`,
    heading: "O/L ICT 20 Day F to A Plan",
    sinhala:
      "මෙම O/L ICT දින 20 වැඩපිළිවෙළේ සියලුම ආසන පිරී ඇත. ලියාපදිංචිය අවසන්.",
    intro: `This batch is fully booked and registration is closed. The ${PLAN.campaignName} is Sayuru Amarasinghe's focused O/L ICT examination-preparation programme. It brings short notes, special theory discussions and past-paper practice into a ${PLAN.durationDays}-day study plan for students at different learning levels.`,
    facts: [
      { label: "Duration", value: `${PLAN.durationDays} days` },
      {
        label: "Full programme",
        value: `Rs. ${PLAN.fee.toLocaleString("en-LK")}`,
      },
      { label: "Study notes", value: `${PLAN.shortNotes} short notes` },
    ],
    level: "G.C.E. Ordinary Level",
    isPlan: true,
    sections: [
      {
        title: "What is included in the plan?",
        paragraphs: [
          `Super ${PLAN.shortNotes} Short Notes focus on essential examination material. Special theory sessions are designed around past-paper patterns, helping connect the concepts you revise with the questions you practise.`,
          `The programme also discusses ${PLAN.pastPaperYears} years of past papers and examination-target questions. Use these sessions to identify difficult areas and bring questions to the discussions. The plan is designed to accommodate students at different learning levels.`,
        ],
      },
      {
        title: "Fee, duration and booking status",
        paragraphs: [
          `The full programme fee is Rs. ${PLAN.fee.toLocaleString("en-LK")} for the ${PLAN.durationDays}-day plan. This batch is fully booked and no new registrations are being accepted.`,
          "The details on this page are retained for reference. Explore the current online class options if you are looking for an available programme, or contact us about regular O/L ICT lessons.",
        ],
      },
      {
        title: "Make the most of the 20 days",
        paragraphs: [
          "A useful personal routine is to review the relevant short notes, attempt questions yourself and then check the explanation. Record mistakes in a separate list so you can revisit them before your next practice session.",
          "The F to A name expresses the programme's learning ambition. It does not guarantee an examination grade. Consistent study, attendance and your own examination performance all matter. If you need ongoing lessons beyond this focused programme, ask about regular O/L ICT classes.",
        ],
      },
    ],
    questions: [
      {
        question: "How much does the full 20 Day Plan cost?",
        answer: `The full programme fee is Rs. ${PLAN.fee.toLocaleString("en-LK")}. This batch is fully booked and registration is closed.`,
      },
      {
        question: "What materials and practice are included?",
        answer: `The plan includes ${PLAN.shortNotes} short notes, special theory sessions, ${PLAN.pastPaperYears} years of past-paper discussion and examination-target questions.`,
      },
      {
        question: "Can I still register for this batch?",
        answer:
          "No. This batch is fully booked and registration is closed. Contact us about regular O/L ICT classes or explore the current class options.",
      },
      {
        question: "Is this only for students with a strong ICT foundation?",
        answer:
          "The programme was designed for students at different learning levels. This batch is now fully booked; contact us about current O/L ICT learning options.",
      },
    ],
    enquiry: "/#flow",
    cta: "Explore current ICT classes",
  },
  {
    path: "/about-sayuru-amarasinghe",
    label: "About Sayuru Amarasinghe",
    title: "Sayuru Amarasinghe | ICT Teacher in Sri Lanka",
    description:
      "Meet Sayuru Amarasinghe, online A/L and O/L ICT teacher in Sri Lanka, Software Engineering graduate and CEO at Codezela Technologies. Explore his classes.",
    heading: "Sayuru Amarasinghe, ICT Teacher in Sri Lanka",
    sinhala: "සයුරු අමරසිංහ, A/L සහ O/L ICT online පන්ති.",
    intro:
      "Sayuru Amarasinghe teaches online A/L and O/L Information and Communication Technology classes for students across Sri Lanka. His academic background is in Software Engineering, and he is the CEO at Codezela Technologies.",
    facts: [
      { label: "Teaching", value: "A/L & O/L ICT" },
      { label: "Class format", value: "Online, Sri Lanka" },
      { label: "Industry role", value: SITE.role },
    ],
    isProfile: true,
    sections: [
      {
        title: "Qualifications and professional background",
        paragraphs: [
          SITE.qualifications[0] + ".",
          SITE.qualifications[1] +
            ". The MSc is currently being read and is not presented as an awarded qualification.",
          `${SITE.role}. Software Engineering, Information Technology and Cyber Security are the areas represented in his academic and professional profile.`,
        ],
      },
      {
        title: "ICT teaching for A/L and O/L students",
        paragraphs: [
          "The online classes cover two distinct examination levels: G.C.E. Advanced Level ICT and G.C.E. Ordinary Level ICT. Enrolment is open for 2027 A/L ICT, with 2028 class enquiries also available. O/L students can ask about regular lessons. The separate 20 Day Plan batch is fully booked.",
          "The learning approach brings together theory, revision and paper practice. Read the relevant programme page for its published details, and contact us to discuss the timetable and registration process for your chosen class.",
        ],
      },
      {
        title: "Choose a class with clear information",
        paragraphs: [
          "When looking for the best ICT class for your needs, compare the examination level, lesson approach, teacher background, timetable and study commitment. Ask questions before joining so you understand how the programme fits your preparation.",
          "This website provides the teacher's stated qualifications, programme details and contact routes in one place. Student experiences are available on the homepage in the students' own words. They should be read alongside the details of the particular programme you are considering.",
        ],
      },
    ],
    questions: [
      {
        question: "Which ICT classes does Sayuru Amarasinghe teach?",
        answer:
          "Online A/L and O/L ICT classes for students across Sri Lanka, with enrolment open for 2027 A/L and enquiries available for 2028 A/L and regular O/L classes. The O/L 20 Day Plan batch is fully booked.",
      },
      {
        question: "How can I contact the class team?",
        answer: `Contact us on WhatsApp or call ${SITE.phone}. You can also email ${SITE.email}. Include your exam level and year when asking about a class.`,
      },
    ],
    enquiry: enquiry("I would like to know about your online ICT classes."),
    cta: "Contact us about ICT classes",
  },
];
