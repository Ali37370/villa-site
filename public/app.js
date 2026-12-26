{
"use strict";
/* ---------------- members (defaults; the dashboard can change bios and photos) ---------------- */
const M = [
  { id:"osamah", slug:"osamah", hd:"OSAMAH", f:395212, pic:"/img/osamah-p.jpg", full:"/img/osamah-full.jpg", since:"2024-04", cats:["Just Chatting","IRL","Call of Duty"],
    ar:"أسامة فايز عسيري", en:"Osama Fayez Asiri", s_ar:"أسامة فايز", s_en:"Osama Fayez",
    bio_ar:"ستريمر ويوتيوبر سعودي وأحد مؤسسي قروب الفلة. كان ستريمر ويوتيوبر في فريق POWR قبل أن يغادره، وكان فاوندر في Mystery Town.",
    bio_en:"Saudi streamer, YouTuber and one of the founders of the Villa group. He was a streamer and YouTuber with team POWR before moving on, and was a founder at Mystery Town.",
    lb_ar:"أسامة فايز عسيري ستريمر ويوتيوبر سعودي، والاسم اللي اجتمع حوله القروب من أيام الشقة إلى الفلة. قناته على تويتش من أكبر القنوات العربية، وقناته على يوتيوب تجاوزت 100 ألف مشترك، واليوم يبث على كيك.\n\nكان ستريمر ويوتيوبر في فريق POWR قبل أن يغادره، وكان فاوندر في Mystery Town.\n\nبثوثه سلسلة يومية مرقّمة تجمع السوالف والألعاب والجولات في الرياض وخارجها، مع فقرات يشاركه فيها الشباب مثل فقرة الطبخ مع خالد وتركي، وضيوف من خارج القروب بين فترة وثانية.",
    lb_en:"Osama Fayez Asiri is a Saudi streamer and YouTuber, and the name the group has gathered around from the Apartment days to the Villa. His Twitch channel is one of the biggest in Arabic, his YouTube channel is past 100K subscribers, and today he streams on Kick.\n\nHe was a streamer and YouTuber with team POWR before moving on, and was a founder at Mystery Town.\n\nHis streams run as a numbered daily series of chat, games and outings in Riyadh and beyond, with segments the guys join in on, like the cooking segment with Khalid and Turki, and guests from outside the group now and then.",
    soc:[["kick","osamah"],["ig","iprx"],["sc","shxwm"],["x","iOSAMAA6"],["tt","osamahf"],["yt","iosamaa6"]] },
  { id:"khalid", slug:"iikhd7", hd:"iiKhd7", f:42470, pic:"/img/khalid-p.jpg", full:"/img/khalid-full.jpg", since:"2023-09", cats:["Just Chatting","Roblox","GTA V"],
    ar:"خالد بن فهد الحربي", en:"Khalid bin Fahad Al-Harbi", s_ar:"خالد", s_en:"Khalid",
    bio_ar:"ستريمر سعودي على كيك ومن أبرز وجوه قروب الشقة ثم الفلة، معروف بمقالبه ومواقفه مع أسامة فايز.",
    bio_en:"Saudi Kick streamer and one of the best-known faces of the Apartment and then the Villa, known for his pranks and moments with Osama Fayez.",
    lb_ar:"خالد بن فهد الحربي، المعروف بـ iiKhd7، ستريمر سعودي يبث على كيك، وصار من أكثر الوجوه حضورًا في قروب الشقة ثم قروب الفلة.\n\nعلى تيك توك ينزل مقاطع من يومياته مع أسامة فايز، ومنها مقالب انتشرت وحصدت عشرات الآلاف من الإعجابات، وجمهوره يقص من بثوثه ومن سناباته مع الشباب.\n\nيبث سوالف وألعاب، ويشارك أسامة في فقراته مثل فقرة الطبخ، ويطلع مع تركي في كثير من المواقف اللي يتداولها المتابعين.",
    lb_en:"Khalid bin Fahad Al-Harbi, known as iiKhd7, is a Saudi streamer on Kick and one of the most present faces in the Apartment group and then the Villa.\n\nOn TikTok he posts moments from his days with Osama Fayez, including pranks that spread and drew tens of thousands of likes, and fans clip his streams and his Snapchat moments with the guys.\n\nHe streams chat and games, joins Osama's segments like the cooking segment, and pairs up with Turki in many of the moments followers share.",
    soc:[["kick","iikhd7"],["x","iiKhd7"],["ig","iikhd7"],["tt","iikhd00"]] },
  { id:"turki", slug:"turkikhalil", hd:"TurkiKhalil", f:11977, pic:"/img/turki-p.jpg", full:"/img/turki-full.jpg", since:"2026-02", cats:["Just Chatting","Call of Duty"],
    ar:"تركي خليل الحربي", en:"Turki Khalil Al-Harbi", s_ar:"تركي خليل", s_en:"Turki Khalil",
    bio_ar:"ستريمر على كيك ومن شباب قروب الشقة اللي انتقلوا للفلة، برز من خلال ظهوره في بثوث أسامة فايز.",
    bio_en:"Kick streamer and one of the Apartment guys who moved to the Villa, who stood out through his appearances on Osama Fayez's streams.",
    lb_ar:"تركي خليل ستريمر يبث على كيك باسم TurkiKhalil، وواحد من شباب قروب الشقة اللي انتقلوا للفلة.\n\nبرز من خلال ظهوره في بثوث أسامة فايز وفقراته، مثل فقرة الطبخ مع خالد، ومن مقاطع السناب اللي يتداولها المتابعين له مع خالد.\n\nقناته على كيك تكبر من بث لبث، ويقدم فيها سوالف وألعاب.",
    lb_en:"Turki Khalil streams on Kick as TurkiKhalil and is one of the Apartment group who moved to the Villa.\n\nHe stood out through his appearances in Osama Fayez's streams and segments, like the cooking segment with Khalid, and through the Snapchat clips with Khalid that followers pass around.\n\nHis Kick channel grows stream by stream, with chat and games.",
    soc:[["kick","turkikhalil"],["ig","_trti02"],["tt","trki002"],["x","itrki5"],["sc","t-rr3"]] },
  { id:"osama3tq", slug:"osama3tq", hd:"OSAMA3TQ", f:13316, pic:"/img/osama3tq-p.jpg", full:"/img/osama3tq-full.jpg", since:"2025-12", cats:["Just Chatting","Roblox","Scam With Your Friends"],
    ar:"أسامة نايف العتقي", en:"Osama Naif Al-Etqi", s_ar:"أسامة العتقي", s_en:"Osama Al-Etqi",
    bio_ar:"ستريمر سعودي على كيك وعضو في قروب الشقة ثم الفلة، يرافق أسامة وخالد في البثوث والجولات.",
    bio_en:"Saudi Kick streamer and member of the Apartment and then the Villa, who joins Osama and Khalid on streams and outings.",
    lb_ar:"أسامة نايف العتقي، المعروف بـ 3TQ، ستريمر سعودي يبث على كيك، وعضو في قروب الشقة ثم قروب الفلة.\n\nيطلع مع أسامة فايز وخالد في البثوث والجولات، ومنها رحلة الشباب إلى الباحة اللي انتشرت مقاطعها، وفي مقاطع القروب الجماعية على تيك توك.\n\nيقدم في قناته سوالف وألعاب جماعية مثل Roblox وScam With Your Friends.",
    lb_en:"Osama Naif Al-Etqi, known as 3TQ, is a Saudi streamer on Kick and a member of the Apartment group and then the Villa.\n\nHe appears with Osama Fayez and Khalid in streams and outings, including the trip to Al-Baha whose clips spread, and in the group's clips on TikTok.\n\nOn his channel he does chat and group games like Roblox and Scam With Your Friends.",
    soc:[["kick","osama3tq"],["tt","osama3tq"],["ig","osama3tq"],["sc","oo2_1"],["x","Osama3TQ"]] },
  { id:"saad", slug:"itssaad1", hd:"itsSaad1", f:10534, pic:"/img/saad-p.jpg", full:"/img/saad-full.jpg", since:"2026-02", cats:["Just Chatting","Mimic Party"],
    ar:"سعد العسيري", en:"Saad Al-Asiri", s_ar:"سعد", s_en:"Saad",
    bio_ar:"ستريمر وصانع محتوى سعودي بروح عفوية ومرحة، يحوّل المواقف اليومية إلى لحظات ضحك، وجزء من أجواء قروب الفلة.",
    bio_en:"Saudi streamer and content creator with a spontaneous, fun spirit who turns everyday moments into laughs, and part of the Villa group vibe.",
    lb_ar:"يُعد سعد العسيري أحد صناع المحتوى والستريمرز السعوديين الذين استطاعوا لفت الأنظار بحضورهم المميز وشخصيتهم العفوية وروحهم المرحة. يتميز سعد بأسلوبه البسيط والقريب من الجمهور، وقدرته على تحويل المواقف اليومية العادية إلى لحظات مليئة بالضحك والمتعة.\n\nوكان لأسامة فايز عسيري دور في بداية رحلة سعد نحو الشهرة والظهور، حيث ساهم وجوده معه في تسليط الضوء عليه وتعريف شريحة أكبر من الجمهور بشخصيته ومحتواه، لتبدأ بعدها ملامح حضوره بالوضوح في ساحة صناعة المحتوى والترفيه الرقمي.\n\nيقدم سعد محتوى متنوعًا عبر البثوث المباشرة ومنصات التواصل الاجتماعي، يجمع فيه بين التفاعل مع المتابعين، والتحديات، والألعاب الجماعية، والمواقف العفوية التي تمنح جمهوره تجربة ترفيهية مختلفة.\n\nويُعتبر سعد جزءًا من أجواء قروب الفلة، حيث تجمعه بأصدقائه لحظات ومواقف صنعت الكثير من الذكريات والضحكات لدى المتابعين. ويتميز حضوره بروحه التفاعلية وقدرته على إضافة الحماس والمتعة إلى الجلسات والتحديات الجماعية.\n\nما يميز سعد ليس مجرد المحتوى الذي يقدمه، بل شخصيته العفوية وتعامله القريب من جمهوره، وهو ما جعله يحظى بمحبة المتابعين ويكون جزءًا من مجتمع ترفيهي يجمعه الشغف والضحك واللحظات الجميلة.\n\nسعد العسيري.. حضور عفوي، روح مرحة، وذكريات تصنع الفلة.",
    lb_en:"Saad Al-Asiri is one of the Saudi streamers and content creators who caught people's attention with his presence, his spontaneous personality and his fun spirit. His style is simple and close to the audience, and he turns ordinary everyday moments into ones full of laughs.\n\nOsama Fayez Asiri played a part at the start of Saad's rise: being alongside him put Saad in the spotlight and introduced a wider audience to his personality and content.\n\nSaad makes varied content across live streams and social media, mixing chat with his followers, challenges, group games and spontaneous moments.\n\nHe is part of the Villa group vibe, sharing moments with his friends that gave followers plenty of memories and laughs, and he brings energy to the group sessions and challenges.\n\nSaad Al-Asiri: a natural presence, a fun spirit, and memories that make the Villa.",
    soc:[["kick","itssaad1"],["ig","imsaad.1"],["tt","iisaad1"],["x","imSAAD66"]] },
];
const BASE_DATE = "2026-12-08";
const P = { kick:["Kick","#2f9e12","K",h=>"https://kick.com/"+h], ig:["Instagram","#c13584","IG",h=>"https://www.instagram.com/"+h],
  x:["X","#333","X",h=>"https://x.com/"+h], tt:["TikTok","#111","TT",h=>"https://www.tiktok.com/@"+h],
  sc:["Snapchat","#c9b800","SC",h=>"https://www.snapchat.com/add/"+h], yt:["YouTube","#d00","YT",h=>"https://www.youtube.com/@"+h] };
const PN = { kick:"كيك", ig:"إنستقرام", x:"X", tt:"تيك توك", sc:"سناب شات", yt:"يوتيوب" };

/* ---------------- words ---------------- */
const T = {
 ar:{ room:"غرفة", lvl0:"الدور الأرضي", lvl1:"الدور الأول", lvl2:"السطح", villaCap:"الواجهة الأمامية", dH:"تحدي الفلة اليومي", dP:"5 أسئلة كل يوم، نفسها للكل. تلعب مرة وحدة باليوم.", brand:"قروب الفلة", kicker:"خمسة ستريمرز في بيت واحد", meet:"تعرّف عليهم", footP:"خمسة ستريمرز، بيت واحد. من الشقة إلى الفلة.", nowPlaying:"يشتغل الحين: كليب من قناة", followersL:"متابع على كيك", sinceL:"على كيك من", enterVilla:"دخول الفلة", h1:"قروب <span>الفلة</span>", lead:"كانوا في شقة… والحين في فلة. خمسة ستريمرز، كل واحد بغرفته وبثه، وكلهم تحت سقف واحد.",
  total:"مجموع متابعين القروب على كيك", livenow:"لايف الحين", villa:"الفلة", hint:"اضغط على أي نافذة تفتح غرفة صاحبها", rnd:"دق الجرس… افتح لي غرفة عشوائية",
  membersH:"سكّان الفلة", race:"سباق المتابعين", clipsH:"كليبات الفلة", clipsP:"كل كليبات الفلة من كيك. اضغط وشغّل هنا.",
  schedH:"جدول البثوث", schedP:"بتوقيت السعودية", funH:"العب مع الفلة", voteH:"نجم الأسبوع", voteP:"صوت واحد كل أسبوع. مين أقوى واحد بالفلة هالأسبوع؟",
  quizH:"مين صاحب الكليب؟", quizP:"نشغّل لك كليب حقيقي من كيك، وانت خمّن من قناة مين. ارفع الصوت من الكليب.", next:"اللي بعده", saidH:"مين قالها؟", saidP:"جمل قالوها في البثوث. خمّن مين قالها.",
  aboutH:"مين قروب الفلة؟", aboutA:"قروب الفلة خمسة ستريمرز سعوديين على كيك: أسامة فايز وخالد الحربي وتركي خليل وأسامة العتقي وسعد. عرفهم الناس أول باسم «قروب الشقة»، أيام كانوا ساكنين مع بعض في شقة، ومنها طلعت البثوث والمقاطع اللي انتشرت تحت هاشتاق #قروب_الشقه.", aboutB:"محتواهم يومياتهم مع بعض: فقرات طبخ، مقالب، سوالف، ومشاكل البيت اليومية، وطلعات جماعية خارج الرياض مثل جولتهم في جدة التاريخية ورحلة الباحة. والمتابعين يقصّون لحظاتهم من البثوث والسنابات وينشرونها على تيك توك.", aboutC:"لما كبر القروب انتقلوا من الشقة إلى فلة في الرياض، وصار لكل واحد غرفته وبثه، وبدأ اسم «قروب الفلة» ينتشر مع المقاطع الجديدة.", galH:"من داخل الفلة", storyH:"من الشقة إلى الفلة", storyP:"متى فتح كل واحد قناته على كيك",
  s1h:"البداية: الشقة", s1p:"عاشوا مع بعض في شقة وحدة، ومنها بدأت البثوث المشتركة اللي عرفهم فيها الناس.",
  s2h:"النقلة", s2p:"كبر القروب وكبرت البثوث، فاستأجروا فلة في الرياض تكفي الكل.",
  s3h:"الحين: الفلة", s3p:"كل واحد له غرفته وبثه، والمحتوى المشترك صار أكبر من قبل.",
  partH:"الرعاة والمتجر", spCta:"تبي تكون راعي لقروب الفلة أو تسوي معهم إعلان؟", followH:"تابع الخمسة على كيك", followP:"لا تفوتك البثوث المشتركة من الفلة.",
  foot:"قروب الفلة © 2026", design:"تصميم",
  nav:[["news","الأخبار"],["members","الأعضاء"],["daily","تحدي اليوم"],["arena","الدوري"],["clips","الكليبات"],["schedule","الجدول"],["fun","العب"],["story","القصة"],["partners","الرعاة"]],
  all:"الكل", followers:"متابع", enter:"ادخل غرفته", follow:"تابع", top:"الأكثر متابعة", live:"لايف", watching:"يشاهدون",
  liveNowN:n=>n===1?"واحد لايف الحين":n+" لايف الحين", fnoteLive:"الأرقام مباشرة من كيك", fnoteStatic:"أرقام المتابعين من كيك بتاريخ 8 ديسمبر 2026",
  verified:"موثّق على كيك", noClips:"ما فيه كلبات للحين.", views:"مشاهدة", sortViews:"الأكثر مشاهدة", sortNew:"الأحدث", more:"عرض المزيد", clipCount:(n)=>`${n.toLocaleString("en-US")} كليب`,
  days:["السبت","الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة"], today:"اليوم", noStream:"ما فيه بث", schedEmpty:"الجدول ينضاف من لوحة التحكم.",
  voted:"صوّتت لـ", voteDone:"شكرًا! صوتك انحسب لهالأسبوع.", voteErr:"ما قدرنا نحسب صوتك، جرّب بعد شوي.", voteOff:"التصويت يشتغل لما ينرفع الموقع.", votes:"صوت",
  right:"صح!", wrong:"لا، هذا كليب ", score:(a,b)=>`نتيجتك ${a} من ${b}`,
  back:"→ رجوع للفلة", about:"عنه", accounts:"حساباته", neighbours:"جيرانه في الفلة", copy:"انسخ رابط صفحته", copied:"انتسخ الرابط ✓",
  followOn:n=>`تابع ${n} على كيك`, rank:"ترتيبه في القروب بعدد المتابعين", share:"من مجموع متابعين القروب", since:"على كيك من", kickF:"متابع على كيك",
  hisClips:"كليباته", hisSched:"مواعيد بثه", liveNowRoom:"لايف الحين", watchNow:"شاهد البث", noSponsors:"",
  months:["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"], clip:"كليب" },
 en:{ room:"ROOM", lvl0:"Ground floor", lvl1:"First floor", lvl2:"Roof", villaCap:"Front elevation", dH:"The Villa daily challenge", dP:"5 questions a day, the same for everyone. One try a day.", brand:"The Villa", kicker:"Five streamers, one house", meet:"Meet them", footP:"Five streamers, one house. From the apartment to the villa.", nowPlaying:"Now playing: a clip from", followersL:"followers on Kick", sinceL:"On Kick since", enterVilla:"Enter the villa", h1:"The <span>Villa</span>", lead:"They shared an apartment. Now they share a villa. Five streamers, each with his own room and stream, all under one roof.",
  total:"Group followers on Kick", livenow:"Live now", villa:"VILLA", hint:"Tap any window to open that member's room", rnd:"Ring the bell… open a random room",
  membersH:"The residents", race:"Follower race", clipsH:"Villa clips", clipsP:"Every villa clip from Kick. Tap to play right here.",
  schedH:"Stream schedule", schedP:"Saudi time", funH:"Play with the Villa", voteH:"Star of the week", voteP:"One vote per week. Who's the best in the villa this week?",
  quizH:"Whose clip is it?", quizP:"A real Kick clip plays here. Guess whose channel it's from. Unmute it from the player.", next:"Next", saidH:"Who said it?", saidP:"Lines from the streams. Guess who said it.",
  aboutH:"Who is the Villa group?", aboutA:"The Villa group is five Saudi streamers on Kick: Osama Fayez, Khalid Al-Harbi, Turki Khalil, Osama Al-Etqi and Saad. People first knew them as the Apartment group (قروب الشقة), from the days they lived together in one apartment, where the streams and clips that spread under #قروب_الشقه began.", aboutB:"Their content is their days together: cooking segments, pranks, chat, everyday house drama, and group trips outside Riyadh like their tour of historic Jeddah and the trip to Al-Baha. Fans clip their moments from streams and Snapchat and share them on TikTok.", aboutC:"As the group grew they moved from the apartment to a villa in Riyadh, where each has his own room and stream, and the name Villa group started spreading with the new clips.", galH:"Inside the villa", storyH:"From the apartment to the villa", storyP:"When each one opened his Kick channel",
  s1h:"The start: the apartment", s1p:"They lived together in one apartment, where the shared streams people know them for began.",
  s2h:"The move", s2p:"The group and the streams grew, so they rented a villa in Riyadh big enough for everyone.",
  s3h:"Now: the villa", s3p:"Everyone has his own room and stream, and the shared content is bigger than ever.",
  partH:"Sponsors & store", spCta:"Want to sponsor the Villa group or run an ad with them?", followH:"Follow all five on Kick", followP:"Don't miss the shared streams from the villa.",
  foot:"The Villa © 2026", design:"Design",
  nav:[["news","News"],["members","Members"],["daily","Daily"],["arena","League"],["clips","Clips"],["schedule","Schedule"],["fun","Play"],["story","Story"],["partners","Sponsors"]],
  all:"All", followers:"followers", enter:"Enter his room", follow:"Follow", top:"Most followed", live:"LIVE", watching:"watching",
  liveNowN:n=>n+" live now", fnoteLive:"Live numbers from Kick", fnoteStatic:"Kick followers as of 8 Dec 2026",
  verified:"Verified on Kick", noClips:"No clips yet.", views:"views", sortViews:"Most viewed", sortNew:"Newest", more:"Show more", clipCount:(n)=>`${n.toLocaleString("en-US")} clips`,
  days:["Sat","Sun","Mon","Tue","Wed","Thu","Fri"], today:"Today", noStream:"No stream", schedEmpty:"The schedule is added from the dashboard.",
  voted:"You voted for ", voteDone:"Thanks! Your vote counts for this week.", voteErr:"Couldn't count your vote, try again soon.", voteOff:"Voting works once the site is live.", votes:"votes",
  right:"Correct!", wrong:"Nope, this is a clip from ", score:(a,b)=>`Score ${a} of ${b}`,
  back:"← Back to the villa", about:"About", accounts:"Accounts", neighbours:"His neighbours", copy:"Copy his page link", copied:"Link copied ✓",
  followOn:n=>`Follow ${n} on Kick`, rank:"Rank in the group by followers", share:"Of the group's followers", since:"On Kick since", kickF:"Kick followers",
  hisClips:"His clips", hisSched:"His stream times", liveNowRoom:"Live now", watchNow:"Watch the stream",
  months:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], clip:"Clip" }
};

