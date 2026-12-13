/* Китайский: в «📘 Грамматике» каждой темы — схема и примеры (иероглифы, пиньинь, перевод, 🔊) к каждому правилу. */
(function(){
if(typeof showGrammar!=="function")return;
const G={
 "0:0":{s:"mā — ровно · má — вверх, как вопрос · mǎ — вниз и вверх · mà — резко вниз",x:[["妈","mā","мама (1-й тон, ровно)"],["马","mǎ","лошадь (3-й тон)"],["你好！","nǐ hǎo","Привет! Два 3-х тона подряд: первый читается как 2-й — ní hǎo"]]},
 "0:1":{s:"您 + 好 — с клиентами и старшими · 你 + 好 — с друзьями",x:[["您好！","nín hǎo","Здравствуйте! (вежливо)"],["你好，安娜！","nǐ hǎo, Ānnà","Привет, Анна!"],["您好，欢迎！","nín hǎo, huānyíng","Здравствуйте, добро пожаловать!"]]},
 "1:0":{s:"КТО + 是 + КТО / ЧТО",x:[["我是迪安娜。","wǒ shì Dí'ānnà","Я — Диана."],["我是导游。","wǒ shì dǎoyóu","Я гид."],["他是我朋友。","tā shì wǒ péngyou","Он мой друг."]]},
 "1:1":{s:"обычная фраза + 吗？ = вопрос «да или нет»",x:[["你是中国人吗？","nǐ shì Zhōngguó rén ma?","Ты китаец?"],["你好吗？","nǐ hǎo ma?","Как дела?"],["你喝茶吗？","nǐ hē chá ma?","Ты пьёшь чай?"]]},
 "2:0":{s:"十 = 10 · 十一 = 10+1 · 二十 = 2×10 · 二十五 = 2×10+5",x:[["十一","shíyī","11"],["二十","èrshí","20"],["九十九","jiǔshíjiǔ","99"]]},
 "2:1":{s:"число + 个 + предмет (два = 两 liǎng, а не 二)",x:[["一个人","yí ge rén","один человек"],["两个房间","liǎng ge fángjiān","два номера"],["三个朋友","sān ge péngyou","три друга"]]},
 "3:0":{s:"КТО / ГДЕ + 有 + ЧТО · нет = 没有 méiyǒu",x:[["我有护照。","wǒ yǒu hùzhào","У меня есть паспорт."],["酒店有早饭吗？","jiǔdiàn yǒu zǎofàn ma?","В отеле есть завтрак?"],["我没有房间。","wǒ méiyǒu fángjiān","У меня нет номера."]]},
 "3:1":{s:"КТО + 要 + ЧТО",x:[["我要一个房间。","wǒ yào yí ge fángjiān","Мне нужен номер."],["我要咖啡。","wǒ yào kāfēi","Я хочу кофе."],["你要什么？","nǐ yào shénme?","Что ты хочешь?"]]},
 "4:0":{s:"КТО / ЧТО + 很 + какой (без 是!)",x:[["这个很好吃。","zhège hěn hǎochī","Это очень вкусно."],["北京很大。","Běijīng hěn dà","Пекин большой."],["我很忙。","wǒ hěn máng","Я занята."]]},
 "4:1":{s:"太 + какой + 了 = слишком …",x:[["太贵了！","tài guì le!","Слишком дорого!"],["太好了！","tài hǎo le!","Отлично! (досл. «слишком хорошо»)"],["太辣了。","tài là le","Слишком остро."]]},
 "5:0":{s:"ЧТО + 在 + 哪儿？ = где находится?",x:[["酒店在哪儿？","jiǔdiàn zài nǎr?","Где отель?"],["厕所在哪儿？","cèsuǒ zài nǎr?","Где туалет?"],["地铁站在哪儿？","dìtiě zhàn zài nǎr?","Где станция метро?"]]},
 "5:1":{s:"КТО + (КОГДА) + 去 + КУДА",x:[["我去机场。","wǒ qù jīchǎng","Я еду в аэропорт."],["我们明天去上海。","wǒmen míngtiān qù Shànghǎi","Мы завтра едем в Шанхай."],["你去哪儿？","nǐ qù nǎr?","Куда ты идёшь?"]]}
};
const st=document.createElement("style");
st.textContent=`.zgx{margin-top:10px;display:grid;gap:6px}
.zgx .zgs{background:#e8f0fe;border-radius:12px;padding:8px 10px;font-size:14px;color:#1c2433}
.zgx .zge{display:grid;grid-template-columns:40px 1fr;gap:8px;align-items:center;background:var(--card,#fff);border:1px solid var(--line,#e6e0d4);border-radius:12px;padding:8px}
.zgx .zge button{width:38px;height:38px;border-radius:50%;border:0;background:#1e5bd8;color:#fff;font-size:16px;padding:0}
.zgx .zge b{font-size:22px!important;letter-spacing:1px;display:block;color:var(--ink,#1c2433)}.zgx .zge b *{font-size:inherit!important;color:inherit!important}.zgx .zge i{font-style:normal;color:#11979a;font-size:13.5px;display:block}.zgx .zge span{font-size:14px;color:var(--muted,#6b7385)}
.zgx .zgy{font-size:13.5px;color:var(--muted,#6b7385)}`;
document.head.appendChild(st);
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function say(t){try{if(typeof AUD!=="undefined"&&typeof norm==="function"&&AUD[norm(t)])return play(t);}catch(e){}if(window.__sayTTS)return __sayTTS(t.replace(/[。！？，]/g," "),"zh-CN");}
const _sg=showGrammar;
showGrammar=function(ui){_sg(ui);const P=document.getElementById("modalP");if(!P)return;
  P.querySelectorAll(".gr").forEach((g,j)=>{const d=G[ui+":"+j];if(!d||g.querySelector(".zgx"))return;
    const b=document.createElement("div");b.className="zgx";
    b.innerHTML=`<div class="zgs">📐 <b>Схема:</b> ${E(d.s)}</div>`+d.x.map(x=>`<div class="zge"><button type="button" data-z="${E(x[0])}" aria-label="Послушать">🔊</button><div><b>${E(x[0])}</b><i>${E(x[1])}</i><span>${E(x[2])}</span></div></div>`).join("")+`<div class="zgy">✍️ Твоя очередь: составь своё предложение по этой схеме в блоке «Мои предложения» ниже — я проверю.</div>`;
    g.appendChild(b);b.querySelectorAll("[data-z]").forEach(x=>x.onclick=e=>{e.stopPropagation();say(x.dataset.z);});});};
})();
