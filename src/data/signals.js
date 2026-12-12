// The official meanings key of the RASPAN lights-and-signals booklet
// (data/sq11.pdf, "פרוש סימונים לחוברת עזר למבחני משיט"), transcribed verbatim.
// Image files are public/signals/t-NNN.png, cropped from the same booklet by
// scripts/build-signals.mjs.

export const SECTIONS = [
  { id: 'lights', he: 'זיהוי אורות', range: [1, 74] },
  { id: 'day', he: 'סימני יום', range: [75, 90] },
  { id: 'flags', he: 'זיהוי דגלים', range: [91, 110] },
  {
    id: 'sound',
    he: 'אותות קוליים',
    range: [111, 126],
    note: 'שמיעת האותות משמאל לימין. מקרא: ● קצר · ▬ ארוך, ממושך',
  },
  { id: 'positions', he: 'מצבי שייט', range: [127, 127] },
];

const DISTRACTOR = 'מסיח — ללא משמעות רשמית (מופיע בבחינה כתשובה שגויה).';

// English wording for the remark under an answered question in the English
// edition. NOT official: the booklet key exists only in Hebrew, so these are
// our own translations and the app labels them as unverified. Only the plates
// the English edition cites, in a question or in an answer, are covered (test/signals.test.js enforces that).
// "Sailing to port/starboard" follows the English edition's own answers (Q4).
const SIGNALS_EN = {
  1: 'Sailing vessel making way through the water, seen from ahead.',
  2: 'Vessel over 50 m long constrained by its draught, making way through the water, seen from ahead.',
  8: 'Vessel fishing with nets, seen from ahead.',
  11: 'Vessel towing and its tow, tow line under 200 m, restricted in its ability to manoeuvre, sailing to port.',
  13: 'Sailing vessel (making way through the water), sailing to port.',
  14: 'Sailing vessel over 20 m long making way through the water, sailing to starboard.',
  15: 'Power-driven vessel up to 50 m long (making way through the water), seen from ahead.',
  16: 'High-speed non-displacement craft (hovercraft), making way through the water, seen from ahead.',
  22: 'Vessel over 50 m long restricted in its ability to manoeuvre, sailing to port.',
  24: 'Sailing vessel over 20 m long, sailing to port.',
  25: 'Power-driven vessel over 50 m long, constrained by its draught, sailing to port.',
  26: 'Dredger, with lights indicating the presence of an obstruction.',
  27: 'Stern light / vessel under 7 m long with a speed under 7 knots / vessel at anchor / rowing boat.',
  28: 'Towing vessel over 50 m long, tow line under 200 m, seen from ahead.',
  33: 'Vessel not under command, sailing to port.',
  35: 'Vessel restricted in its ability to manoeuvre (making way through the water), seen from ahead.',
  36: 'Power-driven vessel over 50 m long, seen from ahead.',
  37: 'Sailing vessel over 20 m long making way through the water, seen from astern.',
  38: 'Vessel constrained by its draught, making way through the water, seen from astern.',
  39: 'Vessel over 50 m long, aground.',
  40: 'High-speed non-displacement craft (hovercraft), sailing to starboard.',
  43: 'Power-driven vessel up to 50 m long, sailing to starboard.',
  46: 'Vessel with a pilot on board, sailing to port.',
  48: 'Sailing vessel, sailing to starboard.',
  53: 'Towing vessel with a tow, tow line under 200 m, sailing to starboard.',
  55: 'Vessel fishing with nets, sailing to port.',
  58: 'Sailing vessel over 20 m long (making way through the water), seen from ahead.',
  61: 'Vessel over 50 m long, at anchor (starboard side).',
  62: 'High-speed non-displacement craft (hovercraft), sailing to port.',
  65: 'Dredger making way through the water, seen on its port side, indicating safe passage near its port side.',
  66: 'Vessel not under command, making way through the water, seen from ahead.',
  67: 'Vessel over 50 m long restricted in its ability to manoeuvre, sailing to starboard.',
  70: 'Vessel engaged in diving / underwater operations.',
  71: 'Lights marking the entrance to a marina/port.',
  74: 'Lights marking the exit from a marina/port.',
  75: 'Vessel constrained by its draught.',
  78: 'Towing vessel restricted in its ability to manoeuvre.',
  79: 'Vessel restricted in its ability to manoeuvre.',
  80: 'Vessel not under command.',
  81: 'Vessel aground.',
  82: 'Sailing vessel also propelled by its engine.',
  83: 'In distress, requesting assistance!',
  84: 'Trawler at work.',
  85: 'Net-fishing vessel whose gear extends more than 150 m horizontally from the vessel.',
  86: 'Towing vessel, tow line over 200 m.',
  88: 'Vessel/dredger restricted in its ability to manoeuvre, with safe passage possible on the side marked by diamonds.',
  92: 'Flag N: no (negative).',
  95: 'Flag B: I am loading, unloading or carrying dangerous goods.',
  97: 'Flag G: I require a pilot.',
  98: 'Flag A: engaged in diving, keep clear with caution.',
  104: 'Flag O: man overboard.',
  106: 'Flag Q: my ship is healthy, requesting permission for free operation within the port.',
  112: 'Power-driven vessel making way through the water in restricted visibility.',
  116: 'I intend to overtake you and pass on your port side.',
  118: 'Power-driven vessel under way in restricted visibility, stopped and not making way through the water.',
  119: 'I am in distress and request immediate assistance!',
  120: 'I am loading, carrying or unloading dangerous cargo / a vessel being towed.',
  122: 'Vessel restricted in its ability to manoeuvre / constrained by its draught / not under command / sailing vessel / towing vessel, in restricted visibility, making way through the water.',
};