/* ---------------- helpers ---------------- */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const fmt = (n) => Number(n || 0).toLocaleString("en-US");
const S = { lang:"ar", data:null, live:{}, liveOk:false, clips:{}, vote:null, cat:null, clipTab:null, clipSort:"views", clipN:12 };
try { const l = localStorage.getItem("villa_lang"); if (l === "en" || l === "ar") S.lang = l; } catch (e) {}
const t = (k) => T[S.lang][k];
const nm = (m) => m[S.lang];
const short = (m) => m["s_" + S.lang];
const bio = (m) => { const x = S.data && S.data.members && S.data.members[m.slug]; return (x && (S.lang === "en" ? x.bio_en : x.bio_ar)) || m["bio_" + S.lang]; };
const photo = (m) => { const x = S.data && S.data.members && S.data.members[m.slug]; return (x && x.photo) || m.pic || "/img/" + m.id + ".jpg"; };
const rbio = (m) => { const x = S.data && S.data.members && S.data.members[m.slug]; return (x && (S.lang === "en" ? x.bio_en : x.bio_ar)) || m["lb_" + S.lang] || m["bio_" + S.lang]; };
const logo = (m) => "/img/" + m.id + ".jpg";
const fol = (m) => { const l = S.live[m.slug]; return l && typeof l.followers === "number" ? l.followers : m.f; };
const isLive = (m) => !!(S.live[m.slug] && S.live[m.slug].live);
const mon = (s) => { const [y, mo] = s.split("-"); return t("months")[+mo - 1] + " " + y; };
const total = () => M.reduce((a, m) => a + fol(m), 0);
const toast = (msg) => { const el = $("toast"); el.textContent = msg; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 2200); };
const cleanTitle = (s) => { s = String(s || "").trim(); return !s || /https?:\/\/|\.[a-z]{2,}\//i.test(s) ? t("clip") : s; };
const kickUrl = (m) => "https://kick.com/" + m.slug;
async function getJSON(u, o) { const r = await fetch(u, o); if (!r.ok && r.status !== 409) throw new Error(r.status); return r.json(); }

/* ---------------- static text + language ---------------- */
function applyLang() {
  const L = S.lang; document.documentElement.lang = L; document.documentElement.dir = L === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-t]").forEach((el) => { const v = T[L][el.dataset.t]; if (typeof v !== "string") return; if (el.dataset.html) el.innerHTML = v; else el.textContent = v; });
  $("lang").textContent = L === "ar" ? "EN" : "عربي";
  $("links").innerHTML = t("nav").map(([id, l]) => `<li><a href="#${id}">${l}</a></li>`).join("");
  $("mnav").innerHTML = t("nav").map(([id, l]) => `<a href="#${id}">${l}</a>`).join("");
  document.title = t("brand");
  renderAll();
  window.dispatchEvent(new Event("villa:lang"));
}
$("lang").onclick = () => { S.lang = S.lang === "ar" ? "en" : "ar"; try { localStorage.setItem("villa_lang", S.lang); } catch (e) {} applyLang(); route(); };

