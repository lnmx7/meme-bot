"use strict";
/* بوت ميمز — discord.js v14
   /meme [القسم] يجيب ميم عشوائي من ريديت عبر meme-api.com (مجاني وبدون مفتاح) مع زر «ميم ثاني».
   المحتوى الحساس (NSFW) ما يظهر إلا بالرومات المفعّل فيها Age-Restricted. */
const fs = require("fs"), path = require("path");
try { for (const l of fs.readFileSync(path.join(__dirname, ".env"), "utf8").split(/\r?\n/)) { const m = l.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*?)\s*$/); if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, ""); } } catch {}
const { Client, GatewayIntentBits, Events, SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags } = require("discord.js");

const TOKEN = process.env.DISCORD_TOKEN;
if (!TOKEN) { console.error("ضع DISCORD_TOKEN في ملف .env (انسخ .env.example إلى .env)"); process.exit(1); }

const SUBS = { memes: "😂 ميمز عامة", dankmemes: "🔥 Dank Memes", ProgrammerHumor: "💻 مبرمجين", wholesomememes: "🥰 ميمز لطيفة", me_irl: "🙃 me_irl", AdviceAnimals: "🦆 Advice Animals", funny: "🤣 مضحك" };
const OK_HOST = /^https:\/\/(i\.redd\.it|i\.imgur\.com|preview\.redd\.it)\//;

async function getMeme(sub, nsfwOK) {
  for (let k = 0; k < 4; k++) { /* نجرّب أكثر من مرة إذا طلع ميم غير مناسب */
    const r = await fetch(`https://meme-api.com/gimme/${encodeURIComponent(sub)}`, { signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error("خدمة الميمز ما ردّت (" + r.status + ")");
    const j = await r.json().catch(() => null);
    if (!j || !j.url) continue;
    if ((j.nsfw && !nsfwOK) || j.spoiler || !OK_HOST.test(j.url)) continue;
    return j;
  }
  return null;
}

const payload = (m, sub) => ({
  embeds: [new EmbedBuilder().setColor(0xf97316).setTitle(String(m.title || "ميم").slice(0, 250)).setURL(String(m.postLink || "https://reddit.com")).setImage(m.url).setFooter({ text: `r/${m.subreddit || sub} · 👍 ${m.ups ?? 0}` })],
  components: [new ActionRowBuilder().addComponents(new ButtonBuilder().setCustomId("meme:" + sub).setLabel("ميم ثاني").setEmoji("🔄").setStyle(ButtonStyle.Primary))],
});

const cool = new Map();
const wait = id => { const n = Date.now(), t = cool.get(id) || 0; if (n - t < 3000) return Math.ceil((3000 - (n - t)) / 1000); cool.set(id, n); if (cool.size > 500) for (const [k, v] of cool) if (n - v > 3000) cool.delete(k); return 0; };

const cmd = new SlashCommandBuilder().setName("meme").setDescription("ميم عشوائي")
  .addStringOption(o => o.setName("category").setDescription("القسم (الافتراضي: ميمز عامة)").addChoices(...Object.entries(SUBS).map(([v, n]) => ({ name: n, value: v }))));

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
const eph = content => ({ content, flags: MessageFlags.Ephemeral });

client.on(Events.InteractionCreate, async i => {
  try {
    const isCmd = i.isChatInputCommand() && i.commandName === "meme", isBtn = i.isButton() && i.customId.startsWith("meme:");
    if (!isCmd && !isBtn) return;
    const sub = isCmd ? (i.options.getString("category") || "memes") : i.customId.slice(5);
    if (!Object.hasOwn(SUBS, sub)) return;
    const w = wait(i.user.id); if (w) return i.reply(eph(`⏳ انتظر ${w} ثواني`));
    const nsfwOK = i.channel && "nsfw" in i.channel ? i.channel.nsfw === true : false;
    if (isBtn) await i.deferUpdate(); else await i.deferReply();
    let m;
    try { m = await getMeme(sub, nsfwOK); } catch (e) { return isBtn ? i.followUp(eph("❌ " + (e.name === "TimeoutError" ? "انتهت مهلة الخدمة" : e.message))) : i.editReply("❌ " + (e.name === "TimeoutError" ? "انتهت مهلة الخدمة، جرّب مرة ثانية" : e.message)); }
    if (!m) return isBtn ? i.followUp(eph("😕 ما لقيت ميم مناسب، جرّب مرة ثانية")) : i.editReply("😕 ما لقيت ميم مناسب، جرّب مرة ثانية");
    return i.editReply(payload(m, sub));
  } catch (e) {
    console.error(e);
    const m = eph("❌ صار خطأ، جرّب مرة ثانية");
    (i.deferred || i.replied ? i.followUp(m) : i.reply(m)).catch(() => {});
  }
});

client.once(Events.ClientReady, async c => {
  await c.application.commands.set([cmd.toJSON()]);
  console.log(`✅ ${c.user.tag} شغّال`);
});
process.on("unhandledRejection", e => console.error("unhandled:", e && e.message));
client.login(TOKEN);
