import { SITE } from "@/lib/site";

// Programme facts supplied by the owner in the O/L 20 Day Plan poster.
export const OL_TWENTY_DAY_PLAN = {
  id: "ol-20-day-plan",
  name: "O/L ICT 20 Day Plan",
  campaignName: "20 Day F to A Plan",
  enrolmentStatus: "fully-booked",
  statusLabel: "Fully booked",
  enrolmentMessage: "This batch is fully booked. Registration is closed.",
  durationDays: 20,
  fee: 3000,
  shortNotes: 8,
  pastPaperYears: 5,
  highlights: [
    {
      title: "සෑම මට්ටමකම සිසුන් සඳහා",
      description:
        "ඕනෑම මට්ටමක සිසුවෙකුට ගැළපෙන පරිදි සැකසූ දින 20ක වැඩපිළිවෙළක්.",
    },
    {
      title: "Super 8 Short Notes",
      description:
        "විභාගයට අත්‍යවශ්‍ය විෂය කරුණු ආවරණය කරන විශේෂ කෙටි සටහන් පොත් 8ක්.",
    },
    {
      title: "Special Theory Sessions",
      description:
        "Past Papers රටාව විශ්ලේෂණය කර සකස් කළ විශේෂ Theory පාඩම් සාකච්ඡා.",
    },
    {
      title: "Past Papers & Exam Targets",
      description:
        "පසුගිය වසර 5ක ප්‍රශ්න පත්‍ර සහ විභාග ඉලක්ක ප්‍රශ්න සාකච්ඡා කිරීම.",
    },
  ],
} as const;

// Current enrolment focus. No fee, starting date or timetable has been supplied.
export const AL_2027 = {
  id: "al-2027",
  year: 2027,
  name: "2027 A/L ICT",
  statusLabel: "Enrolment open",
  registrationUrl: `${SITE.whatsapp}?text=${encodeURIComponent(`${SITE.messageGreeting} I would like to enrol in the 2027 A/L ICT online class. Please share the timetable, fees and joining instructions.`)}`,
  detailsUrl: "/al-ict",
} as const;