export const SIGNALS = [
  'מפרשית עושה דרכה במים, מבט מלפנים.',
  'כלי שייט שאורכו מעל 50 מ׳ מוגבל בשל שוקע, עושה דרכו במים — מבט מלפנים.',
  'כלי שייט מוגבל בכושרו לתמרן, מנחה לגבי הימצאות מכשול בדופן ימין, מבט מאחור.',
  'דייג, מבט מאחור, פורש רשת מצד ימין.',
  'צוללת, מבט מלפנים.',
  'כלי שייט גורר וניגרר, שאורך המשך ביניהם פחות מ-200 מטר, מפליגים שמאלה.',
  'כלי שייט שאורכו פחות מ-50 מטר, על שרטון.',
  'סירת דייג רשתות, מבט מלפנים.',
  'שולת מוקשים, מבט מלפנים.',
  'כלי שייט שיש עליו נתב, מבט מלפנים.',
  'כלי שייט גורר וניגרר שאורך המשך ביניהם פחות מ-200 מטר, מוגבל בכושרו לתמרן, מפליגים שמאלה.',
  'כלי שייט ממוכן שאורכו מעל 50 מטר (עושה דרכו במים), מפליג שמאלה.',
  'מפרשית (עושה דרכה במים), מפליגה שמאלה.',
  'מפרשית שאורכה מעל 20 מטר עושה דרכה במים, מפליגה ימינה.',
  'כלי שיט ממוכן שאורכו עד 50 מטר (עושה דרכו במים), מבט מלפנים.',
  'כלי שייט מהיר, חסר הדחק, עושה דרכו במים, נראה מלפנים.',
  'כלי שייט גורר וניגרר, מבט מאחור.',
  'כלי שייט מהיר, חסר הדחק, מבט מאחור.',
  'מכמורתן (עושה דרכו במים), מפליג ימינה. (לבן סביב חובה מעל 50 מטר).',
  'כלי שייט ללא שליטה (עושה דרכו במים), מבט מאחור.',
  'כלי שייט שיש עליו נתב, עושה דרכו במים, מבט מאחור.',
  'כלי שייט שאורכו מעל 50 מטר ומוגבל בכושרו לתמרן, מפליג שמאלה.',
  'כלי שייט גורר המוגבל בכושרו לתמרן וניגרר, מבט מאחור.',
  'מפרשית שאורכה מעל 20 מטר, מפליגה שמאלה.',
  'כלי שייט ממוכן שאורכו מעל 50 מטר, מוגבל בשל שוקע, מפליג שמאלה.',
  'מחפר, עם אורות הכוונה לגבי הימצאות מכשול.',
  'אור ירכתיים / כלי שייט שאורכו קטן מ-7 מטר ומהירותו קטנה מ-7 קשר / כלי שייט עוגן / סירת משוטים.',
  'כלי שייט גורר שאורכו מעל 50 מ׳ ושאורך המשך לנגרר פחות מ-200 מטר, מבט מלפנים.',
  'מכמורתן, פורש רשתות מצד שמאל, מבט מאחור.',
  'כלי שייט ממוכן שאורכו קטן מ-50 מטר, מפליג שמאלה.',
  'שולת מוקשים, מפליגה ימינה.',
  'שולת מוקשים, מבט מאחור.',
  'כלי שייט ללא שליטה, מפליג שמאלה.',
  'כלי שיט שיש עליו נתב, מפליג ימינה.',
  'כלי שייט מוגבל בכושרו לתמרן (עושה דרכו במים), מבט מלפנים.',
  'כלי שייט ממוכן שאורכו מעל 50 מטר, מבט מלפנים.',
  'מפרשית שאורכה מעל 20 מטר עושה דרכה במים, מבט מאחור.',
  'כלי שייט מוגבל בשל שוקע, עושה דרכו במים, מבט מאחור.',
  'כלי שייט שאורכו מעל 50 מטר, על שרטון.',
  'כלי שייט מהיר חסר הדחק, מפליג ימינה.',
  'צוללת, מפליגה ימינה.',
  'כלי שייט מוגבל בכושרו לתמרן, מבט מאחור.',
  'כלי שייט ממוכן שאורכו עד 50 מטר, מפליג ימינה.',
  'מכמורתן בעבודה, מפליג שמאלה.',
  'כלי שייט ללא שליטה, עושה דרכו במים, מפליג ימינה.',
  'כלי שייט שיש עליו נתב, מפליג שמאלה.',
  'כלי שייט גורר, שאורך המשך לנגרר מעל 200 מטר, מוגבל בכושרו לתמרן, עושה דרכו במים, מבט מלפנים.',
  'מפרשית, מפליגה ימינה.',
  'כלי שייט ממוכן שאורכו מעל 50 מטר, מוגבל בשל שוקע, מפליג שמאלה.',
  'כלי שייט מוגבל בכושרו לתמרן עושה דרכו במים, מצביע על מכשול בצד שמאל, מבט מלפנים.',
  'כלי שיט העוסק בדייג רשתות, מפליג ימינה.',
  'צוללת, מפליגה שמאלה.',
  'כלי שייט גורר עם נגרר, שאורך המשך פחות מ-200 מטר, מפליגים ימינה.',
  'מחפר מוגבל בכושרו לתמרן, הנראה מדופן ימין, עם סימון מכשול בדופן זו.',
  'כלי שייט העוסק בדייג רשתות, מפליג שמאלה.',
  'שולת מוקשים, מפליגה שמאלה.',
  'כלי שיט ללא שליטה שיש עליו נתב, מפליג שמאלה.',
  'מפרשית שאורכה מעל 20 מטר (עושה דרכה במים), מבט מלפנים.',
  'כלי שייט גורר ונגרר עם משך שאורכו קטן מ-200 מטר, מוגבל בכושרו לתמרן, מפליגים ימינה.',
  'כלי שייט גורר וניגרר שאורך המשך ביניהם מעל 200 מטר, מפליג שמאלה.',
  'כלי שייט שאורכו מעל 50 מטר, עוגן. (דופן ימין).',
  'כלי שייט מהיר, חסר הדחק, מפליג שמאלה.',
  'כלי שייט הדוחף כלי שייט אחר בצדו השמאלי והעושים דרכם במים, מבט מלפנים.',
  'מכמורתן בעבודה, עושה דרכו במים, מבט מלפנים.',
  'מחפר העושה דרכו במים, במבט לדופן שמאל, עם הכוונה למעבר בטוח בקרבת דופן שמאל.',
  'כלי שייט ללא שליטה, עושה דרכו במים, מבט מלפנים.',
  'כלי שייט שאורכו מעל 50 מטר המוגבל בכושרו לתמרן, מפליג ימינה.',
  'שולת מוקשים עם שליה מצד שמאל.',
  'כלי שייט ממוכן שאורכו מעל 50 מטר, מפליג ימינה.',
  'כלי שייט העוסק בצלילה / עבודות תת-מימיות.',
  'אורות סימון כניסה למעגנה/נמל.',
  'כלי שייט גורר וניגרר שאורך המשך ביניהם מעל 200 מטר — מפליגים ימינה.',
  'סימון אזהרת מצב ים קשה ביציאה מנמל. (בופור 5 ומעלה).',
  'אורות סימון יציאה ממעגנה/נמל.',
  // --- סימני יום 75-90 ---
  'כלי שייט המוגבל בשל שוקע.',
  'שולת מוקשים בפעולה, עם שליה משני צידיה.',
  'כלי שייט עוגן / אזהרה מטאורולוגית ביציאה מנמל, כאשר נמצא על מבנה נמל.',
  'כלי שייט גורר המוגבל בכושרו לתמרן.',
  'כלי שייט המוגבל בכושרו לתמרן.',
  'כלי שייט ללא שליטה.',
  'כלי שייט על שרטון.',
  'מפרשית המפליגה בעזרת מנוע.',
  'נמצא במצוקה, מבקש עזרה!',
  'כלי שייט מכמורתן בעבודתו.',
  'ספינת דייג רשתות, שאורכו של הציוד אופקית מהספינה מעל 150 מ׳.',
  'כלי שייט גורר, כשאורך המשך לנגרר מעל 200 מטר.',
  'כלי שייט/מחפר מוגבל בכושרו לתמרן עם מכשול בדופן המסומנת בכדורים, עם אפשרות למעבר בטוח בצד המסומן במעוינים.',
  'כלי שייט/מחפר מוגבל בכושרו לתמרן עם אפשרות למעבר בטוח בצד המסומן ע״י מעוינים.',
  'כלי שייט/מחפר מוגבל בכושרו לתמרן עם מכשול בדופן המסומנת ע״י כדורים.',
  'כלי שייט/מחפר מוגבל בכושרו לתמרן עם מכשול בדופן המסומנת ע״י כדורים.',
  // --- דגלים 91-110 ---
  'דגל U — זהירות, הנך מתקדם לקראת סכנה.',
  'דגל N — לא (שלילי).',
  'דגל C — כן (חיובי).',
  'דגל T — התרחק ממני, אני עסוק בגרירת מכמורת זוגית.',
  'דגל B — אני טוען, פורק או נושא חומרים מסוכנים.',
  'דגל S — מכונותיי פועלות לאחור.',
  'דגל G — מבקש נתב.',
  'דגל A — עוסק בצלילה, התרחק בזהירות.',
  'דגל K — מבקש להתקשר איתך.',
  'דגל H — יש נתב באנייתי.',
  'דגל L — עליך לעצור ספינתך מייד.',
  'דגל D — התרחק ממני, אני מתמרן בקושי.',
  'דגל I — אני משנה אורחי לשמאל.',
  'דגל O — אדם בים.',
  'דגל E — אני משנה אורחי לימין.',
  'דגל Q — ספינתי בריאה, מבקש רשות פעולה חופשית בנמל.',
  'דגל X — הפסק פעולתך ושים לב לשידורי.',
  'דגל P — על כל האנשים לחזור לספינה. כאשר על ספינת דייג: רשתותיי נתפסו במכשול.',
  'דגל F — אני בצרה, התקשר איתי.',
  'דגל V — אני מבקש עזרה (אין כוונה למצוקה).',
  // --- אותות קוליים 111-126 ---
  'אני משנה אורחי לימין.',
  'כלי שייט ממוכן עושה דרכו במים בראות מוגבלת.',
  'כלי שייט ממוכן, מפעיל מכונות לאחור.',
  'אני משנה אורחי לשמאל.',
  'לא מבין כוונותיך בתמרונך.',
  'אני מתכוון להשיג אותך ולעבור בצדך השמאלי.',
  'מסכים לבקשתך להשיג אותי.',
  'כלי שייט ממוכן בדרך בראות מוגבלת, שעצר ושאינו עושה דרכו במים.',
  'אני במצוקה, מבקש עזרה מיידית!',
  'אני טוען, נושא או פורק מטענים מסוכנים / כלי שיט נגרר.',
  'מתכוון להשיג אותך ולעבור בצדך הימני.',
  'כלי שייט מוגבל בכושרו לתמרן / מוגבל בשל שוקע / אין עליו שליטה / מפרשית / גוררת — בראות מוגבלת, עושה דרכו במים.',
  DISTRACTOR,
  DISTRACTOR,
  DISTRACTOR,
  DISTRACTOR,
  // --- מצבי שייט ---
  'מצבים יחסיים בין כלי שייט (A–P): מבטי חרטום, ירכתיים ודפנות.',
].map((he, i) => ({ n: i + 1, he, en: SIGNALS_EN[i + 1] }));

