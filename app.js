// StorySpark AI — rule-based creative engine (v1, no API key, works offline)
// Honest design: curated templates + the user's own hero/goal words. LLM API = next step.

const $ = id => document.getElementById(id);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const pickN = (arr, n) => [...arr].sort(() => Math.random() - .5).slice(0, n);

// Very small hero/goal extractor: keeps it simple and predictable for a demo.
function parseIdea(raw) {
  const idea = raw.trim();
  // Try patterns like "ek chhota haathi jo udna chahta hai" / "a little elephant who wants to fly"
  let hero = idea, goal = "";
  const m = idea.match(/^(.*?)\s+(?:jo|who|that)\s+(.+)$/i);
  if (m) { hero = m[1]; goal = m[2]; }
  const clean = s => s.replace(/^(ek|aik|a|an|the)\s+/i, "").trim();
  hero = clean(hero) || "chhota dost";
  const heroTitle = hero.charAt(0).toUpperCase() + hero.slice(1);
  return { idea, hero, heroTitle, goal: goal || "apna sapna poora karna" };
}

const THEMES = {
  moral:      { label: "Moral", lesson: "Sachai aur mehnat hamesha jeetti hai", twist: "Ek purani galti samajh aati hai aur hero sahi raasta chun'ta hai" },
  adventure:  { label: "Adventure", lesson: "Himmat rakho, dost saath hon to har mushkil asaan hai", twist: "Ek chhupa hua naya raasta / dost achanak madad ko aata hai" },
  funny:      { label: "Funny", lesson: "Galtiyon par hansna aur phir seekhna sab se mazaydaar hai", twist: "Sab kuch ulta-pulta ho jata hai — bohat hansi aati hai" },
  friendship: { label: "Friendship", lesson: "Asli dost mushkil waqt mein pehchana jata hai", twist: "Dost apni sab se pyari cheez hero ke liye de deta hai" }
};

function generate() {
  const raw = $("idea").value;
  if (!raw.trim()) { $("error").hidden = false; return; }
  $("error").hidden = true;
  const { idea, hero, heroTitle, goal } = parseIdea(raw);
  const age = $("age").value, t = THEMES[$("theme").value];

  const titles = pickN([
    `${heroTitle} Ka Bara Sapna! | Kids Story`,
    `Kya ${heroTitle} Kar Payega? ${goal.charAt(0).toUpperCase()+goal.slice(1)}!`,
    `${heroTitle} Ki Hairan Kar Dene Wali Kahani`,
    `The Day ${heroTitle} Tried Something New!`,
    `${heroTitle} Aur Ek Bara Adventure!`
  ], 3);

  const hook = pick([
    `Ruko! Pehle 5 second mein ${hero} ek aisi cheez karne wala hai jo kisi ne sochi bhi nahi thi...`,
    `Aaj ${hero} ne faisla kar liya — ${goal}! Lekin raaste mein ek bari mushkil khari hai...`,
    `Sab kehte thay ye nahi ho sakta... lekin ${hero} haar manne walon mein se nahi!`
  ]);

  const scenes = [
    `Scene 1 — Shuruaat: ${heroTitle} ka taaruf. Us ka ek hi sapna hai: ${goal}.`,
    `Scene 2 — Mushkil: Pehli koshish mein nakami / koi rukawat aa jati hai.`,
    `Scene 3 — Koshish phir se: ${heroTitle} ek naya tareeqa sochta hai, dost se madad leta hai.`,
    `Scene 4 — Twist: ${t.twist}.`,
    `Scene 5 — Khush Khatma: Sapna poora hota hai. Sabak: ${t.lesson}.`
  ];

  const thumb = pick([`${heroTitle.split(" ").pop().toUpperCase()} KA SAPNA!`, "KYA YE HO PAYEGA?!", "WOW! DEKHO KYA HUA!"]);
  const tags = ["kids story", "moral story for kids", "bachon ki kahani", "hindi urdu story", "kids cartoon", `${hero} story`, "bedtime story", "taleora"];
  const description = `${titles[0]}\n\n${hook}\n\nIs pyari si kahani mein dekho ${hero} ka safar — umar ${age} ke bachon ke liye, theme: ${t.label}.\nSabak: ${t.lesson}\n\n#KidsStory #MoralStory #BachonKiKahani`;

  const packText =
`STORYSPARK PACK
Idea: ${idea}
Titles:\n- ${titles.join("\n- ")}\nHook: ${hook}\nScenes:\n${scenes.join("\n")}\nThumbnail: ${thumb}\nDescription:\n${description}\nTags: ${tags.join(", ")}`;

  $("pack").innerHTML = `<div class="pack">
    <h3>📌 Titles</h3><ul>${titles.map(x=>`<li>${x}</li>`).join("")}</ul>
    <h3>🎯 First 5-Second Hook</h3><p>${hook}</p>
    <h3>🎬 5 Scenes</h3><ol>${scenes.map(x=>`<li>${x.replace(/^Scene \d+ — /,"")}</li>`).join("")}</ol>
    <h3>🖼️ Thumbnail Text</h3><p><span class="thumb">${thumb}</span></p>
    <h3>📝 Description + Tags</h3><pre>${description}\n\nTags: ${tags.join(", ")}</pre></div>`;
  $("pack").dataset.text = packText;
  $("result").hidden = false; $("copied").hidden = true;
  $("result").scrollIntoView({ behavior: "smooth" });
}

$("generate").addEventListener("click", generate);
$("again").addEventListener("click", generate);
$("copy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText($("pack").dataset.text || ""); $("copied").hidden = false; }
  catch { alert("Copy nahi hua — pack ko select karke manually copy kar lein."); }
});
$("idea").addEventListener("keydown", e => { if (e.key === "Enter") generate(); });
