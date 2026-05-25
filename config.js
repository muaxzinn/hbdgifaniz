/**
 * ✨ EDIT THIS FILE to customize the birthday greeting! ✨
 *
 * This is the ONLY file you need to modify.
 * No need to touch HTML, CSS, or any other JavaScript files.
 *
 * AVAILABLE SECTION TYPES:
 *   "greeting"      → Opening greeting with recipient's name
 *   "announcement"  → Birthday announcement text
 *   "chatbox"       → Chat message with typing animation
 *   "ideas"         → Sequential text reveals, one by one
 *   "quote"         → Styled quote card with optional author
 *   "countdown"     → Animated 3-2-1 countdown
 *   "stars"         → Twinkling stars background
 *   "fireworks"     → Colorful firework sparks burst
 *   "balloons"      → Floating balloon animation
 *   "profile"       → Profile photo with birthday wish
 *   "confetti"      → Confetti burst animation
 *   "closing"       → Closing message with replay button
 *
 * HOW TO USE:
 *   REMOVE a section  → Delete its object from the sections array
 *   DUPLICATE          → Copy-paste any section object
 *   REORDER            → Move the section object up/down in the array
 *   EDIT TEXT          → Change the string values
 */

const CONFIG = {
  // ── Recipient Info ────────────────────────────────────────────
  name: "เด็กหญิงอนิชญา",
  photo: "./img/MY HOME.jpg",       // Place your photo in the img/ folder
  music: "./music/hbd.mp3",      // Place your music in the music/ folder

  // ── Theme Colors ──────────────────────────────────────────────
  // A toggle button lets the viewer switch between dark & light mode.
  colors: {
    primary: "#f472b6",           // Main accent color (rose pink)
    accent: "#60a5fa",            // Secondary accent color (sky blue)
    dark: {
      background: "#0f172a",      // Slate 900
      text: "#f1f5f9",            // Slate 100
    },
    light: {
      background: "#fafaf9",      // Stone 50
      text: "#1e293b",            // Slate 800
    },
  },

  // ── Default Color Mode ────────────────────────────────────────
  // Options: "dark" or "light"
  defaultMode: "dark",

  // ── Sections ──────────────────────────────────────────────────
  // Add, remove, duplicate, or reorder as you wish!
  sections: [
    {
      type: "greeting",
      title: "happy birthday",
      subtitle: "สุขสันต์วันเกิดนะคับบ 17 ขวบแร้ว",
    },
    {
      type: "countdown",
      from: 3,                    // Countdown from this number
      goText: "🎉",              // Text shown after countdown ends
    },
    {
      type: "announcement",
      text: "วันนี้ วันอะไรหว่าาาา คุ้นๆ ว่าวันนี้มีคนแก่ขึ้นอีกปีป่าวเนี่ยยย :D",
    },
    {
      type: "chatbox",
      message:
        "สุขสันต์วันเกิดนะครับคนเก่งของเค้า เค้าขอให้แฟนมีความสุขมากๆ ในปีนี้และปีต่อๆ ไป เค้าดีใจมากๆ เลยนะที่มีแฟนเข้ามาในชีวิต ขอบคุณที่เกิดมาให้เค้ารักนะครับ เค้าจะคอยซัพพอร์ตและเป็นกำลังใจให้แฟนในทุกๆ เรื่องเลย รักแฟนที่สุดเลยยยย!",
      buttonText: "send",
    },
    {
      type: "ideas",
      lines: [
        "ตอนแรกเค้าก็คิดอยู่นานเลยว่าจะให้อะไรแฟนดี...",
        "จะซื้อของให้ก็กลัวไม่ถูกใจ...",
        "ก็เลยอยากตั้งใจทำอะไรที่มัน <strong>พิเศษ</strong> ให้ด้วยตัวเองเลย",
        "ไม่รู้ว่าจะชอบมั้ยยย แอบเขินเหมือนกันนะะ ><",
        "แต่ก็ตั้งใจทำให้คนที่ <strong>'พิเศษ'</strong> ที่สุดของเค้าเลยนะ <span>:)</span>"
      ],
      bigLetters: "รักนะคับบบ",
    },
    {
      type: "quote",
      text: "โตขึ้นอีกปีแล้วหนาาา ขอบคุณที่ไว้ใจให้เค้าได้ฟัง ทั้งวันที่คุณยิ้ม และวันที่คุณเหนื่อย แต่จำไว้นะ วันไหนไม่ไหว คุณบอกเค้าได้เสมอออ เค้าไม่ขออะไรมากเลย ขอแค่คุณมีความสุข ได้เป็นหมอในแบบที่ฝัน และเลือกอยู่บนโลกใบนี้นานๆ ให้เค้าได้รัก ได้ดูแล และอยู่ข้างๆคุณไปตลอดเลยนะครับ ♡",
      author: "แฟนของเด็กหญิงอนิชญา",
    },
    {
      type: "stars",
      count: 40,
    },
    {
      type: "balloons",
      count: 25,
    },
    {
      type: "profile",
      wishTitle: "happy birthday na krub",
      wishText: "ขอให้แฟนมีความสุขมากๆ ได้เป็นคุณหมอสมใจฝัน และให้เค้าได้คอยดูแลอยู่ข้างๆ แบบนี้ไปตลอดเลยนะ ♡",
    },
    {
      type: "fireworks",
      count: 24,
    },
    {
      type: "confetti",
      count: 9,
    },
    {
      type: "closing",
      text: "เอาล่ะแฟน ดูจบแระ ทีนี้อยากให้แฟนให้ปิดตาให้หน่อยยยยยยยยยยย",

    },
  ],
};