// Night ↔ day pairings for the images practice: each light plate, keyed by its
// number, lists the day signs (or flag) the same vessel shows by day. The
// reverse direction is derived, so each pair is written once. Not every plate
// has a partner — power-driven, sailing, submarine, short tows and entry/exit
// lights show no day sign (Q20/Q313: plate 53 needs none).
// Sources: owner review (27/73→77, pilots→flag H, 95→13 one way); exam answers Q14/Q314 (39→81), Q325 (55→84), Q342 (38→75),
// Q73 (flag 98→70); plate colours (red pair = balls, green pair = diamonds,
// 87–90); COLREGs rules 24–27 for the rest.
export const DAY_FOR_LIGHT = {
  2: [75], 25: [75], 38: [75], 49: [75],                // מוגבל בשל שוקע — גליל
  9: [76], 31: [76], 32: [76], 56: [76],                // שולת מוקשים — שלושה כדורים (68: שליה מצד אחד, שני ירוקים — לא תואם)
  27: [77], 61: [77],                                   // עוגן — כדור (27: אחד מארבעת פירושיו)
  73: [77],                                             // אזהרת מזג אוויר ביציאה מנמל
  10: [100], 21: [100], 34: [100], 46: [100],           // נתב — דגל H
  47: [78],                                             // גורר מוגבל בתמרון, משך מעל 200 מ׳
  22: [79], 35: [79], 42: [79], 67: [79],               // מוגבל בתמרון
  70: [79, 98],                                         // צלילה — מוגבל בתמרון / דגל A
  20: [80], 33: [80], 45: [80], 57: [80], 66: [80],     // ללא שליטה — שני כדורים
  7: [81], 39: [81],                                    // על שרטון — שלושה כדורים
  8: [84], 19: [84], 29: [84], 44: [84], 51: [84], 55: [84], 64: [84], // דייג — שני חרוטים
  4: [84, 85],                                          // דייג, ציוד מעל 150 מ׳
  3: [87], 26: [87], 50: [87],                          // מכשול ומעבר בטוח
  65: [88],                                             // מעבר בטוח בלבד
  54: [89, 90],                                         // מכשול בלבד
  60: [86], 72: [86],                                   // גורר, משך מעל 200 מ׳ — מעוין
};

// One-way pairs: shown on the day card only. Q345 answers flag B (95) with
// plate 13 as "a red light", but plate 13's own meaning is a sailing vessel,
// so card 13 must not show flag B.
const NIGHT_ONLY = { 95: [13] };

/** Plates shown with `n` on the back of its card: by day for a light, by night otherwise. */
export function partnersOf(n) {
  if (n <= 74) return DAY_FOR_LIGHT[n] ?? [];
  return Object.keys(DAY_FOR_LIGHT)
    .map(Number)
    .filter((light) => DAY_FOR_LIGHT[light].includes(n))
    .concat(NIGHT_ONLY[n] ?? []);
}

/** The images-practice deck: every plate with an official meaning, minus the sound distractors and 127. */
export const PRACTICE_SIGNALS = SIGNALS.filter((s) => s.he !== DISTRACTOR && s.n < 127);

/**
 * The plate a question figure shows, for the remark under an answered question.
 * Undefined for other figures and for the position wheel (127), which is a
 * diagram rather than a signal.
 */
export function signalOfFigure(src) {
  const n = Number(src.match(/^\/signals\/t-(\d+)\.png$/)?.[1]);
  return n < 127 ? SIGNALS[n - 1] : undefined;
}
