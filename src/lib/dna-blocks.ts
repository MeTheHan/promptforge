import { CategoryId } from "./types";

export interface PromptBooster {
  id: string;
  labelEn: string;
  labelTr: string;
  descEn: string;
  descTr: string;
  categories: CategoryId[] | "all";
  directive: string;
}

// 4 crystal-clear, plain-language boosters per mode — zero confusing jargon
export const PROMPT_BOOSTERS: PromptBooster[] = [
  // Text / Design / Coding / Marketing / Community (4 plain-English boosters)
  {
    id: "step-by-step",
    labelEn: "Think step-by-step",
    labelTr: "Adım adım düşün",
    descEn: "Forces logical reasoning before giving the final answer.",
    descTr: "Sonucu vermeden önce mantıksal analiz yaptırır.",
    categories: ["chat", "design", "coding", "marketing", "community"],
    directive:
      "Reason step-by-step before producing the final output: state every assumption, verify logic, and never skip intermediate reasoning.",
  },
  {
    id: "no-fluff",
    labelEn: "No AI fluff",
    labelTr: "Klişesiz & net",
    descEn: "Bans filler intros, buzzwords, and vague filler sentences.",
    descTr: "Gereksiz girişleri ve yapay zeka klişelerini yasaklar.",
    categories: ["chat", "design", "coding", "marketing", "community"],
    directive:
      "Zero filler: omit introductory remarks, ban clichés ('delve', 'game-changer', 'unlock', 'seamless'), and make every sentence concrete and actionable.",
  },
  {
    id: "stress-test",
    labelEn: "Challenge weak points",
    labelTr: "Zayıf noktaları bul",
    descEn: "Finds blind spots, edge cases, and hidden risks.",
    descTr: "Kör noktaları, kenar durumlarını ve gizli riskleri ortaya çıkarır.",
    categories: ["chat", "design", "coding", "marketing", "community"],
    directive:
      "Actively stress-test your output: list the top 2 edge cases, blind spots, or failure modes and explain how to mitigate each.",
  },
  {
    id: "real-examples",
    labelEn: "Include real examples",
    labelTr: "Somut örnek ekle",
    descEn: "Requires concrete, practical examples instead of theory.",
    descTr: "Teori yerine doğrudan uygulanabilir somut örnekler ister.",
    categories: ["chat", "design", "coding", "marketing", "community"],
    directive:
      "Back every key recommendation with a concrete, realistic example or clear before/after comparison—never leave guidance abstract.",
  },

  // Image Generation (4 plain-English visual quality boosters)
  {
    id: "img-cinema-lens",
    labelEn: "Real camera optics",
    labelTr: "Gerçek kamera optiği",
    descEn: "Adds 35mm lens depth, natural bokeh, and subtle film grain.",
    descTr: "35mm lens derinliği, doğal bokeh ve ince film greni ekler.",
    categories: ["image"],
    directive:
      "shot on 35mm cinema lens at f/2.0, natural shallow depth of field, authentic optical bokeh, fine subtle film grain",
  },
  {
    id: "img-sculpted-light",
    labelEn: "Dramatic studio light",
    labelTr: "Dramatik stüdyo ışığı",
    descEn: "Creates crisp rim highlights and realistic shadow depth.",
    descTr: "Keskin kenar ışıkları ve gerçekçi gölge derinliği oluşturur.",
    categories: ["image"],
    directive:
      "motivated directional lighting, sculpted shadow depth, crisp rim highlight, natural light falloff",
  },
  {
    id: "img-clean-space",
    labelEn: "Calm negative space",
    labelTr: "Ferah kompozisyon",
    descEn: "Keeps the frame uncluttered with balanced breathing room.",
    descTr: "Kadrajı kalabalıktan arındırır, dengeli boşluk bırakır.",
    categories: ["image"],
    directive:
      "balanced minimalist composition, generous negative space, tactile natural material textures, restrained color harmony",
  },
  {
    id: "img-no-plastic",
    labelEn: "No fake AI gloss",
    labelTr: "Yapay AI parlaklığı yok",
    descEn: "Removes plastic CGI shine and oversaturated neon colors.",
    descTr: "Plastik CGI parlaklığını ve aşırı doygun renkleri engeller.",
    categories: ["image"],
    directive:
      "raw unretouched photographic realism, zero synthetic plastic sheen, zero oversaturated HDR, authentic micro-imperfections",
  },
];

export function getBoostersForCategory(category: CategoryId): PromptBooster[] {
  return PROMPT_BOOSTERS.filter(
    (b) => b.categories === "all" || b.categories.includes(category)
  );
}