/* ---------------- villa windows ---------------- */
const W = [[490,145],[650,145],[330,145],[700,310],[280,310]];
let hbgHls = null, hbgI = 0, hbgTimer = null;
function heroVideo() {
  const v = $("hbgv"); if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("lite") || (navigator.connection && navigator.connection.saveData)) return;
  const picks = M.map((m) => { const c = (S.clips[m.slug] || []).find((x) => x.dur >= 15 && /m3u8|mp4/.test(x.url)); return c && { ...c, m }; }).filter(Boolean);
  if (!picks.length) return;
  const play = () => {
    const c = picks[hbgI % picks.length]; hbgI++;
    if (hbgHls) { hbgHls.destroy(); hbgHls = null; }
    v.classList.remove("in");
    if (window.Hls && window.Hls.isSupported() && /m3u8/.test(c.url)) { hbgHls = new window.Hls({ maxBufferLength: 12, capLevelToPlayerSize: true }); hbgHls.loadSource(c.url); hbgHls.attachMedia(v); }
    else v.src = c.url;
    v.oncanplay = () => { v.classList.add("in"); v.play().catch(() => {}); };
    $("hnow").innerHTML = `<i class="dot"></i>${esc(t("nowPlaying"))} <a href="#${c.m.id}">${esc(short(c.m))}</a>`;
  };
  play(); clearInterval(hbgTimer); hbgTimer = setInterval(play, 16000);
  const pb = $("hvpause"); if (!pb) return;
  pb.hidden = false;
  pb.onclick = () => { const paused = pb.getAttribute("aria-pressed") === "true";
    if (paused) { v.play().catch(() => {}); hbgTimer = setInterval(play, 16000); }
    else { v.pause(); clearInterval(hbgTimer); }
    pb.setAttribute("aria-pressed", String(!paused));
    pb.setAttribute("aria-label", paused ? "أوقف فيديو الخلفية" : "شغّل فيديو الخلفية");
    pb.innerHTML = paused ? '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.5" height="12"/><rect x="9.5" y="2" width="3.5" height="12"/></svg>' : '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg>'; };
}
function renderFooter() {
  $("flinks").innerHTML = t("nav").map(([id, l]) => `<a href="#${id}">${esc(l)}</a>`).join("");
  $("fkick").innerHTML = M.map((m) => `<a href="https://kick.com/${m.slug}" target="_blank" rel="noopener"><img src="${logo(m)}" alt="" width="48" height="48"><span class="ltr">${esc(m.hd)}</span></a>`).join("");
}
function renderHero() {
  renderFooter();
  $("lineupRows").innerHTML = M.map((m) => {
    const L = S.live[m.slug] || {}, f = (S.liveOk && typeof L.followers === "number") ? L.followers : m.f;
    const img = m.full || photo(m);
    return `<article class="lrow${L.live ? " on" : ""}" id="p-${m.id}">
      <div class="ltext">
        ${L.live ? `<span class="lbadge"><i class="dot"></i>${esc(t("live"))}${L.viewers ? ` · <b class="ltr">${Number(L.viewers).toLocaleString("en-US")}</b>` : ""}</span>` : ""}
        <h2>${esc(nm(m))}</h2>
        <div class="lhd ltr">@${esc(m.hd)} <span class="vf">✓</span></div>
        <p>${esc(bio(m))}</p>
        <div class="lstats"><div><b class="ltr">${Number(f).toLocaleString("en-US")}</b><span>${esc(t("followersL"))}</span></div><div><b>${esc(mon(m.since))}</b><span>${esc(t("sinceL"))}</span></div></div>
        <div class="lcats">${m.cats.map((c) => `<span>${esc(c)}</span>`).join("")}</div>
        <div class="lacts"><a class="btn r" href="#${m.id}">${esc(t("enter"))}</a><a class="btn g" href="https://kick.com/${m.slug}" target="_blank" rel="noopener">${esc(L.live ? t("watchNow") : t("follow"))}</a></div>
      </div>
      <a class="lpic" href="#${m.id}" aria-label="${esc(nm(m))}"><img src="${esc(img)}" alt="${esc(nm(m))}" loading="lazy" decoding="async" width="720" height="900"><img class="llogo" src="${logo(m)}" alt="" width="48" height="48"></a>
    </article>`; }).join("");
}
function renderWins() {
  $("wins").innerHTML = M.map((m, i) => { const [x, y] = W[i], lv = isLive(m), n = String(i + 1).padStart(2, "0");
    return `<g class="win${lv ? " live" : ""}" tabindex="0" role="button" aria-label="${esc(nm(m))}" data-room="${m.id}" transform="translate(${x} ${y})">
      <rect x="-74" y="-62" width="148" height="124" class="wbg"/>
      <image class="wimg" href="${photo(m)}" x="-68" y="-56" width="136" height="112" clip-path="url(#cw)" preserveAspectRatio="xMidYMid slice"/>
      <rect class="frame" x="-74" y="-62" width="148" height="124"/><rect class="frame2" x="-68" y="-56" width="136" height="112"/>
      <line class="sill" x1="-84" y1="66" x2="84" y2="66"/><line class="sill" x1="-80" y1="71" x2="80" y2="71"/>
      <text class="wlab" x="0" y="90" text-anchor="middle">${esc(short(m))}</text>
      <g class="wtag"><rect x="-74" y="-62" width="60" height="17"/><text class="wnum" x="-44" y="-49.5" text-anchor="middle">${t("room")} ${n}</text></g>
      <g class="lv"><rect x="20" y="-80" width="54" height="18"/><text x="47" y="-67" text-anchor="middle">LIVE</text></g></g>`; }).join("");
}

