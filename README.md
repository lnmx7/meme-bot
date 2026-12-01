# Meme Bot — Random Memes with a Refresh Button

> A Discord meme bot: /meme fetches a random meme from 7 categories (general, programmer humor, wholesome and more) through the free meme-api.com, with a «ميم ثاني» button that swaps the image in the same message. NSFW content is skipped unless the channel is Age-Restricted, and there is a 3-second cooldown. No keys or extra setup needed.

[🌐 Live page / صفحة المشروع](https://ahmadds.qzz.io/w/meme-bot) · [⬇️ Download / تحميل](https://ahmadds.qzz.io/files/meme_bot.zip)

**Version:** 1.0.0  
**Language:** JavaScript  
`Discord` `Bot` `JavaScript` `Node.js` `discord.js` `Slash Commands` `Buttons` `Memes` `Fun` `Entertainment`

## 🚀 Setup
1. Download the project and extract it, then install Node.js (18 or newer) on your PC, or make sure it's on your hosting
2. Create a bot in the Discord Developer Portal and copy its token (no special intents needed)
3. Invite it to your server with the `bot` and `applications.commands` scopes plus View Channel, Send Messages and Embed Links
4. Copy `.env.example` to `.env` and put the token in `DISCORD_TOKEN`
5. Open a terminal in the project folder, then install the packages with the {{Install packages command}}
6. Start it with the {{Run command}}
7. Commands: `/meme` with an optional category, and the «ميم ثاني» button under the meme to swap it
8. Note: memes come from Reddit, and NSFW content only appears in Age-Restricted channels

```bash
# Install packages command
npm install
# Run command
node index.js
```

## 🚀 طريقة التشغيل
1. نزّل المشروع وفك الضغط عنه، وثبّت Node.js (الإصدار 18 أو أحدث) على جهازك أو تأكد إنه مثبت على الاستضافة
2. أنشئ بوتًا من Discord Developer Portal وانسخ التوكن (ما يحتاج Intents خاصة)
3. ادعُ البوت للسيرفر بصلاحيتي `bot` و`applications.commands` مع صلاحيات View Channel وSend Messages وEmbed Links
4. انسخ ملف `.env.example` إلى `.env` وضع التوكن في `DISCORD_TOKEN`
5. افتح الـ cmd داخل مجلد المشروع، ثم نزّل الحزم عن طريق {{أمر تثبيت الحزم}}
6. شغّل المشروع عن طريق {{أمر التشغيل}}
7. الأوامر: `/meme` مع اختيار القسم (اختياري)، وزر «ميم ثاني» تحت الميم لتغييره
8. ملاحظة: الميمز من ريديت، والمحتوى الحساس ما يظهر إلا بالرومات المفعّل فيها Age-Restricted

## 📝 بالعربي

**بوت ميمز**

بوت ديسكورد ميمز: أمر /meme يجيب ميم عشوائي من 7 أقسام (ميمز عامة، مبرمجين، لطيفة وغيرها) عبر meme-api.com المجاني، ومعه زر «ميم ثاني» يغيّر الصورة في نفس الرسالة. يتجاهل المحتوى الحساس (NSFW) إلا في الرومات المفعّل فيها Age-Restricted، وفيه كولداون 3 ثواني. ما يحتاج أي مفتاح أو إعداد إضافي.

---
Made with ❤️ — more projects at https://ahmadds.qzz.io

📦 [All versions / كل الإصدارات](https://github.com/lnmx7/meme-bot/releases)
