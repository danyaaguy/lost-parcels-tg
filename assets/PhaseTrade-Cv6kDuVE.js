var ue=Object.defineProperty;var ke=(n,t,i)=>t in n?ue(n,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):n[t]=i;var b=(n,t,i)=>ke(n,typeof t!="symbol"?t+"":t,i);import{ad as R,f as p,h as Q,I as W,R as j,o as _,ae as me,af as pe,g as X,ag as fe,ah as q,ai as ee,a0 as O,t as y,aj as te,ak as ye,b as x,$ as ge,l as P,u as be,r as re,n as z,s as L,T as ie,al as ae,am as se,an as oe,ao as ne,ap as $e,aq as we,ar as Me,as as le,P as ve,e as Ce,c as Fe}from"./bootstrapGame-CWovNr_5.js";import{p as T}from"./index-BDhDtDnf.js";import{e as K,f as xe,h as Le,i as Se,g as Ee}from"./telegramShare-t0oyvyh3.js";const Z=[{id:"student",minLocationOrder:0,favoriteCollections:["gadgets","retro"],startOfferMult:.88,maxPatience:3,greedFactor:.3,name:{ru:"Макс",en:"Max",tr:"Mert",es:"Leo",de:"Max"},role:{ru:"Студент",en:"Student",tr:"Öğrenci",es:"Estudiante",de:"Student"},greetLines:[{ru:"Ого, мне такое для общаги в самый раз! Заберу со скидкой?",en:"Whoa, perfect for my dorm! Student discount?",tr:"Vay, yurt odam için süper! Öğrenci indirimi olur mu?",es:"¡Genial para mi cuarto! ¿Descuento de estudiante?",de:"Cool fürs Wohnheim! Gibt es Studentenrabatt?"},{ru:"Стипендия пришла только вчера — давай по‑братски!",en:"Just got my allowance — give me a fair deal!",tr:"Burs yeni yattı — güzellik yap!",es:"¡Acabo de cobrar la beca, hazme precio!",de:"BAföG kam gerade — mach einen fairen Preis!"},{ru:"Зашёл за кофе, а увидел твой прилавок. Почём отдашь?",en:"Walked out for coffee, ended up here. How much?",tr:"Kahve almaya çıktım, buraya düştüm. Ne kadar?",es:"Salí por un café y acabé aquí. ¿Cuánto pides?",de:"Wollte nur Kaffee holen und landete hier. Wie viel?"}],favoriteGreetLines:[{ru:"Стоп, это же прямо моя тема!! Соседи по комнате обзавидуются!",en:"Wait, that’s totally my jam!! My roommates will be so jealous!",tr:"Dur, bu tam benim tarzım!! Oda arkadaşlarım kıskanacak!",es:"¡Espera, esto es totalmente mi rollo! ¡Qué envidia en el piso!",de:"Warte, genau mein Ding!! Meine Mitbewohner werden staunen!"},{ru:"Я про такую штуку на форуме читал! Беру не глядя — только не задирай!",en:"I read about this on a forum! Gotta have it — go easy on me!",tr:"Bunu forumda okumuştum! Kesin almalıyım — insaflı ol!",es:"¡Leí sobre esto en un foro! Lo quiero ya, no te pases.",de:"Darüber habe ich im Forum gelesen! Muss ich haben!"}],rareGreetLines:[{ru:"Ничего себе раритет!! Если куплю — сдам на пятёрку даже без курсача!",en:"No way, a grail piece!! Worth skipping pizza all month!",tr:"Yok artık, efsane parça!! Bir ay makarna yemeye değer!",es:"¡Qué locura de pieza!! ¡Vale comer pasta todo el mes!",de:"Krass, was für ein Schatz!! Dafür esse ich einen Monat Nudeln!"},{ru:"У меня аж наушники съехали… Откуда у тебя такой легендарный лот?!",en:"My jaw just dropped… Where did you score a find like this?!",tr:"Ağzım açık kaldı… Böyle efsane bir şeyi nereden buldun?!",es:"¡Alucino! ¿De dónde has sacado semejante reliquia?!",de:"Mir bleibt die Spucke weg… Wo hast du das aufgetrieben?!"}],restoredGreetLines:[{ru:"Выглядит как новенькая из коробки! Ты её реально отполировал?",en:"Looks brand new out of the box! Did you polish this yourself?",tr:"Kutudan yeni çıkmış gibi parlıyor! Bunu sen mi parlattın?",es:"¡Parece recién sacado de la caja! ¿Lo has pulido tú?",de:"Sieht aus wie fabrikneu! Hast du das selbst poliert?"},{ru:"Ого, блестит так, что глазам приятно! За такую чистку готов доплатить.",en:"Whoa, that shine is spotless! Clean work deserves extra cash.",tr:"Vay, pırıl pırıl olmuş! Bu temizliğe ekstra verilir.",es:"¡Brilla muchísimo! Un trabajo así merece un extra.",de:"Wow, makelloser Glanz! Für die Arbeit zahle ich gern mehr."}],acceptLines:[{ru:"Убедил! Беру, пока никто не увидел!",en:"Deal! Taking it right now!",tr:"Anlaştık! Hemen alıyorum!",es:"¡Trato hecho! ¡Me lo llevo!",de:"Abgemacht! Nehme ich!"},{ru:"По рукам! Сразу фоткаю и кидаю в чат группы!",en:"Sold! Posting a pic to the group chat immediately!",tr:"Aldım gitti! Hemen gruba fotoğraf atıyorum!",es:"¡Hecho! ¡Voy a presumirlo en el grupo!",de:"Gekauft! Schicke direkt ein Foto in die Gruppe!"}],pushbackLines:[{ru:"Эй, я же не миллионер… Ну ладно, накину ещё!",en:"Hey, I’m not rich… Alright, a bit more!",tr:"Milyoner değilim ama biraz artırırım!",es:"No soy rico… ¡Vale, subo un poco!",de:"Ich bin nicht reich… Okay, etwas mehr!"},{ru:"Прощай, кофе на этой неделе… Ладно, добавлю сверху!",en:"Goodbye coffee budget this week… Fine, raising my offer!",tr:"Bu hafta kahveye veda… Tamam, biraz daha çıkıyorum!",es:"Adiós al café esta semana… ¡Bueno, subo un poco!",de:"Tschüss Kaffeegeld diese Woche… Na gut, ich erhöhe!"},{ru:"Ты жёстко торгуешься! Держи ещё чуток, но это почти потолок.",en:"You drive a hard bargain! Here’s a little extra.",tr:"Sıkı pazarlıkçısın! Biraz daha ekledim.",es:"¡Negocias duro! Toma un poco más.",de:"Du verhandelst hart! Hier ist noch ein Zuschlag."}],legendSuccessLines:[{ru:"Серьёзно?! Это реально принадлежало легенде?! Беру дороже!!",en:"Seriously?! That backstory is epic!! Raising my bid right now!",tr:"Ciddi misin?! Hikâyesi efsaneymiş!! Hemen artırıyorum!",es:"¿En serio?! ¡Qué historia tan épica! ¡Subo la oferta!",de:"Echt jetzt?! Was für eine Story!! Ich biete sofort mehr!"},{ru:"Вау, с такой историей эта вещь бесценна! Накидываю за легенду!",en:"Whoa, with lore like that it’s priceless! Adding extra!",tr:"Vay, bu hikâyeyle paha biçilmez! Ekstra veriyorum!",es:"¡Con esa historia vale oro! ¡Te pago más!",de:"Mit dieser Geschichte ist es unbezahlbar! Ich lege drauf!"}],legendFailLines:[{ru:"Ха, я сам так на экзаменах сочиняю! Не прокатило.",en:"Haha, I bluff like that in exams too! Nice try.",tr:"Haha, ben de sınavlarda böyle sallarım! Yemedim.",es:"Ja, yo también improviso así en exámenes. No cuela.",de:"Haha, so rede ich mich auch durch Prüfungen! Zieht nicht."},{ru:"Слишком красиво звучит, бро… Давай без сказок, по делу.",en:"Sounds way too good to be true, bro… Let’s stick to facts.",tr:"Fazla masal gibi geldi dostum… Gerçekçi olalım.",es:"Demasiado bonito para ser verdad… Seamos serios.",de:"Klingt zu schön, um wahr zu sein… Bleiben wir sachlich."}],refuseLines:[{ru:"Не, бюджет вообще по швам трещит! Выше не дам.",en:"No way, my budget is already stretched! Can’t go higher.",tr:"Olmaz, bütçem zaten sınırda! Daha fazla veremem.",es:"¡Qué va, no me da la cartera! No subo más.",de:"Geht nicht, mein Budget ist am Limit! Mehr zahle ich nicht."},{ru:"Карманы уже пустые, серьёзно! Бери, что предлагаю.",en:"My pockets are empty, seriously! Take my current offer.",tr:"Cebimde başka altın kalmadı! Bu teklifi kabul et.",es:"¡Tengo los bolsillos vacíos! Acepta mi oferta.",de:"Meine Taschen sind leer! Nimm das Angebot an."}],leaveLines:[{ru:"Дороговато… Пойду лучше лапши куплю.",en:"Too steep for me… I’ll just grab ramen.",tr:"Çok pahalı… Gidip makarna yiyeyim.",es:"Demasiado caro… Mejor compro fideos.",de:"Zu teuer… Ich hol mir lieber Nudeln."},{ru:"Не потяну, извини! Зайду после следующей стипендии.",en:"Can’t swing it, sorry! Catch you next month.",tr:"Bütçemi aşıyor, kusura bakma! Haftaya uğrarım.",es:"No me llega, perdón. ¡Vuelvo el mes que viene!",de:"Schaffe ich nicht, sorry! Bis zum nächsten Monat."}]},{id:"grandma",minLocationOrder:0,favoriteCollections:["antiques","art"],startOfferMult:.82,maxPatience:4,greedFactor:.45,name:{ru:"Баба Зоя",en:"Granny Rose",tr:"Zehra Teyze",es:"Abuela Rosa",de:"Oma Helga"},role:{ru:"Хитрая бабушка",en:"Cunning Grandma",tr:"Kurnaz Nine",es:"Abuela Astuta",de:"Schlaue Oma"},greetLines:[{ru:"Внучок, да этой штуке красная цена — пара монет! Ну так и быть…",en:"Sweetie, this old thing? I’ll take it off your hands cheap!",tr:"Evladım bu eski şeye çok isteme, ucuza alayım!",es:"Cariño, eso es viejísimo… ¡te doy unas monedas!",de:"Schätzchen, das alte Ding nehme ich dir günstig ab!"},{ru:"У меня в серванте точно такая же стояла в 75‑м!",en:"I had one just like this back in ’75!",tr:"75 yılında bende aynısından vardı!",es:"¡Tenía una igualita en el 75!",de:"Genau so eins hatte ich 1975 im Schrank!"},{ru:"Ох, пыль одна да царапины… Ну ладно, заберу из жалости!",en:"Oh my, just dusty clutter… Fine, I’ll take it out of kindness!",tr:"Ah canım, toz içinde kalmış… Neyse, hatırın için alayım!",es:"Ay, qué trasto viejo… Bueno, te lo compro por cariño.",de:"Ach herrje, alter Kram… Na gut, ich nehme es aus Mitleid!"}],favoriteGreetLines:[{ru:"Ой, батюшки, какая прелесть!! Только не подумай цену задирать!",en:"Oh heavens, what a charming piece!! Don’t you dare overcharge Granny!",tr:"Aman Allah’ım, ne zarif parça!! Sakın fiyatını şişirme!",es:"¡Ay cielos, qué preciosidad! ¡Ni se te ocurra cobrarme de más!",de:"Ach du meine Güte, wie reizend!! Wage es nicht, zu übertreiben!"},{ru:"Настоящая старинная работа — у меня глаз намётан! Отдавай бабушке!",en:"True classic craftsmanship — Granny knows her treasures!",tr:"Gerçek eski işçilik — ninenin gözünden kaçmaz!",es:"¡Auténtica artesanía clásica! ¡La abuela entiende de tesoros!",de:"Echte klassische Handwerkskunst — Oma erkennt Schätze sofort!"}],rareGreetLines:[{ru:"Матушки родные, аж очки запотели!! Где ты такое сокровище откопал?!",en:"Good gracious, my glasses just fogged up!! What a royal treasure!",tr:"Vay başıma, gözlüğüm buğulandı!! Ne müthiş hazine bu!",es:"¡Madre mía, se me empañan las gafas! ¡Menudo tesoro!",de:"Meine Güte, meine Brille beschlägt!! Was für ein Schatz!"},{ru:"Такое в Эрмитаже показывают, а не на прилавке! Придётся потрясти кубышку…",en:"That belongs in a palace, not a counter! Let me open my secret stash…",tr:"Bu saraylara layık! Gizli çıkınımı açmam gerekecek…",es:"¡Esto es de museo! Tendré que abrir mi hucha secreta…",de:"Das gehört in ein Schloss! Ich hole mal mein Erspartes…"}],restoredGreetLines:[{ru:"Чистенькая какая, ни пылинки! Сразу видно — золотые руки у тебя, внучок!",en:"Spotless, not a speck of dust! Golden hands you’ve got, dear!",tr:"Tertemiz olmuş, tek toz yok! Ellerin dert görmesin evladım!",es:"¡Ni una mota de polvo! ¡Tienes manos de oro, cariño!",de:"Blitzsauber, kein Staubkorn! Du hast goldene Hände, mein Kind!"},{ru:"Ого, ты даже клеймо отыскал! Ну, за подлинность бабушка не поскупится.",en:"Ooh, polished to perfection! Granny pays properly for fine care.",tr:"Vay, pırıl pırıl etmişsin! Nine emeğin hakkını verir.",es:"¡Pulido a la perfección! La abuela paga bien el buen trabajo.",de:"Glänzend restauriert! Oma weiß gute Arbeit zu schätzen."}],acceptLines:[{ru:"Ох, умеешь ты бабушку уговорить! Держи денежку!",en:"Oh, you charmer! Here’s my cash!",tr:"Dilini sevsinler! Al bakalım paranı!",es:"¡Qué labia tienes! ¡Toma el dinero!",de:"Du Charmeur! Hier ist das Geld!"},{ru:"Ну и молодец! Заверни в газетку, а я тебе пирожков потом принесу!",en:"Wonderful! Wrap it nicely — I’ll bring you pie next time!",tr:"Aferin sana! Güzelce sar, bir dahaki sefere börek getiririm!",es:"¡Estupendo! Envuélvelo bien, luego te traigo pastel.",de:"Wunderbar! Pack es gut ein — nächstes Mal gibt es Kuchen!"}],pushbackLines:[{ru:"Ишь какой хитрый! Ладно, достану из заначки…",en:"Clever little fox! Fine, I’ll dig deeper…",tr:"Seni kurnaz! Pekâlâ, biraz daha çıkarayım…",es:"¡Qué listo! Bueno, sacaré de mis ahorros…",de:"Schlaues Kerlchen! Na gut, ich lege drauf…"},{ru:"Ох, разоришь ты старушку! Но так уж и быть — добавлю!",en:"Oh, you’ll bankrupt poor Granny! Alright, a little extra!",tr:"Nineni batıracaksın! Pekâlâ, biraz daha ekledim!",es:"¡Vas a arruinar a la abuela! Toma un poco más.",de:"Du machst mich noch arm! Na gut, ich gebe etwas dazu!"},{ru:"Прямо как мой дед на ярмарке торговался… Ладно, подниму цену!",en:"Bargaining just like my late husband… Fine, raising my offer!",tr:"Tıpkı rahmetli deden gibi pazarlık ediyorsun… Tamam, artırdım!",es:"Regateas igual que mi marido… ¡Vale, subo el precio!",de:"Du feilschst wie mein seliger Mann… Na gut, ich biete mehr!"}],legendSuccessLines:[{ru:"Ах, какая трогательная история!! У меня аж слёзы — держи прибавку!",en:"Oh, what a touching tale!! You moved Granny — here’s extra!",tr:"Ah, ne dokunaklı hikâye!! Gözlerim doldu — al bakalım fazlasını!",es:"¡Ay, qué historia tan conmovedora! ¡Toma un extra!",de:"Ach, was für eine rührende Geschichte!! Hier ist ein Zuschlag!"},{ru:"Правда от самой графини?! Ох, соседки ахнут! Плачу больше!",en:"Truly from a countess?! The neighbors will gasp! Paying extra!",tr:"Gerçekten bir kontesten mi?! Komşular şaşıracak! Fazlasını veriyorum!",es:"¿De una condesa de verdad?! ¡Qué envidia las vecinas! ¡Pago más!",de:"Wirklich von einer Gräfin?! Die Nachbarn werden staunen! Mehr Geld!"}],legendFailLines:[{ru:"Внучок, я 70 лет живу — сказки сразу чую! Не хитри!",en:"Sweetie, I wasn’t born yesterday — I smell tall tales a mile away!",tr:"Evladım ben 70 yaşındayım, masalı hemen anlarım! Kandırma!",es:"Cariño, tengo demasiados años para creerme ese cuento.",de:"Schätzchen, ich bin nicht von gestern — Märchen rieche ich sofort!"},{ru:"Ой, да не сочиняй! Эту байку ещё на базаре рассказывали!",en:"Oh stop making things up! I heard that yarn at the bazaar!",tr:"Uydurma bakalım! Bu masalı pazarda da anlatıyorlardı!",es:"¡No te inventes cuentos! Esa historia ya me la sé.",de:"Ach, hör auf zu flunkern! Den Trick kenne ich vom Markt!"}],refuseLines:[{ru:"Не морочь бабушке голову! Ни монеты сверх этого!",en:"Don’t try your tricks on Granny! Not a coin more!",tr:"Nineyi kandıramazsın! Tek altın fazla vermem!",es:"¡A mí no me engañas! ¡Ni una moneda más!",de:"Mach Oma nichts vor! Keine Münze mehr!"},{ru:"Ой, нет, кошелёк закрыт на замок! Бери, пока добрая.",en:"Oh no, my purse is snapped shut! Take it while I’m smiling.",tr:"Yok artık, cüzdan kapandı! İyiyken kabul et.",es:"¡Mi monedero se cerró! Acepta mientras estoy de buenas.",de:"Nein, meine Börse bleibt zu! Nimm es, solange ich nett bin."}],leaveLines:[{ru:"Тьфу на твои цены! Пойду на блошиный рынок!",en:"Outrageous prices! I’m heading to the flea market!",tr:"Bu ne fiyat! Bit pazarına gidiyorum!",es:"¡Qué robo! ¡Me voy al mercadillo!",de:"Wucherpreise! Ich gehe auf den Flohmarkt!"},{ru:"Ишь, жадина какой! Ни монеты тебе не оставлю, прощай!",en:"What a greedy rascal! Not a single coin from me, goodbye!",tr:"Ne açgözlüsün! Sana tek altın bırakmam, hoşça kal!",es:"¡Qué avaricia! Ni una moneda te dejo, ¡adiós!",de:"So ein Geizhals! Von mir siehst du keine Münze, tschüss!"}]},{id:"blogger",minLocationOrder:0,favoriteCollections:["gadgets","luxury"],startOfferMult:.96,maxPatience:3,greedFactor:.35,name:{ru:"Кира Эфир",en:"Kira Live",tr:"Selin Vlog",es:"Lia Directo",de:"Mila Live"},role:{ru:"Блогер",en:"Influencer",tr:"Fenomen",es:"Bloguera",de:"Bloggerin"},greetLines:[{ru:"Ребят, вы посмотрите на эту находку!! Для распаковки беру срочно!",en:"Chat, look at this insane find!! Need it for tonight’s stream!",tr:"Arkadaşlar şuna bakın!! Akşamki yayın için hemen almalıyım!",es:"¡Chicos, mirad esta locura! ¡Lo necesito para mi directo!",de:"Leute, schaut euch diesen Fund an!! Brauche ich für meine Sendung!"},{ru:"Эстетика 10 из 10! Давай договоримся — отмечу твой магазин в сторис!",en:"Aesthetic is 10/10! Make a deal and I’ll shout out your shop!",tr:"Estetik 10 üzerinden 10! Anlaşalım, dükkânını hikâyede paylaşayım!",es:"¡Estética de 10! ¡Hazme buen precio y etiqueto tu tienda!",de:"Ästhetik 10 von 10! Mach mir einen Deal, ich erwähne deinen Laden!"},{ru:"Я в прямом эфире! Покажи цену — чат уже ставит лайки!",en:"We’re live right now! Name your price — chat is spamming hearts!",tr:"Canlı yayındayız! Fiyatı söyle, sohbet kalp yağdırıyor!",es:"¡Estamos en directo! Dime el precio, ¡el chat está ardiendo!",de:"Wir sind live! Nenn den Preis — der Chat rastet aus!"}],favoriteGreetLines:[{ru:"О боже, это же хайп сезона!! В кадре будет смотреться на миллион просмотров!",en:"OMG, total trendsetter piece!! Guaranteed million views on camera!",tr:"Aman Tanrım, sezonun trendi!! Kamerada milyon izlenir bu!",es:"¡Madre mía, tendencia total! ¡Un millón de visitas asegurado!",de:"OMG, der totale Trend!! Garantiert eine Million Aufrufe!"},{ru:"Подписчики буквально требуют, чтобы я это купила! Делаю топ-оффер!",en:"My followers are begging me to buy this! Dropping a top offer!",tr:"Takipçiler bunu almam için yalvarıyor! En iyi teklifim geliyor!",es:"¡Mis seguidores me ruegan que lo compre! ¡Ahí va ofertón!",de:"Meine Follower flehen mich an! Ich mache ein Top-Angebot!"}],rareGreetLines:[{ru:"СТОП КАДР!! Это легендарка?! Вы только посмотрите, чат взрывается!!",en:"FREEZE FRAME!! Is that a grail?! Chat is literally exploding!!",tr:"DURUN!! Bu efsanevi mi?! Sohbet resmen çıldırdı!!",es:"¡PAUSA!! ¿Es una reliquia mítica?! ¡El chat explota!!",de:"STOPP!! Ist das ein Schatz?! Der Chat dreht völlig durch!!"},{ru:"Всё, снимаем главный выпуск года! На такой экспонат донатов не жалко!",en:"That’s my video of the year! Worth every single donation!",tr:"Yılın videosu çıktı! Tüm bağışlara değer bu parça!",es:"¡Vídeo del año asegurado! ¡Pago lo que haga falta!",de:"Video des Jahres gerettet! Dafür ist mir nichts zu teuer!"}],restoredGreetLines:[{ru:"Какой глянец!! Даже фильтр на камеру не нужен — блестит идеально!",en:"That glossy finish!! Doesn’t even need a filter — camera-ready!",tr:"Ne parlaklık ama!! Filtreye bile gerek yok, kameraya hazır!",es:"¡Qué brillo!! Ni filtro necesita, ¡listo para la cámara!",de:"Dieser Glanz!! Braucht nicht mal einen Filter — perfekt!"},{ru:"Идеальная реставрация — в крупном плане будет чистый восторг!",en:"Flawless restoration — close-up shots are gonna look unreal!",tr:"Kusursuz restorasyon — yakın çekimler efsane olacak!",es:"¡Restauración impecable! En primer plano se verá increíble.",de:"Makellos restauriert — Nahaufnahmen werden umwerfend!"}],acceptLines:[{ru:"Ролик будет огонь! Перевожу прямо сейчас!",en:"Pure viral content! Sending payment now!",tr:"Efsane içerik olacak! Hemen ödüyorum!",es:"¡Esto se hace viral! ¡Te pago ya!",de:"Das wird ein Riesenhit! Ich überweise sofort!"},{ru:"Снято и куплено! Ставьте колокольчик, мы победили!",en:"Clipped and bought! Smash that like button, we won!",tr:"Aldık bile! Beğenmeyi unutmayın, kazandık!",es:"¡Comprado y grabado! ¡Dadle al like, ganamos!",de:"Gekauft und im Kasten! Lasst ein Like da!"}],pushbackLines:[{ru:"Ладно, подписчики оценят — поднимаю ставку!",en:"Fine, my followers will love it — raising my offer!",tr:"Tamam, takipçiler bayılacak — artırıyorum!",es:"¡Vale, por mis seguidores subo la oferta!",de:"Na gut, die Zuschauer lieben es — ich biete mehr!"},{ru:"Ох, чат кричит «бери»! Окей, накину из рекламного бюджета!",en:"Chat is yelling “buy it”! Fine, tapping my sponsor budget!",tr:"Sohbet “al” diye bağırıyor! Sponsor bütçesinden ekledim!",es:"¡El chat grita que lo compre! Subo del presupuesto.",de:"Der Chat schreit „kauf es“! Na gut, ich lege drauf!"},{ru:"Ты прямо мастер интриги! Хорошо, держи плюс двадцать сверху!",en:"You love the drama! Alright, bumping the offer up!",tr:"Gerilimi seviyorsun! Tamam, teklifi yükseltiyorum!",es:"¡Te encanta el suspense! Vale, subo la apuesta.",de:"Du liebst Drama! Okay, ich schraube das Gebot hoch!"}],legendSuccessLines:[{ru:"ЧТО?! Это секретная история для обложки видео!! Доплачиваю срочно!",en:"WAIT WHAT?! That’s my thumbnail story!! Paying extra right now!",tr:"NE?! Bu tam kapak hikâyesi!! Hemen ekstra ödüyorum!",es:"¡¿QUÉ?! ¡Esa historia va directa al titular! ¡Pago más!",de:"WAS?! Das ist die perfekte Titel-Story!! Ich zahle mehr!"},{ru:"Клип сохранён! С такой легендой ролик залетит в тренды — накидываю!",en:"Clipped that! With this lore we’re trending #1 — raising my bid!",tr:"Klip alındı! Bu efsaneyle trend #1 oluruz — artırıyorum!",es:"¡Con esa leyenda somos tendencia! ¡Subo el precio!",de:"Geklippt! Mit der Story landen wir in den Trends — Zuschlag!"}],legendFailLines:[{ru:"Чат уже загуглил — фейк! Не вешай лапшу в прямом эфире!",en:"Chat just fact-checked you — fake! Don’t bluff live on stream!",tr:"Sohbet hemen araştırdı — sahte! Yayında yutturamazsın!",es:"¡El chat ya lo buscó y es falso! ¡No mientas en directo!",de:"Der Chat hat gegoogelt — Fake! Kein Bluff im Livestream!"},{ru:"Красивый кликбейт, но я сама блогер — вижу монтаж за версту!",en:"Cute clickbait, but I’m an influencer — I spot hype a mile away!",tr:"Güzel tık tuzağı ama benim işim bu — yemem!",es:"Buen clickbait, pero yo vivo de esto — no cuela.",de:"Netter Clickbait, aber ich bin vom Fach — zieht nicht!"}],refuseLines:[{ru:"Зрители пишут, что слишком дорого! Оставляю старую цену.",en:"Chat says that’s way overpriced! Keeping my offer.",tr:"Sohbet çok pahalı diyor! Teklifim aynı kalıyor.",es:"¡Mis seguidores dicen que es muy caro! Mantengo mi oferta.",de:"Die Zuschauer sagen überteuert! Mein Gebot bleibt gleich."},{ru:"Сорри, за такую цену меня отменят! Выше не пойду.",en:"Sorry, I’d get roasted for paying more! Offer stays put.",tr:"Üzgünüm, daha fazlası olmaz! Teklifim sabit.",es:"Lo siento, no puedo subir más. Mi oferta sigue igual.",de:"Sorry, mehr zahle ich nicht! Das Gebot bleibt."}],leaveLines:[{ru:"Не, без спонсора слишком дорого. Всем пока!",en:"Nah, too pricy without a sponsor. Bye chat!",tr:"Sponsorsuz çok pahalı. Görüşürüz!",es:"Demasiado caro sin patrocinador. ¡Chao!",de:"Ohne Sponsor zu teuer. Tschüss Leute!"},{ru:"Закрываем стрим, здесь цены космос! Увидимся в другом выпуске!",en:"Ending stream, these prices are wild! See ya next episode!",tr:"Yayını kapatıyorum, fiyatlar uçmuş! Sonra görüşürüz!",es:"¡Corto directo, qué precios! ¡Nos vemos en otro vídeo!",de:"Stream aus, die Preise sind irre! Bis zur nächsten Folge!"}]},{id:"dj",minLocationOrder:0,favoriteCollections:["retro","gadgets"],startOfferMult:.94,maxPatience:4,greedFactor:.32,name:{ru:"Денис Ритм",en:"DJ Beat",tr:"DJ Ritim",es:"DJ Ritmo",de:"DJ Beat"},role:{ru:"Диджей",en:"Retro DJ",tr:"Retro DJ",es:"DJ Retro",de:"Retro-DJ"},greetLines:[{ru:"Йоу! Чувствую отличный вайб от этой вещицы — давай в ритме сделки!",en:"Yo! Feeling serious groove off this piece — let’s drop a deal!",tr:"Yo! Bu parçadan süper enerji aldım — ritmi yakalayalım!",es:"¡Ey! ¡Esta pieza tiene muy buen rollo! ¡Cerramos trato!",de:"Yo! Richtig guter Vibe an dem Teil — lass uns einen Deal droppen!"},{ru:"После ночного сета заскочил к тебе! Есть что‑нибудь стильное?",en:"Swung by right after my late set! Got something fresh?",tr:"Gece setinden çıkıp geldim! Havalı bir şey mi var?",es:"¡Vengo directo de mi sesión! ¿Qué tienes de bueno?",de:"Komme direkt vom Nacht-Set! Hast du was Stylisches?"},{ru:"Приятная находка! Поставлю в студии рядом с вертушками.",en:"Sweet find! It’ll look sick next to my turntables.",tr:"Tatlı parça! Pikaplarımın yanında harika durur.",es:"¡Buen hallazgo! Quedará brutal junto a mis platos.",de:"Starker Fund! Macht sich super neben meinen Turntables."}],favoriteGreetLines:[{ru:"О да, чистый аналоговый кайф!! Я такие штуки ищу по всем клубам!",en:"Oh yeah, pure analog magic!! I’ve been hunting one like this!",tr:"İşte bu, saf analog büyüsü!! Her yerde bunu arıyordum!",es:"¡Oh sí, pura magia retro!! ¡Llevo meses buscándolo!",de:"Oh ja, pure Analog-Magie!! Danach suche ich schon ewig!"},{ru:"Бит сразу ускорился!! Это 100% мой стиль — забираю в студию!",en:"My BPM just spiked!! 100% my vibe — taking it to the booth!",tr:"Ritim hemen hızlandı!! %100 benim tarzım, stüdyoya götürüyorum!",es:"¡Me subió el ritmo!! ¡100% mi estilo, va a mi cabina!",de:"Mein Puls geht hoch!! 100 % mein Stil — ab ins Studio damit!"}],rareGreetLines:[{ru:"УАУ!! Это же главный хит всей коллекции — хэдлайнер вечера!!",en:"WHOA!! Total headliner piece — pure platinum energy!!",tr:"VAY!! Gecenin yıldızı bu — platin seviye parça!!",es:"¡GUAU!! ¡El cabeza de cartel de tu tienda! ¡Nivel platino!!",de:"WHOA!! Absoluter Headliner — pures Platin-Level!!"},{ru:"Зал бы взорвался, если б я показал это со сцены! Готов платить щедро!",en:"The crowd would lose it if I held this on stage! Paying a fortune!",tr:"Bunu sahnede göstersem salon yıkılır! Cömert ödüyorum!",es:"¡El público enloquecería viendo esto! ¡Te pago de lujo!",de:"Die Menge würde ausrasten! Dafür zahle ich richtig gut!"}],restoredGreetLines:[{ru:"Звучит и блестит чисто, без единого скрипа! Респект за реставрацию!",en:"Crisp, clean, zero static! Big respect for the polish!",tr:"Tertemiz, tek çizik yok! Restorasyona büyük saygı!",es:"¡Limpio y brillante, cero ruido! ¡Mis respetos por el pulido!",de:"Glasklar poliert, kein Kratzer! Großer Respekt für die Arbeit!"},{ru:"Ремастер просто на уровне! Как будто снова 1984‑й — добавляю к ставке!",en:"Studio-grade remaster! Looks mint — boosting my offer!",tr:"Stüdyo kalitesinde yenileme! Teklifi yükseltiyorum!",es:"¡Remasterización de estudio! Subo la oferta por ese brillo.",de:"Studio-Remaster vom Feinsten! Dafür lege ich gern drauf!"}],acceptLines:[{ru:"Еее, чёткий ремикс! Спасибо за сделку, бро!",en:"Yeah, smooth mix! Pleasure doing business!",tr:"İşte süper miks! Harika anlaşmaydı!",es:"¡Buena mezcla! ¡Un placer hacer tratos!",de:"Yeah, sauberer Mix! Danke für den Deal!"},{ru:"Дроп засчитан! Погнал обмывать покупку на танцполе!",en:"Beat dropped! Taking this straight to the party!",tr:"Ritim tuttu! Bunu hemen kutlamaya götürüyorum!",es:"¡Trato cerrado! ¡Directo a celebrarlo a la pista!",de:"Deal gedroppt! Ab damit auf die Tanzfläche!"}],pushbackLines:[{ru:"Окей, качаешь цену вверх! Добавлю басов и купюр!",en:"Okay, turning the volume up! Adding extra bass and cash!",tr:"Tamam, sesi açıyorsun! Biraz daha nakit ekledim!",es:"¡Subiendo el volumen! Añado un poco más de pasta.",de:"Okay, du drehst auf! Ich packe noch was drauf!"},{ru:"Поймал твой ритм — держи сверху, но не перегружай микшер!",en:"Caught your groove — raising my bid, don’t clip the mix!",tr:"Ritmini yakaladım — artırıyorum ama fazla zorlama!",es:"¡Pillo tu ritmo! Subo la oferta, pero sin saturar.",de:"Verstanden — ich erhöhe, aber übersteuere nicht!"},{ru:"За классный лот не жалко! Ещё чуть‑чуть накину с гонорара!",en:"Worth it for a cool find! Dipping into my gig pay!",tr:"Güzel parça için değer! Sahne kazancımdan ekledim!",es:"¡Vale la pena! Saco un extra de mi bolo de anoche.",de:"Für das Teil lohnt es sich! Noch ein Extra aus meiner Gage!"}],legendSuccessLines:[{ru:"ДА ЛАДНО?! Это реально с легендарного концерта?! Забираю дороже!!",en:"NO WAY?! Backstage tour history?! Raising my bid immediately!!",tr:"YOK ARTIK?! Efsane konserden mi kalma?! Hemen artırıyorum!!",es:"¿EN SERIO?! ¿Historia de gira legendaria?! ¡Subo el precio ya!!",de:"ECHT?! Von einer legendären Tour?! Ich biete sofort mehr!!"},{ru:"Мурашки по коже, бро! Такая легенда стоит бонуса — накидываю!",en:"Chills, man! A legend like that deserves a bonus!",tr:"Tüylerim diken diken oldu! Bu efsaneye bonus şart!",es:"¡Piel de gallina! ¡Una leyenda así merece un bonus!",de:"Gänsehaut pur! So eine Story verdient einen Bonus!"}],legendFailLines:[{ru:"Ха, этот трек я уже слышал — явный фальстарт, приятель!",en:"Haha, I’ve heard that sample before — total bluff, pal!",tr:"Haha, bu melodiyi daha önce duydum — yemezler dostum!",es:"Ja, ese truco ya me lo conozco — ¡puro cuento!",de:"Haha, den Sample kenne ich schon — klarer Bluff!"},{ru:"Фальшивая нота! Давай без выдумок, по честному ритму.",en:"Off-key note! Drop the fiction and keep it real.",tr:"Detone oldu! Hikâyeyi bırak, gerçeğe dönelim.",es:"¡Nota falsa! Deja los cuentos y vamos al grano.",de:"Falscher Ton! Lass die Märchen und bleib ehrlich."}],refuseLines:[{ru:"Стоп‑кран! Микшер уже в красной зоне — выше не подниму!",en:"Hold up! Levels are peaking in the red — that’s my max!",tr:"Dur bakalım! Ses kırmızıya vurdu — daha fazla çıkamam!",es:"¡Frena! Ya estoy en zona roja — no subo más.",de:"Stopp! Der Pegel ist im roten Bereich — mehr geht nicht!"},{ru:"Не, так темп сбивается! Моя ставка прежняя.",en:"Nah, that kills the vibe! My offer stays right here.",tr:"Yok, ritim bozuldu! Teklifim aynı kalıyor.",es:"¡Eso corta el rollo! Mi oferta no se mueve.",de:"Nee, das killt den Vibe! Mein Gebot bleibt."}],leaveLines:[{ru:"Не совпали по частоте… Погнал я на саундчек, бывай!",en:"Wrong frequency… Gotta bounce to soundcheck, peace!",tr:"Frekans tutmadı… Ses provasına kaçıyorum, görüşürüz!",es:"No conectamos… Me voy a la prueba de sonido, ¡nos vemos!",de:"Falsche Frequenz… Ich muss zum Soundcheck, ciao!"},{ru:"Слишком жёсткий прайс, бро. Выключаю пластинку — пока!",en:"Too steep, bro. Pulling the needle — catch you later!",tr:"Fiyat çok sert dostum. İğneyi kaldırıyorum — hoşça kal!",es:"Demasiado caro. Levanto la aguja — ¡hasta otra!",de:"Zu heftiger Preis. Ich nehme die Nadel runter — tschüss!"}]},{id:"collector",minLocationOrder:0,favoriteCollections:["retro","antiques","art"],startOfferMult:1.04,maxPatience:3,greedFactor:.38,name:{ru:"Артур Грей",en:"Arthur Grey",tr:"Kemal Bey",es:"Arturo Vega",de:"Arthur Grau"},role:{ru:"Коллекционер",en:"Collector",tr:"Koleksiyoner",es:"Coleccionista",de:"Sammler"},greetLines:[{ru:"Изумительный экземпляр! Именно его не хватает в моей витрине.",en:"Exquisite specimen! The missing jewel of my cabinet.",tr:"Harika bir parça! Vitrinimdeki eksik mücevher.",es:"¡Pieza exquisita! La joya que falta en mi vitrina.",de:"Vorzügliches Stück! Es fehlt in meiner Vitrine."},{ru:"Позвольте взглянуть через монокль… Любопытная вещица!",en:"Allow me a closer look through my monocle… Quite intriguing!",tr:"Monoklümden bir bakayım… Oldukça ilgi çekici!",es:"Permítame mirarlo con mi monóculo… ¡Muy interesante!",de:"Gestatten Sie einen Blick durch mein Monokel… Faszinierend!"},{ru:"Добрый день! У вас сегодня весьма достойный лот на прилавке.",en:"Good day! A remarkably respectable lot on your counter today.",tr:"İyi günler! Tezgâhınızda bugün gayet değerli bir parça var.",es:"¡Buenas! Hoy tiene una pieza muy digna sobre el mostrador.",de:"Guten Tag! Ein äußerst ansehnliches Stück auf Ihrem Tresen."}],favoriteGreetLines:[{ru:"Ах, моя профильная эпоха!! Я собираю этот каталог уже двадцать лет!",en:"Ah, my specialty era!! I’ve curated this series for twenty years!",tr:"Ah, tam uzmanlık dönemim!! Yirmi yıldır bu seriyi topluyorum!",es:"¡Ah, mi época favorita! ¡Llevo veinte años coleccionándola!",de:"Ah, genau mein Sammelgebiet!! Seit zwanzig Jahren suche ich das!"},{ru:"Невероятная удача! Этот экспонат закроет пробел в моей главной коллекции.",en:"Splendid fortune! This fills the exact gap in my prized showcase.",tr:"Büyük şans! Baş köşemdeki o boşluğu tam dolduracak.",es:"¡Qué fortuna! Completa el hueco exacto de mi vitrina principal.",de:"Welch ein Glück! Das schließt die Lücke in meiner Sammlung."}],rareGreetLines:[{ru:"Господи помилуй, да это же музейный раритет!! У меня дрожит монокль!",en:"Good heavens, a true museum rarity!! My monocle is trembling!",tr:"Aman Yarabbi, gerçek bir müze nadidesi!! Monoklüm titriyor!",es:"¡Santo cielo, una rareza de museo! ¡Me tiembla el monóculo!",de:"Gütiger Himmel, eine echte Rarität!! Mein Monokel zittert!"},{ru:"Подобный экземпляр встречается раз в десятилетие! Предлагаю высший разряд.",en:"A piece like this surfaces once a decade! Offering my finest sum.",tr:"Böylesi on yılda bir çıkar! En seçkin teklifimi sunuyorum.",es:"¡Algo así aparece una vez por década! Le ofrezco lo mejor.",de:"So etwas taucht nur einmal im Jahrzehnt auf! Mein bestes Gebot."}],restoredGreetLines:[{ru:"Браво! Бережная реставрация сохранила всю патину и благородный блеск.",en:"Bravo! Careful restoration preserved every ounce of noble luster.",tr:"Bravo! Özenli restorasyon tüm asaletini korumuş.",es:"¡Bravo! Una restauración delicada que conserva todo su esplendor.",de:"Bravo! Die sorgfältige Restaurierung bewahrt den edlen Glanz."},{ru:"Безупречное состояние — каталожный класс «А»! Оценю по достоинству.",en:"Immaculate grade-A condition! I shall price it accordingly.",tr:"Kusursuz A sınıfı kondisyon! Hakkını fazlasıyla vereceğim.",es:"¡Estado impecable de catálogo! Lo pagaré como merece.",de:"Makelloser Sammlerzustand! Das honoriere ich gebührend."}],acceptLines:[{ru:"Великолепная сделка. Приятно иметь дело со знатоком!",en:"Splendid deal. A pleasure trading with an expert!",tr:"Muhteşem anlaşma. Bir uzmanla çalışmak zevkti!",es:"¡Trato espléndido! Un placer tratar con expertos.",de:"Hervorragender Handel. Ein Vergnügen!"},{ru:"Благодарю сердечно! Этот предмет займёт почётное место под стеклом.",en:"My warmest thanks! It shall rest in a place of honor.",tr:"Gönülden teşekkürler! Cam vitrinimin baş köşesinde olacak.",es:"¡Mil gracias! Ocupará un lugar de honor en mi vitrina.",de:"Herzlichen Dank! Es bekommt einen Ehrenplatz unter Glas."}],pushbackLines:[{ru:"Вы знаете истинную цену вещей… Хорошо, добавлю.",en:"You know true value… Very well, I’ll increase it.",tr:"Gerçek değerini biliyorsun… Pekâlâ, artırıyorum.",es:"Conoces su valor… Muy bien, ofrezco más.",de:"Sie kennen den wahren Wert… Nun gut, ich erhöhe."},{ru:"Тонкий аргумент, коллега. Позволю себе пересмотреть оценку вверх.",en:"A refined point, colleague. I shall revise my appraisal upward.",tr:"İnce bir nokta. Değerlememi yukarı çekiyorum.",es:"Buen argumento, colega. Reviso mi tasación al alza.",de:"Ein feines Argument. Ich korrigiere mein Gebot nach oben."},{ru:"Непростой вы переговорщик… Но ради витрины соглашусь на надбавку.",en:"A shrewd negotiator… Very well, for the cabinet I’ll add more.",tr:"Çetin bir pazarlıkçısınız… Vitrinim uğruna biraz daha ekliyorum.",es:"Negociador astuto… Bien, por mi colección subo un poco.",de:"Ein kluger Verhandler… Für meine Vitrine lege ich drauf."}],legendSuccessLines:[{ru:"Невероятный провенанс!! Как я мог забыть эту главу истории — доплачиваю!",en:"Astonishing provenance!! How could I forget that chapter — raising my bid!",tr:"İnanılmaz bir köken!! Bu tarihi nasıl unuttum — teklifi artırıyorum!",es:"¡Qué procedencia tan asombrosa!! ¡Subo la tasación de inmediato!",de:"Erstaunliche Provenienz!! Wie konnte ich das vergessen — ich biete mehr!"},{ru:"Провенанс подтверждает ценность втройне! Снимаю шляпу и добавляю сумму.",en:"Such lineage triples its prestige! Hats off — adding to my offer.",tr:"Bu soyağacı değerini üçe katlar! Şapka çıkarıp artırıyorum.",es:"¡Ese linaje multiplica su prestigio! Me quito el sombrero y pago más.",de:"Diese Herkunft adelt das Stück! Hut ab — ich erhöhe deutlich."}],legendFailLines:[{ru:"Помилуйте, я наизусть знаю все архивы — этой истории там нет!",en:"Forgive me, I know the archives by heart — no such tale exists!",tr:"Affedersiniz, arşivleri ezbere bilirim — böyle bir kayıt yok!",es:"Disculpe, conozco los archivos de memoria — ¡eso es inventado!",de:"Verzeihung, ich kenne die Archive auswendig — das stimmt nicht!"},{ru:"Увлекательная басня, но мой справочник утверждает обратное.",en:"A charming fable, yet my reference guide says otherwise.",tr:"Hoş bir masal ama rehber kitabım aksini söylüyor.",es:"Fábula encantadora, pero mi catálogo dice lo contrario.",de:"Ein nettes Märchen, doch mein Katalog sagt etwas anderes."}],refuseLines:[{ru:"Увольте, мой каталог оценивает это скромнее. Цена прежняя.",en:"Pardon me, my appraisal says otherwise. My offer stands.",tr:"Kusura bakma, kataloğum farklı diyor. Teklifim sabit.",es:"Lo siento, mi tasación no da más. Mantengo la oferta.",de:"Verzeihung, meine Schätzung liegt darunter. Das Gebot bleibt."},{ru:"Джентльмен не переплачивает сверх разума. Сумма неизменна.",en:"A gentleman never overpays beyond reason. My figure holds.",tr:"Bir beyefendi mantığın ötesinde ödemez. Rakam sabit.",es:"Un caballero no paga sin medida. Mantengo mi cifra.",de:"Ein Gentleman zahlt nicht blind drauf. Mein Gebot steht."}],leaveLines:[{ru:"Увы, даже коллекционер знает предел. До встречи.",en:"Alas, even a collector has limits. Good day.",tr:"Ne yazık ki bir koleksiyonerin de sınırı vardır.",es:"Incluso un coleccionista tiene límites. Adiós.",de:"Selbst ein Sammler hat Grenzen. Auf Wiedersehen."},{ru:"Придётся подождать следующего аукциона. Всего наилучшего.",en:"I shall await the next estate sale. Farewell.",tr:"Bir sonraki mezatı bekleyeceğim. Hoşça kalın.",es:"Esperaré a la próxima subasta. Que tenga buen día.",de:"Ich warte auf die nächste Auktion. Leben Sie wohl."}]},{id:"agent",minLocationOrder:0,favoriteCollections:["secret","gadgets"],startOfferMult:1.1,maxPatience:2,greedFactor:.44,name:{ru:"Агент Х",en:"Agent X",tr:"Ajan X",es:"Agente X",de:"Agent X"},role:{ru:"Тайный агент",en:"Secret Agent",tr:"Gizli Ajan",es:"Agente Secreto",de:"Geheimagent"},greetLines:[{ru:"Этот предмет не должен попасть в прессу. Предлагаю щедрую сумму.",en:"This item cannot reach the press. Here is a discreet offer.",tr:"Bu eşya basına sızmamalı. Gizli ve cömert bir teklif.",es:"Esto no debe llegar a la prensa. Oferta discreta.",de:"Das darf nicht an die Presse. Ein diskretes Angebot."},{ru:"Камеры выключены? Отлично. Выкупаю объект без лишних вопросов.",en:"Cameras off? Good. Acquiring the asset, no questions asked.",tr:"Kameralar kapalı mı? Güzel. Soru sormadan alıyorum.",es:"¿Cámaras apagadas? Bien. Compro el objeto sin preguntas.",de:"Kameras aus? Gut. Ich übernehme das Objekt diskret."},{ru:"Центр отследил посылку до твоего стола. Закроем вопрос тихо.",en:"HQ traced the parcel to your desk. Let’s settle this quietly.",tr:"Merkez paketi masana kadar izledi. Sessizce halledelim.",es:"La central rastreó el paquete hasta aquí. Cerremos en silencio.",de:"Die Zentrale hat das Paket bis hier verfolgt. Lösen wir es leise."}],favoriteGreetLines:[{ru:"Объект под грифом «Совершенно секретно»… Откуда он у тебя?! Плачу премиум.",en:"Classified clearance item… Where did you get this?! Paying top tier.",tr:"Çok gizli seviye nesne… Bunu nereden buldun?! En yüksek ücreti veriyorum.",es:"Material clasificado… ¿De dónde salió?! Pago tarifa especial.",de:"Streng geheimes Objekt… Woher hast du das?! Zahle Höchstpreis."},{ru:"Спецотдел искал это три года. Отдай мне — и получишь щедрый гонорар.",en:"Special Ops searched three years for this. Hand it over for top pay.",tr:"Özel birim bunu üç yıldır arıyordu. Ver, cömert ödeyeyim.",es:"Llevamos tres años buscándolo. Entrégalo por una suma generosa.",de:"Wir suchen das seit drei Jahren. Übergib es gegen Top-Honorar."}],rareGreetLines:[{ru:"Код красный!! Это артефакт уровня «Омега» — бюджет снят с лимитов!",en:"Code Red!! Omega-level artifact — HQ just lifted the budget cap!",tr:"Kırmızı kod!! Omega seviyesi eser — bütçe limiti kaldırıldı!",es:"¡Código Rojo!! Artefacto nivel Omega — ¡presupuesto ilimitado!",de:"Code Rot!! Omega-Artefakt — das Budgetlimit wurde aufgehoben!"},{ru:"Если об этом узнают конкуренты, начнётся буря. Выкупаю немедленно!",en:"If rivals learn of this, chaos follows. Acquiring immediately!",tr:"Rakipler duyarsa kıyamet kopar. Derhal satın alıyorum!",es:"Si los rivales se enteran, habrá problemas. ¡Lo compro ya!",de:"Wenn Rivalen davon erfahren, gibt es Ärger. Sofortiger Kauf!"}],restoredGreetLines:[{ru:"Ни единого отпечатка и идеальная чистка… Работаешь как профи.",en:"Zero fingerprints and spotless polish… You work like a pro.",tr:"Sıfır parmak izi, kusursuz temizlik… Profesyonel gibi çalışıyorsun.",es:"Sin huellas y pulido perfecto… Trabajas como un profesional.",de:"Keine Fingerabdrücke, makellos sauber… Profi-Arbeit."},{ru:"Скрытая маркировка очищена идеально. Центр добавит премию за аккуратность.",en:"Hidden markings preserved cleanly. HQ approves a precision bonus.",tr:"Gizli işaretler kusursuz korunmuş. Merkez prim onaylıyor.",es:"Marcas ocultas intactas. La central aprueba una prima extra.",de:"Versteckte Zeichen perfekt erhalten. Die Zentrale zahlt Bonus."}],acceptLines:[{ru:"Мы никогда не встречались. Чемодан с оплатой у тебя.",en:"We never met. The payment is already cleared.",tr:"Hiç tanışmadık. Ödeme hesabında.",es:"Nunca nos vimos. El pago está listo.",de:"Wir haben uns nie gesehen. Zahlung erfolgt."},{ru:"Объект изъят. Перевод прошёл через три офшора — всё чисто.",en:"Asset secured. Wire cleared cleanly — stay discreet.",tr:"Nesne güvende. Transfer temiz geçti — sessiz kal.",es:"Objeto asegurado. Transferencia limpia — guarda silencio.",de:"Objekt gesichert. Überweisung sauber durch — bleib diskret."}],pushbackLines:[{ru:"Опасная настойчивость… Запросил доп. бюджет у Центра.",en:"Bold move… HQ approved a slight increase.",tr:"Cesur hamle… Merkez küçük bir artış onayladı.",es:"Audaz… La central aprobó un aumento.",de:"Mutig… Die Zentrale genehmigt einen Zuschlag."},{ru:"Хладнокровный торг. Одобряю — добавляю из резервного фонда.",en:"Ice-cold nerve. Impressive — drawing from the black fund.",tr:"Soğukkanlı pazarlık. Etkileyici — yedek fondan ekledim.",es:"Nervios de acero. Saco un extra del fondo reservado.",de:"Eiskalte Nerven. Ich greife in den Geheimfonds."},{ru:"Умеешь давить… Ладно, шифрую перевод на более крупную сумму.",en:"You know leverage… Fine, encrypting a larger transfer.",tr:"Baskı yapmayı biliyorsun… Tamam, daha yüksek transfer onaylandı.",es:"Sabes presionar… Vale, autorizo una transferencia mayor.",de:"Du kennst deinen Hebel… Gut, höherer Betrag freigegeben."}],legendSuccessLines:[{ru:"Стой… Это совпадает с досье «Сектор‑7»! Срочно поднимаю оплату!",en:"Wait… That matches Dossier Sector-7! Raising clearance pay now!",tr:"Dur… Bu Sektör-7 dosyasıyla örtüşüyor! Ödemeyi hemen artırıyorum!",es:"Espera… ¡Coincide con el dossier Sector-7! ¡Subo el pago ya!",de:"Moment… Das passt zu Akte Sektor-7! Zahle sofort deutlich mehr!"},{ru:"Ценные разведданные! За эту деталь Центр доплатит сверху.",en:"Valuable intel! HQ will gladly pay extra for that lead.",tr:"Değerli istihbarat! Merkez bu detay için ekstra öder.",es:"¡Información valiosa! La central paga extra por ese dato.",de:"Wertvolle Info! Für diesen Hinweis legt die Zentrale drauf."}],legendFailLines:[{ru:"Дезинформация. Мой детектор лжи сработал с первой секунды.",en:"Disinformation. My lie detector flagged that immediately.",tr:"Dezenformasyon. Yalan dedektörüm anında öttü.",es:"Desinformación. Detecto un engaño al instante.",de:"Desinformation. Mein Lügendetektor schlägt sofort an."},{ru:"Не пытайся водить агента за нос — слабая легенда.",en:"Don’t try to play a field agent — weak cover story.",tr:"Bir ajanı kandırmaya çalışma — zayıf hikâye.",es:"No intentes engañar a un agente — coartada floja.",de:"Versuch keinen Agenten zu täuschen — schwache Tarnstory."}],refuseLines:[{ru:"Центр отклонил надбавку. Прежняя цена — окончательная.",en:"HQ denied the increase. The current offer is final.",tr:"Merkez artışı reddetti. Mevcut teklif son.",es:"La central rechazó la subida. La oferta no cambia.",de:"Die Zentrale lehnt ab. Das aktuelle Gebot bleibt."},{ru:"Лимит операции исчерпан. Бери предложенное, пока я здесь.",en:"Mission budget capped. Accept now while I’m still here.",tr:"Operasyon bütçesi doldu. Buradayken kabul et.",es:"Presupuesto al límite. Acepta mientras sigo aquí.",de:"Missionsbudget erschöpft. Nimm es an, solange ich da bin."}],leaveLines:[{ru:"Сделка скомпрометирована. Исчезаю.",en:"Deal compromised. Vanishing.",tr:"Anlaşma bozuldu. Kayboluyorum.",es:"Trato comprometido. Me retiro.",de:"Geschäft gefährdet. Ich verschwinde."},{ru:"Связь прервана. Этот разговор не состоялся.",en:"Comms cut. This meeting never happened.",tr:"Bağlantı kesildi. Bu görüşme hiç olmadı.",es:"Comunicación cortada. Esta reunión nunca existió.",de:"Kontakt abgebrochen. Dieses Treffen fand nie statt."}]},{id:"jeweler",minLocationOrder:1,favoriteCollections:["luxury","antiques"],startOfferMult:1.06,maxPatience:3,greedFactor:.4,name:{ru:"Мадам Софи",en:"Madam Sophie",tr:"Madam Sofi",es:"Madame Sofía",de:"Madame Sophie"},role:{ru:"Ювелир‑оценщик",en:"Gem Appraiser",tr:"Mücevher Uzmanı",es:"Joyera Tasadora",de:"Juwelierin"},greetLines:[{ru:"Бонжур! Позвольте проверить огранку и пробу через мою лупу…",en:"Bonjour! Let me inspect the cut and hallmark through my loupe…",tr:"Bonjour! Büyütecimle işçiliğine ve ayarına bir bakayım…",es:"¡Bonjour! Permítame revisar el tallado con mi lupa…",de:"Bonjour! Lassen Sie mich Schliff und Punze mit meiner Lupe prüfen…"},{ru:"В моей лавке ценят только изящество. Что вы приберегли сегодня?",en:"My boutique deals only in elegance. What have you uncovered?",tr:"Butiğimde sadece zarafet geçer. Bugün ne buldunuz?",es:"En mi boutique solo entra elegancia. ¿Qué ha descubierto hoy?",de:"In meiner Boutique zählt nur Eleganz. Was haben Sie entdeckt?"},{ru:"У вас тонкий вкус — вещь достойна бархатной подушечки.",en:"Fine taste — this piece deserves a velvet cushion.",tr:"Zarif bir seçim — kadife yastığa layık bir parça.",es:"Buen gusto — esta pieza merece un cojín de terciopelo.",de:"Feiner Geschmack — dieses Stück verdient ein Samtkissen."}],favoriteGreetLines:[{ru:"О, шарман!! Какая игра света — мой бутик заберёт это без раздумий!",en:"Oh, charmant!! Such brilliance — my boutique must have this!",tr:"Ah, muhteşem!! Bu ışıltı — butiğim bunu hemen almalı!",es:"¡Oh, qué maravilla!! ¡Ese brillo es para mi boutique!",de:"Oh, charmant!! Welch ein Funkeln — meine Boutique muss das haben!"},{ru:"Настоящий люкс не спутаешь ни с чем! Предлагаю достойную цену.",en:"True luxury is unmistakable! Allowing a generous appraisal.",tr:"Gerçek lüks hemen belli olur! Cömert bir değerleme sunuyorum.",es:"¡El verdadero lujo es inconfundible! Le ofrezco una suma digna.",de:"Echter Luxus ist unverkennbar! Ein großzügiges Gebot für Sie."}],rareGreetLines:[{ru:"Мон дьё!! Чистейшие караты и королевский уровень — вы сделали мой день!",en:"Mon Dieu!! Royal caliber brilliance — you’ve dazzled me!",tr:"Aman Tanrım!! Kraliyet kalitesinde ışıltı — gözlerim kamaştı!",es:"¡Mon Dieu!! ¡Calidad real! ¡Me ha dejado deslumbrada!",de:"Mon Dieu!! Königliches Kaliber — Sie haben mich verzaubert!"},{ru:"За таким шедевром в Женеве выстроилась бы очередь! Беру по высшей ставке!",en:"Geneva collectors would queue all week for this! Top bid!",tr:"Cenevre’de bunun için sıraya girerlerdi! En yüksek teklifim!",es:"¡En Ginebra harían cola por esto! ¡Mi puja más alta!",de:"In Genf stünde man Schlange dafür! Mein Höchstgebot!"}],restoredGreetLines:[{ru:"О, какая зеркальная полировка!! В лупу не видно ни царапинки!",en:"Oh, mirror-grade polish!! Not a hairline scratch under my loupe!",tr:"Ayna gibi parlatılmış!! Büyüteçle bile tek çizik görünmüyor!",es:"¡Pulido de espejo!! ¡Ni un rasguño bajo mi lupa!",de:"Spiegelglanz-Politur!! Unter meiner Lupe kein einziger Kratzer!"},{ru:"Чистота работы и подлинное клеймо — вы прирождённый ювелир!",en:"Crisp finish and pristine hallmark — you’ve got a jeweler’s touch!",tr:"Kusursuz işçilik ve damga — doğuştan kuyumcu gibisiniz!",es:"¡Acabado impecable y sello intacto! ¡Manos de joyero!",de:"Reine Arbeit und echte Punze — Sie haben das Händchen einer Juwelierin!"}],acceptLines:[{ru:"Мерси боку! Упакую в бархатный футляр лично.",en:"Merci beaucoup! I’ll place it in velvet myself.",tr:"Merci! Bunu bizzat kadife kutuya koyacağım.",es:"¡Merci! Lo guardaré en terciopelo personalmente.",de:"Merci beaucoup! Das bette ich persönlich auf Samt."},{ru:"Изысканная сделка! Заглядывайте, если найдёте ещё блеск!",en:"An exquisite transaction! Call me whenever more sparkle arrives!",tr:"Zarif bir anlaşma! Yeni ışıltılar gelince haber verin!",es:"¡Trato exquisito! Avíseme cuando llegue más brillo.",de:"Ein erlesener Handel! Melden Sie sich bei neuen Kostbarkeiten!"}],pushbackLines:[{ru:"Ах, вы умеете ценить блеск… Хорошо, подниму ставку!",en:"Ah, you know your luster… Very well, raising my offer!",tr:"Parıltının değerini biliyorsunuz… Pekâlâ, artırıyorum!",es:"Ah, conoce bien el valor… Muy bien, ¡subo la oferta!",de:"Sie kennen den Wert von Glanz… Nun gut, ich erhöhe!"},{ru:"Смело, но справедливо. Для такой вещицы добавлю сверху.",en:"Bold, yet fair. For a gem like this, I’ll add extra.",tr:"Cesur ama adil. Bu parça için biraz daha eklerim.",es:"Atrevido, pero justo. Por esta joya añado un extra.",de:"Mutig, aber fair. Für dieses Schmuckstück lege ich drauf."},{ru:"Тонкая торговля, браво! Иду вам навстречу.",en:"Delicate bargaining, bravo! Meeting you higher.",tr:"Zarif pazarlık, bravo! Sizin için yükseltiyorum.",es:"¡Regateo elegante, bravo! Subo un poco más.",de:"Elegantes Feilschen, bravo! Ich komme Ihnen entgegen."}],legendSuccessLines:[{ru:"Из частной шкатулки парижского дома?! Ах, беру дороже без споров!",en:"From a Parisian private vault?! Oh, paying extra without hesitation!",tr:"Parisli özel bir koleksiyondan mı?! Hiç düşünmeden artırıyorum!",es:"¿De una caja privada de París?! ¡Pago más sin dudarlo!",de:"Aus einer Pariser Privatschatulle?! Ich zahle sofort mehr!"},{ru:"Какой романтичный провенанс!! Мои клиентки влюбятся — повышаю цену!",en:"What romantic provenance!! My clients will adore it — raising bid!",tr:"Ne romantik bir geçmiş!! Müşterilerim bayılacak — artırıyorum!",es:"¡Qué historia tan romántica!! Mis clientas la adorarán — ¡subo!",de:"Welch romantische Herkunft!! Meine Kundinnen werden es lieben!"}],legendFailLines:[{ru:"Ох, не обманывайте ювелира — лупа видит всё, и фальшь тоже!",en:"Oh please, never bluff a gemologist — my loupe sees right through it!",tr:"Kuyumcuyu kandıramazsınız — büyütecim her şeyi görür!",es:"No engañe a una joyera — ¡mi lupa lo ve todo!",de:"Täuschen Sie keine Juwelierin — meine Lupe durchschaut alles!"},{ru:"Прелестная выдумка, но проба говорит совсем о другом.",en:"A lovely story, darling, yet the hallmark says otherwise.",tr:"Hoş bir hikâye tatlım ama damga başka şey söylüyor.",es:"Bonito cuento, pero el contraste dice lo contrario.",de:"Hübsche Geschichte, doch die Punze spricht eine andere Sprache."}],refuseLines:[{ru:"Пардон, но это уже выше цены бутика. Моё предложение прежнее.",en:"Pardon, that exceeds boutique pricing. My offer remains.",tr:"Pardon, bu butik fiyatını aşıyor. Teklifim değişmez.",es:"Pardon, supera el precio de boutique. Mantengo mi oferta.",de:"Pardon, das übersteigt den Boutiquepreis. Mein Gebot bleibt."},{ru:"Увы, ни каратом больше. Рекомендую принять сейчас.",en:"Alas, not a carat higher. I advise accepting now.",tr:"Maalesef bir karat bile fazla olmaz. Kabul etmenizi öneririm.",es:"Ni un quilate más. Le aconsejo aceptar ahora.",de:"Kein Karat mehr. Ich empfehle, jetzt anzunehmen."}],leaveLines:[{ru:"Оревуар! С такими ценами я лучше загляну в Париж.",en:"Au revoir! At those prices I’ll shop in Paris instead.",tr:"Au revoir! Bu fiyatlarla Paris’ten alışveriş yaparım.",es:"¡Au revoir! Con esos precios compro mejor en París.",de:"Au revoir! Bei diesen Preisen kaufe ich lieber in Paris."},{ru:"Увы, не сошлись во вкусах. Прощайте!",en:"Alas, our tastes don’t align. Farewell!",tr:"Ne yazık ki anlaşamadık. Hoşça kalın!",es:"No coincidimos en cifras. ¡Hasta pronto!",de:"Leider passen unsere Vorstellungen nicht. Auf Wiedersehen!"}]},{id:"businessman",minLocationOrder:2,favoriteCollections:["luxury","art"],startOfferMult:1.1,maxPatience:3,greedFactor:.38,name:{ru:"Виктор В.",en:"Victor V.",tr:"Hakan V.",es:"Víctor V.",de:"Viktor V."},role:{ru:"Магнат",en:"Tycoon",tr:"İş İnsanı",es:"Magnate",de:"Geschäftsmann"},greetLines:[{ru:"Время — деньги. Называй цену, плачу наличкой прямо здесь.",en:"Time is money. Solid cash right now, no drama.",tr:"Vakit nakittir. Hemen nakit öderim, uzatmayalım.",es:"El tiempo es oro. Pago en efectivo ahora mismo.",de:"Zeit ist Geld. Ich zahle sofort bar."},{ru:"У меня вертолёт через пять минут. Берём сделку быстро и чётко.",en:"My chopper leaves in five. Fast deal, clean cash.",tr:"Helikopterim beş dakikaya kalkıyor. Hızlı ve net anlaşalım.",es:"Mi helicóptero sale en cinco minutos. Trato rápido.",de:"Mein Helikopter hebt gleich ab. Schneller Deal, bares Geld."},{ru:"Солидная вещь для кабинета в небоскрёбе. Вот моё предложение.",en:"Solid centerpiece for my penthouse office. Here’s my offer.",tr:"Gökdelendeki ofisime yakışır. İşte teklifim.",es:"Buena pieza para mi despacho en el ático. Mi oferta.",de:"Passend für mein Penthouse-Büro. Hier ist mein Angebot."}],favoriteGreetLines:[{ru:"Статусная вещь! Партнёры сразу поймут, с кем имеют дело. Беру дорого.",en:"Pure status symbol! My partners will respect this. Paying high.",tr:"Tam statü sembolü! Ortaklarım bayılacak. Yüksek ödüyorum.",es:"¡Puro símbolo de estatus! Mis socios lo admirarán. Pago alto.",de:"Pures Statussymbol! Meine Partner werden staunen. Top-Gebot."},{ru:"Вот это уровень! Такие активы только растут в цене — даю сильный оффер.",en:"Now that’s executive class! Assets like this appreciate fast.",tr:"İşte kalite bu! Böyle varlıklar hep değerlenir — güçlü teklif.",es:"¡Eso es clase ejecutiva! Activos así siempre suben de valor.",de:"Das ist Spitzenklasse! Solche Werte steigen rasant — starkes Gebot."}],rareGreetLines:[{ru:"Трофей высшего эшелона!! Не торгуясь выкладываю чек — смотри цифры!",en:"Top-tier trophy asset!! Signing a fat check right now!",tr:"Üst düzey bir ganimet!! Hemen dolgun bir çek yazıyorum!",es:"¡Un trofeo de primera división! ¡Firmo un gran cheque ya!",de:"Eine Trophäe der Extraklasse!! Ich schreibe sofort einen Scheck!"},{ru:"Такую вещь не стыдно поставить в зале совета директоров. Беру по крупному!",en:"Boardroom-worthy masterpiece. Putting serious money on the table!",tr:"Yönetim kurulu salonuna yakışır. Masaya ciddi para koyuyorum!",es:"Digno de mi sala de juntas. ¡Pongo dinero serio sobre la mesa!",de:"Reif für den Vorstandssaal. Ich lege ordentlich Geld auf den Tisch!"}],restoredGreetLines:[{ru:"Презентабельный вид, идеальная полировка. Уважаю качество — доплачу.",en:"Executive presentation, flawless polish. I pay for quality.",tr:"Kusursuz sunum ve parlaklık. Kalitenin hakkını öderim.",es:"Presentación impecable. Respeto la calidad — pago extra.",de:"Erstklassig hergerichtet. Qualität bezahle ich gern extra."},{ru:"Никакого брака, всё доведено до блеска. Вот это сервис.",en:"Zero flaws, finished to perfection. Now that’s service.",tr:"Sıfır kusur, mükemmel işçilik. İşte hizmet budur.",es:"Cero defectos, brillo perfecto. Así da gusto hacer negocios.",de:"Makellos aufbereitet. So stelle ich mir Service vor."}],acceptLines:[{ru:"Чётко. Вот за это уважаю профессионалов.",en:"Sharp deal. I respect a true pro.",tr:"Net anlaşma. Profesyonellere saygı duyarım.",es:"Rápido y limpio. Así se hacen negocios.",de:"Sauberes Geschäft. Ich schätze Profis."},{ru:"Сделка закрыта. Секретарь заберёт коробку через минуту.",en:"Closed. My assistant will pick it up in a minute.",tr:"Anlaştık. Asistanım bir dakikaya teslim alır.",es:"Trato cerrado. Mi asistente pasará a recogerlo.",de:"Erledigt. Mein Assistent holt es gleich ab."}],pushbackLines:[{ru:"Жёстко торгуешься! Ладно, но это последний шаг.",en:"Tough negotiator! Fine, but don’t push your luck.",tr:"Sert pazarlıkçı! Tamam ama son teklifim.",es:"¡Negocias duro! Vale, pero no abuses.",de:"Harter Verhandler! Na gut, aber mein letztes Wort."},{ru:"Хватка акулы. Одобряю — поднимаю чек.",en:"Shark instincts. I like it — bumping the check.",tr:"Köpekbalığı içgüdüsü. Beğendim — çeki artırıyorum.",es:"Instinto de tiburón. Me gusta — subo el cheque.",de:"Haifisch-Instinkt. Gefällt mir — ich erhöhe den Scheck."},{ru:"Хорошо, убедил цифрами. Накидываю, но дальше без игр.",en:"Fair enough, you know margins. Adding more, no games.",tr:"Tamam, hesabı biliyorsun. Artırıyorum ama son.",es:"Sabes de márgenes. Subo un poco, sin más rodeos.",de:"Gut, du kennst deine Marge. Zuschlag, aber keine Spielchen."}],legendSuccessLines:[{ru:"Эту историю я расскажу на закрытом ужине инвесторов! Доплачиваю!",en:"I’ll tell that story at the billionaire gala! Paying extra!",tr:"Bu hikâyeyi yatırımcı yemeğinde anlatırım! Fazlasını ödüyorum!",es:"¡Contaré esa historia en la cena de inversores! ¡Pago más!",de:"Die Geschichte erzähle ich beim Investoren-Dinner! Zuschlag!"},{ru:"История продаёт дороже золота. Блестящий питч — повышаю ставку!",en:"Prestige sells better than gold. Brilliant pitch — raising bid!",tr:"Prestij altından değerlidir. Harika sunum — artırıyorum!",es:"El prestigio vale más que el oro. ¡Buen discurso, subo!",de:"Prestige verkauft sich besser als Gold. Starker Pitch — mehr Geld!"}],legendFailLines:[{ru:"Я таких презентаций по десять в день слушаю. Слабо.",en:"I hear ten pitches like that before lunch. Weak.",tr:"Günde on tane böyle sunum dinliyorum. Zayıf.",es:"Escucho diez discursos así al día. Muy flojo.",de:"Solche Pitches höre ich zehnmal am Tag. Schwach."},{ru:"Дешёвый маркетинг на меня не работает. Ближе к делу.",en:"Cheap marketing doesn’t work on me. Stick to business.",tr:"Ucuz pazarlama bana sökmez. İşe odaklan.",es:"El marketing barato no funciona conmigo. Al grano.",de:"Billiges Marketing zieht bei mir nicht. Zur Sache."}],refuseLines:[{ru:"Не перегибай. Моё предложение на столе — бери или уходи.",en:"Don’t push it. My offer is on the table — take it or leave it.",tr:"Abartma. Teklifim masada — ya kabul et ya bırak.",es:"No te pases. Mi oferta sigue igual, tómalo o déjalo.",de:"Übertreib nicht. Mein Gebot steht — nimm es oder lass es."},{ru:"Это потолок рынка. Переплачивать я не привык.",en:"That’s market ceiling. I never overpay.",tr:"Piyasa tavanı bu. Fazla ödemeye alışık değilim.",es:"Es el techo del mercado. No pago de más.",de:"Das ist die Obergrenze. Ich zahle niemals drauf."}],leaveLines:[{ru:"Не трать моё время. Сделка отменена.",en:"Don’t waste my time. Deal’s off.",tr:"Vaktimi harcama. Anlaşma iptal.",es:"No me hagas perder el tiempo. Se acabó.",de:"Verschwende nicht meine Zeit. Abgebrochen."},{ru:"У меня есть дела поважнее. Куплю у конкурентов.",en:"I have bigger deals waiting. Buying elsewhere.",tr:"Daha önemli işlerim var. Başkasından alırım.",es:"Tengo negocios más importantes. Compraré en otro sitio.",de:"Ich habe Wichtigeres zu tun. Ich kaufe woanders."}]},{id:"curator",minLocationOrder:3,favoriteCollections:["art","luxury","antiques"],startOfferMult:1.12,maxPatience:3,greedFactor:.36,name:{ru:"Лео Вальс",en:"Leo Waltz",tr:"Leo Vals",es:"Leo Vals",de:"Leo Walz"},role:{ru:"Арт‑куратор",en:"Art Curator",tr:"Sanat Küratörü",es:"Curador de Arte",de:"Kunstkurator"},greetLines:[{ru:"Ах, какая композиция! Моя галерея жаждет свежих шедевров.",en:"Ah, what composition! My gallery craves bold masterpieces.",tr:"Ah, ne kompozisyon! Galerim taze başyapıtlara aç.",es:"¡Ah, qué composición! Mi galería ansía nuevas obras maestras.",de:"Ah, welch eine Komposition! Meine Galerie sucht Meisterwerke."},{ru:"Приветствую, маэстро! Позвольте оценить ауру этого экспоната…",en:"Greetings, maestro! Let me feel the aura of this piece…",tr:"Selamlar maestro! Bu eserin aurasını hissedeyim…",es:"¡Saludos, maestro! Déjeme sentir el aura de esta obra…",de:"Grüße, Maestro! Lassen Sie mich die Aura dieses Werks spüren…"},{ru:"Свет падает идеально — этот лот рождён для главной выставки!",en:"The lighting hits just right — born for my autumn exhibition!",tr:"Işık tam vurmuş — sonbahar sergim için doğmuş bu parça!",es:"La luz cae perfecta — ¡nació para mi próxima exposición!",de:"Das Licht fällt perfekt — geschaffen für meine Ausstellung!"}],favoriteGreetLines:[{ru:"О, чистая поэзия форм!! Зал галереи уже освобождает центральный подиум!",en:"Oh, pure visual poetry!! Clearing the center pedestal right now!",tr:"Saf görsel şiir!! Galerinin baş kaidesini hemen boşaltıyorum!",es:"¡Pura poesía visual!! ¡Despejo el pedestal central ahora mismo!",de:"Oh, reine Poesie der Formen!! Ich räume das Hauptpodest frei!"},{ru:"Какой темперамент, какая линия!! Я обязан выкупить это для вечности!",en:"Such expression, such line!! I must acquire this for posterity!",tr:"Ne ifade, ne çizgi!! Bunu geleceğe taşımalıyım!",es:"¡Qué trazo, qué alma!! ¡Debo adquirirla para la posteridad!",de:"Welch Ausdruck, welche Linie!! Das muss für die Ewigkeit in die Galerie!"}],rareGreetLines:[{ru:"МАГНИФИК!! Это шедевр эпохи — критики заплачут от восторга!!",en:"MAGNIFIQUE!! A defining masterpiece — critics will weep with joy!!",tr:"MUHTEŞEM!! Çağın başyapıtı — eleştirmenler sevinçten ağlayacak!!",es:"¡MAGNÍFICO!! ¡Una obra cumbre! ¡Los críticos llorarán de emoción!!",de:"MAGNIFIQUE!! Ein Jahrhundertwerk — die Kritiker werden weinen!!"},{ru:"Я отменяю все торги — отдайте этот шедевр моей галерее за щедрую сумму!",en:"Cancel the other bids — grant this triumph to my gallery!",tr:"Tüm teklifleri iptal edin — bu zaferi galerime verin!",es:"¡Cancelen las demás pujas! ¡Esta joya debe estar en mi galería!",de:"Alle anderen Gebote stoppen — dieses Werk gehört in meine Galerie!"}],restoredGreetLines:[{ru:"Вы реставратор от бога! Ни один мазок и штрих не потерян — браво!",en:"A restorer of genius! Every delicate detail sings again — bravo!",tr:"Doğuştan restoratörsünüz! Her detay yeniden parlıyor — bravo!",es:"¡Restaurador genial! ¡Cada detalle vuelve a brillar — bravo!",de:"Ein genialer Restaurator! Jedes Detail leuchtet wieder — bravo!"},{ru:"Музейная сохранность, готово на обложку каталога! Поднимаю оценку.",en:"Catalog-cover condition! Worth an immediate curator’s bonus.",tr:"Katalog kapağına layık kondisyon! Küratör primi ekliyorum.",es:"¡Nivel portada de catálogo! Merece un extra de curador.",de:"Katalog-Titelbild-Qualität! Dafür gibt es einen Kurator-Bonus."}],acceptLines:[{ru:"Браво! Жду вас в первом ряду на открытии вернисажа!",en:"Bravo! Saving you a front-row seat at the vernissage!",tr:"Bravo! Sergi açılışında ön sıradan yeriniz hazır!",es:"¡Bravo! Le reservo primera fila en la inauguración.",de:"Bravo! Ich reserviere Ihnen die erste Reihe zur Vernissage!"},{ru:"Искусство торжествует! Сделка достойна аплодисментов!",en:"Art triumphs! A deal worthy of a standing ovation!",tr:"Sanat kazandı! Ayakta alkışlanacak bir anlaşma!",es:"¡Triunfa el arte! ¡Un trato digno de ovación!",de:"Die Kunst triumphiert! Ein Handel, der Applaus verdient!"}],pushbackLines:[{ru:"Ах, тонкий вкус требует жертв… Хорошо, расширяю фонд галереи!",en:"Ah, fine taste demands sacrifice… Expanding the gallery fund!",tr:"İnce zevk fedakârlık ister… Galeri fonunu genişletiyorum!",es:"El buen gusto exige sacrificios… ¡Amplío el fondo!",de:"Feiner Geschmack hat seinen Preis… Ich erweitere das Budget!"},{ru:"Вы торгуетесь как сам Дали! Блестяще — добавляю сумму!",en:"You bargain like Dalí himself! Brilliant — adding more!",tr:"Dalí gibi pazarlık ediyorsunuz! Harika — artırıyorum!",es:"¡Regatea como el propio Dalí! ¡Brillante, subo el precio!",de:"Sie feilschen wie Dalí persönlich! Brillant — ich erhöhe!"},{ru:"Ради прекрасного нельзя скупиться… Принимайте новую ставку!",en:"One must never skimp on beauty… Accept my higher offer!",tr:"Güzellikten kısılmaz… Yeni teklifimi kabul edin!",es:"No se escatima en belleza… ¡Acepte mi nueva oferta!",de:"An Schönheit darf man nicht sparen… Mein höheres Gebot!"}],legendSuccessLines:[{ru:"Драма, страсть, тайна!! Эта легенда сделает выставку бессмертной — плачу больше!",en:"Drama, passion, mystery!! That backstory makes the exhibit immortal!",tr:"Dram, tutku, gizem!! Bu hikâye sergiyi ölümsüz kılar — fazlasını veriyorum!",es:"¡Drama, pasión, misterio!! ¡Esa historia inmortaliza la obra — pago más!",de:"Drama, Leidenschaft, Geheimnis!! Diese Story macht die Schau unsterblich!"},{ru:"Гениальный контекст!! Я уже слышу вздохи публики — удваиваю восторг и цену!",en:"Genius context!! I can already hear the crowd gasp — raising my bid!",tr:"Dâhice bir bağlam!! Kalabalığın hayranlığını şimdiden duyuyorum!",es:"¡Contexto genial!! Ya oigo los suspiros del público — ¡subo!",de:"Genialer Kontext!! Ich höre das Staunen schon — ich zahle mehr!"}],legendFailLines:[{ru:"Фи, какой китч! Слишком театрально даже для моего вернисажа!",en:"Pah, pure kitsch! Too melodramatic even for my gallery!",tr:"Pöh, tam bir klişe! Benim sergim için bile fazla abartılı!",es:"¡Puro kitsch! Demasiado teatral incluso para mi galería.",de:"Pfui, purer Kitsch! Zu theatralisch selbst für meine Galerie!"},{ru:"Красивый этюд, но фальшь я слышу с первой ноты.",en:"A cute sketch, yet I spot insincerity at first glance.",tr:"Sevimli bir deneme ama yapaylığı ilk bakışta anlarım.",es:"Bonito boceto, pero noto la falsedad al instante.",de:"Nette Skizze, aber Unechtheit erkenne ich sofort."}],refuseLines:[{ru:"Увы, меценаты не подпишут чек выше. Предложение прежнее.",en:"Alas, my patrons won’t sign higher. The offer stands.",tr:"Maalesef hamilerim daha fazlasını onaylamaz. Teklifim sabit.",es:"Mis mecenas no firmarán más alto. Mantengo mi oferta.",de:"Meine Mäzene genehmigen nicht mehr. Das Gebot bleibt."},{ru:"Искусство бесценно, но бюджет выставки — конечен. Берите сейчас.",en:"Art is priceless, yet budgets are finite. Accept now.",tr:"Sanat paha biçilmez ama bütçe sınırlı. Şimdi kabul edin.",es:"El arte no tiene precio, pero el presupuesto sí.",de:"Kunst ist unbezahlbar, mein Budget leider nicht."}],leaveLines:[{ru:"Трагедия! Непонятый гений уходит в закат. Прощайте!",en:"Tragedy! A misunderstood curator departs. Adieu!",tr:"Trajedi! Anlaşılamayan küratör gidiyor. Elveda!",es:"¡Tragedia! Este curador incomprendido se retira. ¡Adieu!",de:"Tragödie! Ein verkannter Kurator zieht von dannen. Adieu!"},{ru:"У вас нет души романтика! Выставка обойдётся без этого лота.",en:"No romantic soul! My exhibition shall manage without it.",tr:"Romantik ruhunuz yok! Sergim bu parçasız da olur.",es:"¡Sin alma de artista! Mi exposición seguirá sin esta obra.",de:"Keine romantische Seele! Meine Schau kommt ohne aus."}]},{id:"professor",minLocationOrder:4,favoriteCollections:["secret","antiques","gadgets"],startOfferMult:1.18,maxPatience:3,greedFactor:.34,name:{ru:"Профессор Орлов",en:"Prof. Orlov",tr:"Prof. Orlov",es:"Prof. Orlov",de:"Prof. Orlow"},role:{ru:"Исследователь",en:"Artifact Scholar",tr:"Araştırmacı",es:"Investigador",de:"Forscher"},greetLines:[{ru:"Эврика!! Не двигайтесь — я должен изучить этот образец в лаборатории!",en:"Eureka!! Hold still — I must study this specimen in my lab!",tr:"Evreka!! Kıpırdama — bunu laboratuvarda incelemeliyim!",es:"¡Eureka!! ¡No te muevas, necesito analizar esto en mi laboratorio!",de:"Heureka!! Stillhalten — das muss sofort in mein Labor!"},{ru:"Любопытнейший артефакт! Мои очки так и сверкают от предвкушения!",en:"Fascinating artifact! My goggles are practically sparkling!",tr:"Müthiş bir eser! Gözlüklerim heyecandan parlıyor!",es:"¡Artefacto fascinante! ¡Mis gafas brillan de emoción!",de:"Faszinierendes Artefakt! Meine Schutzbrille funkelt vor Neugier!"},{ru:"Институт выделил грант на редкие находки — давайте договоримся!",en:"The Institute granted fresh research funds — let’s make a deal!",tr:"Enstitü nadir buluntular için fon ayırdı — anlaşalım!",es:"El Instituto aprobó fondos para hallazgos raros — ¡cerremos trato!",de:"Das Institut gab Forschungsgelder frei — machen wir einen Deal!"}],favoriteGreetLines:[{ru:"НЕВЕРОЯТНО!! Я писал диссертацию об этом феномене!! Покупаю немедленно!",en:"ASTONISHING!! I wrote a whole thesis on this phenomenon!! Buying now!",tr:"İNANILMAZ!! Bunun hakkında tez yazmıştım!! Derhal alıyorum!",es:"¡ASOMBROSO!! ¡Escribí mi tesis sobre este fenómeno!! ¡Lo compro ya!",de:"UNGLAUBLICH!! Darüber schrieb ich meine Dissertation!! Sofort gekauft!"},{ru:"Святые атомы!! Мои расчёты были верны — это подлинное чудо науки!",en:"Great Scott!! My equations were right — a true marvel of science!",tr:"Vay canına!! Hesaplarım doğru çıktı — gerçek bir bilim harikası!",es:"¡Santo cielo!! ¡Mis cálculos eran correctos — una maravilla!",de:"Heilige Atome!! Meine Berechnungen stimmten — ein Wunder!"}],rareGreetLines:[{ru:"НОБЕЛЕВСКАЯ ПРЕМИЯ У НАС В КАРМАНЕ!! Отдаю весь грант до последней монеты!!",en:"THE NOBEL PRIZE IS OURS!! Putting my entire research grant down!!",tr:"NOBEL ÖDÜLÜ CEBİMİZDE!! Tüm araştırma fonumu masaya koyuyorum!!",es:"¡EL PREMIO NOBEL ES NUESTRO!! ¡Pongo toda mi beca sobre la mesa!!",de:"DER NOBELPREIS IST UNSER!! Ich setze den ganzen Forschungsetat ein!!"},{ru:"Аномалия высшего порядка!! За всю экспедицию я не видел ничего подобного!",en:"A first-order anomaly!! Never seen anything like it in 40 expeditions!",tr:"Birinci sınıf bir anomali!! 40 keşifte böylesini görmedim!",es:"¡Anomalía de primer orden!! ¡Jamás vi algo así en mis expediciones!",de:"Eine Anomalie erster Güte!! Nie gesehen auf 40 Expeditionen!"}],restoredGreetLines:[{ru:"Очищено с хирургической точностью! Все микросхемы и руны читаются!",en:"Cleaned with surgical precision! Every rune and seam is legible!",tr:"Cerrahi hassasiyetle temizlenmiş! Her detay okunuyor!",es:"¡Limpiado con precisión quirúrgica! ¡Se lee cada marca!",de:"Chirurgisch genau gereinigt! Jede Gravur ist lesbar!"},{ru:"Никакого окисления — образец готов для спектрометра! Накину премию!",en:"Zero oxidation — straight to the spectrometer! Adding a bonus!",tr:"Sıfır oksitlenme — doğrudan incelemeye hazır! Prim ekliyorum!",es:"Cero oxidación — ¡listo para análisis! Añado un extra.",de:"Keine Oxidation — direkt fürs Spektrometer! Bonus obendrauf!"}],acceptLines:[{ru:"Фантастика! Упомяну ваш магазин в своей научной статье!",en:"Fantastic! I’ll cite your shop in my next paper!",tr:"Harika! Bir sonraki makalemde dükkânınıza teşekkür edeceğim!",es:"¡Fantástico! ¡Citaré tu tienda en mi próximo artículo!",de:"Fantastisch! Ich zitiere deinen Laden in meiner Publikation!"},{ru:"Наука благодарит вас! Скорее в лабораторию, пока энергия не угасла!",en:"Science thanks you! Off to the lab before the readings fade!",tr:"Bilim size minnettar! Ölçümler kaybolmadan laboratuvara!",es:"¡La ciencia te lo agradece! ¡Corro al laboratorio!",de:"Die Wissenschaft dankt! Schnell ins Labor damit!"}],pushbackLines:[{ru:"Хм, любопытная экономическая гипотеза… Ладно, увеличу грант!",en:"Hmm, intriguing economic hypothesis… Fine, expanding the grant!",tr:"Hmm, ilginç bir ekonomik hipotez… Tamam, fonu artırıyorum!",es:"Hmm, interesante hipótesis… ¡Bueno, amplío la subvención!",de:"Hmm, spannende Wirtschaftshypothese… Ich erhöhe den Etat!"},{ru:"Ради великого открытия денег не считают! Добавляю к ставке!",en:"One cannot skimp on discovery! Adding extra funds!",tr:"Büyük keşiflerde hesap yapılmaz! Ek fon koyuyorum!",es:"¡No se ahorra ante un descubrimiento! Subo el presupuesto.",de:"Für große Entdeckungen spart man nicht! Ich lege drauf!"},{ru:"Вы убедительны, коллега! Выписываю дополнительный ордер.",en:"Persuasive argument, colleague! Authorizing extra funds.",tr:"İkna edicisiniz meslektaşım! Ek ödenek çıkarıyorum.",es:"Muy convincente, colega. Autorizo un fondo adicional.",de:"Überzeugend, Kollege! Ich gebe zusätzliche Mittel frei."}],legendSuccessLines:[{ru:"БОЖЕ МОЙ!! Это недостающее звено моей теории!! Плачу максимум!!",en:"MY GOODNESS!! That’s the missing link in my theory!! Paying extra!!",tr:"AMAN ALLAH’IM!! Teorimdeki eksik halka bu!! Ekstra ödüyorum!!",es:"¡CIELOS!! ¡El eslabón perdido de mi teoría!! ¡Pago mucho más!!",de:"MEINE GÜTE!! Das fehlende Glied meiner Theorie!! Sofort mehr Geld!!"},{ru:"Записываю каждое слово!! С такими данными университет удвоит бюджет!",en:"Writing down every word!! With this clue, the university will cheer!",tr:"Her kelimeyi not alıyorum!! Bu ipucu paha biçilmez!",es:"¡Apunto cada palabra!! ¡Con ese dato subo la oferta ya!",de:"Ich notiere jedes Wort!! Mit diesem Hinweis zahle ich gern mehr!"}],legendFailLines:[{ru:"Антинаучно! Мои приборы показывают чистую фантазию, голубчик!",en:"Unscientific! My instruments detect pure fiction, my friend!",tr:"Bilim dışı! Cihazlarım saf hayal gücü tespit etti!",es:"¡Anticientífico! ¡Mis instrumentos detectan pura fantasía!",de:"Unwissenschaftlich! Meine Geräte messen reine Fantasie!"},{ru:"Хм, эта гипотеза не проходит проверку фактами! Не обманете.",en:"Hmm, that hypothesis fails peer review! Nice try.",tr:"Hmm, bu hipotez kontrolden geçemedi! İyi denemeydi.",es:"Esa hipótesis no supera la revisión. Buen intento.",de:"Diese Hypothese besteht keinen Faktencheck! Netter Versuch."}],refuseLines:[{ru:"Декан и так схватится за сердце! Выше этой суммы никак.",en:"The Dean will already faint! Impossible to go higher.",tr:"Dekan zaten kalpten gidecek! Bundan fazlası imkânsız.",es:"¡El decano ya se va a desmayar! No puedo subir más.",de:"Der Dekan kippt ohnehin um! Mehr geht wirklich nicht."},{ru:"Расчёты точны: мой лимит достигнут. Предложение в силе.",en:"My math is final: grant limit reached. Offer stands.",tr:"Hesap kesin: fon limitine ulaştım. Teklifim geçerli.",es:"Cálculo exacto: límite alcanzado. Mi oferta sigue en pie.",de:"Meine Rechnung steht: Etatgrenze erreicht. Gebot bleibt."}],leaveLines:[{ru:"Ох, несоизмеримые затраты! Вернусь к чертежам — до свидания!",en:"Oh dear, unsustainable costs! Back to the chalkboard — farewell!",tr:"Ah, bütçe dayanmaz! Tahtamın başına dönüyorum — hoşça kalın!",es:"¡Coste insostenible! Vuelvo a mis cálculos — ¡adiós!",de:"Untragbare Kosten! Zurück an die Tafel — auf Wiedersehen!"},{ru:"Эксперимент с торгом провален! Ухожу искать новый грант.",en:"Bargaining experiment failed! Off to apply for another grant.",tr:"Pazarlık deneyi başarısız! Yeni fon aramaya gidiyorum.",es:"¡Experimento fallido! Me voy a pedir otra beca.",de:"Verhandlungsexperiment gescheitert! Ich beantrage neue Mittel."}]}],e="#2B1B12";function de(n,t="happy",i){const s=`cust-${n}-${t}`;let r="",a="",l="#FEF3C7",d="#FFFBEB";switch(n){case"student":{l="#BAE6FD",d="#E0F2FE";const o=Ae(s,t);r=o.defs,a=o.art;break}case"grandma":{l="#FCE7F3",d="#FDF2F8";const o=Be(s,t);r=o.defs,a=o.art;break}case"blogger":{l="#EDE9FE",d="#F5F3FF";const o=ze(s,t);r=o.defs,a=o.art;break}case"collector":{l="#FEF3C7",d="#FFFBEB";const o=De(s,t);r=o.defs,a=o.art;break}case"businessman":{l="#DBEAFE",d="#EFF6FF";const o=Ge(s,t);r=o.defs,a=o.art;break}case"agent":{l="#A7F3D0",d="#ECFDF5";const o=Te(s,t);r=o.defs,a=o.art;break}case"dj":{l="#99F6E4",d="#F0FDFA";const o=Pe(s,t);r=o.defs,a=o.art;break}case"jeweler":{l="#D1FAE5",d="#ECFDF5";const o=He(s,t);r=o.defs,a=o.art;break}case"curator":{l="#FFE4E6",d="#FFF1F2";const o=Ie(s,t);r=o.defs,a=o.art;break}case"professor":{l="#E0E7FF",d="#EEF2FF";const o=Qe(s,t);r=o.defs,a=o.art;break}}const k=!!i?.transparent,f=k?"":`
      <rect width="180" height="180" fill="${l}"/>
      <circle cx="90" cy="96" r="68" fill="${d}"/>
    `;return`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="${k?"0 0 180 196":"0 0 180 180"}" overflow="visible">
      <defs>
        <clipPath id="${s}-frame"><rect x="-16" y="-12" width="212" height="${k?236:192}"/></clipPath>
        ${r}
      </defs>
      ${f}
      <g clip-path="url(#${s}-frame)" stroke-linejoin="round" stroke-linecap="round">
        ${a}
      </g>
    </svg>
  `}function D(n,t=152,i=32){return n==="angry"?`
      <g transform="translate(${t}, ${i}) rotate(8)">
        <circle cx="0" cy="0" r="13.5" fill="#FFFDF6" stroke="${e}" stroke-width="2.4"/>
        <path d="M-6.8,-2.8 Q-2,-2 -2.8,-6.8" fill="none" stroke="#E6224C" stroke-width="2.6"/>
        <path d="M2.8,-6.8 Q2,-2 6.8,-2.8" fill="none" stroke="#E6224C" stroke-width="2.6"/>
        <path d="M-6.8,2.8 Q-2,2 -2.8,6.8" fill="none" stroke="#E6224C" stroke-width="2.6"/>
        <path d="M2.8,6.8 Q2,2 6.8,2.8" fill="none" stroke="#E6224C" stroke-width="2.6"/>
      </g>
    `:""}function H(n,t,i){const{lx:s,rx:r,y:a,rxEye:l=6.2,ryEye:d=6.8,iris:k="#2B1B12",irisHi:f,lashes:m=!1,skin:c}=i,o=(u,h)=>{const $=`${n}-eye-${h?"r":"l"}`,E=h?1:-1,M=Math.min(l,d)*.78,v=t==="neutral"?1.5:0,C=t==="angry"?.9:.2,w=m?`<path d="M${u+E*(l-1.2)} ${a-2.6} Q${u+E*(l+3.6)} ${a-4.8} ${u+E*(l+5.2)} ${a-7.2}" fill="none" stroke="${e}" stroke-width="2.3"/>
         <path d="M${u+E*(l+.1)} ${a+.1} Q${u+E*(l+3.2)} ${a-1.1} ${u+E*(l+4.2)} ${a-2.6}" fill="none" stroke="${e}" stroke-width="1.8"/>`:"";let A=`
      <path d="M${u-l-.8} ${a-1.2} Q${u} ${a-d-2.2} ${u+l+.8} ${a-1.2}" fill="none" stroke="${e}" stroke-width="${m?"3":"2.7"}"/>
    `,G="";if(t==="neutral")G=`<rect x="${u-l-3}" y="${a-d-3}" width="${(l+3)*2}" height="${d+2}" fill="${c}"/>`,A=`<path d="M${u-l-1.2} ${a-1} Q${u} ${a-.1} ${u+l+1.2} ${a-1}" fill="none" stroke="${e}" stroke-width="2.6"/>`;else if(t==="angry"){const F=a-d*.55,B=a+.4,I=u-l-2,N=u+l+2,J=h?B:F,Y=h?F:B;G=`<polygon points="${I},${a-d-4} ${N},${a-d-4} ${N},${Y} ${I},${J}" fill="${c}"/>`,A=`<line x1="${I+.8}" y1="${J}" x2="${N-.8}" y2="${Y}" stroke="${e}" stroke-width="2.7"/>`}const V=f?`<path d="M${u+v-M*.55} ${a+C+M*.45} Q${u+v} ${a+C+M*.92} ${u+v+M*.55} ${a+C+M*.45}" fill="none" stroke="${f}" stroke-width="1.6" opacity="0.85"/>`:"";return`
      <defs>
        <clipPath id="${$}">
          <ellipse cx="${u}" cy="${a}" rx="${l}" ry="${d}"/>
        </clipPath>
      </defs>
      <!-- Soft warm eye white without heavy staring bottom ring -->
      <ellipse cx="${u}" cy="${a}" rx="${l}" ry="${d}" fill="#FFFDF6" stroke="rgba(43,27,18,0.22)" stroke-width="1.1"/>
      <g clip-path="url(#${$})">
        <!-- Rich glossy iris + pupil -->
        <circle cx="${u+v}" cy="${a+C}" r="${M}" fill="${k}"/>
        <circle cx="${u+v}" cy="${a+C}" r="${M*.52}" fill="#170E09"/>
        ${V}
        <!-- Dual crisp warm studio catchlights -->
        <circle cx="${u+v-M*.36}" cy="${a+C-M*.36}" r="1.95" fill="#FFFDF6"/>
        <circle cx="${u+v+M*.34}" cy="${a+C+M*.35}" r="0.95" fill="#FFFDF6" opacity="0.88"/>
        ${G}
      </g>
      ${A}
      ${w}
    `};return o(s,!1)+o(r,!0)}function Ae(n,t){const i="#F6CBA6",s="#DDA67D",r="#5C3A23",a="#3E2514",l="#8E5F3E",d="#3B6FA6",k="#558AC2",f="#254C78",m="#EE5B3B",c="#FF8C6B",o="#2C3440",u=`
    <linearGradient id="${n}-denim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${k}"/>
      <stop offset="55%" stop-color="${d}"/>
      <stop offset="100%" stop-color="${f}"/>
    </linearGradient>
    <linearGradient id="${n}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#FCE0C6"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#E7B38B"/>
    </linearGradient>
  `;let h="",g="";t==="happy"?(h=`
      <path d="M62 71 Q71 67 80 70" fill="none" stroke="${a}" stroke-width="3.2"/>
      <path d="M100 70 Q109 67 118 71" fill="none" stroke="${a}" stroke-width="3.2"/>
    `,g=`<path d="M78 106 Q91 114 104 104" fill="none" stroke="${e}" stroke-width="2.7"/>`):t==="neutral"?(h=`
      <line x1="62" y1="72" x2="80" y2="72" stroke="${a}" stroke-width="3.2"/>
      <path d="M100 70 Q109 65 118 70" fill="none" stroke="${a}" stroke-width="3.2"/>
    `,g=`<path d="M80 108 Q90 106 101 107" fill="none" stroke="${e}" stroke-width="2.7"/>`):(h=`
      <path d="M62 68 L81 75" stroke="${a}" stroke-width="3.6"/>
      <path d="M118 68 L99 75" stroke="${a}" stroke-width="3.6"/>
    `,g=`<path d="M78 111 Q90 104 102 111" fill="none" stroke="${e}" stroke-width="2.9"/>`);const $=`
    <!-- Open Indigo Denim Overshirt / Collegiate Jacket (extended cleanly behind counter) -->
    <path d="M21 218 L23 184 C27 147 44 136 68 133 H112 C136 136 153 147 157 184 L159 218 Z" fill="url(#${n}-denim)" stroke="${e}" stroke-width="3.2"/>
    <path d="M128 136 C146 143 154 156 156 184 L158 218 H136 V184 C135 162 130 146 121 136 Z" fill="${f}" opacity="0.34"/>

    <!-- Warm Cream Graphic Tee Underneath -->
    <path d="M68 133 H112 L109 218 H71 Z" fill="#FFF8EB" stroke="${e}" stroke-width="2.5"/>
    <!-- Subtle retro varsity chest stripes on tee -->
    <rect x="72" y="168" width="36" height="6" fill="${m}" opacity="0.88"/>
    <rect x="72" y="177" width="36" height="3.5" fill="${d}" opacity="0.82"/>
    <path d="M71 133 H109 L109 218 H71 Z" fill="none" stroke="${e}" stroke-width="2.3"/>

    <!-- Denim Jacket Folded Collar & Open Front Edges -->
    <path d="M64 133 L73 134 L74 218 H61 L55 154 L62 146 L57 141 Z" fill="${k}" stroke="${e}" stroke-width="2.5"/>
    <path d="M116 133 L107 134 L106 218 H119 L125 154 L118 146 L123 141 Z" fill="${d}" stroke="${e}" stroke-width="2.5"/>
    <!-- Subtle denim breast pocket on viewer's right -->
    <path d="M122 162 H140 V176 C140 179 137 181 131 181 C125 181 122 179 122 176 Z" fill="${f}" opacity="0.35" stroke="${e}" stroke-width="1.9"/>
    <line x1="122" y1="167" x2="140" y2="167" stroke="${e}" stroke-width="1.7"/>

    <!-- Backpack Strap across Left Shoulder (classic student touch!) -->
    <path d="M40 140 L52 136 L47 218 H34 Z" fill="#334155" stroke="${e}" stroke-width="2.5"/>
    <rect x="37" y="166" width="13.5" height="7" rx="2" fill="#CBD5E1" stroke="${e}" stroke-width="1.8"/>

    <!-- Neck + under-chin shadow -->
    <rect x="78" y="114" width="24" height="23" rx="9" fill="${i}" stroke="${e}" stroke-width="2.8"/>
    <path d="M79 119 Q90 129 101 119 V127 Q90 132 79 127 Z" fill="${s}"/>

    <!-- Studio Headphones Resting Casually Around His Neck! -->
    <path d="M67 133 C67 151 113 151 113 133" fill="none" stroke="${e}" stroke-width="8.6"/>
    <path d="M67 133 C67 151 113 151 113 133" fill="none" stroke="${o}" stroke-width="4.2"/>
    <!-- Left resting earcup -->
    <g transform="translate(69, 146) rotate(24)">
      <rect x="-8" y="-10" width="16" height="20" rx="7" fill="${m}" stroke="${e}" stroke-width="2.6"/>
      <rect x="3" y="-8" width="6" height="16" rx="3" fill="${o}" stroke="${e}" stroke-width="2"/>
      <line x1="-3" y1="-5" x2="-3" y2="5" stroke="${c}" stroke-width="2.2"/>
    </g>
    <!-- Right resting earcup -->
    <g transform="translate(111, 146) rotate(-24)">
      <rect x="-8" y="-10" width="16" height="20" rx="7" fill="${m}" stroke="${e}" stroke-width="2.6"/>
      <rect x="-9" y="-8" width="6" height="16" rx="3" fill="${o}" stroke="${e}" stroke-width="2"/>
      <line x1="3" y1="-5" x2="3" y2="5" stroke="${c}" stroke-width="2.2"/>
    </g>

    <!-- Sculpted Ears -->
    <ellipse cx="53" cy="86" rx="6.8" ry="9.5" fill="${i}" stroke="${e}" stroke-width="2.7"/>
    <path d="M52 82 Q50 86 53 90" fill="none" stroke="${s}" stroke-width="1.7"/>
    <ellipse cx="127" cy="86" rx="6.8" ry="9.5" fill="${s}" stroke="${e}" stroke-width="2.7"/>
    <path d="M128 82 Q130 86 127 90" fill="none" stroke="#BE845E" stroke-width="1.7"/>

    <!-- Youthful Yet Mature Student Face (lean jawline, NO childish pink ovals!) -->
    <path d="M55 79 C55 53 69 44 90 44 C111 44 125 53 125 79 L123 99 C121 113 108 124 90 124 C72 124 59 113 57 99 Z" fill="url(#${n}-skin)" stroke="${e}" stroke-width="3.1"/>
    <!-- Right-side subtle cheek cel-shadow -->
    <path d="M122 70 L121 98 C119 111 108 120 96 122 C111 120 122 111 123 97 Z" fill="${s}" opacity="0.46"/>
    <!-- Soft bangs cast shadow on forehead -->
    <path d="M58 63 Q78 56 96 63 Q111 58 122 65 L121 55 Q90 46 59 55 Z" fill="${s}" opacity="0.34"/>

    <!-- Clean Pop-Craft Nose -->
    <path d="M90 83 L88 92 Q90 95 94 93" fill="none" stroke="#BD7E56" stroke-width="2.2"/>

    <!-- Calibrated Warm Eyes (same optical scale as Victor & Arthur!) -->
    ${H(n,t,{lx:72,rx:108,y:84,rxEye:5.6,ryEye:5.6,iris:"#4A3121",irisHi:"#7F563A",skin:i})}
    ${h}
    ${g}

    <!-- Volumetric Tousled Collegiate Hair (single cohesive organic silhouette!) -->
    <path d="M51 81 C46 53 54 29 77 25 C86 21 101 23 111 28 C126 35 134 50 130 80 L123 77 C122 64 116 58 109 62 C105 55 96 54 88 61 C81 52 70 54 64 64 C59 61 56 67 56 78 Z" fill="${r}" stroke="${e}" stroke-width="3.1"/>
    <!-- Glossy warm hair highlight & sideburns -->
    <path d="M61 44 C76 32 100 33 116 44" fill="none" stroke="${l}" stroke-width="4" opacity="0.78"/>
    <path d="M55 69 L57 82" stroke="${r}" stroke-width="3.8"/>
    <path d="M125 69 L123 82" stroke="${r}" stroke-width="3.8"/>

    ${D(t,152,32)}
  `;return{defs:u,art:$}}function Be(n,t){const i="#FCE0C8",s="#E6B795",r="#E2E8F2",a="#BAC6DA",l="#E8438A",d="#BD2869",k="#F9A8D4",f="#F59E0B",m=`
    <linearGradient id="${n}-card" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F665A4"/>
      <stop offset="55%" stop-color="${l}"/>
      <stop offset="100%" stop-color="${d}"/>
    </linearGradient>
    <linearGradient id="${n}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#FFECD9"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#EFC5A5"/>
    </linearGradient>
  `;let c="",o="";t==="happy"?(c=`
      <path d="M62 71 Q71 66 80 70" fill="none" stroke="#8090A8" stroke-width="2.8"/>
      <path d="M100 70 Q109 66 118 71" fill="none" stroke="#8090A8" stroke-width="2.8"/>
    `,o=`<path d="M77 107 Q90 115 103 107" fill="none" stroke="${e}" stroke-width="2.7"/>`):t==="neutral"?(c=`
      <path d="M62 72 Q71 70 80 72" fill="none" stroke="#8090A8" stroke-width="2.8"/>
      <path d="M100 70 Q109 64 118 69" fill="none" stroke="#8090A8" stroke-width="2.8"/>
    `,o=`<path d="M80 109 Q90 107 100 109" fill="none" stroke="${e}" stroke-width="2.6"/>`):(c=`
      <path d="M62 68 L81 74" stroke="#708098" stroke-width="3.1"/>
      <path d="M118 68 L99 74" stroke="#708098" stroke-width="3.1"/>
    `,o=`<path d="M79 112 Q90 105 101 112" fill="none" stroke="${e}" stroke-width="2.8"/>`);const u=`
    <!-- Decorative wooden hairpin tucked through bun -->
    <line x1="64" y1="30" x2="117" y2="16" stroke="${e}" stroke-width="5.2"/>
    <line x1="64" y1="30" x2="117" y2="16" stroke="#FF8A3D" stroke-width="2.2"/>
    <circle cx="118" cy="16" r="4.8" fill="#FFE44D" stroke="${e}" stroke-width="2.2"/>

    <!-- Lush Silver Top Bun -->
    <circle cx="90" cy="27" r="17" fill="${r}" stroke="${e}" stroke-width="3.1"/>
    <path d="M98 14 C106 20 107 34 95 42 C104 39 107 26 98 14 Z" fill="${a}"/>
    <path d="M80 21 Q88 15 97 19" fill="none" stroke="#FFFFFF" stroke-width="3.2"/>

    <!-- Soft silver hair tucked cleanly behind lower neck/ears (no upper double outline!) -->
    <path d="M52 82 H128 C128 99 121 110 113 113 H67 C59 110 52 99 52 82 Z" fill="${a}" stroke="${e}" stroke-width="2.9"/>

    <!-- Cozy Knit Cardigan Torso (extended behind counter down to y=218) -->
    <path d="M24 218 L26 184 C29 149 46 138 69 134 H111 C134 138 151 149 154 184 L156 218 Z" fill="url(#${n}-card)" stroke="${e}" stroke-width="3.2"/>
    <path d="M52 150 V218 M66 156 V218 M114 156 V218 M128 150 V218" stroke="${d}" stroke-width="1.9" opacity="0.32"/>
    <path d="M126 138 C143 145 151 157 153 184 L155 218 H134 V184 C133 163 128 147 120 138 Z" fill="${d}" opacity="0.32"/>
    <!-- Cardigan button placket -->
    <rect x="85" y="152" width="10" height="66" fill="${k}" stroke="${e}" stroke-width="2.1"/>
    <circle cx="90" cy="164" r="2.7" fill="#FFF8EB" stroke="${e}" stroke-width="1.6"/>
    <circle cx="90" cy="176" r="2.7" fill="#FFF8EB" stroke="${e}" stroke-width="1.6"/>
    <circle cx="90" cy="188" r="2.7" fill="#FFF8EB" stroke="${e}" stroke-width="1.6"/>
    <!-- Cream scalloped Peter-Pan blouse collar (roomy below pearls!) -->
    <path d="M61 135 C61 152 75 160 90 155 C105 160 119 152 119 135 C110 131 100 130 90 132 C80 130 70 131 61 135 Z" fill="#FFF8EB" stroke="${e}" stroke-width="2.6"/>
    <path d="M68 139 C73 149 82 152 90 149 C98 152 107 149 112 139" fill="none" stroke="#E8D8BE" stroke-width="2"/>

    <!-- Neck + under-chin shadow -->
    <rect x="79" y="116" width="22" height="21" rx="9" fill="${i}" stroke="${e}" stroke-width="2.8"/>
    <path d="M80 120 Q90 130 100 120 V128 Q90 132 80 128 Z" fill="${s}"/>

    <!-- Pearl Necklace resting cleanly above the collar scallops -->
    <circle cx="72" cy="135" r="4.1" fill="#FFFDF6" stroke="${e}" stroke-width="1.9"/>
    <circle cx="81" cy="140" r="4.3" fill="#FFFDF6" stroke="${e}" stroke-width="1.9"/>
    <circle cx="90" cy="142" r="4.6" fill="#FFFDF6" stroke="${e}" stroke-width="1.9"/>
    <circle cx="99" cy="140" r="4.3" fill="#FFFDF6" stroke="${e}" stroke-width="1.9"/>
    <circle cx="108" cy="135" r="4.1" fill="#FFFDF6" stroke="${e}" stroke-width="1.9"/>

    <!-- Cozy Ears + pearl stud earrings -->
    <ellipse cx="52" cy="89" rx="7" ry="9.5" fill="${i}" stroke="${e}" stroke-width="2.7"/>
    <ellipse cx="128" cy="89" rx="7" ry="9.5" fill="${s}" stroke="${e}" stroke-width="2.7"/>
    <circle cx="52" cy="97" r="3.4" fill="#FFFDF6" stroke="${e}" stroke-width="1.8"/>
    <circle cx="128" cy="97" r="3.4" fill="#FFFDF6" stroke="${e}" stroke-width="1.8"/>

    <!-- Warm Cozy Face -->
    <path d="M54 82 C54 56 69 47 90 47 C111 47 126 56 126 82 C128 105 114 124 90 124 C66 124 52 105 54 82 Z" fill="url(#${n}-skin)" stroke="${e}" stroke-width="3.1"/>
    <path d="M122 72 C126 91 119 114 96 122 C113 119 126 104 125 84 Z" fill="${s}" opacity="0.45"/>

    <!-- Soft cute nose -->
    <path d="M88 90 Q90 97 94 94" fill="none" stroke="#C68962" stroke-width="2.2"/>

    <!-- Warm expressive eyes, brows & mouth -->
    ${H(n,t,{lx:73,rx:107,y:85,rxEye:5.5,ryEye:5.8,iris:"#46332B",irisHi:"#7C5D50",skin:i})}
    ${c}
    ${o}

    <!-- Unified Single-Outline Parted Silver-Lavender Hair Waves -->
    <path d="M50 83 C47 50 66 37 90 38 C114 37 133 50 130 83 C128 75 124 70 119 66 C106 59 94 52 90 43 C86 52 74 59 61 66 C56 70 52 75 50 83 Z" fill="${r}" stroke="${e}" stroke-width="3.1"/>
    <!-- Subtle inner right-side wave shading (no outer stroke) -->
    <path d="M90 39.5 C113 39 130 51 128 77 C124 70 118 65 109 61 C100 56 93 50 90 43 Z" fill="${a}" opacity="0.45"/>
    <!-- Soft center part line & curved specular highlights -->
    <path d="M90 38.5 L90 43.5" stroke="${e}" stroke-width="2.2"/>
    <path d="M60 51 Q73 43 85 45" fill="none" stroke="#FFFFFF" stroke-width="3.4" opacity="0.9"/>
    <path d="M97 45 Q109 45 119 53" fill="none" stroke="#FFFFFF" stroke-width="2.6" opacity="0.72"/>

    <!-- Vintage Round Gold Spectacles with Crisp Glass Glint -->
    <circle cx="73" cy="86" r="13.2" fill="rgba(224, 245, 255, 0.34)" stroke="${e}" stroke-width="4.4"/>
    <circle cx="73" cy="86" r="13.2" fill="none" stroke="${f}" stroke-width="2.3"/>
    <path d="M65 81 L71 75" stroke="#FFFFFF" stroke-width="2.5" opacity="0.82"/>

    <circle cx="107" cy="86" r="13.2" fill="rgba(224, 245, 255, 0.34)" stroke="${e}" stroke-width="4.4"/>
    <circle cx="107" cy="86" r="13.2" fill="none" stroke="${f}" stroke-width="2.3"/>
    <path d="M99 81 L105 75" stroke="#FFFFFF" stroke-width="2.5" opacity="0.82"/>

    <path d="M86 85 Q90 82 94 85" fill="none" stroke="${e}" stroke-width="4"/>
    <path d="M86 85 Q90 82 94 85" fill="none" stroke="${f}" stroke-width="2"/>
    <line x1="59.8" y1="84" x2="53" y2="83" stroke="${e}" stroke-width="2.5"/>
    <line x1="120.2" y1="84" x2="127" y2="83" stroke="${e}" stroke-width="2.5"/>

    ${D(t,152,32)}
  `;return{defs:m,art:u}}function ze(n,t){const i="#FDE1CC",s="#E9B99B",r="#FF4D7D",a="#CC2458",l="#FF9BB7",d="#9B59F6",k="#7634D4",f="#FFE047",m=`
    <linearGradient id="${n}-hair" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0%" stop-color="#FF6B94"/>
      <stop offset="55%" stop-color="${r}"/>
      <stop offset="100%" stop-color="${a}"/>
    </linearGradient>
    <linearGradient id="${n}-jacket" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#B077FF"/>
      <stop offset="60%" stop-color="${d}"/>
      <stop offset="100%" stop-color="${k}"/>
    </linearGradient>
    <linearGradient id="${n}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#FFEEE0"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#F1C3A5"/>
    </linearGradient>
  `;let c="",o="";t==="happy"?(c=`
      <path d="M64 73 Q72 68 81 72" fill="none" stroke="${a}" stroke-width="2.6"/>
      <path d="M99 72 Q108 68 116 73" fill="none" stroke="${a}" stroke-width="2.6"/>
    `,o=`
      <path d="M79 104 Q90 115 101 104 Q90 107 79 104 Z" fill="#FF5C82" stroke="${e}" stroke-width="2.3"/>
      <path d="M82 105 Q90 108 98 105" fill="none" stroke="#FFFDF6" stroke-width="2.2"/>
    `):t==="neutral"?(c=`
      <path d="M64 74 L81 73" stroke="${a}" stroke-width="2.6"/>
      <path d="M99 72 Q108 66 116 71" fill="none" stroke="${a}" stroke-width="2.6"/>
    `,o='<path d="M82 107 Q90 105 99 108" fill="none" stroke="#D63B66" stroke-width="2.8"/>'):(c=`
      <path d="M64 70 L81 76" stroke="${a}" stroke-width="2.9"/>
      <path d="M116 70 L99 76" stroke="${a}" stroke-width="2.9"/>
    `,o=`
      <path d="M81 110 Q90 103 99 110" fill="none" stroke="${e}" stroke-width="2.6"/>
      <ellipse cx="70" cy="100" rx="5.5" ry="3.8" fill="#FF5C82" opacity="0.28"/>
      <ellipse cx="110" cy="100" rx="5.5" ry="3.8" fill="#FF5C82" opacity="0.28"/>
    `);const u=`
    <!-- Lush Back Hair (flowing layered bob behind shoulders!) -->
    <path d="M43 84 C40 46 61 36 90 36 C119 36 140 46 137 84 C139 114 146 136 132 146 C122 152 114 144 114 144 H66 C66 144 58 152 48 146 C34 136 41 114 43 84 Z" fill="${a}" stroke="${e}" stroke-width="3.1"/>

    <!-- Streetwear Lilac Bomber Jacket + White Tee (extended behind counter) -->
    <path d="M27 218 L29 184 C32 151 47 139 69 135 H111 C133 139 148 151 151 184 L153 218 Z" fill="url(#${n}-jacket)" stroke="${e}" stroke-width="3.2"/>
    <path d="M44 148 C39 162 36 182 34 218" fill="none" stroke="#FFFDF6" stroke-width="5" opacity="0.88"/>
    <path d="M136 148 C141 162 144 182 146 218" fill="none" stroke="#FFFDF6" stroke-width="5" opacity="0.88"/>
    <path d="M72 134 H108 L104 218 H76 Z" fill="#FFFDF6" stroke="${e}" stroke-width="2.5"/>
    <path d="M64 135 C68 144 74 148 76 155 L68 156 C63 148 59 142 60 136 Z" fill="#FFFDF6" stroke="${e}" stroke-width="2.2"/>
    <path d="M116 135 C112 144 106 148 104 155 L112 156 C117 148 121 142 120 136 Z" fill="#FFFDF6" stroke="${e}" stroke-width="2.2"/>

    <!-- Slender Neck + under-chin shadow -->
    <rect x="81" y="115" width="18" height="23" rx="8" fill="${i}" stroke="${e}" stroke-width="2.8"/>
    <path d="M82 119 Q90 129 98 119 V127 Q90 131 82 127 Z" fill="${s}"/>

    <!-- Gold chain & cute star charm -->
    <path d="M79 136 Q90 148 101 136" fill="none" stroke="#D97706" stroke-width="1.8"/>
    <polygon points="90,144 92,148.5 97,149 93.3,152.2 94.3,157 90,154.5 85.7,157 86.7,152.2 83,149 88,148.5" fill="${f}" stroke="${e}" stroke-width="1.5"/>

    <!-- Subtle Ears -->
    <ellipse cx="55" cy="89" rx="6" ry="8.5" fill="${i}" stroke="${e}" stroke-width="2.6"/>
    <ellipse cx="125" cy="89" rx="6" ry="8.5" fill="${s}" stroke="${e}" stroke-width="2.6"/>

    <!-- Delicate Heart-Shaped Face -->
    <path d="M56 80 C56 56 70 46 90 46 C110 46 124 56 124 80 C124 102 108 122 90 123 C72 122 56 102 56 80 Z" fill="url(#${n}-skin)" stroke="${e}" stroke-width="3.1"/>
    <path d="M120 71 C123 89 116 111 95 121 C111 117 123 101 123 82 Z" fill="${s}" opacity="0.4"/>

    <!-- Cute rosy peach blush -->
    <ellipse cx="68" cy="96" rx="6.8" ry="3.5" fill="#FF6B94" opacity="0.36"/>
    <ellipse cx="112" cy="96" rx="6.8" ry="3.5" fill="#FF6B94" opacity="0.36"/>

    <!-- Dainty nose -->
    <path d="M89 90 Q87.5 94 91.5 95" fill="none" stroke="#C98A68" stroke-width="2"/>

    <!-- Expressive Eyes with Winged Lashes, Brows & Lips -->
    ${H(n,t,{lx:73,rx:107,y:85,rxEye:6.2,ryEye:6.8,iris:"#5B2B82",irisHi:"#C084FC",lashes:!0,skin:i})}
    ${c}
    ${o}

    <!-- Lush Pink-Coral Front Hair & Face-Framing Side Locks (gives brows airy headroom!) -->
    <path d="M47 92 C45 55 62 39 90 39 C118 39 135 55 133 92 C133 112 138 128 126 138 C122 124 123 103 121 77 C115 65 106 59 96 60 C93 55 86 56 80 63 C73 58 65 62 59 75 C57 103 58 124 54 138 C42 128 47 112 47 92 Z" fill="url(#${n}-hair)" stroke="${e}" stroke-width="3.1"/>
    <!-- Glossy Pop-Craft hair halo sheen -->
    <path d="M62 54 Q78 45 98 49" fill="none" stroke="${l}" stroke-width="4.4" opacity="0.88"/>
    <path d="M106 52 Q115 55 120 60" fill="none" stroke="${l}" stroke-width="3.2" opacity="0.72"/>
    <!-- Cute crossed gold hairpins on left temple -->
    <line x1="56" y1="63" x2="67" y2="67" stroke="${e}" stroke-width="4.2"/>
    <line x1="56" y1="63" x2="67" y2="67" stroke="${f}" stroke-width="2"/>
    <line x1="58" y1="69" x2="66" y2="60" stroke="${e}" stroke-width="4.2"/>
    <line x1="58" y1="69" x2="66" y2="60" stroke="${f}" stroke-width="2"/>

    <!-- Stylish Cat-Ear Streaming Headset Sitting Cleanly Over Her Hair! -->
    <!-- Cat ears mounted onto headband -->
    <path d="M51 54 L53 26 L73 41 Z" fill="${d}" stroke="${e}" stroke-width="3"/>
    <path d="M56 49 L57 34 L68 42 Z" fill="#FF9BB7"/>
    <path d="M129 54 L127 26 L107 41 Z" fill="${d}" stroke="${e}" stroke-width="3"/>
    <path d="M124 49 L123 34 L112 42 Z" fill="#FF9BB7"/>
    <!-- Over-hair headband arch with pastel highlight strictly inside band -->
    <path d="M43 83 C42 32 138 32 137 83" fill="none" stroke="${e}" stroke-width="11"/>
    <path d="M43 83 C42 32 138 32 137 83" fill="none" stroke="${d}" stroke-width="5.8"/>
    <path d="M62 50 Q90 40 118 50" fill="none" stroke="#CFA3FF" stroke-width="2.1" opacity="0.85"/>

    <!-- Sleek Streaming Earcups with Glowing Cyan LED Accent -->
    <rect x="37" y="75" width="12" height="25" rx="6" fill="${d}" stroke="${e}" stroke-width="2.8"/>
    <line x1="43" y1="81" x2="43" y2="94" stroke="#45CCFF" stroke-width="3"/>
    <rect x="131" y="75" width="12" height="25" rx="6" fill="${d}" stroke="${e}" stroke-width="2.8"/>
    <line x1="137" y1="81" x2="137" y2="94" stroke="#45CCFF" stroke-width="3"/>

    ${D(t,152,32)}
  `;return{defs:m,art:u}}function De(n,t){const i="#F3C7A5",s="#DA9F76",r="#6E7F96",a="#4D5C70",l="#CBD5E1",d="#D68029",k="#AA5B12",f="#1D6B53",m="#BE1847",c="#F59E0B",o=`
    <linearGradient id="${n}-tweed" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E6953D"/>
      <stop offset="55%" stop-color="${d}"/>
      <stop offset="100%" stop-color="${k}"/>
    </linearGradient>
    <linearGradient id="${n}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#FADAC0"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#E6B28B"/>
    </linearGradient>
  `;let u="",h="";t==="happy"?(u=`
      <path d="M62 71 Q71 65 81 70" fill="none" stroke="${a}" stroke-width="3.6"/>
      <path d="M99 70 Q109 65 118 71" fill="none" stroke="${a}" stroke-width="3.6"/>
    `,h=`<path d="M80 109 Q90 116 100 109" fill="none" stroke="${e}" stroke-width="2.6"/>`):t==="neutral"?(u=`
      <line x1="62" y1="71" x2="81" y2="72" stroke="${a}" stroke-width="3.6"/>
      <path d="M99 69 Q109 62 119 69" fill="none" stroke="${a}" stroke-width="3.6"/>
    `,h=`<path d="M82 111 Q90 110 98 111" fill="none" stroke="${e}" stroke-width="2.6"/>`):(u=`
      <path d="M62 67 L81 75" stroke="${a}" stroke-width="3.8"/>
      <path d="M118 67 L99 75" stroke="${a}" stroke-width="3.8"/>
    `,h=`<path d="M81 114 Q90 108 99 114" fill="none" stroke="${e}" stroke-width="2.8"/>`);const g=`
    <!-- Tweed Blazer + Emerald Vest + Bow Tie (extended behind counter) -->
    <path d="M20 218 L22 184 C26 146 43 135 68 132 H112 C137 135 154 146 158 184 L160 218 Z" fill="url(#${n}-tweed)" stroke="${e}" stroke-width="3.2"/>
    <path d="M128 135 C146 142 154 155 157 184 L159 218 H136 V184 C135 162 130 146 121 135 Z" fill="${k}" opacity="0.32"/>

    <!-- Emerald Waistcoat inside V opening -->
    <polygon points="69,133 111,133 106,218 74,218" fill="${f}" stroke="${e}" stroke-width="2.5"/>
    <circle cx="90" cy="166" r="2.6" fill="#FFE047" stroke="${e}" stroke-width="1.4"/>
    <circle cx="90" cy="177" r="2.6" fill="#FFE047" stroke="${e}" stroke-width="1.4"/>
    <circle cx="90" cy="188" r="2.6" fill="#FFE047" stroke="${e}" stroke-width="1.4"/>

    <!-- Crisp Cream Dress Shirt Collar -->
    <polygon points="75,131 90,152 105,131" fill="#FFFDF6" stroke="${e}" stroke-width="2.3"/>
    <!-- Blazer notched lapels -->
    <polygon points="68,132 76,133 78,162 61,152 67,144 62,141" fill="#E99C4A" stroke="${e}" stroke-width="2.5"/>
    <polygon points="112,132 104,133 102,162 119,152 113,144 118,141" fill="#C97321" stroke="${e}" stroke-width="2.5"/>

    <!-- Neck + under-chin shadow -->
    <rect x="78" y="114" width="24" height="23" rx="9" fill="${i}" stroke="${e}" stroke-width="2.8"/>
    <path d="M79 119 Q90 130 101 119 V128 Q90 132 79 128 Z" fill="${s}"/>

    <!-- Jaunty Burgundy Bow Tie -->
    <polygon points="90,142 75,135 75,149" fill="${m}" stroke="${e}" stroke-width="2.3"/>
    <polygon points="90,142 105,135 105,149" fill="${m}" stroke="${e}" stroke-width="2.3"/>
    <rect x="86.2" y="138" width="7.6" height="8" rx="2.8" fill="#E11D58" stroke="${e}" stroke-width="2.1"/>

    <!-- Ears -->
    <ellipse cx="52" cy="87" rx="7" ry="10" fill="${i}" stroke="${e}" stroke-width="2.8"/>
    <path d="M51 83 Q49 87 52 91" fill="none" stroke="${s}" stroke-width="1.8"/>
    <ellipse cx="128" cy="87" rx="7" ry="10" fill="${s}" stroke="${e}" stroke-width="2.8"/>
    <path d="M129 83 Q131 87 128 91" fill="none" stroke="#BE845E" stroke-width="1.8"/>

    <!-- Refined Oval Gentleman Face -->
    <path d="M54 81 C54 53 69 43 90 43 C111 43 126 53 126 81 C126 108 110 125 90 125 C70 125 54 108 54 81 Z" fill="url(#${n}-skin)" stroke="${e}" stroke-width="3.1"/>
    <path d="M122 68 C126 89 118 115 95 123 C112 120 125 104 125 82 Z" fill="${s}" opacity="0.45"/>

    <!-- Subtle nose with bridge contour -->
    <path d="M90 83 L88 92 Q90 95 94 93" fill="none" stroke="#BD7E56" stroke-width="2.3"/>

    <!-- Refined Warm Gentleman Eyes & Brows -->
    ${H(n,t,{lx:72,rx:108,y:83,rxEye:5.6,ryEye:5.8,iris:"#334155",irisHi:"#64748B",skin:i})}
    ${u}

    <!-- Mouth (cleanly below mustache) + subtle goatee tuft -->
    ${h}
    <path d="M87 118 Q90 122 93 118" fill="${r}" stroke="${e}" stroke-width="1.7"/>

    <!-- Distinguished Handlebar Mustache (cleanly ABOVE mouth!) -->
    <path d="M90 97 C84 94 74 96 67 103 C73 105 83 104 90 101 C97 104 107 105 113 103 C106 96 96 94 90 97 Z" fill="${r}" stroke="${e}" stroke-width="2.5"/>
    <path d="M74 101 Q82 98 88 99" fill="none" stroke="${l}" stroke-width="2" opacity="0.8"/>

    <!-- Sculpted Aristocratic Swept Silver-Slate Hair (rich wave breaking silhouette!) -->
    <path d="M49 80 C44 52 57 26 91 27 C115 27 132 42 131 79 L123 76 C122 60 113 52 99 51 C85 50 71 54 59 65 L56 78 Z" fill="${r}" stroke="${e}" stroke-width="3.1"/>
    <!-- Distinguished side wave curl on left brow -->
    <path d="M55 46 C72 31 100 32 117 44" fill="none" stroke="${l}" stroke-width="4.2" opacity="0.84"/>
    <path d="M52 56 Q62 47 73 48" fill="none" stroke="${a}" stroke-width="2.2" opacity="0.6"/>
    <path d="M54 68 L57 83" stroke="${r}" stroke-width="4.2"/>
    <path d="M126 68 L123 83" stroke="${r}" stroke-width="4.2"/>

    <!-- Brass Monocle & Crisp Smooth Gold Chain Draping to Lapel -->
    <path d="M119 92 C127 109 124 126 114 146" fill="none" stroke="${e}" stroke-width="4.1"/>
    <path d="M119 92 C127 109 124 126 114 146" fill="none" stroke="${c}" stroke-width="2"/>
    <circle cx="108" cy="84" r="13.2" fill="rgba(186, 230, 253, 0.34)" stroke="${e}" stroke-width="4.4"/>
    <circle cx="108" cy="84" r="13.2" fill="none" stroke="${c}" stroke-width="2.3"/>
    <path d="M100 79 L106 73" stroke="#FFFFFF" stroke-width="2.5" opacity="0.85"/>
    <circle cx="120" cy="89" r="2.7" fill="${c}" stroke="${e}" stroke-width="1.6"/>

    ${D(t,152,32)}
  `;return{defs:o,art:g}}function Ge(n,t){const i="#F0BE96",s="#D3976B",r="#2D3748",a="#647692",l="#273449",d="#172030",k="#E6224C",f="#FF5E7E",m=`
    <linearGradient id="${n}-suit" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#384966"/>
      <stop offset="55%" stop-color="${l}"/>
      <stop offset="100%" stop-color="${d}"/>
    </linearGradient>
    <linearGradient id="${n}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#F7CFAF"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#E2AA80"/>
    </linearGradient>
  `;let c="",o="";t==="happy"?(c=`
      <path d="M61 68 L81 67" stroke="${r}" stroke-width="3.6"/>
      <path d="M99 67 Q109 63 119 68" fill="none" stroke="${r}" stroke-width="3.6"/>
    `,o=`<path d="M77 107 Q92 112 104 103" fill="none" stroke="${e}" stroke-width="2.8"/>`):t==="neutral"?(c=`
      <line x1="61" y1="69" x2="81" y2="69" stroke="${r}" stroke-width="3.6"/>
      <line x1="99" y1="67" x2="119" y2="69" stroke="${r}" stroke-width="3.6"/>
    `,o=`<line x1="78" y1="108" x2="102" y2="107" stroke="${e}" stroke-width="2.8"/>`):(c=`
      <path d="M61 66 L81 73" stroke="${r}" stroke-width="4"/>
      <path d="M119 66 L99 73" stroke="${r}" stroke-width="4"/>
    `,o=`<path d="M77 111 Q90 104 103 111" fill="none" stroke="${e}" stroke-width="3"/>`);const u=`
    <!-- Broad Tailored Charcoal-Navy Executive Suit (extended behind counter) -->
    <path d="M16 218 L18 184 C22 145 41 134 67 131 H113 C139 134 158 145 162 184 L164 218 Z" fill="url(#${n}-suit)" stroke="${e}" stroke-width="3.2"/>
    <path d="M130 134 C149 141 158 155 160 184 L162 218 H139 V184 C137 162 132 145 123 134 Z" fill="${d}" opacity="0.45"/>

    <!-- Crisp White Dress Shirt V -->
    <polygon points="71,131 109,131 99,218 81,218" fill="#FFFDF6" stroke="${e}" stroke-width="2.5"/>

    <!-- Crimson Silk Power Tie + Windsor Knot -->
    <polygon points="85,147 95,147 101,218 79,218" fill="${k}" stroke="${e}" stroke-width="2.3"/>
    <line x1="87" y1="154" x2="85.5" y2="206" stroke="${f}" stroke-width="2.2" opacity="0.72"/>
    <polygon points="83,138 97,138 94,148 86,148" fill="${k}" stroke="${e}" stroke-width="2.3"/>

    <!-- Crisp Shirt Collar Points -->
    <polygon points="73,130 85,144 76,148 68,136" fill="#FFFDF6" stroke="${e}" stroke-width="2.2"/>
    <polygon points="107,130 95,144 104,148 112,136" fill="#FFFDF6" stroke="${e}" stroke-width="2.2"/>

    <!-- Sharp Peaked Suit Lapels -->
    <polygon points="67,131 73,133 83,218 69,218 58,154 64,147 58,142" fill="#3B4D6B" stroke="${e}" stroke-width="2.6"/>
    <polygon points="113,131 107,133 97,218 111,218 122,154 116,147 122,142" fill="#32425C" stroke="${e}" stroke-width="2.6"/>

    <!-- Pocket Square & Gold Lapel Pin -->
    <polygon points="119,165 130,159 136,166 121,168" fill="#FFFDF6" stroke="${e}" stroke-width="1.9"/>
    <line x1="118" y1="168" x2="138" y2="166" stroke="${e}" stroke-width="2.2"/>
    <circle cx="71" cy="151" r="2.7" fill="#FFE047" stroke="${e}" stroke-width="1.4"/>

    <!-- Strong Neck + under-chin shadow -->
    <rect x="76" y="114" width="28" height="22" rx="8" fill="${i}" stroke="${e}" stroke-width="2.9"/>
    <path d="M77 118 Q90 129 103 118 V127 Q90 132 77 127 Z" fill="${s}"/>

    <!-- Sculpted Ears -->
    <ellipse cx="51" cy="85" rx="6.8" ry="9.8" fill="${i}" stroke="${e}" stroke-width="2.8"/>
    <ellipse cx="129" cy="85" rx="6.8" ry="9.8" fill="${s}" stroke="${e}" stroke-width="2.8"/>

    <!-- Strong Square-Jawed Executive Face -->
    <path d="M54 78 C54 52 68 43 90 43 C112 43 126 52 126 78 L125 99 C124 113 111 124 90 124 C69 124 56 113 55 99 Z" fill="url(#${n}-skin)" stroke="${e}" stroke-width="3.2"/>
    <path d="M123 70 L122 98 C121 111 110 120 96 122 C111 121 124 112 125 97 Z" fill="${s}" opacity="0.5"/>
    <path d="M87 117 Q90 119 93 117" fill="none" stroke="${s}" stroke-width="2"/>

    <!-- Defined Nose -->
    <path d="M90 82 L88 93 Q91 96 95 94" fill="none" stroke="#BD8056" stroke-width="2.3"/>

    <!-- Confident Executive Eyes, Brows & Mouth -->
    ${H(n,t,{lx:72,rx:108,y:84,rxEye:5.7,ryEye:5.4,iris:"#1E293B",irisHi:"#475569",skin:i})}
    ${c}
    ${o}

    <!-- Sculpted Executive Pompadour-Side-Part Hair (breaks silhouette cleanly!) -->
    <path d="M50 77 C48 47 61 25 92 26 C118 27 132 42 130 77 L123 74 C122 61 117 55 110 53 C96 51 82 54 67 58 C61 60 57 67 56 75 Z" fill="${r}" stroke="${e}" stroke-width="3.1"/>
    <!-- Crisp glossy wave highlight & side-part notch -->
    <path d="M64 44 C78 33 102 33 118 43" fill="none" stroke="${a}" stroke-width="4.2" opacity="0.82"/>
    <path d="M67 43 L63 54" stroke="${e}" stroke-width="2.2"/>

    <!-- Designer Rectangular Half-Rim Glasses -->
    <rect x="57" y="76" width="28" height="16" rx="4.5" fill="rgba(224, 245, 255, 0.25)" stroke="${e}" stroke-width="2.7"/>
    <rect x="95" y="76" width="28" height="16" rx="4.5" fill="rgba(224, 245, 255, 0.25)" stroke="${e}" stroke-width="2.7"/>
    <path d="M57 78.5 Q71 75 85 78" fill="none" stroke="#1E293B" stroke-width="4"/>
    <path d="M95 78 Q109 75 123 78.5" fill="none" stroke="#1E293B" stroke-width="4"/>
    <line x1="85" y1="81" x2="95" y2="81" stroke="${e}" stroke-width="3"/>
    <line x1="57" y1="81" x2="52" y2="82" stroke="${e}" stroke-width="2.6"/>
    <line x1="123" y1="81" x2="128" y2="82" stroke="${e}" stroke-width="2.6"/>
    <line x1="61" y1="88" x2="67" y2="80" stroke="#FFFFFF" stroke-width="2.2" opacity="0.78"/>
    <line x1="99" y1="88" x2="105" y2="80" stroke="#FFFFFF" stroke-width="2.2" opacity="0.78"/>

    ${D(t,152,32)}
  `;return{defs:m,art:u}}function Te(n,t){const i="#EAC09E",s="#C99771",r="#23343B",a="#324852",l="#131E24",d="#10B981",k="#6EE7B7",f=`
    <linearGradient id="${n}-coat" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${a}"/>
      <stop offset="55%" stop-color="${r}"/>
      <stop offset="100%" stop-color="${l}"/>
    </linearGradient>
    <linearGradient id="${n}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#F2CEB0"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#D9A882"/>
    </linearGradient>
    <linearGradient id="${n}-lens" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E3538"/>
      <stop offset="55%" stop-color="#0E1B20"/>
      <stop offset="100%" stop-color="#060D10"/>
    </linearGradient>
  `;let m="",c="";const o=t==="angry"?"#FF5E7E":k;t==="happy"?(m=`
      <path d="M62 71 L81 70" stroke="#1E293B" stroke-width="3.2"/>
      <path d="M99 70 Q109 66 118 70" fill="none" stroke="#1E293B" stroke-width="3.2"/>
    `,c=`<path d="M79 109 Q92 112 103 105" fill="none" stroke="${e}" stroke-width="2.7"/>`):t==="neutral"?(m=`
      <line x1="62" y1="72" x2="81" y2="72" stroke="#1E293B" stroke-width="3.2"/>
      <path d="M99 70 Q109 66 118 71" fill="none" stroke="#1E293B" stroke-width="3.2"/>
    `,c=`<line x1="80" y1="109" x2="100" y2="109" stroke="${e}" stroke-width="2.7"/>`):(m=`
      <path d="M62 67 L82 74" stroke="#1E293B" stroke-width="3.8"/>
      <path d="M118 67 L98 74" stroke="#1E293B" stroke-width="3.8"/>
    `,c=`<path d="M78 112 Q90 106 102 112" fill="none" stroke="${e}" stroke-width="2.9"/>`);const u=`
    <!-- Fedora Back Brim Shadow -->
    <ellipse cx="90" cy="56" rx="58" ry="12" fill="${l}" stroke="${e}" stroke-width="3"/>

    <!-- Popped Trench Coat Rear Collar -->
    <path d="M52 142 L61 114 L90 120 L119 114 L128 142 Z" fill="${l}" stroke="${e}" stroke-width="3"/>

    <!-- Trench Coat Shoulders & Body (extended cleanly behind counter) -->
    <path d="M17 218 L19 184 C23 145 42 135 68 132 H112 C138 135 157 145 161 184 L163 218 Z" fill="url(#${n}-coat)" stroke="${e}" stroke-width="3.2"/>
    <path d="M35 144 L58 136 L60 144 L38 152 Z" fill="${a}" stroke="${e}" stroke-width="2.2"/>
    <circle cx="53" cy="141" r="2.2" fill="${d}"/>
    <path d="M145 144 L122 136 L120 144 L142 152 Z" fill="${r}" stroke="${e}" stroke-width="2.2"/>
    <circle cx="127" cy="141" r="2.2" fill="${d}"/>

    <!-- Matte Black Turtleneck -->
    <path d="M74 128 H106 L104 218 H76 Z" fill="#151F26" stroke="${e}" stroke-width="2.5"/>
    <!-- Popped Trench Front Collar Wings -->
    <path d="M61 114 L78 148 L75 218 L57 218 L51 142 Z" fill="${a}" stroke="${e}" stroke-width="2.8"/>
    <path d="M119 114 L102 148 L105 218 L123 218 L129 142 Z" fill="${r}" stroke="${e}" stroke-width="2.8"/>
    <circle cx="67" cy="166" r="2.8" fill="${l}" stroke="${e}" stroke-width="1.6"/>
    <circle cx="113" cy="166" r="2.8" fill="${l}" stroke="${e}" stroke-width="1.6"/>
    <circle cx="67" cy="184" r="2.8" fill="${l}" stroke="${e}" stroke-width="1.6"/>
    <circle cx="113" cy="184" r="2.8" fill="${l}" stroke="${e}" stroke-width="1.6"/>

    <!-- Neck + under-chin shadow -->
    <rect x="78" y="114" width="24" height="20" rx="8" fill="${i}" stroke="${e}" stroke-width="2.8"/>
    <path d="M79 118 Q90 128 101 118 V126 Q90 130 79 126 Z" fill="${s}"/>

    <!-- Coiled Covert Earpiece Cord -->
    <path d="M126 95 C132 101 124 106 130 111 C135 115 123 119 124 126" fill="none" stroke="${e}" stroke-width="4.2"/>
    <path d="M126 95 C132 101 124 106 130 111 C135 115 123 119 124 126" fill="none" stroke="${k}" stroke-width="1.8"/>

    <!-- Sculpted Ears + Earpiece Bud -->
    <ellipse cx="54" cy="87" rx="6.5" ry="9.5" fill="${i}" stroke="${e}" stroke-width="2.7"/>
    <ellipse cx="126" cy="87" rx="6.5" ry="9.5" fill="${s}" stroke="${e}" stroke-width="2.7"/>
    <circle cx="125" cy="89" r="3.4" fill="${d}" stroke="${e}" stroke-width="1.8"/>

    <!-- Lean Angular Spy Face -->
    <path d="M56 76 C56 54 70 46 90 46 C110 46 124 54 124 76 L122 100 C120 114 107 125 90 125 C73 125 60 114 58 100 Z" fill="url(#${n}-skin)" stroke="${e}" stroke-width="3.1"/>
    <path d="M57 59 Q90 66 123 59 L123 73 Q90 79 57 73 Z" fill="${s}" opacity="0.58"/>
    <path d="M121 72 L120 99 C118 112 108 121 95 123 C110 122 121 112 122 99 Z" fill="${s}" opacity="0.46"/>

    <!-- Short dark cropped hair visible beneath hat at temples -->
    <path d="M55 64 L59 80 L55 78 Z" fill="#1E293B"/>
    <path d="M125 64 L121 80 L125 78 Z" fill="#1E293B"/>

    <!-- Sharp Nose & Expressive Mouth -->
    <path d="M90 86 L88 95 Q91 98 95 96" fill="none" stroke="#B77E58" stroke-width="2.2"/>
    ${c}

    <!-- Sleek Angular Mirror Spy Sunglasses -->
    <path d="M56 77 H86 L84 91 C82 95 62 96 58 90 Z" fill="url(#${n}-lens)" stroke="${e}" stroke-width="3"/>
    <path d="M94 77 H124 L122 90 C118 96 98 95 96 91 Z" fill="url(#${n}-lens)" stroke="${e}" stroke-width="3"/>
    <line x1="86" y1="80" x2="94" y2="80" stroke="${e}" stroke-width="3.2"/>
    <line x1="56" y1="79" x2="52" y2="81" stroke="${e}" stroke-width="2.8"/>
    <line x1="124" y1="79" x2="128" y2="81" stroke="${e}" stroke-width="2.8"/>
    <path d="M62 88 L71 80 M70 89 L76 83" stroke="${o}" stroke-width="2.6" opacity="0.9"/>
    <path d="M100 88 L109 80 M108 89 L114 83" stroke="${o}" stroke-width="2.6" opacity="0.9"/>

    <!-- Expressive Brows cleanly above sunglasses -->
    ${m}

    <!-- Sleek Dark Spy Fedora Crown & Vivid Emerald Hatband -->
    <path d="M52 54 C54 30 67 19 82 21 C87 22 90 25 90 25 C90 25 93 22 98 21 C113 19 126 30 128 54 Z" fill="${r}" stroke="${e}" stroke-width="3.1"/>
    <path d="M62 39 C64 29 73 25 81 26" fill="none" stroke="${a}" stroke-width="3.6" opacity="0.85"/>
    <!-- Signature Emerald Hatband clearly visible above brim -->
    <path d="M52.5 44 Q90 50 127.5 44 L128 52 Q90 58 52 52 Z" fill="${d}" stroke="${e}" stroke-width="2.4"/>
    <path d="M62 47.5 Q76 50.5 89 50.5" fill="none" stroke="${k}" stroke-width="2.1" opacity="0.85"/>
    <!-- Swept Front Brim -->
    <path d="M33 56 C55 64 125 64 147 56 C133 49 47 49 33 56 Z" fill="${a}" stroke="${e}" stroke-width="3"/>
    <path d="M44 56 Q90 62 136 56" fill="none" stroke="${l}" stroke-width="2.2" opacity="0.55"/>

    ${D(t,155,28)}
  `;return{defs:f,art:u}}function Pe(n,t){const i="#E8B388",s="#CA8E61",r="#1E1A24",a="#0EA5B7",l="#38D4E6",d="#0A7484",k="#F43F5E",f="#FF7A91",m="#23283A",c="#3E4663",o="#FACC15",u=`
    <linearGradient id="${n}-jacket" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${l}"/>
      <stop offset="55%" stop-color="${a}"/>
      <stop offset="100%" stop-color="${d}"/>
    </linearGradient>
    <linearGradient id="${n}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#F6CAA4"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#D79C6E"/>
    </linearGradient>
    <linearGradient id="${n}-shades" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="60%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
  `;let h="",g="";t==="happy"?(h=`
      <path d="M62 72 Q71 67 80 71" fill="none" stroke="${r}" stroke-width="3.4"/>
      <path d="M100 71 Q109 67 118 72" fill="none" stroke="${r}" stroke-width="3.4"/>
    `,g=`<path d="M77 106 Q91 115 105 104" fill="none" stroke="${e}" stroke-width="2.8"/>`):t==="neutral"?(h=`
      <line x1="62" y1="73" x2="80" y2="73" stroke="${r}" stroke-width="3.4"/>
      <path d="M100 71 Q109 65 118 70" fill="none" stroke="${r}" stroke-width="3.4"/>
    `,g=`<path d="M80 108 Q91 107 102 105" fill="none" stroke="${e}" stroke-width="2.7"/>`):(h=`
      <path d="M62 69 L81 76" stroke="${r}" stroke-width="3.7"/>
      <path d="M118 69 L99 76" stroke="${r}" stroke-width="3.7"/>
    `,g=`<path d="M79 112 Q90 104 101 112" fill="none" stroke="${e}" stroke-width="2.9"/>`);const $=`
    <!-- Retro 90s Colorblock Windbreaker Jacket (extended down to y=218) -->
    <path d="M20 218 L22 184 C26 146 43 135 67 132 H113 C137 135 154 146 158 184 L160 218 Z" fill="url(#${n}-jacket)" stroke="${e}" stroke-width="3.2"/>
    <path d="M128 135 C146 142 154 155 157 184 L159 218 H136 V184 C135 162 130 146 121 135 Z" fill="${d}" opacity="0.34"/>
    <!-- Bold Coral & Gold Retro Chevron V-Stripes on Jacket -->
    <polygon points="34,158 90,183 146,158 148,174 90,199 32,174" fill="${k}" stroke="${e}" stroke-width="2.4"/>
    <polygon points="33,174 90,199 147,174 148,184 90,209 32,184" fill="${o}" stroke="${e}" stroke-width="2.2"/>
    <!-- Dark High-Zip Street Collar + Central Zipper -->
    <path d="M64 131 L90 156 L116 131 L110 124 H70 Z" fill="${m}" stroke="${e}" stroke-width="2.6"/>
    <line x1="90" y1="156" x2="90" y2="218" stroke="${e}" stroke-width="2.6"/>
    <!-- Chunky Gold DJ Chain Necklace + Cassette/Vinyl Charm -->
    <path d="M69 134 C72 162 108 162 111 134" fill="none" stroke="${e}" stroke-width="6.5"/>
    <path d="M69 134 C72 162 108 162 111 134" fill="none" stroke="${o}" stroke-width="3.2"/>
    <circle cx="90" cy="158" r="5" fill="${o}" stroke="${e}" stroke-width="2"/>
    <circle cx="90" cy="158" r="1.8" fill="${k}"/>

    <!-- Neck + under-chin shadow -->
    <rect x="78" y="114" width="24" height="23" rx="9" fill="${i}" stroke="${e}" stroke-width="2.8"/>
    <path d="M79 119 Q90 129 101 119 V127 Q90 132 79 127 Z" fill="${s}"/>

    <!-- Sculpted Ears + Gold Hoop Earring on Left Ear -->
    <ellipse cx="53" cy="87" rx="6.8" ry="9.5" fill="${i}" stroke="${e}" stroke-width="2.7"/>
    <path d="M52 83 Q50 87 53 91" fill="none" stroke="${s}" stroke-width="1.7"/>
    <circle cx="51" cy="96" r="4.5" fill="none" stroke="${e}" stroke-width="3.8"/>
    <circle cx="51" cy="96" r="4.5" fill="none" stroke="${o}" stroke-width="1.8"/>
    <ellipse cx="127" cy="87" rx="6.8" ry="9.5" fill="${s}" stroke="${e}" stroke-width="2.7"/>
    <path d="M128 83 Q130 87 127 91" fill="none" stroke="#AF7348" stroke-width="1.7"/>

    <!-- Warm Charismatic DJ Face -->
    <path d="M55 78 C55 54 69 45 90 45 C111 45 125 54 125 78 L123 99 C121 114 108 125 90 125 C72 125 59 114 57 99 Z" fill="url(#${n}-skin)" stroke="${e}" stroke-width="3.1"/>
    <path d="M122 70 L121 98 C119 111 108 120 96 122 C111 120 122 111 123 97 Z" fill="${s}" opacity="0.46"/>
    <!-- Subtle Cap Brim Cast Shadow across Upper Forehead -->
    <path d="M56 61 Q90 67 124 61 L124 69 Q90 74 56 69 Z" fill="${s}" opacity="0.48"/>

    <!-- Cropped Dark Sideburns & Stylish Soul-Patch Stubble -->
    <path d="M55 66 L59 83 L55 81 Z" fill="${r}"/>
    <path d="M125 66 L121 83 L125 81 Z" fill="${r}"/>
    <path d="M84 117 Q90 121 96 117" fill="none" stroke="${r}" stroke-width="2.8" opacity="0.72"/>

    <!-- Nose, Expressive Eyes, Brows & Smirk -->
    <path d="M90 83 L88 93 Q90 96 94 94" fill="none" stroke="#B4764B" stroke-width="2.2"/>
    ${H(n,t,{lx:72,rx:108,y:85,rxEye:5.7,ryEye:5.7,iris:"#3A261B",irisHi:"#7C543A",skin:i})}
    ${h}
    ${g}

    <!-- Flat-Brim Retro DJ Snapback Cap Tilted Jauntily -->
    <path d="M51 58 C51 28 67 20 90 20 C113 20 129 28 129 58 Z" fill="${m}" stroke="${e}" stroke-width="3.1"/>
    <path d="M62 34 C72 25 96 24 114 33" fill="none" stroke="${c}" stroke-width="3.6" opacity="0.8"/>
    <circle cx="90" cy="20" r="3.4" fill="${k}" stroke="${e}" stroke-width="1.8"/>
    <!-- Neon Coral Flat Snapback Brim -->
    <path d="M40 58 C60 66 120 66 141 56 C130 48 52 48 40 58 Z" fill="${k}" stroke="${e}" stroke-width="3"/>
    <path d="M55 56 Q90 61 126 55" fill="none" stroke="${f}" stroke-width="2.2" opacity="0.85"/>
    <!-- Amber Festival Shades Pushed Up Onto the Cap Crown! -->
    <rect x="61" y="38" width="25" height="15" rx="6" fill="url(#${n}-shades)" stroke="${e}" stroke-width="2.8"/>
    <rect x="94" y="38" width="25" height="15" rx="6" fill="url(#${n}-shades)" stroke="${e}" stroke-width="2.8"/>
    <line x1="86" y1="44" x2="94" y2="44" stroke="${e}" stroke-width="3"/>
    <path d="M66 49 L73 41 M99 49 L106 41" stroke="#FFFDF6" stroke-width="2.4" opacity="0.88"/>

    ${D(t,154,30)}
  `;return{defs:u,art:$}}function He(n,t){const i="#FBE0C8",s="#E2B492",r="#311E1A",a="#634139",l="#0F766E",d="#1E9A8E",k="#08524C",f="#F59E0B",m="#FFE44D",c="#2563EB",o="#D92654",u=`
    <linearGradient id="${n}-blazer" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${d}"/>
      <stop offset="55%" stop-color="${l}"/>
      <stop offset="100%" stop-color="${k}"/>
    </linearGradient>
    <linearGradient id="${n}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#FFF0DF"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#ECC2A2"/>
    </linearGradient>
  `;let h="",g="";t==="happy"?(h=`
      <path d="M62 71 Q71 65 80 70" fill="none" stroke="${r}" stroke-width="2.8"/>
      <path d="M100 70 Q109 65 118 71" fill="none" stroke="${r}" stroke-width="2.8"/>
    `,g=`<path d="M80 107 Q90 114 100 107" fill="none" stroke="${o}" stroke-width="3.2"/>`):t==="neutral"?(h=`
      <path d="M62 72 Q71 70 80 72" fill="none" stroke="${r}" stroke-width="2.8"/>
      <path d="M100 69 Q109 62 119 69" fill="none" stroke="${r}" stroke-width="2.8"/>
    `,g=`<path d="M82 109 Q90 107 99 109" fill="none" stroke="${o}" stroke-width="3"/>`):(h=`
      <path d="M62 67 L81 74" stroke="${r}" stroke-width="3.2"/>
      <path d="M118 67 L99 74" stroke="${r}" stroke-width="3.2"/>
    `,g=`<path d="M81 112 Q90 106 99 112" fill="none" stroke="${o}" stroke-width="3"/>`);const $=`
    <!-- Sculpted Back Espresso French Bob Hair -->
    <path d="M46 72 C42 96 46 119 59 125 H121 C134 119 138 96 134 72 C133 42 115 24 90 24 C65 24 47 42 46 72 Z" fill="${r}" stroke="${e}" stroke-width="3.1"/>

    <!-- Tailored Emerald Velvet Blazer (extended cleanly to y=218) -->
    <path d="M23 218 L25 184 C29 149 46 138 69 134 H111 C134 138 151 149 155 184 L157 218 Z" fill="url(#${n}-blazer)" stroke="${e}" stroke-width="3.2"/>
    <path d="M126 137 C144 144 152 157 154 184 L156 218 H135 V184 C134 162 129 147 120 137 Z" fill="${k}" opacity="0.34"/>
    <!-- Silk Cream Blouse V-Neck & Crisp Lapels -->
    <polygon points="70,134 90,174 110,134" fill="#FFFDF6" stroke="${e}" stroke-width="2.4"/>
    <polygon points="69,134 77,135 84,167 60,157 67,147 61,143" fill="${d}" stroke="${e}" stroke-width="2.4"/>
    <polygon points="111,134 103,135 96,167 120,157 113,147 119,143" fill="${l}" stroke="${e}" stroke-width="2.4"/>

    <!-- Neck + under-chin shadow -->
    <rect x="79" y="114" width="22" height="24" rx="9" fill="${i}" stroke="${e}" stroke-width="2.8"/>
    <path d="M80 119 Q90 129 100 119 V127 Q90 131 80 127 Z" fill="${s}"/>

    <!-- Gold Chain & Faceted Sapphire Pendant Necklace -->
    <path d="M76 135 Q90 154 104 135" fill="none" stroke="${f}" stroke-width="2.4"/>
    <polygon points="90,145 96,154 90,163 84,154" fill="${c}" stroke="${e}" stroke-width="2.2"/>
    <polygon points="90,148 93,154 90,159 87,154" fill="#93C5FD"/>

    <!-- Ears & Pearl Drop Earrings -->
    <ellipse cx="54" cy="87" rx="6" ry="8.8" fill="${i}" stroke="${e}" stroke-width="2.6"/>
    <ellipse cx="126" cy="87" rx="6" ry="8.8" fill="${s}" stroke="${e}" stroke-width="2.6"/>
    <circle cx="53" cy="97.5" r="4" fill="#FFFDF6" stroke="${e}" stroke-width="2"/>
    <circle cx="127" cy="97.5" r="4" fill="#FFFDF6" stroke="${e}" stroke-width="2"/>

    <!-- Refined Oval Parisian Face -->
    <path d="M56 79 C56 54 70 44 90 44 C110 44 124 54 124 79 C124 106 109 123 90 123 C71 123 56 106 56 79 Z" fill="url(#${n}-skin)" stroke="${e}" stroke-width="3.1"/>
    <path d="M121 70 C123 91 116 113 96 121 C111 118 122 104 123 82 Z" fill="${s}" opacity="0.4"/>
    <circle cx="67" cy="97" r="4.5" fill="#FB7185" opacity="0.24"/>
    <circle cx="113" cy="97" r="4.5" fill="#FB7185" opacity="0.24"/>

    <!-- Delicate Nose, Lash-Framed Emerald Eyes, Brows & Crimson Smile -->
    <path d="M90 83 L88.5 91 Q90.5 94 93.5 92" fill="none" stroke="#C48763" stroke-width="2"/>
    ${H(n,t,{lx:72,rx:108,y:84,rxEye:5.7,ryEye:5.9,iris:"#166534",irisHi:"#4ADE80",lashes:!0,skin:i})}
    ${h}
    ${g}

    <!-- Sweeping Side-Parted French Bob Bangs + Golden Hair Clip -->
    <path d="M47 77 C48 45 64 25 91 25 C115 25 132 42 133 77 L124 76 C122 57 109 49 95 49 C80 49 67 57 58 75 Z" fill="${r}" stroke="${e}" stroke-width="3.1"/>
    <path d="M61 42 C76 31 99 31 116 42" fill="none" stroke="${a}" stroke-width="4" opacity="0.82"/>
    <!-- Gold geometric barrette hair clip -->
    <rect x="108" y="45" width="15" height="5.5" rx="2.5" transform="rotate(24 115 48)" fill="${m}" stroke="${e}" stroke-width="2"/>

    <!-- Chic Golden Cat-Eye Glasses + Clipped Brass Jeweler's Loupe on Right Temple! -->
    <path d="M55 78 C55 75 70 74 84 78 L83 90 C81 95 62 96 58 89 Z" fill="rgba(224, 242, 254, 0.25)" stroke="${e}" stroke-width="4"/>
    <path d="M55 78 C55 75 70 74 84 78 L83 90 C81 95 62 96 58 89 Z" fill="none" stroke="${f}" stroke-width="2.1"/>
    <path d="M125 78 C125 75 110 74 96 78 L97 90 C99 95 118 96 122 89 Z" fill="rgba(224, 242, 254, 0.25)" stroke="${e}" stroke-width="4"/>
    <path d="M125 78 C125 75 110 74 96 78 L97 90 C99 95 118 96 122 89 Z" fill="none" stroke="${f}" stroke-width="2.1"/>
    <line x1="84" y1="81" x2="96" y2="81" stroke="${f}" stroke-width="2.4"/>
    <!-- Signature Flip-Up Brass Jeweler's Magnifying Loupe Clipped to Right Rim -->
    <circle cx="122" cy="70" r="8.2" fill="rgba(186, 230, 253, 0.65)" stroke="${e}" stroke-width="4.2"/>
    <circle cx="122" cy="70" r="8.2" fill="none" stroke="${m}" stroke-width="2.2"/>
    <path d="M118 67 L122 64" stroke="#FFFFFF" stroke-width="2" opacity="0.9"/>

    ${D(t,152,32)}
  `;return{defs:u,art:$}}function Ie(n,t){const i="#F7CFB1",s="#DCA680",r="#6B2F23",a="#9B4C3B",l="#9F1239",d="#E11D48",k="#700C27",f="#F5EBDC",m="#DCC9AE",c="#25212C",o="#92400E",u=`
    <linearGradient id="${n}-coat" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFDF8"/>
      <stop offset="58%" stop-color="${f}"/>
      <stop offset="100%" stop-color="${m}"/>
    </linearGradient>
    <linearGradient id="${n}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#FDE3CD"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#E7B794"/>
    </linearGradient>
  `;let h="",g="";t==="happy"?(h=`
      <path d="M62 71 Q71 66 80 70" fill="none" stroke="${r}" stroke-width="3.2"/>
      <path d="M100 70 Q109 66 118 71" fill="none" stroke="${r}" stroke-width="3.2"/>
    `,g=`<path d="M79 106 Q90 113 101 105" fill="none" stroke="${e}" stroke-width="2.6"/>`):t==="neutral"?(h=`
      <line x1="62" y1="72" x2="80" y2="72" stroke="${r}" stroke-width="3.2"/>
      <path d="M100 69 Q109 63 118 69" fill="none" stroke="${r}" stroke-width="3.2"/>
    `,g=`<path d="M81 108 Q90 107 99 108" fill="none" stroke="${e}" stroke-width="2.6"/>`):(h=`
      <path d="M62 67 L81 74" stroke="${r}" stroke-width="3.6"/>
      <path d="M118 67 L99 74" stroke="${r}" stroke-width="3.6"/>
    `,g=`<path d="M80 111 Q90 105 100 111" fill="none" stroke="${e}" stroke-width="2.8"/>`);const $=`
    <!-- Curly Auburn Artistic Hair Behind Ears -->
    <path d="M47 68 C42 84 44 103 55 110 H125 C136 103 138 84 133 68 Z" fill="${r}" stroke="${e}" stroke-width="2.9"/>

    <!-- Cream Gallery Linen Blazer Over Chic Black Turtleneck (extended to y=218) -->
    <path d="M21 218 L23 184 C27 146 44 135 69 132 H111 C136 135 153 146 157 184 L159 218 Z" fill="url(#${n}-coat)" stroke="${e}" stroke-width="3.2"/>
    <path d="M128 135 C146 142 154 155 156 184 L158 218 H136 V184 C135 162 130 146 121 135 Z" fill="${m}" opacity="0.45"/>
    <!-- Black Gallery Turtleneck Inside Jacket -->
    <path d="M69 132 H111 L107 218 H73 Z" fill="${c}" stroke="${e}" stroke-width="2.5"/>
    <!-- Crimson Silk Pocket Square & Jacket Lapels -->
    <polygon points="122,165 132,155 140,165" fill="${l}" stroke="${e}" stroke-width="2"/>
    <line x1="120" y1="166" x2="142" y2="166" stroke="${e}" stroke-width="2.2"/>
    <polygon points="68,132 76,133 76,166 59,156 66,146 61,142" fill="#FFFDF8" stroke="${e}" stroke-width="2.4"/>
    <polygon points="112,132 104,133 104,166 121,156 114,146 119,142" fill="${m}" stroke="${e}" stroke-width="2.4"/>

    <!-- Turtleneck Collar Ribbed Band + Neck -->
    <rect x="78" y="114" width="24" height="17" rx="8" fill="${i}" stroke="${e}" stroke-width="2.7"/>
    <rect x="73" y="125" width="34" height="15" rx="6" fill="${c}" stroke="${e}" stroke-width="2.8"/>
    <line x1="82" y1="127" x2="82" y2="138" stroke="#453E52" stroke-width="1.8"/>
    <line x1="90" y1="127" x2="90" y2="138" stroke="#453E52" stroke-width="1.8"/>
    <line x1="98" y1="127" x2="98" y2="138" stroke="#453E52" stroke-width="1.8"/>

    <!-- Sculpted Ears -->
    <ellipse cx="53" cy="87" rx="6.6" ry="9.4" fill="${i}" stroke="${e}" stroke-width="2.7"/>
    <ellipse cx="127" cy="87" rx="6.6" ry="9.4" fill="${s}" stroke="${e}" stroke-width="2.7"/>

    <!-- Expressive Artistic Oval Face -->
    <path d="M55 79 C55 54 69 44 90 44 C111 44 125 54 125 79 C125 107 110 124 90 124 C70 124 55 107 55 79 Z" fill="url(#${n}-skin)" stroke="${e}" stroke-width="3.1"/>
    <path d="M122 69 C125 90 117 114 96 122 C111 119 124 104 124 82 Z" fill="${s}" opacity="0.44"/>

    <!-- Refined Nose, Eyes, Brows, Mouth & Neat Van Dyke Artistic Goatee -->
    <path d="M90 83 L88 92 Q90 95 94 93" fill="none" stroke="#BD7E56" stroke-width="2.2"/>
    ${H(n,t,{lx:72,rx:108,y:84,rxEye:5.5,ryEye:5.6,iris:"#4B3224",irisHi:"#8D6147",skin:i})}
    ${h}
    <!-- Thin Artistic Mustache & Pointed Van Dyke Chin Goatee -->
    <path d="M81 101 Q90 97 99 101" fill="none" stroke="${r}" stroke-width="2.8"/>
    ${g}
    <path d="M83 116 L90 125 L97 116 Q90 118 83 116 Z" fill="${r}" stroke="${e}" stroke-width="1.9"/>

    <!-- Bold Round Tortoiseshell Art-Critic Glasses -->
    <circle cx="72" cy="84" r="12.2" fill="rgba(255, 253, 246, 0.2)" stroke="${e}" stroke-width="4.4"/>
    <circle cx="72" cy="84" r="12.2" fill="none" stroke="${o}" stroke-width="2.3"/>
    <circle cx="108" cy="84" r="12.2" fill="rgba(255, 253, 246, 0.2)" stroke="${e}" stroke-width="4.4"/>
    <circle cx="108" cy="84" r="12.2" fill="none" stroke="${o}" stroke-width="2.3"/>
    <line x1="84" y1="83" x2="96" y2="83" stroke="${e}" stroke-width="2.8"/>
    <path d="M64 79 L69 75 M100 79 L105 75" stroke="#FFFFFF" stroke-width="2.2" opacity="0.82"/>

    <!-- Curly Auburn Fringe Peeking Under Beret -->
    <path d="M52 75 C52 57 62 49 77 52 C85 45 99 46 108 53 C119 51 128 60 128 75 L121 73 C118 61 110 57 101 60 C95 54 83 54 75 61 C66 57 59 63 57 74 Z" fill="${r}" stroke="${e}" stroke-width="2.8"/>
    <path d="M63 56 Q72 51 82 54" fill="none" stroke="${a}" stroke-width="2.6" opacity="0.8"/>

    <!-- Iconic Tilted Burgundy Velvet Parisian Beret! -->
    <path d="M41 53 C38 30 62 17 95 20 C124 22 141 34 134 52 C121 59 56 59 41 53 Z" fill="${l}" stroke="${e}" stroke-width="3.2"/>
    <path d="M110 23 C129 27 139 36 134 52 C126 55 113 57 100 57 C114 50 121 37 110 23 Z" fill="${k}" opacity="0.52"/>
    <path d="M56 36 C71 26 96 25 113 32" fill="none" stroke="${d}" stroke-width="4" opacity="0.78"/>
    <!-- Cute Little Beret Top Stem -->
    <path d="M90 19 Q93 12 99 13" fill="none" stroke="${e}" stroke-width="5.2"/>
    <path d="M90 19 Q93 12 99 13" fill="none" stroke="${l}" stroke-width="2.4"/>

    ${D(t,155,29)}
  `;return{defs:u,art:$}}function Qe(n,t){const i="#F5CAA8",s="#DA9F78",r="#EEF2F8",a="#C4D0E2",l="#7A6849",d="#9B8662",k="#574830",f="#D97706",m="#0D9488",c="#F59E0B",o="#FFE44D",u=`
    <linearGradient id="${n}-coat" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${d}"/>
      <stop offset="55%" stop-color="${l}"/>
      <stop offset="100%" stop-color="${k}"/>
    </linearGradient>
    <linearGradient id="${n}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#FCE0C8"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#E5B28B"/>
    </linearGradient>
  `;let h="",g="";t==="happy"?(h=`
      <path d="M60 72 Q70 64 81 70" fill="none" stroke="${r}" stroke-width="5.2"/>
      <path d="M60 72 Q70 64 81 70" fill="none" stroke="${e}" stroke-width="1.6"/>
      <path d="M99 70 Q110 64 120 72" fill="none" stroke="${r}" stroke-width="5.2"/>
      <path d="M99 70 Q110 64 120 72" fill="none" stroke="${e}" stroke-width="1.6"/>
    `,g=`<path d="M81 112 Q90 119 99 112" fill="none" stroke="${e}" stroke-width="2.6"/>`):t==="neutral"?(h=`
      <line x1="60" y1="72" x2="81" y2="73" stroke="${r}" stroke-width="5.2"/>
      <line x1="60" y1="72" x2="81" y2="73" stroke="${e}" stroke-width="1.6"/>
      <path d="M99 69 Q110 62 120 70" fill="none" stroke="${r}" stroke-width="5.2"/>
      <path d="M99 69 Q110 62 120 70" fill="none" stroke="${e}" stroke-width="1.6"/>
    `,g=`<path d="M82 114 Q90 113 98 114" fill="none" stroke="${e}" stroke-width="2.6"/>`):(h=`
      <path d="M60 67 L81 76" stroke="${r}" stroke-width="5.4"/>
      <path d="M60 67 L81 76" stroke="${e}" stroke-width="1.8"/>
      <path d="M120 67 L99 76" stroke="${r}" stroke-width="5.4"/>
      <path d="M120 67 L99 76" stroke="${e}" stroke-width="1.8"/>
    `,g=`<path d="M81 117 Q90 111 99 117" fill="none" stroke="${e}" stroke-width="2.8"/>`);const $=`
    <!-- Wild Fluffy White Einstein Hair Tufts Bursting Out Left & Right! -->
    <path d="M44 96 C29 94 24 81 33 72 C24 62 32 44 47 46 C48 30 67 21 90 22 C113 21 132 30 133 46 C148 44 156 62 147 72 C156 81 151 94 136 96 Z" fill="${r}" stroke="${e}" stroke-width="3.2"/>
    <path d="M35 80 C39 87 48 92 56 91 M145 80 C141 87 132 92 124 91" fill="none" stroke="${a}" stroke-width="4"/>

    <!-- Explorer Field Coat + Mustard Sweater Vest + Teal Bowtie (extended to y=218) -->
    <path d="M20 218 L22 184 C26 146 43 135 68 132 H112 C137 135 154 146 158 184 L160 218 Z" fill="url(#${n}-coat)" stroke="${e}" stroke-width="3.2"/>
    <path d="M128 135 C146 142 154 155 157 184 L159 218 H136 V184 C135 162 130 146 121 135 Z" fill="${k}" opacity="0.35"/>
    <!-- Mustard Knit Sweater Vest Inside Coat -->
    <polygon points="70,133 110,133 106,218 74,218" fill="${f}" stroke="${e}" stroke-width="2.4"/>
    <polygon points="75,131 90,152 105,131" fill="#FFFDF6" stroke="${e}" stroke-width="2.2"/>
    <!-- Field Coat Lapels + Brass Pocket Compass Button -->
    <polygon points="68,132 76,133 78,164 60,154 66,144 61,140" fill="${d}" stroke="${e}" stroke-width="2.4"/>
    <polygon points="112,132 104,133 102,164 120,154 114,144 119,140" fill="${k}" stroke="${e}" stroke-width="2.4"/>
    <circle cx="131" cy="172" r="4.5" fill="${c}" stroke="${e}" stroke-width="1.8"/>

    <!-- Neck + under-chin shadow -->
    <rect x="78" y="114" width="24" height="23" rx="9" fill="${i}" stroke="${e}" stroke-width="2.8"/>
    <path d="M79 119 Q90 129 101 119 V127 Q90 132 79 127 Z" fill="${s}"/>

    <!-- Quirky Teal Scholar Bowtie -->
    <polygon points="90,143 74,136 74,150" fill="${m}" stroke="${e}" stroke-width="2.3"/>
    <polygon points="90,143 106,136 106,150" fill="${m}" stroke="${e}" stroke-width="2.3"/>
    <rect x="86" y="139" width="8" height="8" rx="2.8" fill="#14B8A6" stroke="${e}" stroke-width="2.1"/>

    <!-- Ears -->
    <ellipse cx="52" cy="88" rx="6.8" ry="9.8" fill="${i}" stroke="${e}" stroke-width="2.7"/>
    <ellipse cx="128" cy="88" rx="6.8" ry="9.8" fill="${s}" stroke="${e}" stroke-width="2.7"/>

    <!-- Friendly Wise Professor Face -->
    <path d="M54 81 C54 54 69 44 90 44 C111 44 126 54 126 81 C126 108 110 125 90 125 C70 125 54 108 54 81 Z" fill="url(#${n}-skin)" stroke="${e}" stroke-width="3.1"/>
    <path d="M122 70 C125 91 117 115 95 123 C112 120 125 104 125 82 Z" fill="${s}" opacity="0.44"/>

    <!-- Warm Round Nose, Bright Curious Eyes & Bushy White Brows -->
    <path d="M90 83 L87.5 92 Q90 96 95 93" fill="none" stroke="#BD7E56" stroke-width="2.3"/>
    ${H(n,t,{lx:72,rx:108,y:84,rxEye:5.8,ryEye:6,iris:"#1E40AF",irisHi:"#60A5FA",skin:i})}
    ${h}
    ${g}

    <!-- Big Friendly Fluffy White Professor Mustache! -->
    <path d="M90 98 C81 94 69 98 64 107 C72 111 83 109 90 105 C97 109 108 111 116 107 C111 98 99 94 90 98 Z" fill="${r}" stroke="${e}" stroke-width="2.6"/>
    <path d="M72 104 Q81 100 88 102" fill="none" stroke="#FFFFFF" stroke-width="2.2"/>

    <!-- Iconic Brass Steampunk Expedition Goggles Pushed Up Onto Forehead! -->
    <path d="M47 56 Q90 48 133 56" fill="none" stroke="${e}" stroke-width="9.5"/>
    <path d="M47 56 Q90 48 133 56" fill="none" stroke="${k}" stroke-width="4.5"/>
    <circle cx="71" cy="52" r="14.5" fill="${c}" stroke="${e}" stroke-width="3.2"/>
    <circle cx="71" cy="52" r="9.5" fill="#38BDF8" stroke="${e}" stroke-width="2.3"/>
    <path d="M65 48 A6.5 6.5 0 0 1 73 45" fill="none" stroke="#FFFDF6" stroke-width="2.4"/>
    <circle cx="109" cy="52" r="14.5" fill="${c}" stroke="${e}" stroke-width="3.2"/>
    <circle cx="109" cy="52" r="9.5" fill="#38BDF8" stroke="${e}" stroke-width="2.3"/>
    <path d="M103 48 A6.5 6.5 0 0 1 111 45" fill="none" stroke="#FFFDF6" stroke-width="2.4"/>
    <rect x="84.5" y="49" width="11" height="6" rx="2.5" fill="${o}" stroke="${e}" stroke-width="2"/>

    ${D(t,155,29)}
  `;return{defs:u,art:$}}const ce={ru:["Барон К.","Леди В.","ТокиоЛот","МаксЗолото","АртЛис","Сейф99","МадамЛюкс","ПрофВинтаж"],en:["Baron_K","Lady_V","TokyoBid","GoldMax","ArtFox","Vault99","MadamLux","ProfMint"],tr:["Baron_K","Leydi_V","TokyoTeklif","AltınMert","SanatTilki","Kasa99","MadamLüks","ProfNadir"],es:["Barón_K","Lady_V","TokioPuja","OroMax","ArteZorro","Bóveda99","MadameLujo","ProfÉlite"],de:["Baron_K","Lady_V","TokioGebot","GoldMax","KunstFuchs","Tresor99","MadamLux","ProfRar"]};let U=null,he="";function S(n){if(n.length===0)return"";const t=n.map(a=>P(a)),i=t.length>1?t.filter(a=>a!==he):t,s=i.length>0?i:t,r=s[Math.floor(Math.random()*s.length)];return he=r,r}class Re{constructor(t,i,s,r){b(this,"root");b(this,"items");b(this,"onFinishAll");b(this,"onToast");b(this,"lastOutcome","sold");b(this,"idx",0);b(this,"customer",Z[0]);b(this,"offer",0);b(this,"marketValueAtOffer",0);b(this,"isFavorite",!1);b(this,"patience",3);b(this,"maxPatience",3);b(this,"raiseAttempts",0);b(this,"legendUsed",!1);b(this,"legendSucceeded",!1);b(this,"firstMissShieldReady",!1);b(this,"customerLeft",!1);b(this,"callbackUsed",!1);b(this,"dialogue","");b(this,"reaction","enter");b(this,"auctionTimer",null);b(this,"destroyed",!1);b(this,"busy",!1);this.root=t,this.items=i.filter(a=>a.soldPrice===void 0),this.onFinishAll=s,this.onToast=r}mount(){if(this.destroyed=!1,this.busy=!1,this.items.length===0){this.busy=!0,this.onFinishAll(this.lastOutcome);return}this.setupCustomerForCurrentItem()}destroy(){this.destroyed=!0,this.auctionTimer!==null&&(clearInterval(this.auctionTimer),this.auctionTimer=null)}refresh(){if(this.destroyed||this.busy||this.auctionTimer!==null)return;const t=this.items[this.idx];if(!t||t.soldPrice!==void 0)return;let i=!1;const s=this.customer.maxPatience+R(p.data);if(s>this.maxPatience){const a=s-this.maxPatience;this.maxPatience=s,this.customerLeft||(this.patience=Math.min(this.maxPatience,this.patience+a)),i=!0}const r=Q(t,p.data);this.marketValueAtOffer>0&&r!==this.marketValueAtOffer&&(this.offer=Math.max(10,Math.round(this.offer*r/this.marketValueAtOffer)),this.marketValueAtOffer=r,i=!0),i&&this.persistTradeState(),this.renderCounter()}persistTradeState(){const t=this.items[this.idx];if(!t||t.soldPrice!==void 0){p.updateTradeState(null);return}p.updateTradeState({itemUid:t.uid,customerId:this.customer.id,offer:this.offer,isFavorite:this.isFavorite,patience:this.patience,maxPatience:this.maxPatience,raiseAttempts:this.raiseAttempts,legendUsed:this.legendUsed,legendSucceeded:this.legendSucceeded,firstMissShieldReady:this.firstMissShieldReady,customerLeft:this.customerLeft,callbackUsed:this.callbackUsed})}setupCustomerForCurrentItem(){const t=this.items[this.idx];if(!t){this.busy=!0,this.onFinishAll(this.lastOutcome);return}const i=W[t.templateId];if(!i){this.advanceItem();return}const s=j.indexOf(t.rarity),r=p.data.activeSession?.tradeState;if(r&&r.itemUid===t.uid){const h=Z.find(g=>g.id===r.customerId);if(h){U=h.id,this.customer=h,this.offer=r.offer,this.marketValueAtOffer=Q(t,p.data),this.isFavorite=r.isFavorite,this.maxPatience=Math.max(r.maxPatience,h.maxPatience+R(p.data)),this.patience=Math.max(0,Math.min(this.maxPatience,r.patience)),this.raiseAttempts=r.raiseAttempts,this.legendUsed=r.legendUsed,this.legendSucceeded=r.legendSucceeded,this.firstMissShieldReady=r.firstMissShieldReady,this.customerLeft=r.customerLeft,this.callbackUsed=!!r.callbackUsed,this.reaction=this.customerLeft?"annoyed":"idle",this.dialogue=this.customerLeft?S(h.leaveLines):this.pickContextualGreeting(t,h,s),this.renderCounter();return}}const a=_(p.data.currentLocation).order,l=Math.max(a,...p.data.unlockedLocations.map(h=>_(h).order)),d=Z.filter(h=>h.minLocationOrder<=l?!0:s>=2&&h.favoriteCollections.includes(i.collection)),k=d.length>1?d.filter(h=>h.id!==U):d,f=k.length>0?k:Z,m=(p.data.upgrades.collector||0)>=5,c=[];for(const h of f)c.push(h),h.favoriteCollections.includes(i.collection)&&(c.push(h),m&&c.push(h)),h.minLocationOrder===a&&a>0&&c.push(h);const o=c[Math.floor(Math.random()*c.length)];U=o.id,this.customer=o;const u=me(t,o,p.data);this.offer=u.offer,this.marketValueAtOffer=Q(t,p.data),this.isFavorite=u.isFavorite,this.maxPatience=o.maxPatience+R(p.data),this.patience=this.maxPatience,this.raiseAttempts=0,this.legendUsed=!1,this.legendSucceeded=!1,this.firstMissShieldReady=pe(p.data),this.customerLeft=!1,this.callbackUsed=!1,this.reaction="enter",this.dialogue=this.pickContextualGreeting(t,o,s),this.persistTradeState(),this.renderCounter()}pickContextualGreeting(t,i,s){return s>=3?this.isFavorite&&Math.random()<.25?S(i.favoriteGreetLines):S(i.rareGreetLines):t.authenticStamp||t.restored&&Math.random()<.55?S(i.restoredGreetLines):this.isFavorite&&Math.random()<.8?S(i.favoriteGreetLines):S(i.greetLines)}renderCounter(){const t=this.items[this.idx],i=W[t.templateId];if(!i)return;const s=X[t.rarity],r=Q(t,p.data),a=p.data.collectionIds.includes(i.id),l=fe(p.data)?.id,d=q(p.data),k=ee(t.rarity,p.data),f=p.data.boosters?.auctionTickets||0,m=!k&&f>0,c=j.indexOf(t.rarity)>=2,o=Math.round(this.patience/this.maxPatience*100),u=o>60?"#16BA52":o>30?"#FFAD14":"#E6224C",h=this.customerLeft?"angry":this.reaction==="annoyed"?o<=35?"angry":"neutral":this.reaction==="agree"||o>60?"happy":o>30?"neutral":"angry",g=Array.from({length:this.maxPatience},(C,w)=>{const A=w<this.patience;return`<span class="patience-seg ${A?"filled":""}" style="${A?`background:${u}`:""}"></span>`}).join(""),$=Math.round((this.offer-r)/Math.max(1,r)*100),E=$>=5?"is-good":$<=-5?"is-low":"is-fair",M=$>=5?O($,{signed:!0}):$<=-5?O($,{signed:!0}):y("marketFair"),v=te(this.dialogue);if(this.root.innerHTML=`
      <div class="phase-trade">
        <div class="customer-card ${this.customerLeft?"customer-left":""}">
          <div class="customer-wall">
            ${ye(p.data.currentLocation)}
            <div class="trade-room-top">
              <div class="trade-top-left">
                <span class="trade-step-chip" title="${y("itemCounter")} ${this.idx+1}/${this.items.length}">${this.idx+1}/${this.items.length}</span>
                <button
                  class="trade-chip-btn ${a?"owned":"is-museum"} ${!a&&l==="first_museum"?"is-museum-cta":""}"
                  type="button"
                  data-action="museum"
                  ${a?"disabled":""}
                  title="${a?y("inMuseum"):y("toMuseum")}"
                >
                  ${x("museum","sm")}
                  <span>${a?y("inMuseum"):y("toMuseum")}</span>
                  ${a?"":`<span class="museum-bonus-mini">+${ge(1.5,1)}%</span>`}
                </button>
              </div>
              <div class="trade-top-actions">
                ${!this.customerLeft&&(d||this.raiseAttempts===0&&!this.legendUsed)&&(k||m||T.isRewardedAvailable())?`
                      <button
                        class="trade-chip-btn ${k?"is-auction-free":m?"is-auction-ticket":"is-auction"} ${k&&(p.data.missionStats?.auctions||0)===0?"is-auction-cta":""}"
                        type="button"
                        data-action="auction"
                        title="${k?y("vipAuction"):m?y("shopTicketTitle"):y("vipAuctionAd")}"
                      >
                        ${x("gavel","sm")}
                        <span>${k||m?y("vipAuction"):y("vipAuctionAd")}</span>
                        ${k?x("sparkle","sm"):m?`<span class="ticket-mini-pill">${x("ticket","xs")}×${f}</span>`:""}
                      </button>
                    `:""}
              </div>
            </div>

            <div class="customer-dialogue-zone">
              <div class="customer-bubble">${v}</div>

              <div class="customer-stage">
                <div class="customer-figure mood-${h} ${this.reaction!=="idle"?`react-${this.reaction}`:""}">${de(this.customer.id,h,{transparent:!0})}</div>
                <div class="customer-plate">
                  <div class="customer-name-line">
                    <b>${P(this.customer.name)}</b>
                    <span class="customer-role">${P(this.customer.role)}</span>
                  </div>
                  ${this.isFavorite?`<div class="fav-pill">${x("heart","xs")} ${y("favoriteBonus")}</div>`:""}
                  <div class="patience-wrap" title="${y("patience")}: ${this.patience}/${this.maxPatience}">
                    <span class="patience-label">${y("patience")}</span>
                    <div class="patience-segments" aria-label="${this.patience}/${this.maxPatience}">${g}</div>
                    ${this.firstMissShieldReady&&!this.customerLeft?`<span class="patience-shield-pill" title="${y("charismaShieldHint")}">${be("shield","xs")}</span>`:""}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="customer-desk">
            <div class="desk-deal-row">
              <div class="desk-item-card ${c?"is-high-rar":""}" style="--rar:${s.color}; --rar-glow:${s.glow}">
                <div class="rarity-top-bar"></div>
                <div class="desk-item-art">${re(i,{size:52})}</div>
                <div class="desk-item-info">
                  <div class="desk-item-name">${P(i.name)}</div>
                  <div class="desk-item-meta">
                    <span class="rar-tag ${s.darkText?"rar-dark":""}" style="background:${s.color}">${P(s.name)}</span>
                    ${t.restored?`<span class="desk-bonus-pill is-clean">${x("check","xs")} ${y("restoreGradeClean")}${t.restoreBonusPct>0?` ${O(t.restoreBonusPct,{signed:!0})}`:""}</span>`:""}
                    ${t.authenticStamp?`<span class="desk-bonus-pill is-authentic">${x("star","xs")} ${y("authenticTag")}</span>`:""}
                    <span class="desk-est">${z(r)}</span>
                    ${c?`<button class="desk-share-pill" type="button" data-action="tg-share" title="${y("tgShareBtn")}">
                            ${x("share","xs")}
                            <span>${y("tgShareBtn")}${xe()?` +${K}`:""}</span>
                          </button>`:""}
                  </div>
                </div>
              </div>

              <div class="desk-offer-col">
                <div class="offer-amount">${z(this.offer)}</div>
                <span class="offer-delta ${E}">${M}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="trade-actions">
          ${this.renderTradeActionsHtml(t)}
        </div>
      </div>
    `,this.bindActionButtons(),this.root.querySelector('[data-action="auction"]')?.addEventListener("click",()=>{if(this.busy||this.destroyed)return;const C=ee(t.rarity,p.data),w=!C&&(p.data.boosters?.auctionTickets||0)>0;this.handleStartAuction(C,w)}),this.root.querySelector('[data-action="museum"]')?.addEventListener("click",()=>{this.busy||this.destroyed||p.addToMuseum(i.id)&&(this.lastOutcome="donated",t.soldPrice=0,p.updateTradeState(null),p.saveNow(!0),L.playRarityFanfare("epic"),this.onToast(`${P(i.name)} • ${y("tabMuseum")}!`,"museum"),this.advanceItem())}),c){const C=this.root.querySelector('[data-action="tg-share"]');C?.addEventListener("click",()=>{if(this.busy||this.destroyed)return;L.playClick();const w=Math.max(r,this.offer);if(Le(Se(ie(),P(i.name),P(s.name),z(w))),T.haptic("success"),T.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`trade_${t.rarity}`,location_id:p.data.currentLocation}),Ee()){p.refillXray(K),L.playUpgrade(),this.onToast(`+${K} ${y("xrayScan")}!`,"xray");const A=C.querySelector("span");A&&(A.textContent=y("tgShareBtn"))}})}}bindActionButtons(){const t=this.items[this.idx];t&&(this.root.querySelector('[data-action="sell"]')?.addEventListener("click",()=>{if(this.busy||this.destroyed)return;this.lastOutcome="sold";const i=this.legendSucceeded?ae(p.data):1,s=i>1?Math.round(this.offer*i):this.offer;this.sellFor(s)}),this.root.querySelector('[data-action="raise"]')?.addEventListener("click",()=>{this.busy||this.destroyed||this.handleRaisePrice()}),this.root.querySelector('[data-action="legend"]')?.addEventListener("click",()=>{this.busy||this.destroyed||this.handleTellLegend()}),this.root.querySelector('[data-action="callback"]')?.addEventListener("click",async()=>{if(this.busy||this.destroyed||this.callbackUsed||!T.isRewardedAvailable())return;this.busy=!0,this.setActionButtonsDisabled(!0);const i=await T.showRewardedVideo();this.destroyed||(this.busy=!1,i?(this.callbackUsed=!0,this.customerLeft=!1,this.patience=1,this.reaction="enter",this.dialogue=S(this.customer.greetLines),this.persistTradeState(),L.playUpgrade(),this.renderCounter()):(this.onToast(y("adUnavailable")),this.setActionButtonsDisabled(!1)))}),this.root.querySelector('[data-action="pawn"]')?.addEventListener("click",()=>{if(this.busy||this.destroyed)return;this.lastOutcome="wholesale";const i=Math.round(Q(t,p.data)*se(p.data));this.sellFor(i)}))}renderTradeActionsHtml(t){const i=Q(t,p.data),s=Math.round(i*se(p.data)),r=this.legendSucceeded?ae(p.data):1,a=r>1?Math.round(this.offer*r):this.offer,l=Math.round(oe(this.customer,this.raiseAttempts,p.data)*100),d=Math.round(ne(this.customer,p.data)*100);return this.customerLeft?`
        ${!this.callbackUsed&&T.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-action="callback">
                ${x("refresh","md")} ${y("callBackAd")} (${z(this.offer)})
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-action="pawn">
          ${x("cash","md")} ${y("sellCheap")} (${z(s)})
        </button>
      `:`
      <button class="btn btn-primary btn-sell-main" type="button" data-action="sell">
        ${x("cash","md")} ${y("sellNow")} ${z(a)}${r>1?' <span class="sell-tip-tag">+10%</span>':""}
      </button>
      <div class="trade-sub-row">
        <button class="btn btn-secondary btn-haggle" type="button" data-action="raise">
          ${x("trendUp","md")}
          <span class="btn-haggle-text">${y("raisePrice")} <small>(${O(l)})</small></span>
        </button>
        <button class="btn btn-legend btn-haggle ${this.legendUsed?"btn-disabled":""}" type="button" data-action="legend" ${this.legendUsed?"disabled":""}>
          ${x("mask","md")}
          <span class="btn-haggle-text">${y("tellLegend")} <small>(${O(d)})</small></span>
        </button>
      </div>
    `}updateCounterInPlace(t,i=!1){const s=this.root.querySelector(".customer-card"),r=this.items[this.idx];if(!s||!r){this.renderCounter();return}s.classList.toggle("customer-left",this.customerLeft);const a=this.root.querySelector(".trade-top-actions"),l=q(p.data);a&&(this.customerLeft||!l&&(this.raiseAttempts>0||this.legendUsed))&&(a.innerHTML="");const d=this.root.querySelector(".customer-bubble");d&&(d.textContent=te(this.dialogue),d.classList.remove("bubble-pop"),d.offsetWidth,d.classList.add("bubble-pop"));const k=Math.round(this.patience/this.maxPatience*100),f=k>60?"#16BA52":k>30?"#FFAD14":"#E6224C",m=this.customerLeft?"angry":this.reaction==="annoyed"?k<=35?"angry":"neutral":this.reaction==="agree"||k>60?"happy":k>30?"neutral":"angry",c=this.root.querySelector(".customer-figure");c&&(c.className=`customer-figure mood-${m}`,c.offsetWidth,this.reaction!=="idle"&&!this.customerLeft&&c.classList.add(`react-${this.reaction}`),c.innerHTML=de(this.customer.id,m,{transparent:!0})),Array.from(this.root.querySelectorAll(".patience-seg")).forEach((w,A)=>{const G=A<this.patience;w.classList.toggle("filled",G),w.style.background=G?f:""});const u=this.root.querySelector(".patience-wrap");if(u){u.title=`${y("patience")}: ${this.patience}/${this.maxPatience}`;const w=u.querySelector(".patience-shield-pill");w&&(!this.firstMissShieldReady||this.customerLeft)&&w.remove()}const h=Q(r,p.data),g=Math.round((this.offer-h)/Math.max(1,h)*100),$=g>=5?"is-good":g<=-5?"is-low":"is-fair",E=g>=5||g<=-5?O(g,{signed:!0}):y("marketFair"),M=this.root.querySelector(".offer-amount");M&&(M.textContent=z(this.offer),t&&(M.classList.remove("offer-bump"),M.offsetWidth,M.classList.add("offer-bump")));const v=this.root.querySelector(".offer-delta");if(v&&(v.className=`offer-delta ${$}`,v.textContent=E),i){const w=this.root.querySelector(".customer-wall");w&&$e(w,50,62,[ve,"#E4D2FF",Ce,Fe],12)}const C=this.root.querySelector(".trade-actions");C&&(C.innerHTML=this.renderTradeActionsHtml(r),this.bindActionButtons())}setActionButtonsDisabled(t){this.root.querySelectorAll(".trade-actions button, .trade-chip-btn").forEach(i=>{i.classList.contains("owned")||i.dataset.action==="legend"&&this.legendUsed?i.disabled=!0:i.disabled=t})}handleRaisePrice(){if(this.customerLeft||this.busy||this.destroyed)return;const t=oe(this.customer,this.raiseAttempts,p.data);this.raiseAttempts+=1;let i=!1;Math.random()<t?(this.offer=Math.round(this.offer*1.2),this.patience=Math.max(1,this.patience-1),this.reaction="agree",this.dialogue=S(this.customer.pushbackLines),L.playBidTick(),i=!0):this.firstMissShieldReady?(this.firstMissShieldReady=!1,this.reaction="annoyed",this.dialogue=S(this.customer.refuseLines),this.onToast(y("charismaShieldSaved")),L.playClick()):(this.patience-=1,this.reaction="annoyed",this.patience<=0?(this.customerLeft=!0,this.dialogue=S(this.customer.leaveLines),L.playError()):(this.dialogue=S(this.customer.refuseLines),L.playError())),this.persistTradeState(),this.updateCounterInPlace(i,!1)}handleTellLegend(){if(this.customerLeft||this.legendUsed||this.busy||this.destroyed)return;this.legendUsed=!0;const t=ne(this.customer,p.data);let i=!1;Math.random()<t?(this.legendSucceeded=!0,this.offer=Math.round(this.offer*1.35),this.reaction="agree",this.dialogue=S(this.customer.legendSuccessLines),L.playRarityFanfare("rare"),this.onToast(y("legendSuccess")),i=!0):this.firstMissShieldReady?(this.firstMissShieldReady=!1,this.reaction="annoyed",this.dialogue=S(this.customer.legendFailLines),this.onToast(y("charismaShieldSaved")),L.playClick()):(this.patience-=1,this.reaction="annoyed",this.onToast(y("legendFail")),this.patience<=0?(this.customerLeft=!0,this.dialogue=S(this.customer.leaveLines)):this.dialogue=S(this.customer.legendFailLines),L.playError()),this.persistTradeState(),this.updateCounterInPlace(i,i)}async handleStartAuction(t,i){const s=q(p.data);if(this.busy||this.destroyed||this.customerLeft||!s&&(this.raiseAttempts>0||this.legendUsed))return;this.busy=!0,this.setActionButtonsDisabled(!0);let r=!1;if(!t)if(i&&p.consumeAuctionTicket())r=!0;else{const F=await T.showRewardedVideo();if(this.destroyed)return;if(!F){this.busy=!1,this.onToast(y("adUnavailable")),this.setActionButtonsDisabled(!1);return}}const a=this.items[this.idx],l=a?W[a.templateId]:void 0;if(!a||!l){this.busy=!1;return}we.trackMilestone("auction_started",t?"free":r?"ticket":"ad",p.data.currentLocation,p.data.parcelsOpened);const d=Q(a,p.data),k=Me(p.data,r);let f=Math.max(15,Math.round(d*k.startMult)),m=5e3;const c=[...ce[ie()]??ce.en];for(let F=c.length-1;F>0;F--){const B=Math.floor(Math.random()*(F+1));[c[F],c[B]]=[c[B],c[F]]}const o=c.slice(0,k.bidderCount);let u=o[0],h=5e3;const g=X[a.rarity],$=j.indexOf(a.rarity)>=2;this.root.innerHTML=`
      <div class="phase-auction">
        <div class="auction-header">${x("gavel","lg")} ${y("auctionTitle")}</div>
        <div class="auction-item-card ${$?"is-high-rar":""}" style="--rar:${g.color}; --rar-glow:${g.glow}">
          <div class="rarity-top-bar"></div>
          <div class="auction-art">${re(l,{size:96})}</div>
          <div class="auction-item-name">${P(l.name)}</div>
        </div>

        <div class="auction-timer-row">
          <span data-role="auction-status">${y("auctionEndsIn")}</span>
          <b data-role="auction-timer">${le(m/1e3,1)}</b>
        </div>

        <div class="auction-bid-box" data-role="auction-box">
          <div class="auction-leader">${y("auctionLeading")}: <b data-role="auction-leader">${u}</b></div>
          <div class="auction-price" data-role="auction-price">${z(f)}</div>
          <div class="auction-sold-stamp" data-role="auction-stamp" style="display:none">${y("auctionSold")}</div>
        </div>

        <div class="auction-bots">
          ${o.map(F=>`
                <div class="bot-chip ${F===u?"leading":""}" data-bot="${F}">
                  <span>${x("user","xs")} ${F}</span>
                </div>
              `).join("")}
        </div>
      </div>
    `;const E=this.root.querySelector('[data-role="auction-status"]'),M=this.root.querySelector('[data-role="auction-timer"]'),v=this.root.querySelector('[data-role="auction-box"]'),C=this.root.querySelector('[data-role="auction-leader"]'),w=this.root.querySelector('[data-role="auction-price"]');this.root.querySelector('[data-role="auction-stamp"]');const A=Array.from(this.root.querySelectorAll("[data-bot]")),G=()=>{w&&(w.classList.remove("bid-pop"),w.offsetWidth,w.classList.add("bid-pop")),v&&(v.classList.remove("bid-bump"),v.offsetWidth,v.classList.add("bid-bump"))},V=(F,B=!1)=>{E&&(E.textContent=y("auctionEndsIn")),M&&(M.textContent=le(m/1e3,1)),v&&v.classList.toggle("sold",F),C&&(C.textContent=u),w&&(w.textContent=z(f));for(const I of A)I.classList.toggle("leading",I.dataset.bot===u);B&&G()};L.playBidTick(),G(),this.auctionTimer=window.setInterval(()=>{if(this.destroyed){this.auctionTimer!==null&&(clearInterval(this.auctionTimer),this.auctionTimer=null);return}if(document.hidden||T.isPaused||T.isAdOpen)return;m-=100;let F=!1;if(h-m>=k.tickIntervalMs&&m>200){h=m;const B=o.filter(N=>N!==u);u=B[Math.floor(Math.random()*B.length)];const I=k.minJump+Math.random()*(k.maxJump-k.minJump);f=Math.round(f*I),L.playBidTick(),F=!0}if(m<=0){this.auctionTimer!==null&&(clearInterval(this.auctionTimer),this.auctionTimer=null),L.playGavel(),this.busy=!1,this.lastOutcome="auction",p.recordAuctionCompleted(),this.sellFor(f,!0);return}else V(!1,F)},100)}sellFor(t,i=!1){if(this.busy||this.destroyed)return;const s=this.items[this.idx];s&&(s.soldPrice=t,p.updateTradeState(null),p.addMoney(t),p.saveNow(!0),i||L.playCoins(),this.onToast(`+${z(t)} • ${y("dealClosed")}`),this.advanceItem())}advanceItem(){this.idx+=1,this.idx>=this.items.length?(this.busy=!0,this.setActionButtonsDisabled(!0),this.onFinishAll(this.lastOutcome)):this.setupCustomerForCurrentItem()}}export{Re as PhaseTrade};