/* ---------------- members ---------------- */
function renderMembers() {
  const top = [...M].sort((a, b) => fol(b) - fol(a))[0];
  const cats = [t("all"), ...new Set(M.flatMap((m) => m.cats))];
  if (!S.cat) S.cat = t("all");
  $("filt").innerHTML = cats.map((c, i) => `<button type="button" aria-pressed="${(i === 0 && (S.cat === T.ar.all || S.cat === T.en.all)) || c === S.cat}" data-f="${esc(c)}">${esc(c)}</button>`).join("");
  const sel = S.cat === T.ar.all || S.cat === T.en.all ? null : S.cat;
  $("grid").innerHTML = M.map((m) => { const l = S.live[m.slug], lv = isLive(m);
    return `<article class="card${lv ? " live" : ""}${sel && !m.cats.includes(sel) ? " dim" : ""}">
    ${m === top ? `<span class="badge top">${t("top")}</span>` : ""}${lv ? `<span class="badge lv"><i class="dot"></i>${t("live")}</span>` : ""}
    <div class="bn art"><img class="wm" src="${logo(m)}" alt=""></div>
    <div class="av" style="background-image:url('${photo(m)}')" role="img" aria-label="${esc(nm(m))}"></div>
    <div class="bd"><h3>${esc(nm(m))}</h3><div class="hd ltr">@${m.hd} <span class="vf" title="${t("verified")}">✓</span></div>
     <div class="livebox">${lv ? `${fmt(l.viewers)} ${t("watching")} · ${esc(l.category || "")}` : ""}</div>
     <div class="cts">${m.cats.map((c) => `<span class="ct ltr">${esc(c)}</span>`).join("")}</div>
     <div class="fl"><b class="ltr">${fmt(fol(m))}</b><span>${t("followers")}</span></div>
     <p class="bio">${esc(bio(m))}</p>
     <div class="acts"><a class="btn g" href="#${m.id}">${t("enter")}</a><a class="btn ${lv ? "r" : "k"}" href="${kickUrl(m)}">${lv ? t("watchNow") : t("follow")}</a></div></div></article>`; }).join("");
  $("fnote").textContent = S.liveOk ? t("fnoteLive") : t("fnoteStatic");
  const mx = Math.max(...M.map(fol));
  $("bars").innerHTML = [...M].sort((a, b) => fol(b) - fol(a)).map((m) => `<a class="rw" href="#${m.id}"><span class="nm">${esc(short(m))}</span><span class="tr"><span class="br" data-w="${Math.max(2, fol(m) / mx * 100)}"></span></span><span class="v">${fmt(fol(m))}</span></a>`).join("");
  if (S.raceSeen) fillBars();
}
const fillBars = () => document.querySelectorAll("#bars .br").forEach((b) => (b.style.width = b.dataset.w + "%"));
$("filt").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; S.cat = b.dataset.f; renderMembers(); });

