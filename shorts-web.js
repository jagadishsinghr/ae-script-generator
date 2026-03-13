const PROMPT_TEMPLATE = `Act as a viral YouTube Shorts storyteller for the channel “PositiveSoch24x7.”

Your task is to transform a life lesson into a short emotional story designed for 20–25 seconds and high retention.

The story must feel personal, relatable, and emotionally impactful for Indian viewers.

Structure:

Hook (0–3s)
Setup (3–8s)
Story Conflict (8–15s)
Realization (15–20s)
Life Lesson + Loop (20–25s)

Rules:
1. The hook must introduce a surprising or emotional situation.
2. The story must feel realistic and relatable.
3. Use very short spoken sentences.
4. Avoid long explanations.
5. Create emotional tension in the middle.
6. The realization should feel powerful and memorable.
7. The ending should smoothly loop back to the hook.
8. Include emotional tone tags like:
[curious], [serious], [emotional], [reflective], [inspiring]

Emotional arc:
Curiosity → Conflict → Realization → Wisdom

Topic:
{{topic}}`;

const byId = (id) => document.getElementById(id);
const CODE_NOISE = ["function", "const", "var ", "=>", "http", "www", "<", ">", "{", "}", "template", "workflow", "automation", "script"];

function wordCount(text) {
  return (text.match(/\b[\w']+\b/g) || []).length;
}

function compactText(text, maxWords) {
  const words = text.split(/\s+/).filter(Boolean);
  return words.slice(0, maxWords).join(" ").trim();
}

function cleanCandidate(line) {
  return line
    .replace(/[`#*_~|]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function readFiles(files) {
  if (!files || files.length === 0) return "";

  const chunks = [];
  for (const file of [...files]) {
    const text = await file.text();
    if (text && text.trim()) chunks.push(`[${file.name}] ${text.trim()}`);
  }
  return chunks.join("\n").slice(0, 12000);
}

function extractInsight(sourceText, topic) {
  if (!sourceText) return "Maine socha tha sab control mein hai, par main galat tha";

  const words = (topic.match(/[A-Za-z']+/g) || []).map((x) => x.toLowerCase()).filter((x) => x.length > 2);
  const rawLines = sourceText.split(/[.!?]\s+|\n+/);

  let bestLine = "Maine socha tha sab control mein hai, par main galat tha";
  let bestScore = -1;

  for (const raw of rawLines) {
    const line = cleanCandidate(raw);
    if (line.length < 25 || line.length > 120) continue;
    if (CODE_NOISE.some((token) => line.toLowerCase().includes(token))) continue;

    let score = 0;
    for (const w of words) {
      if (line.toLowerCase().includes(w)) score += 2;
    }
    if (/(mother|father|parents|family|friend|money|mistake|regret|time|life|care)/i.test(line)) score += 1;

    if (score > bestScore) {
      bestScore = score;
      bestLine = line;
    }
  }

  return compactText(bestLine, 14);
}

function generateScript(topic, sourceText) {
  const cleanedTopic = compactText(topic, 9);
  const shortTopic = compactText(topic, 3);
  let insight = extractInsight(sourceText, cleanedTopic);
  if (!/\b(mother|father|parents|family|friend|life|care|regret|time)\b/i.test(insight)) {
    insight = "Waqt nikal jaata hai, par pachtawa reh jaata hai";
  }

  const script = {
    hook: "[curious] Phone baji. Mummy ro rahi thi.",
    setup: `[serious] Main ${shortTopic.toLowerCase()} ko kal pe rakhta raha.`,
    conflict: `[emotional] Ghar pahucha toh sab chup. Ek line yaad aayi: ${insight}.`,
    realization: "[reflective] Tab samjha. Busy hona jeet nahi. Apne khona haar hai.",
    lessonLoop: `[inspiring] Seekh: ${shortTopic} aaj karo. Call karo... warna phone phir saans rok dega.`,
  };

  const totalWords = Object.values(script).reduce((acc, line) => acc + wordCount(line), 0);
  return { ...script, estimatedSeconds: Math.round((totalWords / 2.5) * 10) / 10 };
}

function renderScript(script) {
  const out = byId("scriptOutput");
  out.innerHTML = "";
  const sections = [
    ["Hook (0–3s)", script.hook],
    ["Setup (3–8s)", script.setup],
    ["Story Conflict (8–15s)", script.conflict],
    ["Realization (15–20s)", script.realization],
    ["Life Lesson + Loop (20–25s)", script.lessonLoop],
    ["Estimated Duration", `~${script.estimatedSeconds}s narration`],
  ];

  for (const [title, text] of sections) {
    const el = document.createElement("div");
    el.className = "script-line";
    el.textContent = `${title}: ${text}`;
    out.appendChild(el);
  }
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const area = document.createElement("textarea");
  area.value = text;
  document.body.appendChild(area);
  area.select();
  document.execCommand("copy");
  area.remove();
}

let latestPayload = null;

byId("generateBtn").addEventListener("click", async () => {
  const topic = byId("topic").value.trim();
  if (!topic) {
    alert("Please enter a life lesson topic.");
    return;
  }

  const generateBtn = byId("generateBtn");
  generateBtn.disabled = true;
  generateBtn.textContent = "Generating...";

  try {
    const sourceText = await readFiles(byId("sourceFiles").files);
    const prompt =
      PROMPT_TEMPLATE.replace("{{topic}}", topic) +
      (sourceText ? `\n\nUse these uploaded source notes for realism:\n${sourceText}` : "");
    byId("promptOutput").textContent = prompt;

    const script = generateScript(topic, sourceText);
    renderScript(script);
    latestPayload = { topic, prompt, script };
  } finally {
    generateBtn.disabled = false;
    generateBtn.textContent = "Generate Shorts Script";
  }
});

byId("copyBtn").addEventListener("click", async () => {
  if (!latestPayload) {
    alert("Generate a script first.");
    return;
  }
  const text = [
    `Hook: ${latestPayload.script.hook}`,
    `Setup: ${latestPayload.script.setup}`,
    `Conflict: ${latestPayload.script.conflict}`,
    `Realization: ${latestPayload.script.realization}`,
    `Lesson+Loop: ${latestPayload.script.lessonLoop}`,
    `Estimated: ${latestPayload.script.estimatedSeconds}s`,
  ].join("\n");
  await copyText(text);
  alert("Script copied.");
});

byId("downloadBtn").addEventListener("click", () => {
  if (!latestPayload) {
    alert("Generate a script first.");
    return;
  }
  const blob = new Blob([JSON.stringify(latestPayload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "positive-soch-shorts-script.json";
  a.click();
  URL.revokeObjectURL(url);
});
