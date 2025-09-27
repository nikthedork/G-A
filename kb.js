function answerFromRules(q) {
  q = q.toLowerCase();
  if (q.includes("fortnite")) return "Fortnite tip: Always carry mobility + shields; play cover-to-cover in Zero Build.";
  if (q.includes("minecraft")) return "Minecraft early: Day 1 shelter, tools, food; rush iron, shield first, then armor.";
  if (q.includes("gta")) return "GTA Online money: Agency contracts, Payphone hits, Cayo Perico heist, Nightclub passive income.";
  if (q.includes("valorant")) return "Valorant tip: Crosshair at head level; counter-strafe; use utility before peeking.";
  if (q.includes("lol") || q.includes("league")) return "League of Legends: Manage waves, ward at 2:30, play around cooldowns and jungle pathing.";
  return null;
}