function renderTotals() {
  const n = M.filter(isLive).length;
  $("livenow").hidden = !n; $("livecount").textContent = n;
  $("livepill").classList.toggle("on", n > 0); $("livepillt").textContent = t("liveNowN")(n);
  countTo($("sum"), total());
}
function countTo(el, to) {
  const from = +(el.dataset.v || 0); el.dataset.v = to;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || from === to) { el.textContent = fmt(to); return; }
  const t0 = performance.now(); const step = (tm) => { const k = Math.min(1, (tm - t0) / 1400), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(Math.round(from + (to - from) * e)); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ---------------- clips ---------------- */
function allClips() {
  const out = [];
  for (const m of M) {
    for (const c of (S.clips[m.slug] || [])) out.push({ ...c, m });
    const pinned = (S.data && S.data.members && S.data.members[m.slug] && S.data.members[m.slug].clips) || [];
    for (const p of pinned) out.push({ id: p.url, title: p.title, url: p.url, ext: true, m, views: 0 });
  }
  return out;
}
const clipCard = (c, who) => `<button class="clip" type="button" data-clip="${esc(c.id)}">
  <span class="th">${c.thumb ? `<img src="${esc(c.thumb)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="art" style="position:absolute;inset:0"><img class="wm" src="${logo(c.m)}" alt=""></span>`}
   <span class="play"><i></i></span>${c.dur ? `<span class="du">${Math.floor(c.dur / 60)}:${String(c.dur % 60).padStart(2, "0")}</span>` : ""}${who ? `<img class="who" src="${logo(c.m)}" alt="" width="48" height="48">` : ""}</span>
  <b>${esc(cleanTitle(c.title))}</b><small>${esc(short(c.m))}${c.views ? ` · <span class="ltr">${fmt(c.views)}</span> ${t("views")}` : ""}</small></button>`;
function renderClips() {
  const tabs = [[null, t("all"), null], ...M.map((m) => [m.id, short(m), logo(m)])];
  $("ctabs").innerHTML = tabs.map(([id, l, im]) => `<button type="button" aria-pressed="${S.clipTab === id}" data-tab="${id || ""}">${im ? `<img src="${im}" alt="" width="48" height="48">` : ""}${esc(l)}</button>`).join("");
  let list = allClips();
  if (S.clipTab) list = list.filter((c) => c.m.id === S.clipTab);
  list = list.sort(S.clipSort === "new" ? (a, b) => String(b.at || "").localeCompare(String(a.at || "")) : (a, b) => (b.views || 0) - (a.views || 0));
  const shown = list.slice(0, S.clipN);
  $("cbar").innerHTML = `<span class="ccount">${t("clipCount")(clipTotal(S.clipTab && (M.find((m) => m.id === S.clipTab) || {}).slug) || list.length)}</span><div class="seg" role="group"><button type="button" data-sort="views" aria-pressed="${S.clipSort === "views"}">${t("sortViews")}</button><button type="button" data-sort="new" aria-pressed="${S.clipSort === "new"}">${t("sortNew")}</button></div>`;
  $("cgrid").innerHTML = shown.length ? shown.map((c) => clipCard(c, !S.clipTab)).join("") : `<div class="empty">${t("noClips")}</div>`;
  $("cmore").hidden = list.length <= S.clipN && (S.full || !S.meta); $("cmore").textContent = t("more");
}
$("cbar").addEventListener("click", (e) => { const b = e.target.closest("[data-sort]"); if (!b) return; S.clipSort = b.dataset.sort; S.clipN = 12; renderClips(); loadFullClips(); });
$("cmore").addEventListener("click", () => { S.clipN += 12; renderClips(); loadFullClips(); });
$("ctabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; S.clipTab = b.dataset.tab || null; S.clipN = 12; renderClips(); loadFullClips(); });
if ("IntersectionObserver" in window) { const cio = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { cio.disconnect(); loadFullClips(); } }, { rootMargin: "600px 0px" }); cio.observe($("clips")); }
document.addEventListener("click", (e) => { const b = e.target.closest("[data-clip]"); if (!b) return; const c = allClips().find((x) => x.id === b.dataset.clip); if (c) playClip(c); });
let hls = null;
function closeModal() { const m = document.querySelector(".modal"); if (hls) { hls.destroy(); hls = null; } if (m) m.remove(); }
function playClip(c) {
  if (c.ext || !/\.m3u8|\.mp4/.test(c.url)) { window.open(c.url, "_blank", "noopener"); return; }
  closeModal();
  const d = document.createElement("div"); d.className = "modal"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true");
  d.innerHTML = `<div class="box"><div class="mt"><b>${esc(cleanTitle(c.title))} · ${esc(short(c.m))}</b><button class="x" type="button" aria-label="close">×</button></div>
    <video controls playsinline autoplay></video><a class="btn g" href="https://kick.com/${c.m.slug}/clips/${esc(c.id)}" target="_blank" rel="noopener">Kick ↗</a></div>`;
  document.body.appendChild(d);
  const v = d.querySelector("video");
  const fail = () => { if (d.querySelector(".cfail")) return; v.remove(); const n = document.createElement("p"); n.className = "cfail";
    n.textContent = S.lang === "en" ? "This clip can't play here. Watch it on Kick." : "الكليب ما اشتغل هنا، شوفه على كيك."; d.querySelector(".mt").after(n); };
  v.addEventListener("error", fail);
  if (/\.mp4/.test(c.url)) v.src = c.url;
  else if (window.Hls && window.Hls.isSupported()) { hls = new window.Hls(); hls.on(window.Hls.Events.ERROR, (e, x) => { if (x.fatal) fail(); }); hls.loadSource(c.url); hls.attachMedia(v); }
  else if (v.canPlayType("application/vnd.apple.mpegurl")) v.src = c.url;
  else fail();
  v.play && v.play().catch(() => {});
  d.querySelector(".x").onclick = closeModal; d.addEventListener("click", (e) => { if (e.target === d) closeModal(); });
  d.querySelector(".x").focus();
}
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

/* ---------------- schedule ---------------- */
function riyadhDay() { const d = new Date(Date.now() + 3 * 3600e3); return (d.getUTCDay() + 1) % 7; }
function renderSchedule(target, onlyM) {
  const sch = (S.data && S.data.schedule) || [], today = riyadhDay();
  const rows = sch.filter((s) => !onlyM || s.m === onlyM.slug);
  if (!sch.length && !onlyM) { $(target).innerHTML = `<div class="empty" style="grid-column:1/-1">${t("schedEmpty")}</div>`; return; }
  $(target).innerHTML = t("days").map((d, i) => { const ds = rows.filter((s) => s.d === i).sort((a, b) => a.t.localeCompare(b.t));
    if (onlyM && !ds.length) return "";
    return `<div class="day${i === today ? " today" : ""}"><h3>${d}</h3>${i === today ? `<span class="today-tag">${t("today")}</span>` : ""}
      ${ds.length ? ds.map((s) => { const m = M.find((x) => x.slug === s.m); if (!m) return ""; return `<a class="slot" href="#${m.id}"><img src="${logo(m)}" alt="" width="48" height="48"><span><b>${s.t}</b><small>${esc(short(m))}${s.title ? " · " + esc(s.title) : ""}</small></span></a>`; }).join("") : `<div class="none">${t("noStream")}</div>`}</div>`; }).join("");
}

/* ---------------- vote ---------------- */
function renderVote() {
  const v = S.vote, counts = (v && v.counts) || {}, sum = Object.values(counts).reduce((a, b) => a + b, 0), mine = v && v.voted;
  $("vote").hidden = !!(S.data && S.data.vote === false);
  $("vopts").innerHTML = M.map((m) => { const c = counts[m.slug] || 0, pct = sum ? Math.round(c / sum * 100) : 0;
    return `<button class="vopt${mine === m.slug ? " mine" : ""}" type="button" data-vote="${m.slug}" ${mine || !v ? "disabled" : ""}><span class="fillv" style="width:${mine ? pct : 0}%"></span><img src="${logo(m)}" alt="" width="48" height="48"><span>${esc(short(m))}</span>${mine ? `<em>${pct}% · ${c} ${t("votes")}</em>` : ""}</button>`; }).join("");
  $("vnote").textContent = !v ? t("voteOff") : mine ? t("voted") + short(M.find((m) => m.slug === mine)) : "";
}
async function castVote(m) {
  document.querySelectorAll(".vopt").forEach((x) => (x.disabled = true));
  try { S.vote = await getJSON("/api/vote", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ m }) }); toast(t("voteDone")); }
  catch (err) { toast(t("voteErr")); }
  renderVote();
}
$("vopts").addEventListener("click", (e) => { const b = e.target.closest("[data-vote]"); if (!b || b.disabled) return;
  const id = window.VILLA && window.VILLA.id;
  if (id && !id.off() && !id.me()) { id.openJoin(() => castVote(b.dataset.vote)); return; } // votes need an ALVILLA ID
  castVote(b.dataset.vote); });

/* ---------------- quizzes ---------------- */
const Q = { n: 0, ok: 0, cur: null }, SQ = { n: 0, ok: 0, cur: null };
let qhls = null;
function playQuizClip(c) {
  if (qhls) { qhls.destroy(); qhls = null; }
  const box = $("qimg");
  box.innerHTML = `<video playsinline muted autoplay loop controls preload="metadata" poster="${esc(c.thumb)}"></video>`;
  const v = box.querySelector("video");
  const fallback = () => { if (qhls) { qhls.destroy(); qhls = null; } box.innerHTML = `<img src="${esc(c.thumb)}" alt="" onerror="this.remove()">`; };
  v.addEventListener("error", fallback);
  if (/\.mp4/.test(c.url)) v.src = c.url;
  else if (window.Hls && window.Hls.isSupported()) { qhls = new window.Hls({ maxBufferLength: 20 }); qhls.on(window.Hls.Events.ERROR, (e, x) => { if (x.fatal) fallback(); }); qhls.loadSource(c.url); qhls.attachMedia(v); }
  else if (v.canPlayType("application/vnd.apple.mpegurl")) v.src = c.url;
  else return fallback();
  v.play && v.play().catch(() => {});
}
function newQuiz() {
  const okT = (x) => { const t2 = cleanTitle(x).replace(/[هـ\s.؟?!]+/g, ""); return t2.length >= 4 && !/^clip$/i.test(t2); };
  const pool = M.flatMap((m) => (S.clips[m.slug] || []).slice(0, 60).filter((c) => c.thumb && okT(c.title)).map((c) => ({ ...c, m })));
  if (!pool.length) { $("quiz").hidden = true; return; }
  $("quiz").hidden = false;
  Q.cur = pool[Math.floor(Math.random() * pool.length)]; Q.done = false;
  playQuizClip(Q.cur);
  $("qt").textContent = "«" + cleanTitle(Q.cur.title) + "»";
  $("qopts").innerHTML = M.map((m) => `<button type="button" data-q="${m.id}"><img src="${logo(m)}" alt="" width="48" height="48">${esc(short(m))}</button>`).join("");
  $("qscore").textContent = Q.n ? t("score")(Q.ok, Q.n) : "";
}
$("qopts").addEventListener("click", (e) => { const b = e.target.closest("[data-q]"); if (!b || Q.done) return; Q.done = true; Q.n++;
  const good = b.dataset.q === Q.cur.m.id; if (good) Q.ok++;
  $("qopts").querySelectorAll("button").forEach((x) => { if (x.dataset.q === Q.cur.m.id) x.classList.add("ok"); else if (x === b) x.classList.add("no"); });
  toast(good ? t("right") : t("wrong") + short(Q.cur.m)); $("qscore").textContent = t("score")(Q.ok, Q.n); });
$("qnext").onclick = newQuiz;
function newSaid() {
  const qs = (S.data && S.data.quotes) || [];
  $("said").hidden = !qs.length; if (!qs.length) return;
  SQ.cur = qs[Math.floor(Math.random() * qs.length)]; SQ.done = false;
  $("st").textContent = "«" + SQ.cur.text + "»";
  $("sopts").innerHTML = M.map((m) => `<button type="button" data-s="${m.slug}"><img src="${logo(m)}" alt="" width="48" height="48">${esc(short(m))}</button>`).join("");
  $("sscore").textContent = SQ.n ? t("score")(SQ.ok, SQ.n) : "";
}
$("sopts").addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (!b || SQ.done) return; SQ.done = true; SQ.n++;
  const good = b.dataset.s === SQ.cur.m; if (good) SQ.ok++;
  $("sopts").querySelectorAll("button").forEach((x) => { if (x.dataset.s === SQ.cur.m) x.classList.add("ok"); else if (x === b) x.classList.add("no"); });
  toast(good ? t("right") : "✗"); $("sscore").textContent = t("score")(SQ.ok, SQ.n); });
$("snext").onclick = newSaid;

/* ---------------- gallery, partners, follow, story ---------------- */
let galAlbum = "";
const galList = () => { const g = (S.data && S.data.gallery) || []; return galAlbum ? g.filter((p) => (p.album || "").trim() === galAlbum) : g; };
function renderGallery() {
  const g = (S.data && S.data.gallery) || [];
  $("gallery").hidden = !g.length;
  const albums = [...new Set(g.map((p) => (p.album || "").trim()).filter(Boolean))];
  if (galAlbum && !albums.includes(galAlbum)) galAlbum = "";
  $("galtabs").hidden = !albums.length;
  $("galtabs").innerHTML = albums.length ? [["", t("all"), g.length], ...albums.map((a) => [a, a, g.filter((p) => (p.album || "").trim() === a).length])]
    .map(([k, l, n]) => `<button type="button" data-alb="${esc(k)}" aria-pressed="${galAlbum === k}">${esc(l)} <small class="ltr">${n}</small></button>`).join("") : "";
  $("gal").innerHTML = galList().map((p, i) => `<button type="button" data-ph="${i}"><img src="${esc(p.url)}" alt="${esc(p.cap)}" loading="lazy">${p.cap ? `<span>${esc(p.cap)}</span>` : ""}</button>`).join("");
}
$("galtabs").addEventListener("click", (e) => { const b = e.target.closest("[data-alb]"); if (!b) return; galAlbum = b.dataset.alb; renderGallery(); });
function openPhoto(i) {
  const list = galList(), p = list[i]; if (!p) return; closeModal();
  const d = document.createElement("div"); d.className = "modal galbox";
  d.innerHTML = `<div class="box"><div class="mt"><b>${esc(p.cap)}${p.album ? ` <small>${esc(p.album)}</small>` : ""}</b><span class="ltr gcount">${i + 1} / ${list.length}</span><button class="x" type="button" aria-label="close">×</button></div>
    <div class="gstage"><img src="${esc(p.url)}" alt="${esc(p.cap)}">${list.length > 1 ? `<button class="gnav gprev" type="button" aria-label="السابقة">‹</button><button class="gnav gnext" type="button" aria-label="التالية">›</button>` : ""}</div></div>`;
  document.body.appendChild(d);
  const go = (k) => openPhoto((i + k + list.length) % list.length);
  d.querySelector(".x").onclick = closeModal;
  d.addEventListener("click", (ev) => { if (ev.target === d) closeModal(); if (ev.target.closest(".gnext")) go(document.dir === "rtl" ? -1 : 1); if (ev.target.closest(".gprev")) go(document.dir === "rtl" ? 1 : -1); });
  d.tabIndex = -1; d.focus();
  d.addEventListener("keydown", (ev) => { if (ev.key === "ArrowLeft") go(document.dir === "rtl" ? 1 : -1); if (ev.key === "ArrowRight") go(document.dir === "rtl" ? -1 : 1); });
  let x0 = null; d.addEventListener("touchstart", (ev) => { x0 = ev.touches[0].clientX; }, { passive: true });
  d.addEventListener("touchend", (ev) => { if (x0 == null) return; const dx = ev.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(dx < 0 ? (document.dir === "rtl" ? -1 : 1) : (document.dir === "rtl" ? 1 : -1)); x0 = null; });
}
$("gal").addEventListener("click", (e) => { const b = e.target.closest("[data-ph]"); if (b) openPhoto(+b.dataset.ph); });
function renderPartners() {
  const sp = (S.data && S.data.sponsors) || [], pr = (S.data && S.data.products) || [];
  $("spons").innerHTML = sp.map((s) => `<a class="spon" href="${esc(s.link || "#")}" ${s.link ? 'target="_blank" rel="noopener sponsored"' : ""}>${s.logo ? `<img src="${esc(s.logo)}" alt="">` : ""}${esc(s.name)}</a>`).join("");
  $("shop").innerHTML = pr.map((p) => `<a class="prod" href="${esc(p.link || "#")}" ${p.link ? 'target="_blank" rel="noopener"' : ""}><span class="pi" style="${p.img ? `background-image:url('${esc(p.img)}')` : ""}"></span><div><span>${esc(p.name)}</span><em class="ltr">${esc(p.price)}</em></div></a>`).join("");
  $("shop").hidden = !pr.length; $("spons").hidden = !sp.length;
  $("contact").textContent = (S.data && S.data.contact) || "@mawqe3_sa";
  const a = S.data && S.data.announce, txt = a && (S.lang === "en" ? a.en || a.ar : a.ar);
  $("announce").hidden = !txt; $("announce").innerHTML = txt ? (a.link ? `<a href="${esc(a.link)}">${esc(txt)}</a>` : esc(txt)) : "";
}
function renderStatic() {
  $("chips").innerHTML = M.map((m) => `<a href="${kickUrl(m)}"><img src="${logo(m)}" alt="" width="48" height="48">${m.hd}</a>`).join("");
  $("tl").innerHTML = [...M].sort((a, b) => (a.since < b.since ? -1 : 1)).map((m) => `<a href="#${m.id}"><img src="${logo(m)}" alt="" width="48" height="48"><b>${esc(short(m))}</b><small>${mon(m.since)}</small></a>`).join("");
}
function renderAll() { renderHero(); renderWins(); renderMembers(); renderTotals(); renderClips(); renderSchedule("week"); renderVote(); renderGallery(); renderPartners(); renderStatic(); if (!Q.cur) newQuiz(); if (!SQ.cur) newSaid(); }

/* ---------------- room pages ---------------- */
function renderRoom(i) {
  const m = M[i], rank = [...M].sort((a, b) => fol(b) - fol(a)).indexOf(m) + 1, share = Math.round(fol(m) / total() * 100);
  const prev = M[(i + M.length - 1) % M.length], next = M[(i + 1) % M.length], l = S.live[m.slug], lv = isLive(m);
  const clips = allClips().filter((c) => c.m === m).sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 6);
  const hasSched = ((S.data && S.data.schedule) || []).some((s) => s.m === m.slug);
  $("room").innerHTML = `<div class="r-top art"><img class="wm" src="${logo(m)}" alt=""><a class="btn g r-back" href="#members">${t("back")}</a></div>
  <div class="wrap"><div class="r-head"><div class="r-av av" style="background-image:url('${photo(m)}')" role="img" aria-label="${esc(nm(m))}"></div>
   <div><h1>${esc(nm(m))}</h1><div class="r-hd ltr">@${m.hd} <span class="vf" title="${t("verified")}">✓</span></div>
   <div class="cts" style="justify-content:inherit;margin-top:8px">${m.cats.map((c) => `<span class="ct ltr">${esc(c)}</span>`).join("")}</div></div></div>
   ${lv ? `<div class="r-live"><b><i class="dot"></i>${t("liveNowRoom")}</b><span>${esc(l.title)}${l.category ? " · " + esc(l.category) : ""} · <span class="ltr">${fmt(l.viewers)}</span> ${t("watching")}</span><a class="btn r" href="${kickUrl(m)}">${t("watchNow")}</a></div>` : ""}
   <div class="r-stats"><div class="r-st"><b class="ltr">${fmt(fol(m))}</b><span>${t("kickF")}</span></div>
    <div class="r-st s"><b class="ltr">${rank} / ${M.length}</b><span>${t("rank")}</span></div>
    <div class="r-st s"><b class="ltr">${share}%</b><span>${t("share")}</span></div>
    <div class="r-st s"><b>${mon(m.since)}</b><span>${t("since")}</span></div></div>
   <div class="r-grid"><div><h2>${t("about")}</h2><p class="r-bio">${esc(rbio(m))}</p><h2>${t("accounts")}</h2>
     <div class="soc">${m.soc.map(([k, h]) => { const p = P[k]; return `<a href="${p[3](h)}" target="_blank" rel="noopener"><i style="background:${p[1]}">${p[2]}</i><span>${S.lang === "ar" ? PN[k] : p[0]}<small>${esc(h)}</small></span></a>`; }).join("")}</div>
     <a class="btn k wide" href="${kickUrl(m)}">${t("followOn")(short(m))}</a><button class="btn g wide" type="button" id="share">${t("copy")}</button></div>
    <aside><h2>${t("neighbours")}</h2><div class="nb">${M.filter((o) => o !== m).map((o) => `<a href="#${o.id}"><span class="av" style="background-image:url('${photo(o)}')"></span><span><b>${esc(nm(o))}</b><small class="ltr">@${o.hd}${isLive(o) ? " · ● " + t("live") : ""}</small></span></a>`).join("")}</div></aside></div>
   ${clips.length ? `<div class="r-sec"><h2 style="font-size:30px;margin-bottom:14px">${t("hisClips")}</h2><div class="cgrid">${clips.map((c) => clipCard(c, false)).join("")}</div></div>` : ""}
   ${hasSched ? `<div class="r-sec"><h2 style="font-size:30px;margin-bottom:14px">${t("hisSched")}</h2><div class="week" id="rweek"></div></div>` : ""}
   <div class="r-pager"><a class="btn g" href="#${prev.id}">${S.lang === "ar" ? "→ " + esc(short(prev)) : "← " + esc(short(prev))}</a><a class="btn g" href="#${next.id}">${S.lang === "ar" ? esc(short(next)) + " ←" : esc(short(next)) + " →"}</a></div></div>`;
  if (hasSched) renderSchedule("rweek", m);
  document.title = nm(m) + " | " + t("brand");
}
document.addEventListener("click", (e) => { if (e.target.id !== "share") return; const b = e.target;
  try { navigator.clipboard.writeText(location.href).then(() => { b.textContent = t("copied"); }, () => { b.textContent = location.href; }); } catch (x) { b.textContent = location.href; } });
document.addEventListener("click", (e) => { const w = e.target.closest("[data-room]"); if (w) location.hash = w.dataset.room; });
document.addEventListener("keydown", (e) => { const w = e.target.closest && e.target.closest("[data-room]"); if (w && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); location.hash = w.dataset.room; } });
$("rnd").onclick = () => { location.hash = M[Math.floor(Math.random() * M.length)].id; };
let inRoom = false;
const onPage = () => /^\/(me|fan\/)/.test(location.pathname);
function route() {
  // /me and /fan/<handle> are ALVILLA ID pages (id.js); any #section link from there goes back to the home page
  if (onPage()) { if (location.hash && location.hash.length > 1) { location.replace("/" + location.hash); return; } $("home").hidden = true; $("room").hidden = true; return; }
  const i = M.findIndex((m) => "#" + m.id === location.hash);
  if (i >= 0) { loadFullClips(); renderRoom(i); $("home").hidden = true; $("room").hidden = false; if (!inRoom) scrollTo(0, 0); inRoom = true; }
  else { const was = inRoom; inRoom = false; $("room").hidden = true; $("home").hidden = false; document.title = t("brand");
    if (was && location.hash) { const el = document.querySelector(location.hash); if (el) el.scrollIntoView(); } }
}
addEventListener("hashchange", () => { inRoom = false; route(); });

/* ---------------- data loading ---------------- */
async function loadLive() {
  try { const d = await getJSON("/api/live"); if (d && d.members) { S.live = d.members; S.liveOk = true; } } catch (e) {}
  renderHero(); renderWins(); renderMembers(); renderTotals(); if (inRoom) route();
  window.dispatchEvent(new Event("villa:live"));
}
/* the home page starts with a small clips file; the full archive loads when someone reaches the clips */
let fullP = null;
function loadFullClips() {
  if (S.full) return Promise.resolve();
  if (!fullP) fullP = getJSON("/clips/seed.json").then((d) => { if (d && d.members) { S.clips = d.members; S.full = true; renderClips(); if (inRoom) route(); window.dispatchEvent(new Event("villa:clips")); } }).catch(() => { fullP = null; });
  return fullP;
}
const clipTotal = (slug) => S.full || !S.meta ? null : slug ? S.meta.counts[slug] : Object.values(S.meta.counts).reduce((a, b) => a + b, 0);
async function loadAll() {
  const [data, clips, vote] = await Promise.allSettled([getJSON("/api/data"), getJSON("/clips/top.json"), getJSON("/api/vote")]);
  if (data.status === "fulfilled" && data.value && !data.value.empty) S.data = data.value;
  if (clips.status === "fulfilled" && clips.value && clips.value.members) { S.clips = clips.value.members; S.meta = clips.value.meta || null; }
  else { await loadFullClips(); }
  if (vote.status === "fulfilled" && vote.value && vote.value.week) S.vote = vote.value;
  Q.cur = null; SQ.cur = null; renderAll(); route(); heroVideo();
  window.dispatchEvent(new Event("villa:data"));
}
if ("IntersectionObserver" in window) { const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { S.raceSeen = true; fillBars(); io.disconnect(); } }, { threshold: .3 }); io.observe($("race")); }
else { S.raceSeen = true; }

window.VILLA = { onPage, M, loadFullClips, t, logo, short, nm, esc, fmt, photo, playClip, isLive, total, S, lang: () => S.lang };
applyLang(); route();
loadAll(); loadLive();
setInterval(loadLive, 60000);
}
