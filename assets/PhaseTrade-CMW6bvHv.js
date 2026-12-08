var pe=Object.defineProperty;var fe=(o,t,i)=>t in o?pe(o,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[t]=i;var $=(o,t,i)=>fe(o,typeof t!="symbol"?t+"":t,i);import{ad as U,f as y,h as I,I as Y,t as g,R as J,o as te,ae as ye,af as ge,g as re,ag as _,ah as ae,a0 as Z,ai as ie,aj as be,b as F,l as O,u as we,r as se,n as D,s as z,T as ne,ak as oe,al as le,am as de,an as ce,ao as $e,ap as ve,aq as Me,ar as he,P as Ce,e as Le,c as Se}from"./bootstrapGame-CGc_JCBH.js";import{p as G}from"./index-Df0sLHEp.js";import{e as X,f as Fe,h as ze,i as xe,g as Ee}from"./telegramShare-t0oyvyh3.js";const Be={student:{greetLines:[{ru:"О, крутая штука! Если не слишком дорого, беру без раздумий.",en:"Oh, cool find! If the price is friendly, I am in.",tr:"Harika parça! Fiyat uygunsa hemen alırım.",es:"¡Buen hallazgo! Si el precio es amigo, me lo llevo.",de:"Cooles Teil! Wenn der Preis stimmt, bin ich dabei."},{ru:"У меня перерыв между парами, давай быстро договоримся!",en:"Between lectures right now, let us make a quick deal!",tr:"Ders arasındayım, hızlıca anlaşalım!",es:"Estoy entre clases, ¡cerremos un trato rápido!",de:"Zwischen zwei Vorlesungen, lass uns schnell einig werden!"}],favoriteGreetLines:[{ru:"Да ладно, я мечтал о такой вещице с первого курса!!",en:"No way, I wanted one of these since freshman year!!",tr:"Yok artık, birinci sınıftan beri bunu istiyordum!!",es:"¡No puede ser, lo quiero desde primero de carrera!!",de:"Echt jetzt, das wollte ich seit dem ersten Semester!!"},{ru:"Мои одногруппники не поверят, где я это достал! Отдавай скорее!",en:"My classmates will never believe I found this! Name your price!",tr:"Sınıf arkadaşlarım bunu bulduğuma inanmayacak! Hemen ver!",es:"¡Mis compañeros no se lo van a creer! ¡Dime cuánto!",de:"Meine Kommilitonen glauben mir das nie! Her damit!"}],rareGreetLines:[{ru:"Сердце аж замерло! Бью копилку прямо на прилавке!",en:"My heart skipped a beat! Breaking my piggy bank right now!",tr:"Kalbim duracaktı! Kumbaramı hemen kırıyorum!",es:"¡Me dio un vuelco el corazón! ¡Rompo la hucha ahora mismo!",de:"Mein Herz setzt aus! Ich schlachte sofort mein Sparschwein!"}],restoredGreetLines:[{ru:"Ни царапинки! У тебя мастерская лучше, чем в обзорах на YouTube!",en:"Not a single scratch! Better restore job than YouTube videos!",tr:"Tek çizik yok! Videolardaki restorasyonlardan bile iyi!",es:"¡Ni un rasguño! ¡Mejor restaurado que en los vídeos!",de:"Kein einziger Kratzer! Besser restauriert als im Netz!"}],acceptLines:[{ru:"Кайф! Забираю в рюкзак, спасибо за скидку!",en:"Awesome! Straight into my backpack, thanks!",tr:"Süper! Hemen sırt çantama atıyorum, sağ ol!",es:"¡Genial! Directo a mi mochila, ¡gracias!",de:"Mega! Direkt in den Rucksack damit, danke!"},{ru:"Вот это удача! Теперь я звезда этажа!",en:"Best day ever! My whole dorm floor will flip!",tr:"Büyük şans! Yurdun yıldızı oldum!",es:"¡Qué suerte! ¡Seré la envidia de toda la residencia!",de:"Volltreffer! Der ganze Flur wird staunen!"}],pushbackLines:[{ru:"Ладно, посижу на гречке пару дней... Накидываю!",en:"Fine, noodles for two days it is... Bumping my offer!",tr:"Tamam, iki gün makarna yerim... Artırıyorum!",es:"Vale, comeré arroz dos días... ¡Subo un poco!",de:"Gut, zwei Tage Nudeln mit Ketchup... Ich lege drauf!"},{ru:"Нашёл завалявшуюся мелочь в куртке! Вот, уже выше!",en:"Found spare cash in my jacket pocket! Raising it!",tr:"Ceket cebinde biraz daha para buldum! Yükseltiyorum!",es:"¡Encontré monedas en la chaqueta! ¡Subo la oferta!",de:"Noch Scheine in der Jacke gefunden! Ich biete mehr!"}],legendSuccessLines:[{ru:"Обалдеть, прямо сюжет для подкаста!! Докидываю сверху!",en:"Whoa, straight out of a documentary!! Throwing in extra!",tr:"İnanılmaz, belgesellik hikâye!! Fazlasını veriyorum!",es:"¡Parece de documental!! ¡Te pago un extra por la historia!",de:"Krass, wie aus einer Doku!! Dafür zahle ich extra!"}],legendFailLines:[{ru:"Ага, а ещё её на Луне забыли! Не верю, давай по-честному.",en:"Sure, and astronauts left it on Mars! Let us keep it real.",tr:"Tabii, Mars’ta unutulmuş! İnanmadım, gerçekçi olalım.",es:"Claro, ¡y vino de Marte! No me lo trago.",de:"Klar, und vom Mond gefallen! Glaub ich dir nicht."}],refuseLines:[{ru:"Если заплачу больше, останусь без проездного! Цена прежняя.",en:"Any higher and I walk home! Offer stays right here.",tr:"Daha fazla verirsem eve yürürüm! Teklifim aynı.",es:"¡Si subo más, vuelvo andando! Mi oferta no cambia.",de:"Mehr und ich laufe nach Hause! Mein Gebot bleibt."},{ru:"Бро, я выскреб всё до копейки! Выше точно никак.",en:"Bro, I scraped every last coin! That is my ceiling.",tr:"Dostum son kuruşuma kadar koydum! Sınırım bu.",es:"¡He rebuscado hasta el último céntimo! No puedo más.",de:"Alter, das ist mein letzter Cent! Mehr geht nicht."}],leaveLines:[{ru:"Ладно, коплю дальше! Удачи с продажей.",en:"Alright, back to saving up! Good luck selling it.",tr:"Neyse, biriktirmeye devam! İyi satışlar.",es:"Bueno, a seguir ahorrando. ¡Suerte con la venta!",de:"Okay, weiter sparen! Viel Erfolg noch."}]},grandma:{greetLines:[{ru:"Шла мимо с рынка, дай, думаю, посмотрю, чем внучок торгует!",en:"Just passed by from the market, let Granny see what you have!",tr:"Pazardan geçiyordum, bir bakayım dedim neler varmış!",es:"Pasaba del mercado y quise ver qué tesoros vendes hoy.",de:"Kam gerade vom Markt vorbei, zeig mal deine Schätze!"},{ru:"Ой, симпатичная вещица! На полку к фарфору встанет как родная.",en:"Ooh, cute little thing! Fits right beside my porcelain shelf.",tr:"Ne şirin şey! Porselenlerimin yanına pek yakışır.",es:"¡Qué cosita más mona! Quedará genial junto a mi porcelana.",de:"Wie hübsch! Passt perfekt neben mein Porzellan im Regal."}],favoriteGreetLines:[{ru:"Ах, вот раньше делали на века!! Заберу прямо сейчас, голубчик!",en:"Ah, they truly built things to last back then!! Wrapping it up!",tr:"Eskiden ne sağlam yaparlarmış!! Hemen alıyorum evladım!",es:"¡Antes sí que hacían cosas para toda la vida! ¡Me lo llevo!",de:"Früher wurde noch für die Ewigkeit gebaut!! Her damit!"},{ru:"Подружки в лото умрут от зависти! Давай по-доброму сторгуемся!",en:"My bingo club will be green with envy! Give Granny a nice deal!",tr:"Komşular kıskançlıktan çatlayacak! Nineye güzel bir fiyat ver!",es:"¡Mis amigas del bingo morirán de envidia! Hazme buen precio.",de:"Mein Kaffeekränzchen wird staunen! Mach Oma einen fairen Preis!"}],rareGreetLines:[{ru:"Батюшки, да тут чистое золото истории!! Беру, пока скупщики не налетели!",en:"Mercy me, pure heirloom magic!! Buying it before dealers arrive!",tr:"Aman Allah’ım, saf antika büyüsü!! Başkası kapmadan alıyorum!",es:"¡Qué reliquia tan brillante!! ¡La compro antes que nadie!",de:"Himmel, was für ein Erbstück!! Ich kaufe es sofort!"}],restoredGreetLines:[{ru:"Как солнышко сияет! За такую заботу накину сверху от души.",en:"Shining like fresh silverware! Paying extra for that loving care.",tr:"Güneş gibi parlıyor! Bu özen için gönlümden koptu, ekliyorum.",es:"¡Reluce como plata nueva! Te pago más por tanto mimo.",de:"Glänzt wie frisch poliertes Silber! Dafür zahle ich gern extra."}],acceptLines:[{ru:"Вот умница! Сразу видно, хороший мальчик, по рукам!",en:"Sweet deal! You always know how to brighten my day!",tr:"Aferin evladım! Gönlümü aldın, hayırlı olsun!",es:"¡Qué majo eres! ¡Trato cerrado, cariño!",de:"Brav gemacht! So lobe ich mir einen fairen Handel!"},{ru:"Беру в авоську! Буду пить чай и любоваться каждый вечер.",en:"Into my tote bag! I will admire it over tea every night.",tr:"Fileme attım! Her akşam çay içerken seyrederim.",es:"¡A mi bolsa! Lo admiraré cada tarde con mi té.",de:"Ab in den Korb! Das bewundere ich jeden Abend beim Tee."}],pushbackLines:[{ru:"Ну и упрямый же ты! Развязала платочек, держи побольше.",en:"Stubborn as a mule! Untying my coin pouch for a bit more.",tr:"Ne inatçısın! Çıkını açtım, biraz daha veriyorum.",es:"¡Qué cabezota eres! Abro el monedero y subo otro poco.",de:"So stur! Ich öffne meinen Geldbeutel noch ein Stück."},{ru:"Ой, ладно, для любимого магазина не жалко! Накинула!",en:"Oh alright, for my favorite shop! Adding a little more!",tr:"Peki, sevdiğim dükkân hatırına biraz daha ekledim!",es:"¡Bueno, por ser mi tienda favorita subo un poquito!",de:"Na gut, für meinen Lieblingsladen lege ich noch was drauf!"}],legendSuccessLines:[{ru:"Ой, аж сердце защемило! За такую память никаких монет не жалко!",en:"Oh, my heart just melted! Paying extra for such sweet history!",tr:"İçim eridi valla! Böyle anıya para feda olsun, artırıyorum!",es:"¡Ay, qué bonito! ¡Por esa historia te doy mucho más!",de:"Mir wird ganz warm ums Herz! Für so eine Geschichte zahle ich mehr!"}],legendFailLines:[{ru:"Хи-хи, красиво плетёшь, да бабушку не проведёшь!",en:"Hehe, cute story, dear, but you cannot fool Granny!",tr:"Güzel uydurdun ama nineyi kandıramazsın!",es:"¡Qué gracioso! Pero a la abuela no la engañas.",de:"Hihi, nett erzählt, aber Oma fällt darauf nicht rein!"}],refuseLines:[{ru:"Пенсия не резиновая, внучок! Больше не проси.",en:"My pension does not stretch that far, dear! No higher.",tr:"Emekli maaşı bu kadar yeter evladım! Fazlası yok.",es:"¡La pensión no da para tanto, cariño! Ni un céntimo más.",de:"Die Rente wächst nicht auf Bäumen! Mehr gibt es nicht."},{ru:"Ах ты баловник! Цена остаётся как была.",en:"Oh you cheeky thing! My offer stays right where it is.",tr:"Seni yaramaz! Teklifim aynı kalıyor.",es:"¡Qué pillo! Mi oferta no se mueve ni un milímetro.",de:"Du Schelm! Mein Gebot bleibt genau so stehen."}],leaveLines:[{ru:"Ну и сиди со своей пылью! Пошла я пироги печь.",en:"Keep your dusty shelf then! I have pies to bake.",tr:"Tozunla baş başa kal! Ben börek açmaya gidiyorum.",es:"¡Quédatelo entonces! Me voy a hornear bizcocho.",de:"Dann behalt deinen Kram! Ich geh jetzt Kuchen backen."}]},blogger:{greetLines:[{ru:"Свет идеальный, камера пишет! Что тут у нас на обзор?",en:"Lighting is crisp, camera rolling! What are we reviewing?",tr:"Işık harika, kamera kayıtta! Bugün ne inceliyoruz?",es:"¡Luz perfecta y cámara grabando! ¿Qué reseñamos hoy?",de:"Licht passt, Kamera läuft! Was testen wir heute?"},{ru:"Слушай, для моего нового рилса нужна ровно такая фишка!",en:"Listen, my next reel needs this exact prop right now!",tr:"Dinle, yeni videom için tam olarak bu parça lazım!",es:"¡Oye, mi próximo vídeo necesita justo esta pieza!",de:"Hör zu, mein nächster Clip braucht genau dieses Teil!"}],favoriteGreetLines:[{ru:"Всё, алгоритмы точно вытолкнут это в рекомендации!! Забираю!",en:"The algorithm is gonna push this straight to trending!! I want it!",tr:"Algoritma bunu kesin keşfete çıkarır!! Hemen alıyorum!",es:"¡El algoritmo va a disparar esto a tendencias!! ¡Lo quiero!",de:"Der Algorithmus katapultiert das direkt in die Trends!! Her damit!"},{ru:"Ты вообще понимаешь, как дорого это смотрится в кадре?! Беру!",en:"Do you realize how insane this looks on camera?! Buying it!",tr:"Kamerada ne kadar havalı durduğunun farkında mısın?! Alıyorum!",es:"¿Sabes lo increíble que queda esto en plano?! ¡Me lo llevo!",de:"Weißt du, wie edel das vor der Kamera wirkt?! Gekauft!"}],rareGreetLines:[{ru:"10 тысяч зрителей в онлайне!! Отдавай быстрее, пока эфир горит!",en:"10k viewers watching live!! Sell it fast while the hype peaks!",tr:"10 bin kişi canlı izliyor!! Heyecan zirvedeyken hemen ver!",es:"¡Diez mil personas viéndolo en vivo!! ¡Ciérralo ya!",de:"10.000 Zuschauer live dabei!! Schnell her damit!"}],restoredGreetLines:[{ru:"Блики просто киношные! За такой лоск накину сверху!",en:"Studio-level reflections! Paying extra for that crisp shine!",tr:"Sinema gibi parlıyor! Bu işçiliğe ekstra ödüyorum!",es:"¡Brillo de estudio! Pago un extra por este acabado.",de:"Kino-Glanz! Für diese Politur zahle ich gern mehr!"}],acceptLines:[{ru:"Обожаю твой магазин! Отметка в описании уже летит!",en:"Love your shop! Dropping your tag in my bio right now!",tr:"Dükkânına bayıldım! Hemen profilimde etiketliyorum!",es:"¡Me encanta tu tienda! ¡Ya te etiqueto en el vídeo!",de:"Ich liebe deinen Laden! Verlinke dich direkt in der Story!"},{ru:"Оплата ушла! Бегу монтировать распаковку на миллион!",en:"Paid! Running off to edit my next million-view haul!",tr:"Ödeme tamam! Hemen kurguya koşuyorum!",es:"¡Pagado! ¡Corro a editar el vídeo del año!",de:"Bezahlt! Ich renne direkt zum Schneiden!"}],pushbackLines:[{ru:"Ну всё, пошёл донат в прямом эфире! Поднимаю цену!",en:"A super-chat just landed live! Raising my bid!",tr:"Canlı yayında bağış geldi! Fiyatı yükseltiyorum!",es:"¡Acaba de entrar una donación en vivo! ¡Subo la oferta!",de:"Gerade kam eine Spende im Chat rein! Ich biete mehr!"},{ru:"Ради контента иду ва-банк! Вот новая цифра!",en:"Anything for the content! Here is a fresh number!",tr:"İçerik için her şey! İşte yeni teklifim!",es:"¡Todo sea por el contenido! ¡Aquí va mi nueva cifra!",de:"Alles für den Content! Hier ist ein neues Gebot!"}],legendSuccessLines:[{ru:"Срочно в заголовок!! За такую драму накидываю без споров!",en:"Instant viral headline!! Paying extra for that juicy lore!",tr:"Hemen başlığa atıyorum!! Bu hikâyeye fazlası feda!",es:"¡Titular viral al instante!! ¡Subo la oferta sin pensar!",de:"Sofort in die Überschrift!! Für die Story zahle ich extra!"}],legendFailLines:[{ru:"Модераторы чата уже ставят дизлайк этой сказке! Не прошло.",en:"My chat mods already flagged that story as cap! Nice try.",tr:"Moderatörler bu hikâyeyi hemen yakaladı! Olmadı.",es:"¡Mis mods dicen que es puro invento! No cuela.",de:"Meine Mods durchschauen das sofort! Netter Versuch."}],refuseLines:[{ru:"Опрос в чате: 90% против доплаты! Бери как есть.",en:"Live poll says 90% no! Take my current offer.",tr:"Ankette %90 hayır çıktı! Mevcut teklifi al.",es:"¡La encuesta dice que no! Acepta mi precio actual.",de:"Umfrage im Chat sagt klar Nein! Nimm das Gebot."},{ru:"Интеграция столько не покроет! Цена окончательная.",en:"My sponsor check will not cover more! Final offer.",tr:"Sponsorluk bunu karşılamaz! Son teklifim.",es:"El patrocinio no da para más. Precio final.",de:"Der Sponsor zahlt nicht mehr! Mein letztes Wort."}],leaveLines:[{ru:"Переключаемся на другой магазин, чат! Пока-пока!",en:"Switching shops, chat! Catch you in the next stream!",tr:"Başka dükkâna geçiyoruz millet! Görüşürüz!",es:"¡Cambiamos de tienda, chat! ¡Hasta luego!",de:"Wir wechseln den Laden, Leute! Bis später!"}]},dj:{greetLines:[{ru:"Зацени ритм: я захожу, ты даёшь крутую вещь, я плачу!",en:"Dig the rhythm: cool loot on the desk, fast cash in hand!",tr:"Ritme bak: güzel parça sende, hızlı nakit bende!",es:"Mira qué ritmo: joya en la mesa, ¡dinero al instante!",de:"Check den Takt: starkes Teil bei dir, schnelles Geld bei mir!"},{ru:"Опа, атмосферная вещица! Прямо как обложка редкого винила.",en:"Whoa, got serious soul! Looks like a rare vinyl sleeve.",tr:"Vay, çok havalı! Nadir bir plak kapağı gibi duruyor.",es:"¡Qué estilazo tiene! Parece portada de vinilo raro.",de:"Wow, hat richtig Charakter! Wie ein seltenes Vinyl-Cover."}],favoriteGreetLines:[{ru:"Вот это классика жанра!! Настоящий олдскул, беру без вопросов!",en:"Total old-school classic!! Gotta have it in my collection!",tr:"Tam eski okul klasiği!! Koleksiyonuma kesin katmalıyım!",es:"¡Clásico total de la vieja escuela!! ¡Lo quiero ya!",de:"Echter Oldschool-Klassiker!! Muss sofort in mein Studio!"},{ru:"Прямо мурашки по рукам!! Звучит как главный хит вечеринки!",en:"Gives me goosebumps!! Instant centerpiece for my booth!",tr:"Tüylerim diken diken!! Kabinimin yıldızı olacak!",es:"¡Me pone la piel de gallina!! ¡Estrella de mi estudio!",de:"Gänsehaut pur!! Der neue Star an meinem Mischpult!"}],rareGreetLines:[{ru:"ЗОЛОТОЙ ДИСК!! За такой эксклюзив открываю VIP-кошелёк!",en:"GOLD RECORD LEVEL!! Breaking out the VIP gig stash!",tr:"ALTIN PLAK SEVİYESİ!! VIP kazancı masaya koyuyorum!",es:"¡NIVEL DISCO DE ORO!! ¡Saco toda la caja del festival!",de:"GOLDENE SCHALLPLATTE!! Ich öffne die Festival-Kasse!"}],restoredGreetLines:[{ru:"Свежо как винил прямо из плёнки! За чистоту доплачиваю!",en:"Fresh as sealed vinyl! Paying a crisp bonus for the shine!",tr:"Sıfır plak gibi tertemiz! Parlaklığına bonus veriyorum!",es:"¡Fresco como vinilo recién abierto! Pago extra por ello.",de:"Frisch wie neu gepresstes Vinyl! Klarer Bonus dafür!"}],acceptLines:[{ru:"Идеальный переход! Ты сегодня просто хэдлайнер!",en:"Clean transition! You are the headliner today!",tr:"Kusursuz geçiş! Bugünün yıldızı sensin!",es:"¡Transición perfecta! ¡Hoy eres el rey de la cabina!",de:"Perfekter Übergang! Du bist heute der Headliner!"},{ru:"Оплата залетела в такт! Заскочу после следующего сета!",en:"Cash right on beat! Catch you after my next gig!",tr:"Ödeme tam ritminde! Sonraki setten sonra görüşürüz!",es:"¡Pago a ritmo perfecto! ¡Vuelvo tras mi próximo bolo!",de:"Zahlung genau im Takt! Bis nach dem nächsten Gig!"}],pushbackLines:[{ru:"Опа, включаешь второй куплет! Ладно, добавлю ещё!",en:"Whoa, dropping a second verse! Fine, adding more!",tr:"İkinci nakarata geçtin! Pekâlâ, biraz daha ekledim!",es:"¡Pides bis! Bueno, ¡subo un poco más la oferta!",de:"Du forderst eine Zugabe! Na gut, ich lege nach!"},{ru:"Хорошо качаешь! Кручу ручку цены чуть выше!",en:"Strong tempo! Dialing my offer up another notch!",tr:"Güzel tempo! Teklif düğmesini biraz daha açıyorum!",es:"¡Buen ritmo! Subo el dial de mi oferta un punto.",de:"Starker Groove! Ich drehe mein Gebot noch etwas höher!"}],legendSuccessLines:[{ru:"Вот это бэкстейдж-история!! Накидываю за чистый рок-н-ролл!",en:"Insane backstage lore!! Paying extra for pure rock history!",tr:"Müthiş kulis hikâyesi!! Saf efsane için artırıyorum!",es:"¡Menuda historia de camerino!! ¡Te pago un extra ya!",de:"Krasse Backstage-Story!! Dafür zahle ich sofort drauf!"}],legendFailLines:[{ru:"Скрипит игла, бро! Эта байка точно не попадает в бит.",en:"Record scratch, bro! That tale is totally off-beat.",tr:"Plak takıldı dostum! Bu hikâye hiç tutmadı.",es:"¡Rayazo en el vinilo! Esa historia no cuadra.",de:"Nadel gesprungen, Kumpel! Die Story passt nicht."}],refuseLines:[{ru:"Потолок громкости, приятель! Выше уже перегруз.",en:"Max volume reached, pal! Offer stays locked.",tr:"Ses sonda dostum! Bundan fazlası yok.",es:"¡Volumen al máximo! No puedo subir más.",de:"Maximale Lautstärke erreicht! Mein Gebot bleibt."},{ru:"Давай без ремиксов на ценник! Бери то, что на столе.",en:"No more price remixes! Take what is on the table.",tr:"Fiyata miks yeter! Masadaki teklifi kabul et.",es:"¡Basta de remixes al precio! Acepta lo que ofrezco.",de:"Kein Preis-Remix mehr! Nimm, was auf dem Tisch liegt."}],leaveLines:[{ru:"Фейд-аут, друг! Увидимся на следующей вечеринке.",en:"Fading out, friend! Catch you on the next track.",tr:"Ses kısılıyor dostum! Bir dahaki sefere görüşürüz.",es:"¡Me desvanezco! Nos vemos en la próxima sesión.",de:"Fade-out, Kumpel! Wir sehen uns beim nächsten Track."}]},collector:{greetLines:[{ru:"Ах, я слышал, к вам привезли любопытную партию! Покажите.",en:"Ah, I heard a curious shipment arrived! Do show me.",tr:"İlginç bir sevkiyat geldiğini duydum! Görelim bakalım.",es:"Oí que llegó un lote fascinante. Permítame verlo.",de:"Ich hörte von einer spannenden Lieferung! Zeigen Sie mal."},{ru:"Почтение! Всегда приятно заглянуть в лавку со вкусом.",en:"My regards! Always a joy visiting a shop with taste.",tr:"Saygılar! Zevkli bir dükkâna uğramak her zaman keyif.",es:"¡Mis respetos! Siempre es un placer visitar su tienda.",de:"Meine Verehrung! Immer eine Freude in Ihrem Laden."}],favoriteGreetLines:[{ru:"Боже правый, ровно этот экземпляр я видел в венском каталоге!!",en:"Good lord, this exact piece was in the Vienna catalog!!",tr:"Aman Tanrım, bu parçayı Viyana kataloğunda görmüştüm!!",es:"¡Santo cielo, vi esta pieza exacta en el catálogo de Viena!!",de:"Unglaublich, genau dieses Stück stand im Wiener Katalog!!"},{ru:"Моё сердце коллекционера ликует! Позвольте сделать достойный оффер.",en:"My collector heart rejoices! Allow me a fitting offer.",tr:"Koleksiyoner kalbim coştu! Layık bir teklif sunayım.",es:"¡Mi corazón de coleccionista vibra! Acepte esta oferta.",de:"Mein Sammlerherz jubelt! Gestatten Sie ein würdiges Gebot."}],rareGreetLines:[{ru:"Неслыханная находка!! Весь клуб антикваров будет говорить об этом!",en:"An unheard-of discovery!! The whole antiquarian club will buzz!",tr:"Eşi benzeri yok!! Tüm antikacılar kulübü bunu konuşacak!",es:"¡Hallazgo insólito!! ¡Todo el club hablará de esto!",de:"Unerhörter Fund!! Der ganze Sammlerclub wird staunen!"}],restoredGreetLines:[{ru:"Ювелирная деликатность! Ни единой лишней царапины. Доплачиваю.",en:"Delicate mastery! Not a mark out of place. Paying extra.",tr:"İnce ustalık! Tek kusur kalmamış. Ekstra ödüyorum.",es:"¡Delicadeza magistral! Ni una marca fuera de lugar. Pago más.",de:"Meisterhafte Pflege! Keine Spur von Makel. Ich zahle mehr."}],acceptLines:[{ru:"Изысканно! Передайте мне бархатный футляр, прошу.",en:"Sublime! Do wrap it carefully, my good friend.",tr:"Nefis! Lütfen özenle paketleyin dostum.",es:"¡Sublime! Envuélvalo con sumo cuidado, por favor.",de:"Erlesen! Bitte verpacken Sie es sorgfältig."},{ru:"Прекрасное пополнение архива! Непременно зайду вновь.",en:"A fine addition to my archive! I shall return soon.",tr:"Arşivime harika bir parça! Yakında yine uğrarım.",es:"¡Gran adición a mi archivo! Volveré muy pronto.",de:"Eine Zierde für mein Archiv! Ich komme bald wieder."}],pushbackLines:[{ru:"Остроумно! Признаю вашу правоту и поднимаю сумму.",en:"Astute indeed! I concede the point and raise my offer.",tr:"Zekice! Hak veriyorum ve teklifimi artırıyorum.",es:"¡Muy agudo! Le doy la razón y subo mi cifra.",de:"Scharfsinnig! Ich gebe nach und erhöhe die Summe."},{ru:"Достойная настойчивость. Пожалуй, этот лот стоит надбавки.",en:"Worthy persistence. Perhaps this lot merits a higher sum.",tr:"Takdire değer ısrar. Bu parça artışı hak ediyor.",es:"Admirable firmeza. Quizá esta pieza merezca un aumento.",de:"Beachtliche Hartnäckigkeit. Dieses Stück ist es wert."}],legendSuccessLines:[{ru:"Подлинный след эпохи!! За такую родословную плачу щедрую премию!",en:"Authentic trace of history!! Paying a hefty premium for that lineage!",tr:"Tarihin gerçek izi!! Bu soy için cömert prim ödüyorum!",es:"¡Auténtica huella histórica!! ¡Pago prima por ese linaje!",de:"Echte Spur der Geschichte!! Dafür zahle ich einen Aufschlag!"}],legendFailLines:[{ru:"Даты не сходятся на полвека, коллега! Прошу без вымыслов.",en:"The dates are off by half a century, colleague! Facts only.",tr:"Tarihler yarım asır şaşıyor! Lütfen gerçekçi olalım.",es:"Las fechas fallan por medio siglo. Seamos rigurosos.",de:"Die Daten stimmen um fünfzig Jahre nicht! Bleiben wir sachlich."}],refuseLines:[{ru:"Выше рыночной оценки не пойду. Предложение остаётся в силе.",en:"I will not exceed fair catalog value. Offer remains.",tr:"Katalog değerinin üstüne çıkamam. Teklifim geçerli.",es:"No pasaré del valor de catálogo. Mi oferta sigue.",de:"Über den Katalogwert gehe ich nicht. Gebot bleibt."},{ru:"Поверьте моему опыту, это справедливый предел.",en:"Trust my decades of study, that is the fair limit.",tr:"Yılların tecrübesine güvenin, adil sınır bu.",es:"Créame por experiencia, es el límite justo.",de:"Vertrauen Sie meiner Erfahrung, das ist das faire Limit."}],leaveLines:[{ru:"Не сошлись в оценке, жаль. Кланяюсь!",en:"We differ on appraisal, pity. Good day to you!",tr:"Değerlemede anlaşamadık, yazık. İyi günler!",es:"Discrepamos en el precio, una lástima. ¡Adiós!",de:"Wir werden uns nicht einig, schade. Guten Tag!"}]},agent:{greetLines:[{ru:"У меня три минуты до смены сигнала. Оцениваю быстро и точно.",en:"Three minutes before my signal drops. Fast appraisal, clean cash.",tr:"Sinyal kesilmeden üç dakikam var. Hızlı ve net öderim.",es:"Tres minutos antes de perder señal. Trato rápido y limpio.",de:"Drei Minuten bis zum Frequenzwechsel. Schneller, sauberer Deal."},{ru:"Никто не должен знать, что ты это вскрыл. Отдавай мне.",en:"Nobody needs to know you opened that. Hand it to me.",tr:"Bunu açtığını kimse bilmemeli. Bana devret.",es:"Nadie debe saber que lo abriste. Dámelo a mí.",de:"Niemand muss wissen, dass du das geöffnet hast. Gib es mir."}],favoriteGreetLines:[{ru:"Протокол «Тень» активирован! Эта штука числится пропавшей с 99-го.",en:"Shadow Protocol active! This went missing from vault files in 99.",tr:"Gölge Protokolü devrede! Bu parça 99’dan beri kayıptı.",es:"¡Protocolo Sombra activo! Desapareció de los archivos en el 99.",de:"Schatten-Protokoll aktiv! Seit 99 als vermisst gemeldet."},{ru:"Редкий экземпляр спецназначения. Оплата по закрытому тарифу.",en:"Classified hardware. Authorizing top-clearance payout.",tr:"Özel donanım. Gizli tarife üzerinden ödeme onaylandı.",es:"Equipo clasificado. Autorizo pago de máxima prioridad.",de:"Geheimausrüstung. Ich gebe den Sondertarif frei."}],rareGreetLines:[{ru:"Уровень допуска «Чёрный»!! Опечатываю кейс и плачу по максимуму.",en:"Black-level clearance!! Sealing the briefcase and paying top dollar.",tr:"Siyah seviye yetki!! Çantayı mühürlüyorum, zirve ödeme.",es:"¡Nivel Negro!! Sello el maletín y pago lo máximo.",de:"Sicherheitsstufe Schwarz!! Koffer zu, Höchstpreis bezahlt."}],restoredGreetLines:[{ru:"Все серийники читаются чётко, следов пыли ноль. Отличная работа.",en:"Serial numbers crisp, zero dust residue. Clean craft.",tr:"Seri numaraları net, toz izi sıfır. Temiz iş.",es:"Números de serie claros, cero polvo. Buen trabajo.",de:"Seriennummern klar lesbar, null Staub. Saubere Arbeit."}],acceptLines:[{ru:"Дело закрыто. Координаты стёрты, счёт пополнен.",en:"Case closed. Logs wiped, account credited.",tr:"Dosya kapandı. Kayıtlar silindi, ödeme yapıldı.",es:"Caso cerrado. Registro borrado, pago recibido.",de:"Akte geschlossen. Spuren gelöscht, Geld überwiesen."},{ru:"Разумное решение. Если найдёшь ещё странные ящики, дай знать.",en:"Wise choice. If more unmarked crates show up, call me.",tr:"Akıllıca seçim. İşaretsiz sandık çıkarsa haber ver.",es:"Buena decisión. Si llegan más cajas sin remitente, avisa.",de:"Kluge Wahl. Bei weiteren geheimen Kisten einfach melden."}],pushbackLines:[{ru:"Смелый торг с агентом... Центр даёт зелёный свет на надбавку.",en:"Daring to haggle with an agent... HQ clears a small bump.",tr:"Bir ajanla pazarlık cesaret ister... Merkez biraz artırdı.",es:"Valiente al regatear conmigo... La central aprueba un extra.",de:"Mutig, mit einem Agenten zu feilschen... Kleiner Zuschlag frei."},{ru:"Хорошо. Списываю разницу на секретные расходы.",en:"Fine. Filing the extra under classified expenses.",tr:"Tamam. Fazlasını gizli masraflara yazıyorum.",es:"Bien. Lo anoto en gastos reservados.",de:"Gut. Ich buche den Rest als Geheimausgabe."}],legendSuccessLines:[{ru:"Засекреченное совпадение! За такую зацепку Центр платит щедро.",en:"Classified match! HQ pays generously for that lead.",tr:"Gizli eşleşme! Merkez bu ipucu için cömert öder.",es:"¡Coincidencia clasificada! Pago extra por ese dato.",de:"Treffer in den Geheimakten! Dafür zahlt die Zentrale extra."}],legendFailLines:[{ru:"Пульс подскочил на 12 ударов. Ты блефуешь.",en:"Your pulse spiked 12 beats. You are bluffing.",tr:"Nabzın hızlandı. Blöf yapıyorsun.",es:"Tu pulso acaba de subir. Estás mintiendo.",de:"Dein Puls ist gestiegen. Du bluffst."}],refuseLines:[{ru:"Приказ сверху: ни монетой больше. Решай быстро.",en:"Orders from above: not a coin higher. Decide fast.",tr:"Üstten emir: tek kuruş fazla yok. Hızlı karar ver.",es:"Órdenes de arriba: ni una moneda más. Decide ya.",de:"Befehl von oben: keinen Cent mehr. Entscheide schnell."},{ru:"Это последняя цифра в шифровке. Принимай.",en:"Final number on the cipher. Take it.",tr:"Şifredeki son rakam bu. Kabul et.",es:"Cifra final del informe. Acéptala.",de:"Letzte Zahl im Funkspruch. Nimm sie an."}],leaveLines:[{ru:"Таймер истёк. Меня здесь никогда не было.",en:"Timer expired. I was never here.",tr:"Süre doldu. Ben hiç burada değildim.",es:"Tiempo agotado. Nunca estuve aquí.",de:"Zeit abgelaufen. Ich war nie hier."}]},jeweler:{greetLines:[{ru:"Любопытная огранка... Позвольте оценить при дневном свете!",en:"Intriguing facets... Let me inspect it in daylight!",tr:"İlginç bir kesim... Gün ışığında inceleyeyim!",es:"Tallado curioso... ¡Déjeme verlo a plena luz!",de:"Spannender Schliff... Lassen Sie mich bei Licht prüfen!"},{ru:"У меня сегодня клиенты из Монако ждут редкие вещицы!",en:"My Monaco clients are waiting for rare pieces today!",tr:"Bugün Monako’dan müşterilerim nadir parçalar bekliyor!",es:"¡Mis clientes de Mónaco buscan piezas raras hoy!",de:"Meine Kunden aus Monaco warten heute auf Kostbarkeiten!"}],favoriteGreetLines:[{ru:"Божественный блеск!! Витрина моего салона просто создана для этого!",en:"Divine brilliance!! My boutique display was made for this!",tr:"Muazzam bir parıltı!! Vitrinim tam bunun için yaratılmış!",es:"¡Brillo divino!! ¡Mi escaparate nació para lucir esto!",de:"Göttliches Funkeln!! Wie gemacht für mein Schaufenster!"},{ru:"Безупречный шик! Готова заплатить по классу высокой моды.",en:"Effortless chic! Ready to pay haute-boutique rates.",tr:"Kusursuz şıklık! Yüksek butik fiyatı ödemeye hazırım.",es:"¡Elegancia pura! Lista para pagar tarifa de alta joyería.",de:"Vollendeter Chic! Ich zahle Boutiquepreise."}],rareGreetLines:[{ru:"О, сокровище королевских залов!! Мои перчатки дрожат от восторга!",en:"Oh, a royal vault treasure!! My velvet gloves are trembling!",tr:"Kraliyet hazinesi!! Heyecandan ellerim titriyor!",es:"¡Tesoro de cámara real!! ¡Me tiemblan las manos!",de:"Ein Schatz für gekrönte Häupter!! Ich bin hin und weg!"}],restoredGreetLines:[{ru:"Какой чистый отблеск! Ни единого пятнышка, доплачиваю с радостью.",en:"Such pure brilliance! Not a smudge left, gladly paying extra.",tr:"Tertemiz bir ışıltı! Leke kalmamış, memnuniyetle ekstra veririm.",es:"¡Qué destello tan puro! Sin una mancha, pago con gusto más.",de:"Reinster Glanz! Kein einziger Makel, ich zahle gern mehr."}],acceptLines:[{ru:"Чудесно! Эта находка станет звездой моего бутика.",en:"Marvelous! This find will headline my boutique.",tr:"Harika! Bu parça butiğimin yıldızı olacak.",es:"¡Maravilloso! Será la estrella de mi joyería.",de:"Wunderbar! Dieses Stück wird der Star meiner Boutique."},{ru:"Блестящая сделка! Желаю вам новых драгоценных посылок!",en:"Sparkling deal! Wishing you more dazzling crates!",tr:"Işıltılı bir anlaşma! Bol değerli paketler dilerim!",es:"¡Trato brillante! ¡Que lleguen más tesoros así!",de:"Glänzender Handel! Auf viele weitere Schätze!"}],pushbackLines:[{ru:"У вас глаз алмаз! Что ж, добавлю немного за блеск.",en:"You have a sharp eye! Very well, adding a little sparkle.",tr:"Gözünüz keskin! Pekâlâ, biraz daha ekliyorum.",es:"¡Tiene buen ojo! Bien, añado un toque extra.",de:"Ein scharfes Auge! Nun gut, ich lege etwas drauf."},{ru:"Изящный манёвр. Поднимаю оценку ради такой красоты.",en:"Graceful move. Raising my appraisal for such beauty.",tr:"Zarif bir hamle. Bu güzellik için teklifi artırıyorum.",es:"Elegante jugada. Subo mi tasación por tanta belleza.",de:"Elegante Verhandlung. Für diese Schönheit biete ich mehr."}],legendSuccessLines:[{ru:"Из легендарной ювелирной династии?! Беру дороже не раздумывая!",en:"From a famed jewelry house?! Raising my offer immediately!",tr:"Ünlü bir mücevher hanedanından mı?! Hemen artırıyorum!",es:"¿De una dinastía de joyeros?! ¡Subo el precio al instante!",de:"Aus einem legendären Juwelierhaus?! Sofort mehr Geld!"}],legendFailLines:[{ru:"Ах, не сочиняйте! Моя лупа отличает легенду от выдумки.",en:"Oh please! My loupe spots tall tales instantly.",tr:"Yapmayın! Büyütecim masalı anında yakalar.",es:"¡Por favor! Mi lupa distingue hechos de cuentos.",de:"Aber bitte! Meine Lupe erkennt jedes Märchen sofort."}],refuseLines:[{ru:"Даже для Парижа это слишком смело. Цена остаётся прежней.",en:"Even for Paris that is too bold. My offer stands.",tr:"Paris için bile fazla iddialı. Teklifim sabit.",es:"Incluso para París es demasiado. Mantengo la oferta.",de:"Selbst für Paris zu kühn. Mein Angebot bleibt."},{ru:"Элегантность любит меру! Выше не подниму.",en:"Elegance knows balance! I will not go higher.",tr:"Zarafet ölçü ister! Daha fazla çıkmam.",es:"La elegancia tiene medida. No subo más.",de:"Eleganz kennt Grenzen! Höher gehe ich nicht."}],leaveLines:[{ru:"Увы, блеск не совпал с ценой. До свидания!",en:"Alas, the sparkle does not match that price. Adieu!",tr:"Işıltı fiyatla uyuşmadı. Hoşça kalın!",es:"El brillo no coincide con el precio. ¡Adiós!",de:"Leider passt der Preis nicht zum Glanz. Adieu!"}]},businessman:{greetLines:[{ru:"Коротко и по делу: сколько просишь, столько и обсудим.",en:"Short and sharp: put the goods up, let us talk numbers.",tr:"Kısa ve net: rakamları konuşalım, iş bitsin.",es:"Directo al grano: hablemos de cifras y cerramos.",de:"Kurz und direkt: sprechen wir über Zahlen."},{ru:"Заехал между двумя сделками. Покажи, стоит ли тратить минуту.",en:"Stopped by between two mergers. Show me if it is worth a minute.",tr:"İki toplantı arasında uğradım. Bakalım değecek mi.",es:"Paso entre dos reuniones. Veamos si vale mi minuto.",de:"Zwischen zwei Terminen hier. Zeig, ob es sich lohnt."}],favoriteGreetLines:[{ru:"Премиальный актив! Именно такие вещи украшают частный джет.",en:"Premium asset! Looks sharp inside my private jet cabin.",tr:"Birinci sınıf varlık! Özel jetimin kabinine çok yakışır.",es:"¡Activo premium! Quedará de lujo en mi jet privado.",de:"Erstklassiger Wert! Passt perfekt in meinen Privatjet."},{ru:"Хороший вкус всегда окупается. Беру по серьёзной ставке.",en:"Good taste always pays dividends. Making a strong offer.",tr:"İyi zevk hep kazandırır. Güçlü bir teklif yapıyorum.",es:"El buen gusto siempre rinde. Aquí va una oferta fuerte.",de:"Guter Geschmack zahlt sich aus. Starkes Gebot von mir."}],rareGreetLines:[{ru:"Ого, редчайший капитал!! На такое я денег никогда не жалею!",en:"Whoa, rare blue-chip trophy!! Never hesitate on pieces like this!",tr:"Nadir bir servet!! Böyle parçalarda hiç tereddüt etmem!",es:"¡Trofeo de alto calibre!! ¡Nunca dudo con piezas así!",de:"Eine echte Rarität!! Bei sowas zögere ich keine Sekunde!"}],restoredGreetLines:[{ru:"Идеальный товарный вид. Сразу видно: бизнес здесь знают.",en:"Boardroom-ready finish. Clearly you run a sharp operation.",tr:"Kusursuz sunum. İşini gerçekten biliyorsun.",es:"Acabado de primera. Se nota que sabes de negocios.",de:"Makelloser Zustand. Hier versteht jemand sein Geschäft."}],acceptLines:[{ru:"Отличная динамика. Перевод уже на счёте.",en:"Great pace. Funds already wired.",tr:"Harika hız. Para hesabına geçti bile.",es:"Buen ritmo. Transferencia enviada.",de:"Starkes Tempo. Geld ist schon überwiesen."},{ru:"Люблю быстрые сделки. Держи визитку, ещё поработаем.",en:"Love fast closings. Keep my card, we will trade again.",tr:"Hızlı anlaşmaları severim. Kartımı sakla.",es:"Me gustan los tratos ágiles. Guarda mi tarjeta.",de:"Ich mag schnelle Deals. Behalt meine Karte."}],pushbackLines:[{ru:"Вижу деловую жилку. Ладно, добавлю процент сверху.",en:"Smart hustle. Fine, adding a margin bump.",tr:"Ticaret zekân sağlam. Biraz daha ekledim.",es:"Buen olfato comercial. Subo un margen extra.",de:"Geschäftssinn hast du. Gut, ich packe was drauf."},{ru:"Ты умеешь продавать. Хорошо, повышаю бюджет сделки.",en:"You know how to sell. Raising the deal budget.",tr:"Satışı biliyorsun. Bütçeyi yükseltiyorum.",es:"Sabes vender. Amplío el presupuesto del trato.",de:"Verkaufen kannst du. Ich erhöhe das Budget."}],legendSuccessLines:[{ru:"Сильный бренд-сторителлинг! За такой вес имени доплачиваю!",en:"Killer brand story! Paying extra for that prestige!",tr:"Güçlü hikâye! Bu prestij için ekstra ödüyorum!",es:"¡Gran historia de prestigio! ¡Pago más por ella!",de:"Starke Geschichte! Für das Prestige zahle ich drauf!"}],legendFailLines:[{ru:"Плохая легенда проваливает аудит. Меня не проведёшь.",en:"Weak story fails due diligence. Try harder.",tr:"Zayıf hikâye denetimden geçmez. Beni kandıramazsın.",es:"Ese relato no pasa una auditoría. No cuela.",de:"Die Story fällt durch jede Prüfung. Zieht nicht."}],refuseLines:[{ru:"Цифры не врут: дальше сделка нерентабельна. Цена фикс.",en:"Numbers do not lie: higher kills ROI. Fixed offer.",tr:"Rakamlar yalan söylemez: daha fazlası kârsız. Son fiyat.",es:"Los números mandan: no es rentable subir más.",de:"Zahlen lügen nicht: mehr lohnt sich nicht. Festpreis."},{ru:"Точка безубыточности пройдена. Берёшь или расходимся.",en:"Hit my cap. Take the deal or walk.",tr:"Sınıra geldik. Kabul et ya da bitirelim.",es:"Llegué a mi límite. ¿Cerramos o no?",de:"Limit erreicht. Deal oder kein Deal."}],leaveLines:[{ru:"Рынок не ждёт. Полетел на следующую встречу.",en:"Markets wait for no one. Off to my next meeting.",tr:"Piyasa beklemez. Diğer toplantıya geçiyorum.",es:"El mercado no espera. Me voy a otra reunión.",de:"Der Markt wartet nicht. Ab zum nächsten Termin."}]},curator:{greetLines:[{ru:"Любопытная фактура! Позвольте рассмотреть под углом вдохновения.",en:"Intriguing texture! Let me inspect it from an artistic angle.",tr:"İlginç bir doku! Sanat gözüyle bir bakayım.",es:"¡Textura fascinante! Déjeme admirarla con ojo clínico.",de:"Spannende Struktur! Lassen Sie mich das Werk wirken lassen."},{ru:"Моё чутьё привело меня прямо к вашему прилавку!",en:"My artistic instinct led me straight to your counter!",tr:"Sanat sezgim beni doğrudan tezgâhınıza getirdi!",es:"¡Mi instinto artístico me trajo directo a su mostrador!",de:"Mein Kunstinstinkt führte mich direkt zu Ihrem Tresen!"}],favoriteGreetLines:[{ru:"Ах, какая экспрессия!! Вся пресса напишет о новой жемчужине зала!",en:"Ah, such expression!! The press will rave about this new jewel!",tr:"Ne ifade gücü!! Basın yeni yıldızımızdan bahsedecek!",es:"¡Qué fuerza expresiva!! ¡La prensa hablará de esta joya!",de:"Welch Ausdruckskraft!! Die Presse wird begeistert sein!"},{ru:"Чистый шедевр вкуса! Беру в постоянную экспозицию!",en:"Pure triumph of taste! Claiming it for the permanent wing!",tr:"Saf zevk zaferi! Kalıcı sergiye alıyorum!",es:"¡Triunfo del buen gusto! Va directo a la sala permanente.",de:"Ein Triumph des Geschmacks! Ab in die Dauerausstellung!"}],rareGreetLines:[{ru:"О боги искусства!! За такую вещь галереи бьются годами!",en:"Oh, muses of art!! Galleries fight decades for a piece like this!",tr:"Sanat tanrıları aşkına!! Galeriler bunun için yıllarca yarışır!",es:"¡Por las musas!! ¡Las galerías luchan años por algo así!",de:"Oh, ihr Musen!! Galerien ringen jahrelang um so ein Werk!"}],restoredGreetLines:[{ru:"Реставрация достойна Лувра! Вы вернули вещи её душу.",en:"Louvre-worthy restoration! You brought its soul right back.",tr:"Louvre kalitesinde restorasyon! Eserin ruhunu geri getirdiniz.",es:"¡Restauración digna del Louvre! Le devolvió el alma.",de:"Restaurierung wie im Louvre! Sie haben ihm die Seele zurückgegeben."}],acceptLines:[{ru:"Изумительно! Подписываю табличку с вашим именем.",en:"Marvelous! Engraving the gallery plaque right away.",tr:"Muhteşem! Sergi plaketini hemen hazırlatıyorum.",es:"¡Espléndido! Ya encargo la placa para la galería.",de:"Fabelhaft! Die Galerie-Plakette wird sofort graviert."},{ru:"Шедевр нашёл свой дом! До новой встречи на выставке!",en:"The masterpiece found its home! See you at opening night!",tr:"Başyapıt yuvasını buldu! Açılışta görüşürüz!",es:"¡La obra encontró hogar! ¡Nos vemos en la gala!",de:"Das Werk hat ein Zuhause! Bis zur Eröffnung!"}],pushbackLines:[{ru:"Как смело! Ладно, ради искусства подниму гонорар.",en:"How daring! Very well, raising the fee for art’s sake.",tr:"Ne cesaret! Sanat uğruna teklifi yükseltiyorum.",es:"¡Qué osadía! Por amor al arte subo mi oferta.",de:"Wie kühn! Der Kunst zuliebe erhöhe ich mein Gebot."},{ru:"Ах, вы разбиваете мне бюджет, но я добавлю ещё!",en:"Ah, you break my budget, yet I shall add more!",tr:"Bütçemi zorluyorsunuz ama biraz daha ekliyorum!",es:"Rompe mi presupuesto, ¡pero añadiré un poco más!",de:"Sie sprengen mein Budget, doch ich lege drauf!"}],legendSuccessLines:[{ru:"Какая трагичная красота!! Эта история покорит весь зал — доплачиваю!",en:"Such poetic intrigue!! The gallery crowd will adore it — paying more!",tr:"Ne şiirsel bir gizem!! Ziyaretçiler bayılacak — artırıyorum!",es:"¡Qué historia tan poética!! ¡El público la amará — pago más!",de:"Welch poetische Geschichte!! Das Publikum wird staunen — Zuschlag!"}],legendFailLines:[{ru:"Увы, дешёвая мелодрама! Мой вкус не обмануть.",en:"Alas, cheap melodrama! You cannot fool an aesthete.",tr:"Ucuz bir melodram! Estetik gözümü kandıramazsınız.",es:"Melodrama barato. No engaña a un esteta.",de:"Billiges Melodram! Meinen Geschmack täuschen Sie nicht."}],refuseLines:[{ru:"Даже гению нужен расчёт. Больше предложить не могу.",en:"Even a visionary counts coins. Cannot go higher.",tr:"Bir sanatçının da hesabı var. Daha fazla çıkamam.",es:"Hasta un visionario tiene límites. No subo más.",de:"Auch ein Visionär muss rechnen. Höher geht es nicht."},{ru:"Муза шепчет, что это честный предел. Решайтесь!",en:"My muse whispers this is the fair cap. Decide!",tr:"İlham perim sınırın bu olduğunu söylüyor. Karar verin!",es:"Mi musa dice que es el tope justo. ¡Decídase!",de:"Meine Muse flüstert: Das ist die faire Grenze!"}],leaveLines:[{ru:"Увы, вдохновение покинуло эту комнату. Прощайте!",en:"Alas, inspiration has left the room. Farewell!",tr:"İlham bu odayı terk etti. Hoşça kalın!",es:"La inspiración abandonó esta sala. ¡Adiós!",de:"Die Inspiration verlässt diesen Raum. Lebwohl!"}]},professor:{greetLines:[{ru:"Постойте-постойте! Мой прибор пищит прямо на ваш прилавок!",en:"Hold everything! My scanner is beeping straight at your desk!",tr:"Bir dakika! Cihazım doğrudan masanıza sinyal veriyor!",es:"¡Un momento! ¡Mi sensor pita directo hacia su mostrador!",de:"Halt, stopp! Mein Messgerät piept direkt auf Ihren Tresen!"},{ru:"Замечательный образец! Срочно фиксирую в полевом журнале!",en:"Splendid specimen! Logging it in my field journal immediately!",tr:"Harika bir örnek! Hemen saha defterime not alıyorum!",es:"¡Espécimen notable! Lo anoto en mi diario de campo ya.",de:"Bemerkenswertes Exemplar! Ich notiere es sofort im Feldbuch!"}],favoriteGreetLines:[{ru:"ЭВРИКА!! Совпадение 99,9% с моими чертежами экспедиции!!",en:"EUREKA!! A 99.9% match with my expedition blueprints!!",tr:"EVREKA!! Keşif çizimlerimle %99,9 örtüşüyor!!",es:"¡EUREKA!! ¡Coincide al 99,9% con mis planos de expedición!!",de:"HEUREKA!! 99,9 % Treffer mit meinen Expeditionsplänen!!"},{ru:"Очки на лоб полезли!! Эта штука перепишет учебники!",en:"My goggles nearly popped off!! This will rewrite textbooks!",tr:"Gözlüklerim fırlayacaktı!! Bu kitapları yeniden yazdırır!",es:"¡Casi se me caen las gafas!! ¡Esto reescribirá los libros!",de:"Mir fliegen fast die Gläser weg!! Das schreibt Geschichte neu!"}],rareGreetLines:[{ru:"КВАНТОВАЯ СЕНСАЦИЯ!! Беру немедленно, пока кафедра не передумала!",en:"QUANTUM SENSATION!! Buying now before the board hesitates!",tr:"KUANTUM SANSASYONU!! Kurul vazgeçmeden hemen alıyorum!",es:"¡SENSACIÓN CUÁNTICA!! ¡Lo compro antes de que duden!",de:"QUANTEN-SENSATION!! Sofort gekauft, bevor der Rat zögert!"}],restoredGreetLines:[{ru:"Безупречная лабораторная чистота! Доплачиваю за научный подход!",en:"Lab-grade cleanliness! Paying extra for scientific rigor!",tr:"Laboratuvar temizliği! Bilimsel titizliğe ekstra ödüyorum!",es:"¡Limpieza de laboratorio! Pago extra por ese rigor.",de:"Laborreine Präzision! Dafür zahle ich gern einen Bonus!"}],acceptLines:[{ru:"Триумф разума! Бегу запускать тесты!",en:"Triumph of science! Running to fire up the lab!",tr:"Bilimin zaferi! Hemen testlere koşuyorum!",es:"¡Triunfo de la ciencia! ¡Corro a empezar las pruebas!",de:"Triumph der Wissenschaft! Schnell die Tests starten!"},{ru:"Блестящий обмен! Ждите экземпляр моей монографии!",en:"Brilliant exchange! Sending you a signed copy of my book!",tr:"Harika alışveriş! Yeni kitabımı size imzalayıp yollarım!",es:"¡Gran trato! Le mandaré un ejemplar firmado de mi libro.",de:"Glänzender Tausch! Ich schicke Ihnen mein Buch signiert!"}],pushbackLines:[{ru:"Любопытная переменная в уравнении! Добавляю из резерва!",en:"Curious variable in the equation! Adding reserve funds!",tr:"Denklemde ilginç bir değişken! Yedek fondan ekliyorum!",es:"Curiosa variable en la ecuación. ¡Añado fondos extra!",de:"Spannende Variable in der Gleichung! Ich lege nach!"},{ru:"Хорошо, пересчитал формулу! Могу поднять грант ещё чуть-чуть.",en:"Alright, recalculated the formula! Raising the grant slightly.",tr:"Tamam, formülü yeniden hesapladım! Biraz daha artırıyorum.",es:"Recalculé la fórmula: puedo subir un poco más la beca.",de:"Formel neu berechnet! Ich erhöhe den Zuschuss leicht."}],legendSuccessLines:[{ru:"ФАНТАСТИКА!! Эта деталь решает загадку целого века — плачу больше!",en:"INCREDIBLE!! That clue solves a century-old puzzle — paying extra!",tr:"İNANILMAZ!! Bu ipucu asırlık gizemi çözüyor — fazlasını veriyorum!",es:"¡INCREÍBLE!! ¡Resuelve un enigma centenario — pago más!",de:"UNFASSBAR!! Das löst ein jahrhundertealtes Rätsel — mehr Geld!"}],legendFailLines:[{ru:"Нет-нет, закон физики такого не допускает! Не верю.",en:"No no, the laws of physics forbid that! Nice bluff.",tr:"Olmaz, fizik yasalarına aykırı! Yemedim.",es:"¡Imposible! Las leyes de la física lo prohíben.",de:"Nein, das widerspricht der Physik! Netter Versuch."}],refuseLines:[{ru:"Увы, бухгалтерия института строго бдит! Цена прежняя.",en:"Alas, university accounting is watching! Offer stands.",tr:"Maalesef enstitü muhasebesi çok sıkı! Teklifim sabit.",es:"Contabilidad vigila cada moneda. Mi oferta no cambia.",de:"Die Uni-Buchhaltung schaut streng hin! Gebot bleibt."},{ru:"Ни единого джоуля и ни монеты сверху! Берите сейчас.",en:"Not one joule nor coin higher! Take it now.",tr:"Tek kuruş fazla olmaz! Şimdi kabul edin.",es:"¡Ni un julio ni una moneda más! Acepte ahora.",de:"Kein Joule und kein Cent mehr! Greifen Sie zu."}],leaveLines:[{ru:"Пора обратно в обсерваторию! Всего научного!",en:"Back to the observatory! Scientifically yours, farewell!",tr:"Gözlemevine dönme vakti! Bilimle kalın!",es:"¡De vuelta al observatorio! ¡Hasta pronto!",de:"Zurück ins Observatorium! Alles Gute!"}]}},Ae=[{id:"gamer",minLocationOrder:0,favoriteCollections:["retro","gadgets"],startOfferMult:.91,maxPatience:3,greedFactor:.34,name:{ru:"Ника Пиксель",en:"Nika Pixel",tr:"Nika Piksel",es:"Nika Píxel",de:"Nika Pixel"},role:{ru:"Стример-геймер",en:"Retro Streamer",tr:"Retro Yayıncı",es:"Streamer Retro",de:"Retro-Streamerin"},greetLines:[{ru:"Привет-привет! Выпал редкий лут или опять стартовый шмот?",en:"Hey hey! Did you pull rare loot or starter gear today?",tr:"Selam! Bugün nadir ganimet mi düştü yoksa sıradan mı?",es:"¡Hola! ¿Hoy tocó botín épico o equipo básico?",de:"Hey hey! Heute seltener Loot oder Starter-Zeug?"},{ru:"Ого, прямо как сундук после босса! Почём отдашь?",en:"Whoa, looks like boss-chest loot! How much for it?",tr:"Vay, boss sandığından çıkmış gibi! Ne kadar istiyorsun?",es:"¡Parece botín de jefe final! ¿Cuánto pides?",de:"Whoa, wie aus einer Boss-Truhe! Was kostet das?"},{ru:"Забежала до вечернего рейда! Покажи, что выпало из коробки.",en:"Popped in before tonight’s raid! Show me the drop.",tr:"Akşamki baskından önce uğradım! Ne düştü görelim.",es:"¡Entré antes de mi partida! Enséñame qué salió.",de:"Kurz vor dem Abend-Raid da! Zeig mal den Drop."},{ru:"Хмм, статы вроде ничего! Давай быстрый трейд!",en:"Hmm, stats look solid! Let us do a quick trade!",tr:"Hmm, özellikleri iyi duruyor! Hızlıca takas yapalım!",es:"Hmm, ¡tiene buenas estadísticas! ¡Trato rápido!",de:"Hmm, die Werte passen! Lass uns schnell handeln!"},{ru:"Поставлю прямо на полку за спиной, чтобы на стриме все видели!",en:"Going right on my stream shelf so chat sees it!",tr:"Yayın rafımın tam arkasına koyacağım, herkes görsün!",es:"¡Va directo a la estantería detrás de mi silla gamer!",de:"Kommt direkt ins Regal hinter meinen Streaming-Stuhl!"}],favoriteGreetLines:[{ru:"ОМГ!! Это же чистый 8-битный кайф!! Забираю в коллекцию!",en:"OMG!! Pure pixel perfection!! Straight into my setup!",tr:"AMAN TANRIM!! Saf piksel efsanesi!! Masama kesin almalıyım!",es:"¡OMG!! ¡Pura magia retro!! ¡Va directo a mi escritorio!",de:"OMG!! Pures Pixel-Gold!! Muss sofort in mein Setup!"},{ru:"Стоп, у тебя реально есть ЭТО?! Мой чат сейчас сломает кнопку доната!",en:"Wait, you actually pulled THAT?! My chat is gonna lose it!",tr:"Dur, gerçekten BUNU mu buldun?! Sohbet çıldıracak!",es:"¿En serio sacaste ESO?! ¡Mi chat va a enloquecer!",de:"Warte, du hast echt DAS gezogen?! Mein Chat dreht durch!"},{ru:"Критическое попадание прямо в сердечко!! Называй цену!",en:"Critical hit right to the heart!! Drop your price!",tr:"Kalpten kritik vuruş!! Fiyatını söyle hemen!",es:"¡Golpe crítico directo al corazón!! ¡Dime precio!",de:"Kritischer Treffer mitten ins Herz!! Nenn den Preis!"},{ru:"Я за таким артефактом охочусь с прошлого турнира! Беру!",en:"Been hunting this drop since last tournament! Buying it!",tr:"Geçen turnuvadan beri bunun peşindeyim! Alıyorum!",es:"¡Llevo buscando esta joya desde el último torneo! ¡Mía!",de:"Seit dem letzten Turnier suche ich genau das! Gekauft!"}],rareGreetLines:[{ru:"ЛЕГЕНДАРНЫЙ ДРОП 0,1%!! У меня наушники светятся ярче от шока!!",en:"0.1% LEGENDARY DROP!! My cat-ear LEDs are glowing brighter!!",tr:"%0,1 EFSANEVİ DÜŞÜŞ!! Kulaklığım şoktan daha parlak yanıyor!!",es:"¡BOTÍN LEGENDARIO DEL 0,1%!! ¡Mis auriculares brillan más!!",de:"0,1-%-LEGENDARY-DROP!! Meine Kopfhörer leuchten vor Schock!!"},{ru:"ГГ ВП, ты сломал рандом!! Выкладываю весь донат-фонд!",en:"GG WP, you broke the RNG!! Dropping my whole tip jar!",tr:"GG WP, şans sistemini kırdın!! Tüm bağış kasasını açıyorum!",es:"¡GG, rompiste la suerte!! ¡Pongo toda mi caja aquí!",de:"GG WP, du hast den Zufall gehackt!! Ich setze alles ein!"},{ru:"ЭТО ПЛАТИНОВЫЙ ТРОФЕЙ!! Не отдавай никому, я плачу щедро!",en:"PLATINUM TROPHY FIND!! Do not sell to anyone else!",tr:"PLATİN KUPA BULUNTUSU!! Kimseye verme, cömert ödüyorum!",es:"¡TROFEO PLATINO!! ¡No se lo vendas a nadie más!",de:"PLATIN-TROPHÄE!! Verkauf es keinem anderen, ich zahle top!"}],restoredGreetLines:[{ru:"Вау, скин как с фабрики, ноль износа! Накидываю бонус!",en:"Whoa, Factory New condition, zero wear! Adding a bonus!",tr:"Vay, fabrika çıkışı tertemiz! Sıfır aşınma, bonus veriyorum!",es:"¡Estado recién salido de fábrica! ¡Añado un bonus!",de:"Whoa, fabrikneu ohne Kratzer! Dafür gibt es Bonus!"},{ru:"Полировка на 100 из 100! Прямо ачивку хочется выдать!",en:"100/100 restoration rank! You unlocked a bonus payout!",tr:"100 üzerinden 100 restorasyon! Ekstra ödeme kazandın!",es:"¡Rango S en restauración! ¡Te ganas un extra!",de:"S-Rang beim Polieren! Du schaltest einen Bonus frei!"},{ru:"Блестит как редкая голографическая карточка! Плачу больше!",en:"Gleaming like a holo foil card! Paying extra for that!",tr:"Nadir holografik kart gibi parlıyor! Ekstra ödüyorum!",es:"¡Brilla como carta holográfica! ¡Pago más por ello!",de:"Glänzt wie eine Holo-Karte! Dafür zahle ich mehr!"}],acceptLines:[{ru:"Изи-катка! Спасибо за трейд, GG!",en:"Easy win! Thanks for the trade, GG!",tr:"Kolay zafer! Takas için sağ ol, GG!",es:"¡Victoria fácil! ¡Gracias por el trato, GG!",de:"Easy Win! Danke für den Trade, GG!"},{ru:"Лут мой! Лечу хвастаться на стриме!",en:"Loot secured! Running off to flex on stream!",tr:"Ganimet benim! Yayında göstermeye koşuyorum!",es:"¡Botín mío! ¡Corro a enseñarlo en directo!",de:"Loot gesichert! Ab damit vor die Webcam!"},{ru:"Топовый продавец, ставлю 5 звёзд и лайк!",en:"S-tier shopkeeper, five stars and a sub!",tr:"Efsane satıcı, 5 yıldız verdim!",es:"¡Tienda rango S, cinco estrellas!",de:"S-Tier-Händler, fünf Sterne von mir!"},{ru:"Сделка засчитана! Встретимся в следующем раунде!",en:"Quest complete! Catch you on the next run!",tr:"Görev tamam! Sonraki turda görüşürüz!",es:"¡Misión cumplida! ¡Nos vemos en la próxima ronda!",de:"Quest abgeschlossen! Bis zur nächsten Runde!"}],pushbackLines:[{ru:"Эй, не апай сложность торга! Ладно, накину монет!",en:"Hey, stop cranking the difficulty! Fine, adding coins!",tr:"Zorluğu artırma ama! Pekâlâ, biraz daha ekledim!",es:"¡No subas la dificultad! Vale, pongo más monedas.",de:"Dreh den Schwierigkeitsgrad nicht hoch! Gut, ich biete mehr!"},{ru:"Ох, хитрый босс-продавец! Добавлю ещё чуток!",en:"Oof, tough shop boss! Bumping my offer up!",tr:"Zorlu dükkân patronu! Teklifimi yükseltiyorum!",es:"¡Qué jefe tan duro! Subo un poco mi oferta.",de:"Harter Shop-Boss! Ich erhöhe mein Gebot!"},{ru:"Ладно, открываю сундук с запасом! Вот повыше!",en:"Alright, dipping into my reserve stash! Higher offer!",tr:"Tamam, yedek sandığı açıyorum! İşte daha yüksek!",es:"Vale, abro el cofre de reserva. ¡Oferta más alta!",de:"Okay, ich greife in die Reserve! Höheres Gebot!"},{ru:"Ты вкачал харизму на максимум? Держи ещё сверху!",en:"Did you max out Charisma? Here is extra!",tr:"Karizmayı son seviyeye mi çıkardın? Al bakalım fazlasını!",es:"¿Subiste Carisma al máximo? ¡Toma un extra!",de:"Hast du Charisma gemaxt? Hier ist noch was drauf!"},{ru:"Хорошо, +1 уровень к моей ставке! По рукам?",en:"Fine, leveling up my bid by +1! Deal?",tr:"Tamam, teklifime seviye atlattım! Anlaştık mı?",es:"¡Subo de nivel mi puja! ¿Cerramos?",de:"Gut, Level-Up für mein Gebot! Deal?"}],legendSuccessLines:[{ru:"СТОП, СЕКРЕТНЫЙ ЛОР?! Обожаю пасхалки — доплачиваю сразу!!",en:"WAIT, SECRET LORE?! I love easter eggs — paying extra!!",tr:"DUR, GİZLİ HİKÂYE Mİ?! Bayılırım — hemen artırıyorum!!",es:"¿HISTORIA SECRETA?! ¡Amo los secretos, te pago más!!",de:"WARTE, GEHEIME LORE?! Ich liebe Easter Eggs — ich zahle mehr!!"},{ru:"Настоящая пасхалка от разработчиков жизни! Накидываю за лор!",en:"Real-life easter egg! Paying extra for that epic lore!",tr:"Gerçek hayat sürprizi! Bu efsaneye ekstra veriyorum!",es:"¡Un secreto épico! ¡Añado un buen extra por eso!",de:"Echtes Easter Egg! Dafür lege ich gern drauf!"},{ru:"Вау, с таким лором вещь сразу мифическая!! Поднимаю цену!",en:"Whoa, that lore makes it mythic tier!! Raising my offer!",tr:"Vay, bu hikâyeyle efsanevi oldu!! Fiyatı artırıyorum!",es:"¡Con esa historia sube de rareza!! ¡Pago más!",de:"Mit der Story wird es mythisch!! Ich biete höher!"}],legendFailLines:[{ru:"Ха, это же копипаста с вики! Не прокатило, бро.",en:"Haha, nice fanfic! Total bluff, nice try.",tr:"Haha, güzel uydurma! Yemedim dostum.",es:"Ja, ¡menudo fanfic! No me lo trago.",de:"Haha, nette Fanfiction! Klappt bei mir nicht."},{ru:"Крит-промах по убеждению! Давай без выдумок.",en:"Critical miss on Persuasion! Stick to real specs.",tr:"İkna atışı başarısız! Gerçeklere dönelim.",es:"¡Fallo crítico al convencer! Vamos sin cuentos.",de:"Kritischer Fehlschlag beim Überreden! Bleib echt."},{ru:"Чат спамит «не верю»! Попробуй по-честному.",en:"Chat is spamming Doubt! Keep it honest.",tr:"Sohbet “yalan” diye yazıyor! Dürüst olalım.",es:"¡El chat dice que es mentira! Seamos honestos.",de:"Der Chat spammt „Zweifel“! Bleib ehrlich."}],refuseLines:[{ru:"У меня мана и монеты на нуле! Выше не пойду.",en:"Out of mana and coins! Cannot go higher.",tr:"Manam da altınım da bitti! Daha çıkamam.",es:"¡Sin maná ni monedas! No puedo subir más.",de:"Kein Mana und kein Gold mehr! Höher geht nicht."},{ru:"Нерфи ценник, а то не сойдёмся! Ставка прежняя.",en:"Nerf that price! My offer stays right here.",tr:"Fiyatı biraz düşür! Teklifim aynı kalıyor.",es:"¡Baja ese precio! Mantengo mi oferta actual.",de:"Nerf mal den Preis! Mein Gebot bleibt gleich."},{ru:"Не, это уже пей-ту-вин какой-то! Бери, что даю.",en:"Nah, that feels pay-to-win! Take my offer.",tr:"Yok artık, bu çok abartı! Mevcut teklifi al.",es:"¡Eso ya es abuso! Acepta lo que ofrezco.",de:"Nee, das ist mir zu teuer! Nimm mein Gebot."},{ru:"Кнопка «поднять цену» на перезарядке! Цена фикс.",en:"My raise button is on cooldown! Offer locked.",tr:"Artırma tuşum beklemede! Teklifim sabit.",es:"¡Mi botón de subir está en espera! Precio fijo.",de:"Mein Erhöhen-Button hat Cooldown! Festes Gebot."}],leaveLines:[{ru:"Ливаю из лобби! Увидимся в другой катке!",en:"Leaving the lobby! Catch you next match!",tr:"Lobiden çıkıyorum! Başka oyunda görüşürüz!",es:"¡Salgo de la sala! ¡Nos vemos en otra partida!",de:"Ich verlasse die Lobby! Bis zum nächsten Match!"},{ru:"Слишком дорогой скин! Пойду фармить монеты дальше.",en:"Too pricey a drop! Back to farming coins.",tr:"Çok pahalı parça! Altın kasmaya gidiyorum.",es:"¡Demasiado caro! Me voy a farmear monedas.",de:"Zu teurer Drop! Ich farme lieber weiter Gold."},{ru:"АФК! Загляну, когда цены остынут.",en:"Going AFK! Dropping by once prices cool down.",tr:"AFK oluyorum! Fiyatlar inince uğrarım.",es:"¡Me pongo AFK! Vuelvo cuando bajen precios.",de:"Bin AFK! Schau vorbei, wenn es günstiger wird."}]},{id:"mechanic",minLocationOrder:0,favoriteCollections:["gadgets","secret","retro"],startOfferMult:.89,maxPatience:4,greedFactor:.38,name:{ru:"Борис Ключ",en:"Boris Wrench",tr:"Usta Bora",es:"Boris Tuerca",de:"Boris Schrauber"},role:{ru:"Автомеханик",en:"Master Mechanic",tr:"Usta Tamirci",es:"Mecánico",de:"Kfz-Meister"},greetLines:[{ru:"Здорово, сосед! Заскочил из гаража глянуть, что ты там откопал.",en:"Hey neighbor! Stepped over from my garage to see your haul.",tr:"Selam komşu! Garajdan geldim, bakalım neler bulmuşsun.",es:"¡Hola vecino! Salí del taller a ver qué has sacado hoy.",de:"Moin Nachbar! Kurz aus der Werkstatt rübergeschaut."},{ru:"Крепкая сборка! Люблю вещи, которые можно разобрать и понять.",en:"Solid build! Love gear with honest bolts and weight.",tr:"Sağlam parça! Kaliteli işçiliği hemen anlarım.",es:"¡Buena construcción! Me gustan las cosas bien hechas.",de:"Solide gebaut! Ich mag Zeug mit richtigem Gewicht."},{ru:"Руки в масле, но купюры чистые! Почём отдашь агрегат?",en:"Hands are greasy, cash is clean! How much for it?",tr:"Ellerim yağlı ama nakitim tertemiz! Kaça bırakırsın?",es:"¡Manos con grasa, billetes limpios! ¿Cuánto pides?",de:"Öl an den Händen, saubere Scheine! Wie viel?"},{ru:"На перекуре заглянул на огонёк. Ну-ка, покажи находку!",en:"Stopped by on my wrench break. Let me inspect that find!",tr:"Molada uğradım. Şu parçayı bir görelim bakalım!",es:"Aprovecho el descanso. ¡A ver qué joya encontraste!",de:"Kurze Pause in der Halle. Zeig mal dein Fundstück!"},{ru:"О, в мастерской такая штука точно пригодится! Давай по-свойски.",en:"Oh, my workshop could totally use this! Fair neighbor price?",tr:"Atölyede bu kesin işe yarar! Komşu indirimi olur mu?",es:"¡Esto me viene genial para el taller! ¿Precio de vecino?",de:"Passt super in meine Werkstatt! Fairer Nachbarpreis?"}],favoriteGreetLines:[{ru:"Во, техника что надо!! Сразу слышу, как внутри шестерёнки поют!",en:"Now THAT is real engineering!! Pure mechanical beauty!",tr:"İşte gerçek mühendislik!! Mekanizması şahane duruyor!",es:"¡Eso sí es ingeniería de verdad!! ¡Me encanta!",de:"DAS ist echte Technik!! Mein Schrauberherz schlägt höher!"},{ru:"Ух ты, редкий механизм!! Я его на верстаке в порядок мигом приведу!",en:"Whoa, rare hardware!! My workbench is calling for this!",tr:"Vay, nadir mekanizma!! Tezgâhıma hemen götürmeliyim!",es:"¡Menudo mecanismo raro!! ¡Mi banco de trabajo lo pide!",de:"Wow, seltene Mechanik!! Das muss auf meine Werkbank!"},{ru:"Да я за такой агрегат полдня под капотом пролежу! Беру!",en:"Worth a whole double shift under the hood! I want it!",tr:"Bunun için iki vardiya çalışmaya değer! Alıyorum!",es:"¡Vale un turno doble en el taller! ¡Me lo llevo!",de:"Dafür mache ich glatt eine Doppelschicht! Her damit!"},{ru:"Вот это железо, не то что нынешний пластик!! Даю хорошую цену!",en:"Real steel, not flimsy plastic!! Making a sturdy offer!",tr:"Gerçek çelik, plastik değil!! Sağlam bir teklif veriyorum!",es:"¡Acero de verdad, nada de plástico! ¡Ahí va buena oferta!",de:"Echter Stahl, kein billiges Plastik!! Starkes Angebot!"}],rareGreetLines:[{ru:"Ёлки-палки, да у меня аж гаечный ключ из кармана выпал!! Беру!",en:"Well oil my gears, my wrench nearly dropped!! Buying it!",tr:"Vay anasını, anahtarım cebimden düşüyordu!! Alıyorum!",es:"¡Madre mía, casi se me cae la llave inglesa!! ¡Lo compro!",de:"Donnerwetter, mir fällt fast der Schraubenschlüssel runter!!"},{ru:"Шедевр инженерной мысли!! Отдам премию за месяц, только отдай!",en:"Peak craftsmanship!! Putting my whole overtime bonus down!",tr:"Mühendislik şaheseri!! Tüm mesai primimi koyuyorum!",es:"¡Obra maestra de precisión!! ¡Pongo toda mi paga extra!",de:"Meisterstück der Technik!! Ich setze meine ganze Prämie ein!"},{ru:"За двадцать лет в гараже такого зверя не видал!! Плачу щедро!",en:"Twenty years in the shop and never seen one like this!!",tr:"Yirmi yıldır garajdayım, böylesini görmedim!! Cömert öderim!",es:"¡Veinte años en el taller y jamás vi algo igual!!",de:"Zwanzig Jahre Werkstatt und nie sowas gesehen!! Top-Gebot!"}],restoredGreetLines:[{ru:"Оттёрто до заводского блеска! Уважаю прямые руки, доплачиваю!",en:"Scrubbed to factory shine! Respect solid elbow grease!",tr:"Fabrika parlaklığına dönmüş! Emeğe saygı, ekstra veriyorum!",es:"¡Limpio como de fábrica! Respeto ese esfuerzo, pago más.",de:"Blitzblank wie ab Werk! Respekt vor guter Handarbeit, Bonus!"},{ru:"Ни ржавчины, ни грязи! Ты бы у меня лучшим мастером стал!",en:"Zero rust, zero grime! You could run my shop any day!",tr:"Ne pas kalmış ne kir! Benim dükkânda baş usta olurdun!",es:"¡Sin óxido ni mugre! ¡Te fichaba para mi taller!",de:"Kein Rost, kein Dreck! Du wärst mein bester Geselle!"},{ru:"Чистая работа, без халтуры! Накидываю за качество!",en:"Honest, spotless finish! Paying extra for top craft!",tr:"Tertemiz iş, sıfır kusur! Kaliteye ekstra öderim!",es:"¡Trabajo fino y limpio! Pago extra por esa calidad.",de:"Saubere Arbeit ohne Pfusch! Dafür zahle ich extra!"}],acceptLines:[{ru:"По рукам, сосед! Вот это я понимаю, мужской разговор!",en:"Shake on it, neighbor! Solid deal!",tr:"El sıkışalım komşu! Sağlam anlaşma!",es:"¡Choca esos cinco, vecino! ¡Buen trato!",de:"Abgemacht, Nachbar! Handschlag drauf!"},{ru:"Отлично! Если замок на складе заклинит, зови, починю бесплатно!",en:"Awesome! If your conveyor jams, I will fix it free!",tr:"Süper! Bandın bozulursa çağır, bedava tamir ederim!",es:"¡Genial! Si se atasca tu cinta, ¡te la arreglo gratis!",de:"Klasse! Klemmt dein Band mal, repariere ich es gratis!"},{ru:"Забираю в инструментальный ящик! Бывай, мастер!",en:"Straight into my toolbox! Catch you around!",tr:"Alet çantama attım! Görüşürüz usta!",es:"¡Directo a mi caja de herramientas! ¡Hasta luego!",de:"Ab in den Werkzeugkasten! Bis bald, Meister!"},{ru:"Честная цена, честная вещь. Зайду ещё после смены!",en:"Fair price, sturdy piece. See you after my shift!",tr:"Adil fiyat, sağlam parça. Vardiya sonrası yine gelirim!",es:"Precio justo, pieza sólida. ¡Vuelvo tras el turno!",de:"Fairer Preis, gutes Teil. Bis nach der Schicht!"}],pushbackLines:[{ru:"Ого, закручиваешь гайки! Ладно, подтяну цену чуть выше.",en:"Tightening the bolts on me! Fine, bumping it up.",tr:"Vidaları sıkıyorsun! Tamam, biraz daha çıkıyorum.",es:"¡Aprietas las tuercas! Bueno, subo un poco.",de:"Du ziehst die Schrauben an! Gut, ich biete mehr."},{ru:"Крепкий ты орешек, сосед! Накину ещё с халтуры.",en:"Tough nut to crack! Adding a little extra cash.",tr:"Çetin cevizsin komşu! Biraz daha ekledim.",es:"¡Hueso duro de roer! Pongo un poco más.",de:"Harte Nuss, Nachbar! Ich lege noch was drauf."},{ru:"Ладно, не будем ссориться из-за пары болтов! Добавляю!",en:"Alright, no sense stalling! Raising my offer!",tr:"Tamam, uzatmaya gerek yok! Teklifi yükseltiyorum!",es:"¡Venga, no nos atasquemos! Subo la oferta.",de:"Na gut, nicht lange fackeln! Ich erhöhe!"},{ru:"Умеешь ты выжать максимум оборотов! Держи сверху.",en:"You really rev the engine! Here is a bit more.",tr:"Motoru iyi zorluyorsun! Biraz daha verdim.",es:"¡Cómo subes las revoluciones! Toma un poco más.",de:"Du gibst ordentlich Gas! Hier noch ein Zuschlag."},{ru:"Добро, ради такой сборки добавлю ещё немного!",en:"Fair enough, solid build deserves a bump!",tr:"Peki, bu sağlamlık için biraz daha ekliyorum!",es:"¡Por lo bien hecho que está, subo un poquito!",de:"In Ordnung, gute Arbeit verdient einen Aufschlag!"}],legendSuccessLines:[{ru:"ДА ЛАДНО?! Это та самая легендарная серия?! Беру дороже!!",en:"NO KIDDING?! That legendary factory run?! Paying extra!!",tr:"CİDDİ MİSİN?! O efsane seri mi?! Hemen artırıyorum!!",es:"¿EN SERIO?! ¿De aquella serie mítica?! ¡Pago más ya!!",de:"ECHT JETZT?! Aus der legendären Serie?! Ich zahle mehr!!"},{ru:"Снимаю кепку!! С такой историей это настоящий раритет!",en:"Hats off!! With that pedigree it is a true classic!",tr:"Şapka çıkarıyorum!! Bu hikâyeyle gerçek bir klasik!",es:"¡Me quito la gorra!! ¡Con esa historia vale el doble!",de:"Kappe ab!! Mit der Geschichte ist das ein Klassiker!"},{ru:"Вот это байка, аж мотор завёлся! Накидываю за историю!",en:"What a story, revved me right up! Throwing in extra!",tr:"Ne hikâye be! Bunun hatırına fazlasını veriyorum!",es:"¡Menuda historia, me convenciste! ¡Subo la puja!",de:"Starke Story, bin überzeugt! Ich lege drauf!"}],legendFailLines:[{ru:"Не заливай мне масло в уши, сосед! Вижу же, выдумка.",en:"Do not blow smoke up my exhaust! Nice try, pal.",tr:"Bana masal anlatma komşu! Uydurduğun belli.",es:"¡No me vendas humo, vecino! Se nota que es cuento.",de:"Erzähl mir keinen vom Pferd! Ich merk das sofort."},{ru:"Э-э, стучит твой рассказ, как старый карбюратор! Не верю.",en:"That story rattles like a loose muffler! Not buying it.",tr:"Bu hikâye eski motor gibi tekliyor! İnanmadım.",es:"Esa historia chirría más que un motor viejo. No cuela.",de:"Die Geschichte klappert wie ein alter Auspuff! Zieht nicht."},{ru:"Ха, я механик, а не сказочник! Давай по факту.",en:"Haha, I fix engines, not fairy tales! Stick to facts.",tr:"Haha, ben tamirciyim masalcı değil! Gerçekçi olalım.",es:"Ja, arreglo coches, no cuentos. Vamos al grano.",de:"Haha, ich schraube an Motoren, nicht an Märchen!"}],refuseLines:[{ru:"Тормози, сосед! Коробка уже на пределе, выше не дам.",en:"Hit the brakes, pal! Redlined my budget already.",tr:"Frene bas komşu! Bütçem sınırda, daha çıkmam.",es:"¡Frena, vecino! Ya llegué al límite del presupuesto.",de:"Auf die Bremse, Kumpel! Mein Budget ist am Limit."},{ru:"Не-а, резьбу сорвёшь! Моя ставка остаётся.",en:"Nope, gonna strip the bolt! Offer stays put.",tr:"Yok, fazla zorlama! Teklifim aynı kalıyor.",es:"¡Vas a pasar de rosca el trato! Mantengo mi oferta.",de:"Sonst dreht das Gewinde durch! Mein Gebot bleibt."},{ru:"Больше не потяну, мне ещё подъёмник чинить. Бери так.",en:"Cannot go higher, gotta fix my lift too. Take it.",tr:"Daha fazla çıkamam, dükkân masrafı var. Kabul et.",es:"No puedo subir más, tengo gastos en el taller.",de:"Mehr geht nicht, meine Hebebühne braucht neue Teile."},{ru:"Красная черта, дружище! Цена окончательная.",en:"Red line, buddy! Final offer on the counter.",tr:"Kırmızı çizgi dostum! Son teklifim masada.",es:"¡Línea roja, amigo! Mi oferta final está ahí.",de:"Rote Linie, Freund! Festes Angebot."}],leaveLines:[{ru:"Не заводится наша сделка... Пойду дальше машины крутить!",en:"Deal stalled out... Back to turning wrenches!",tr:"Anlaşma marş almadı... Ben garaja dönüyorum!",es:"¡Se caló el trato! Vuelvo a mis coches.",de:"Der Deal springt nicht an... Zurück in die Werkstatt!"},{ru:"Дороговато вышло. Увидимся в гаражах, сосед!",en:"Too steep for my toolbox. Catch you around!",tr:"Fazla tuzlu oldu. Garajda görüşürüz komşu!",es:"Demasiado caro para mí. ¡Nos vemos, vecino!",de:"Zu teuer für meine Kasse. Bis die Tage!"},{ru:"Эх, не сошлись ключами! Бывай здоров.",en:"Wrong wrench size today! Take it easy.",tr:"Bugün anahtar uymadı! Kendine iyi bak.",es:"Hoy no encajó la llave. ¡Cuídate!",de:"Heute passt der Schlüssel nicht! Mach es gut."}]},{id:"captain",minLocationOrder:1,favoriteCollections:["antiques","secret"],startOfferMult:.94,maxPatience:3,greedFactor:.42,name:{ru:"Капитан Корсар",en:"Captain Salt",tr:"Kaptan Deniz",es:"Capitán Bruma",de:"Kapitän Sturm"},role:{ru:"Капитан судна",en:"Cargo Captain",tr:"Yük Kaptanı",es:"Capitán de Carga",de:"Frachtkapitän"},greetLines:[{ru:"Эгей, на берегу! Слыхал, тут всплывают потерянные грузы!",en:"Ahoy ashore! Heard lost cargo washes up right here!",tr:"Selam kara! Kayıp kargoların buraya vurduğunu duydum!",es:"¡Ahoy en tierra! ¡Oí que aquí llegan cargas perdidas!",de:"Ahoi an Land! Hier taucht also verlorene Fracht auf!"},{ru:"Сошёл с трапа на час — покажи, что принесло приливом!",en:"Off the gangplank for an hour — show me what the tide brought!",tr:"Gemiden bir saatliğine indim — dalgalar ne getirmiş bakalım!",es:"Bajé del barco una hora — ¡muéstrame qué trajo la marea!",de:"Eine Stunde Landgang — zeig, was die Flut gebracht hat!"},{ru:"Тысяча якорей, занятная вещица! Беру в каюту?",en:"Blistering barnacles, intriguing piece! Trade for my cabin?",tr:"Vay canına, ilginç bir parça! Kamaram için anlaşalım mı?",es:"¡Mil anclas, pieza curiosa! ¿Trato para mi camarote?",de:"Potzblitz, feines Stück! Wie wär’s für meine Kajüte?"},{ru:"Полный вперёд к сделке! Капитан платит звонкой монетой.",en:"Full steam ahead! A captain pays in honest coin.",tr:"Tam yol ileri! Kaptan peşin ve sağlam öder.",es:"¡A toda máquina! El capitán paga al contado.",de:"Volle Kraft voraus! Ein Kapitän zahlt bar und fair."},{ru:"В семи морях бывал, а к тебе всё равно захожу за диковинками!",en:"Sailed seven seas and still stop here for rare curios!",tr:"Yedi deniz gezdim ama nadir şeyler için hep buraya gelirim!",es:"Crucé siete mares y aun así vengo a tu tienda.",de:"Sieben Meere besegelt und doch immer gern in deinem Laden!"}],favoriteGreetLines:[{ru:"Разрази меня шторм!! Пахнет солёным ветром и старой тайной!",en:"Shiver my timbers!! Smells like salt air and old mystery!",tr:"Fırtına aşkına!! Tuzlu rüzgâr ve eski gizem kokuyor!",es:"¡Por todos los mares!! ¡Huele a salitre y misterio antiguo!",de:"Beim Klabautermann!! Das riecht nach Salz und altem Geheimnis!"},{ru:"Вот это трофей для капитанского мостика!! Беру без колебаний!",en:"A true trophy for the captain’s bridge!! Claiming it now!",tr:"Kaptan köşküne layık ganimet!! Hiç düşünmeden alıyorum!",es:"¡Un trofeo digno del puente de mando!! ¡Lo quiero ya!",de:"Eine Trophäe für die Kommandobrücke!! Sofort gekauft!"},{ru:"Клянусь компасом, я видел такой груз в пропавшем реестре!!",en:"By my compass, I saw this in a vanished ship manifest!!",tr:"Pusulam üzerine yemin ederim, kayıp gemi kaydında bunu gördüm!!",es:"¡Por mi brújula, vi esto en un registro naval perdido!!",de:"Bei meinem Kompass, das stand auf einer verschollenen Frachtliste!!"},{ru:"Настоящая морская находка! Открываю сундук с золотом!",en:"True maritime treasure! Opening the captain’s strongbox!",tr:"Gerçek deniz hazinesi! Kaptanın sandığını açıyorum!",es:"¡Tesoro marítimo de verdad! ¡Abro mi cofre del capitán!",de:"Echter Seemannsschatz! Ich öffne die Kapitänskiste!"}],rareGreetLines:[{ru:"СОКРОВИЩЕ СЕМИ МОРЕЙ!! Вся команда ахнет, когда я принесу это на борт!!",en:"TREASURE OF THE SEVEN SEAS!! My whole crew will cheer!!",tr:"YEDİ DENİZİN HAZİNESİ!! Mürettebat bunu görünce bayılacak!!",es:"¡TESORO DE LOS SIETE MARES!! ¡Mi tripulación alucinará!!",de:"SCHATZ DER SIEBEN MEERE!! Meine Mannschaft wird jubeln!!"},{ru:"Поднять паруса!! За такой легендарный груз плачу как за фрегат!",en:"Hoist the sails!! Paying a frigate’s ransom for this find!",tr:"Yelkenler fora!! Bu efsane için servet ödüyorum!",es:"¡Izad velas!! ¡Pago una fortuna por semejante reliquia!",de:"Segel setzen!! Dafür zahle ich fürstliche Heuer!"},{ru:"За сорок лет в море видел всякое, но ЭТО затмевает всё!!",en:"Forty years at sea and NOTHING tops this discovery!!",tr:"Kırk yıldır denizdeyim, BUNDAN iyisini görmedim!!",es:"¡Cuarenta años en el mar y NADA supera este hallazgo!!",de:"Vierzig Jahre auf See, aber DAS schlägt alles!!"}],restoredGreetLines:[{ru:"Отдраил как палубу перед смотром! Блестит на славу, доплачу!",en:"Swabbed cleaner than my deck at inspection! Paying extra!",tr:"Güverte gibi pırıl pırıl olmuş! Ekstra ödüyorum!",es:"¡Más reluciente que mi cubierta! Pago un extra con gusto.",de:"Blanker geschrubbt als mein Deck! Dafür gibt es Heuer-Bonus!"},{ru:"Ни капли морской соли не осталось! Мастерская работа!",en:"Not a speck of sea salt left! First-rate craftsmanship!",tr:"Tek damla deniz tuzu kalmamış! Birinci sınıf işçilik!",es:"¡Ni una pizca de salitre! ¡Trabajo de primera!",de:"Kein Körnchen Meersalz mehr! Erstklassige Arbeit!"},{ru:"Сияет ярче маяка в тумане! За такой блеск накину монет!",en:"Brighter than a lighthouse in fog! Adding bonus coin!",tr:"Siste deniz feneri gibi parlıyor! Ekstra altın ekledim!",es:"¡Brilla más que un faro en la niebla! Añado monedas.",de:"Strahlt heller als ein Leuchtturm! Extra-Münzen obendrauf!"}],acceptLines:[{ru:"Есть контакт! Семь футов под килем твоему магазину!",en:"Fair winds and smooth seas to your shop! Deal!",tr:"Anlaştık! Dükkânının rüzgârı bol olsun!",es:"¡Trato cerrado! ¡Buen viento para tu tienda!",de:"Abgemacht! Immer eine Handbreit Wasser unterm Kiel!"},{ru:"Отлично! Упаковываю в непромокаемый сундук!",en:"Splendid! Stowing it safe in my waterproof chest!",tr:"Harika! Su geçirmez sandığıma kilitliyorum!",es:"¡Estupendo! ¡Lo guardo en mi baúl impermeable!",de:"Prächtig! Sicher verstaut in meiner Seekiste!"},{ru:"По рукам, юнга! Вернусь из рейса — загляну ещё!",en:"Deal, matey! I will drop anchor here next voyage!",tr:"El sıkıştık! Bir sonraki seferde yine demir atarım!",es:"¡Hecho, grumete! Volveré en mi próxima escala.",de:"Deal, Kamerad! Beim nächsten Landgang komme ich wieder!"},{ru:"Золото на бочку! Приятно торговать с честным портом!",en:"Gold on deck! Pleasure trading in an honest port!",tr:"Altınlar masada! Dürüst limanda ticaret keyiftir!",es:"¡Oro sobre la mesa! ¡Un placer comerciar aquí!",de:"Gold auf den Tisch! Guter Handel im ehrlichen Hafen!"}],pushbackLines:[{ru:"Ого, задувает встречный ветер! Ладно, подниму ставку!",en:"Stiff headwind today! Fine, raising my offer!",tr:"Rüzgâr sert esiyor! Tamam, teklifi artırıyorum!",es:"¡Viento en contra! Bueno, subo mi oferta.",de:"Steife Brise heute! Gut, ich lege noch was drauf!"},{ru:"Торгуешься жёстче портовых купцов! Держи прибавку!",en:"Tougher than port merchants! Adding extra coin!",tr:"Liman tüccarlarından sertsin! Biraz daha ekledim!",es:"¡Más duro que los mercaderes del puerto! Toma más.",de:"Härter als jeder Hafenkrämer! Hier ist ein Zuschlag!"},{ru:"Тысяча чертей, убедил! Выгребаю ещё немного из казны.",en:"Blast it, fair point! Digging deeper in the chest.",tr:"İkna ettin! Sandığın dibinden biraz daha çıkardım.",es:"¡Me convenciste! Saco unas monedas más del cofre.",de:"Verflixt, gutes Argument! Ich greife tiefer in die Kiste."},{ru:"Хорошо держишь штурвал! Поднимаю цену на пару узлов.",en:"Steady hand on the wheel! Raising the bid a few knots.",tr:"Dümeni iyi tutuyorsun! Fiyatı biraz daha açıyorum.",es:"¡Buen pulso al timón! Subo el precio un par de nudos.",de:"Feste Hand am Steuer! Ich gehe ein Stück höher."},{ru:"Ладно, за удачный рейс не жалко! Вот сверху!",en:"Alright, smooth voyage bonus! Here is more!",tr:"İyi sefer hatırına olsun! İşte fazlası!",es:"¡Por una buena travesía, subo un poco más!",de:"Na gut, Bonus für gute Fahrt! Hier ist mehr!"}],legendSuccessLines:[{ru:"КЛЯНУСЬ МАЯКОМ!! Я слыхал эту легенду в порту Лиссабона — плачу дороже!!",en:"BY THE LIGHTHOUSE!! Heard that tale in Lisbon harbor — paying more!!",tr:"FENER AŞKINA!! Bu efsaneyi Lizbon limanında duymuştum — artırıyorum!!",es:"¡POR EL FARO!! ¡Oí esa leyenda en Lisboa — te pago más!!",de:"BEIM LEUCHTTURM!! Die Story hörte ich im Hafen — ich zahle mehr!!"},{ru:"Вот это морская байка высшего сорта!! Добавляю золото за историю!",en:"Grade-A maritime lore!! Adding gold for that tale!",tr:"Birinci sınıf deniz efsanesi!! Bunun için altın ekliyorum!",es:"¡Leyenda marina de primera!! ¡Subo la apuesta!",de:"Seemannsgarn erster Klasse!! Dafür gibt es Extragold!"},{ru:"Старые карты не врали!! За такой провенанс не жалко монет!",en:"The old sea charts were right!! Paying extra immediately!",tr:"Eski haritalar yanılmamış!! Hemen ekstra ödüyorum!",es:"¡Los viejos mapas tenían razón!! ¡Pago más ya!",de:"Die alten Seekarten logen nicht!! Sofort mehr Geld!"}],legendFailLines:[{ru:"Ха-ха! Старого морского волка сказками про кракена не купишь!",en:"Haha! You cannot fool an old sea dog with kraken tales!",tr:"Haha! Eski deniz kurdunu masallarla kandıramazsın!",es:"¡Ja! A un viejo lobo de mar no lo engañas con cuentos.",de:"Haha! Einen alten Seebären täuschst du nicht mit Seemannsgarn!"},{ru:"Сказки для сухопутных! Моя борода видала и не такое.",en:"Tall tales for landlubbers! Not buying that yarn.",tr:"Kara masalları bunlar! Yemedim evlat.",es:"¡Cuentos para novatos! No me lo creo.",de:"Märchen für Landratten! Das kaufe ich dir nicht ab."},{ru:"Штормовое предупреждение: чувствую чистый блеф!",en:"Storm warning: detecting pure bluff ahead!",tr:"Fırtına uyarısı: saf blöf seziyorum!",es:"¡Alerta de tormenta: detecto puro farol!",de:"Sturmwarnung: ich rieche reinen Bluff!"}],refuseLines:[{ru:"Стоп машина! На рифы цены не полезу, ставка прежняя!",en:"All stop! Steering clear of price reefs, offer stands!",tr:"Makineler stop! Daha fazla çıkamam, teklifim sabit!",es:"¡Alto máquinas! No subo más, mi oferta se mantiene.",de:"Maschinen stopp! Höher fahre ich nicht, Gebot steht!"},{ru:"Не-а, сундук закрыт на амбарный замок! Бери, что даю.",en:"Nope, strongbox is padlocked! Take my current offer.",tr:"Sandık kilitlendi! Mevcut teklifi kabul et.",es:"¡Cofre cerrado con candado! Acepta mi precio actual.",de:"Die Seekiste ist zu! Nimm mein aktuelles Gebot."},{ru:"Мне ещё команду кормить! Ни монеты выше.",en:"Still gotta feed my crew! Not a coin higher.",tr:"Mürettebatı doyuracağım daha! Tek kuruş fazla yok.",es:"¡Tengo que pagar a mi tripulación! Ni una moneda más.",de:"Ich muss meine Crew noch bezahlen! Keinen Cent mehr."},{ru:"Штиль на торгах, приятель. Цифра окончательная.",en:"Dead calm on haggling, mate. Final figure.",tr:"Pazarlık bitti dostum. Son rakamım bu.",es:"Calma chicha en el regateo. Cifra definitiva.",de:"Flaute beim Feilschen, Kamerad. Letztes Wort."}],leaveLines:[{ru:"Поднять якорь! Ухожу в другой порт, бывай!",en:"Weigh anchor! Sailing to another port, farewell!",tr:"Demir alıyoruz! Başka limana gidiyorum, hoşça kal!",es:"¡Levad anclas! Zarpo hacia otro puerto, ¡adiós!",de:"Anker lichten! Ich segle in den nächsten Hafen, ahoi!"},{ru:"Прилив не ждёт, а цены кусаются! До следующего захода.",en:"Tide waits for none, and those prices bite! Farewell.",tr:"Gelgit beklemez, fiyatlar da yakıyor! Görüşürüz.",es:"La marea no espera y ese precio muerde. ¡Adiós!",de:"Die Flut wartet nicht, und der Preis beißt! Tschüss."},{ru:"Отдать швартовы! Вернусь, когда шторм цен утихнет.",en:"Cast off lines! Back when these stormy prices calm down.",tr:"Halatları çözün! Fiyatlar durulunca dönerim.",es:"¡Soltad amarras! Volveré cuando bajen las olas.",de:"Leinen los! Ich komme wieder bei ruhigeren Preisen."}]},{id:"baroness",minLocationOrder:2,favoriteCollections:["luxury","art","antiques"],startOfferMult:1,maxPatience:3,greedFactor:.56,name:{ru:"Графиня Элиза",en:"Countess Eliza",tr:"Kontes Eliza",es:"Condesa Elisa",de:"Gräfin Elisa"},role:{ru:"Светская львица",en:"Countess",tr:"Kontes",es:"Condesa",de:"Gräfin"},greetLines:[{ru:"Ах, какая милая лавка! Удивите меня чем-нибудь достойным приёма.",en:"Oh, what a charming little shop! Surprise me with something grand.",tr:"Ne hoş bir dükkân! Beni davetlere yakışır bir parçayla şaşırtın.",es:"¡Qué tienda tan encantadora! Sorpréndame con algo distinguido.",de:"Welch hübscher kleiner Laden! Überraschen Sie mich mit Stil."},{ru:"Мой шофёр ждёт у входа. Покажите же ваш главный лот!",en:"My chauffeur waits outside. Do reveal your finest find!",tr:"Şoförüm kapıda bekliyor. En seçkin parçanızı gösterin!",es:"Mi chófer espera fuera. ¡Muéstreme su mejor pieza!",de:"Mein Chauffeur wartet draußen. Zeigen Sie Ihr bestes Stück!"},{ru:"Вечером благотворительный бал — мне нужна яркая деталь!",en:"Charity gala tonight — I require an unforgettable statement piece!",tr:"Bu akşam davet var — unutulmaz bir parça arıyorum!",es:"Esta noche tengo gala — ¡necesito una pieza inolvidable!",de:"Heute Abend ist Gala — ich brauche ein echtes Glanzstück!"},{ru:"Любопытно... В особняке найдётся место для достойной вещицы.",en:"Intriguing... My manor always has room for true elegance.",tr:"İlginç... Malikanemde gerçek zarafete her zaman yer var.",es:"Interesante... En mi mansión siempre cabe la elegancia.",de:"Interessant... In meinem Anwesen ist immer Platz für Eleganz."},{ru:"Добрый вечер! Говорят, у вас находят настоящие жемчужины.",en:"Good evening! Society whispers you uncover true gems here.",tr:"İyi akşamlar! Burada gerçek inciler çıktığını duydum.",es:"¡Buenas tardes! Dicen que aquí aparecen verdaderas joyas.",de:"Guten Abend! Man flüstert, Sie entdecken wahre Schätze."}],favoriteGreetLines:[{ru:"О боже, совершенный аристократизм!! Это должно стать моим сегодня же!",en:"Oh my, sheer aristocratic poise!! It must be mine tonight!",tr:"Aman Tanrım, saf asalet!! Bu akşam mutlaka benim olmalı!",es:"¡Qué distinción aristocrática!! ¡Debe ser mío esta noche!",de:"Oh, reine aristokratische Eleganz!! Das muss heute mir gehören!"},{ru:"Какое великолепие!! Все герцогини на балу побледнеют от зависти!",en:"Such splendor!! Every duchess at the gala will turn pale!",tr:"Ne ihtişam!! Balodaki tüm düşesler kıskanacak!",es:"¡Qué esplendor!! ¡Todas las duquesas morirán de envidia!",de:"Welch Pracht!! Jede Herzogin auf dem Ball wird erblassen!"},{ru:"Под стать моей коллекции в поместье! Делаю благородное предложение.",en:"Worthy of my estate gallery! Extending a noble offer.",tr:"Malikâne koleksiyonuma layık! Asil bir teklif sunuyorum.",es:"¡Digno de mi salón principal! Le hago una noble oferta.",de:"Meiner Sammlung würdig! Ich mache Ihnen ein edles Angebot."},{ru:"Изысканно до кончиков перьев! Забираю немедленно!",en:"Exquisite down to the finest detail! Acquiring it at once!",tr:"En ince detayına kadar zarif! Hemen alıyorum!",es:"¡Exquisito hasta el último detalle! ¡Me lo llevo ya!",de:"Erlesen bis ins kleinste Detail! Ich nehme es sofort!"}],rareGreetLines:[{ru:"НЕВЕРОЯТНО!! Достойно королевского двора — выписываю чек немедленно!!",en:"UNBELIEVABLE!! Fit for royalty — signing a royal check right now!!",tr:"İNANILMAZ!! Kraliyet sarayına layık — hemen çek yazıyorum!!",es:"¡INCREÍBLE!! ¡Digno de la realeza — firmo un gran cheque ya!!",de:"UNGLAUBLICH!! Würdig eines Königshauses — ich zahle fürstlich!!"},{ru:"Ах, у меня аж жемчуг задрожал!! Бесценный шедевр!",en:"Oh, my pearls are practically trembling!! A breathtaking marvel!",tr:"İncilerim heyecandan titredi!! Nefes kesen bir şaheser!",es:"¡Hasta mis perlas tiemblan!! ¡Una maravilla sin igual!",de:"Selbst meine Perlen zittern!! Ein atemberaubendes Meisterwerk!"},{ru:"Весь свет будет говорить только об этой покупке! Плачу щедро!",en:"High society will talk of nothing else! Paying handsomely!",tr:"Tüm sosyete sadece bunu konuşacak! Cömert ödüyorum!",es:"¡La alta sociedad no hablará de otra cosa! Pago muy bien.",de:"Die ganze Gesellschaft wird davon schwärmen! Großzügiges Gebot!"}],restoredGreetLines:[{ru:"Безупречный лоск! Ни пылинки на моих белых перчатках. Доплачиваю!",en:"Immaculate gleam! Not a speck on my white gloves. Paying extra!",tr:"Kusursuz parlaklık! Beyaz eldivenlerime toz bile değmedi. Ekstra!",es:"¡Brillo impecable! Ni polvo en mis guantes blancos. Pago más.",de:"Makelloser Glanz! Kein Staub auf meinen Handschuhen. Zuschlag!"},{ru:"Восхитительный уход! Эта вещь сияет как в день создания.",en:"Exquisite care! It shines as brightly as the day it was crafted.",tr:"Harika bakım! İlk günkü gibi ışıldıyor.",es:"¡Cuidado exquisito! Reluce como el día en que se creó.",de:"Vorzügliche Pflege! Es strahlt wie am ersten Tag."},{ru:"Чистота уровня королевского приёма! Примите мою благодарность и бонус.",en:"Gala-ready perfection! Please accept an aristocratic bonus.",tr:"Baloya hazır kusursuzluk! Asil bir bonus ekliyorum.",es:"¡Perfección de gala! Acepte mi prima especial.",de:"Perfektion für den Ballsaal! Nehmen Sie meinen Bonus an."}],acceptLines:[{ru:"Восхитительно! Мой лакей сейчас занесёт в экипаж.",en:"Splendid! My footman will carry it straight to the car.",tr:"Harika! Görevlim hemen arabaya yerleştirecek.",es:"¡Espléndido! Mi chófer lo llevará al coche ahora mismo.",de:"Entzückend! Mein Chauffeur bringt es direkt zum Wagen."},{ru:"Браво! Вы умеете угодить даме с высоким вкусом!",en:"Bravo! You know how to delight a lady of taste!",tr:"Bravo! Zevkli bir hanımefendiyi mutlu etmeyi biliyorsunuz!",es:"¡Bravo! ¡Sabe complacer a una dama exigente!",de:"Bravo! Sie verstehen es, eine Dame von Welt zu erfreuen!"},{ru:"Прекрасная сделка! Пришлю вам приглашение на летний приём.",en:"A graceful deal! Expect an invitation to my summer soirée.",tr:"Zarif bir anlaşma! Yaz davetime davetlisiniz.",es:"¡Un trato encantador! Le invitaré a mi gala de verano.",de:"Ein reizender Handel! Ich lade Sie zur Sommer-Soirée ein."},{ru:"Чудная покупка! Оставьте для меня лучшие находки в следующий раз.",en:"Delightful acquisition! Save your finest gems for my next visit.",tr:"Harika bir alışveriş! En iyilerini benim için saklayın.",es:"¡Compra deliciosa! Guárdeme sus mejores hallazgos.",de:"Wunderbarer Kauf! Heben Sie Ihre Schätze für mich auf."}],pushbackLines:[{ru:"Ох, какая дерзость... Но мне нравится ваша смелость! Добавлю.",en:"Oh, how bold... Yet I admire your nerve! Raising my offer.",tr:"Ne cesaret... Ama özgüveninizi beğendim! Artırıyorum.",es:"Qué atrevimiento... ¡Pero me gusta su carácter! Subo un poco.",de:"Welch Kühnheit... Doch Ihr Mut gefällt mir! Ich erhöhe."},{ru:"Графиня не торгуется, графиня проявляет щедрость! Вот выше.",en:"A countess never haggles, she bestows generosity! Higher.",tr:"Bir kontes pazarlık etmez, cömertlik gösterir! İşte fazlası.",es:"Una condesa no regatea, ¡es generosa! Aquí tiene más.",de:"Eine Gräfin feilscht nicht, sie zeigt Großmut! Mehr Geld."},{ru:"Тонкая игра! Позволю себе добавить ради красоты момента.",en:"Clever play! I shall add extra for the charm of the moment.",tr:"İnce oyun! Anın hatırına biraz daha ekliyorum.",es:"¡Jugada sutil! Añado un poco por el encanto del momento.",de:"Feines Spiel! Für diesen Moment lege ich noch drauf."},{ru:"Ах, вы невыносимо убедительны! Примите новую цифру.",en:"Ah, you are impossibly persuasive! Accept this higher sum.",tr:"Dayanılmaz derecede ikna edicisiniz! Yeni rakamı kabul edin.",es:"¡Es imposible decirle que no! Acepte esta nueva cifra.",de:"Sie sind unwiderstehlich überzeugend! Mein neues Gebot."},{ru:"Ладно, каприз стоит свеч! Поднимаю предложение.",en:"Very well, a grand whim is worth it! Raising my bid.",tr:"Peki, bu hevese değer! Teklifimi yükseltiyorum.",es:"Bueno, un capricho así lo merece. ¡Subo mi oferta!",de:"Nun gut, diese Laune ist es wert! Ich biete höher."}],legendSuccessLines:[{ru:"АХ!! Из тайной коллекции королевской оперы?! Плачу куда больше!!",en:"OH!! From the Royal Opera’s secret vault?! Paying much more!!",tr:"AH!! Kraliyet Operası’nın gizli koleksiyonundan mı?! Fazlasını veriyorum!!",es:"¡OH!! ¿De la colección secreta de la Ópera?! ¡Pago mucho más!!",de:"OH!! Aus dem Geheimarchiv der Oper?! Ich zahle deutlich mehr!!"},{ru:"Какой скандально-роскошный провенанс!! Обожаю тайны — добавляю сумму!",en:"What scandalously glamorous lore!! I adore secrets — raising bid!",tr:"Ne görkemli bir gizem!! Sırlara bayılırım — artırıyorum!",es:"¡Qué historia tan glamurosa!! ¡Adoro los secretos, subo!",de:"Welch glamouröses Geheimnis!! Ich liebe Skandale — Zuschlag!"},{ru:"С такой историей я стану королевой вечера! Доплачиваю без споров!",en:"With that story I will rule the ballroom! Paying extra!",tr:"Bu hikâyeyle gecenin kraliçesi olurum! Ekstra ödüyorum!",es:"¡Con esa historia seré la reina del baile! ¡Pago más!",de:"Mit dieser Geschichte bin ich Königin des Abends! Mehr Geld!"}],legendFailLines:[{ru:"Фи, дорогой мой! В высшем свете такие сплетни не проходят.",en:"Tsk, darling! High society sees right through cheap gossip.",tr:"Ayıp ama! Sosyete bu ucuz dedikodulara kanmaz.",es:"¡Por favor! En la alta sociedad nadie cree esos chismes.",de:"Aber bitte, mein Lieber! Solchen Klatsch durchschaue ich sofort."},{ru:"Милая сказка, но я лично знаю всех герцогов — это выдумка!",en:"Cute tale, yet I dine with those dukes — pure fiction!",tr:"Tatlı masal ama o dükleri şahsen tanırım — uydurma!",es:"Bonito cuento, pero conozco a esos duques — ¡es invento!",de:"Nette Fabel, doch ich kenne jene Herzöge persönlich!"},{ru:"Простите, но этот театр меня не впечатлил. Без надбавки.",en:"Pardon me, that theater falls flat. No extra coin.",tr:"Kusura bakmayın, bu tiyatro beni etkilemedi.",es:"Disculpe, ese teatro no me convence. Sin extra.",de:"Verzeihung, dieses Theater überzeugt mich nicht."}],refuseLines:[{ru:"Графиня знает цену своим алмазам. Предложение неизменно.",en:"A countess knows the worth of her gems. My offer stands.",tr:"Bir kontes parasının değerini bilir. Teklifim değişmez.",es:"Una condesa conoce el valor justo. Mantengo mi oferta.",de:"Eine Gräfin kennt den wahren Wert. Mein Gebot bleibt."},{ru:"Прошу не испытывать моё терпение! Выше ни монеты.",en:"Do not test my royal patience! Not a single coin more.",tr:"Sabrımı zorlamayın lütfen! Tek altın fazla vermem.",es:"¡No ponga a prueba mi paciencia! Ni una moneda más.",de:"Prüfen Sie meine Geduld nicht! Keinen Cent höher."},{ru:"Это уже дурной тон, мой друг! Принимайте текущую сумму.",en:"Now that is simply bad form, darling! Accept this sum.",tr:"Bu kadarı yakışık almıyor! Mevcut teklifi kabul edin.",es:"Eso ya es de mal gusto. Acepte mi cifra actual.",de:"Das gehört sich nicht, mein Freund! Nehmen Sie das Gebot."},{ru:"Лимит приличия исчерпан. Решайтесь немедленно.",en:"The height of politeness has been reached. Decide now.",tr:"Nezaket sınırına ulaştık. Hemen karar verin.",es:"Llegamos al límite de la cortesía. Decida ya.",de:"Die Grenze der Höflichkeit ist erreicht. Entscheiden Sie."}],leaveLines:[{ru:"Какой моветон! Шофёр, едем в Милан! Прощайте.",en:"How dreadfully rude! Driver, take me to Milan! Adieu.",tr:"Ne kabalık! Şoför, Milano’ya gidiyoruz! Hoşça kalın.",es:"¡Qué desfachatez! ¡Chófer, vamos a Milán! Adiós.",de:"Wie unmanierlich! Chauffeur, nach Mailand! Adieu."},{ru:"Увы, я ожидала более тонкого приёма. Всего хорошего!",en:"Alas, I expected far finer manners. Good day!",tr:"Daha zarif bir karşılama beklemiştim. İyi günler!",es:"Esperaba un trato más distinguido. ¡Que pase buen día!",de:"Ich hatte feinere Manieren erwartet. Guten Tag!"},{ru:"Моё время слишком дорого для подобных торгов. Прощайте!",en:"My evening is far too precious for this. Farewell!",tr:"Vaktim böyle pazarlıklar için fazla değerli. Elveda!",es:"Mi tiempo es demasiado valioso para esto. ¡Adiós!",de:"Meine Zeit ist zu kostbar für sowas. Auf Wiedersehen!"}]}];function De(o){const t=(s,r)=>r&&r.length>0?[...s,...r]:s;return[...o.map(s=>{const r=Be[s.id];return r?{...s,greetLines:t(s.greetLines,r.greetLines),favoriteGreetLines:t(s.favoriteGreetLines,r.favoriteGreetLines),rareGreetLines:t(s.rareGreetLines,r.rareGreetLines),restoredGreetLines:t(s.restoredGreetLines,r.restoredGreetLines),acceptLines:t(s.acceptLines,r.acceptLines),pushbackLines:t(s.pushbackLines,r.pushbackLines),legendSuccessLines:t(s.legendSuccessLines,r.legendSuccessLines),legendFailLines:t(s.legendFailLines,r.legendFailLines),refuseLines:t(s.refuseLines,r.refuseLines),leaveLines:t(s.leaveLines,r.leaveLines)}:s}),...Ae]}const Ge=[{id:"student",minLocationOrder:0,favoriteCollections:["gadgets","retro"],startOfferMult:.88,maxPatience:3,greedFactor:.3,name:{ru:"Макс",en:"Max",tr:"Mert",es:"Leo",de:"Max"},role:{ru:"Студент",en:"Student",tr:"Öğrenci",es:"Estudiante",de:"Student"},greetLines:[{ru:"Ого, мне такое для общаги в самый раз! Заберу со скидкой?",en:"Whoa, perfect for my dorm! Student discount?",tr:"Vay, yurt odam için süper! Öğrenci indirimi olur mu?",es:"¡Genial para mi cuarto! ¿Descuento de estudiante?",de:"Cool fürs Wohnheim! Gibt es Studentenrabatt?"},{ru:"Стипендия пришла только вчера — давай по‑братски!",en:"Just got my allowance — give me a fair deal!",tr:"Burs yeni yattı — güzellik yap!",es:"¡Acabo de cobrar la beca, hazme precio!",de:"BAföG kam gerade — mach einen fairen Preis!"},{ru:"Зашёл за кофе, а увидел твой прилавок. Почём отдашь?",en:"Walked out for coffee, ended up here. How much?",tr:"Kahve almaya çıktım, buraya düştüm. Ne kadar?",es:"Salí por un café y acabé aquí. ¿Cuánto pides?",de:"Wollte nur Kaffee holen und landete hier. Wie viel?"}],favoriteGreetLines:[{ru:"Стоп, это же прямо моя тема!! Соседи по комнате обзавидуются!",en:"Wait, that’s totally my jam!! My roommates will be so jealous!",tr:"Dur, bu tam benim tarzım!! Oda arkadaşlarım kıskanacak!",es:"¡Espera, esto es totalmente mi rollo! ¡Qué envidia en el piso!",de:"Warte, genau mein Ding!! Meine Mitbewohner werden staunen!"},{ru:"Я про такую штуку на форуме читал! Беру не глядя — только не задирай!",en:"I read about this on a forum! Gotta have it — go easy on me!",tr:"Bunu forumda okumuştum! Kesin almalıyım — insaflı ol!",es:"¡Leí sobre esto en un foro! Lo quiero ya, no te pases.",de:"Darüber habe ich im Forum gelesen! Muss ich haben!"}],rareGreetLines:[{ru:"Ничего себе раритет!! Если куплю — сдам на пятёрку даже без курсача!",en:"No way, a grail piece!! Worth skipping pizza all month!",tr:"Yok artık, efsane parça!! Bir ay makarna yemeye değer!",es:"¡Qué locura de pieza!! ¡Vale comer pasta todo el mes!",de:"Krass, was für ein Schatz!! Dafür esse ich einen Monat Nudeln!"},{ru:"У меня аж наушники съехали… Откуда у тебя такой легендарный лот?!",en:"My jaw just dropped… Where did you score a find like this?!",tr:"Ağzım açık kaldı… Böyle efsane bir şeyi nereden buldun?!",es:"¡Alucino! ¿De dónde has sacado semejante reliquia?!",de:"Mir bleibt die Spucke weg… Wo hast du das aufgetrieben?!"}],restoredGreetLines:[{ru:"Выглядит как новенькая из коробки! Ты её реально отполировал?",en:"Looks brand new out of the box! Did you polish this yourself?",tr:"Kutudan yeni çıkmış gibi parlıyor! Bunu sen mi parlattın?",es:"¡Parece recién sacado de la caja! ¿Lo has pulido tú?",de:"Sieht aus wie fabrikneu! Hast du das selbst poliert?"},{ru:"Ого, блестит так, что глазам приятно! За такую чистку готов доплатить.",en:"Whoa, that shine is spotless! Clean work deserves extra cash.",tr:"Vay, pırıl pırıl olmuş! Bu temizliğe ekstra verilir.",es:"¡Brilla muchísimo! Un trabajo así merece un extra.",de:"Wow, makelloser Glanz! Für die Arbeit zahle ich gern mehr."}],acceptLines:[{ru:"Убедил! Беру, пока никто не увидел!",en:"Deal! Taking it right now!",tr:"Anlaştık! Hemen alıyorum!",es:"¡Trato hecho! ¡Me lo llevo!",de:"Abgemacht! Nehme ich!"},{ru:"По рукам! Сразу фоткаю и кидаю в чат группы!",en:"Sold! Posting a pic to the group chat immediately!",tr:"Aldım gitti! Hemen gruba fotoğraf atıyorum!",es:"¡Hecho! ¡Voy a presumirlo en el grupo!",de:"Gekauft! Schicke direkt ein Foto in die Gruppe!"}],pushbackLines:[{ru:"Эй, я же не миллионер… Ну ладно, накину ещё!",en:"Hey, I’m not rich… Alright, a bit more!",tr:"Milyoner değilim ama biraz artırırım!",es:"No soy rico… ¡Vale, subo un poco!",de:"Ich bin nicht reich… Okay, etwas mehr!"},{ru:"Прощай, кофе на этой неделе… Ладно, добавлю сверху!",en:"Goodbye coffee budget this week… Fine, raising my offer!",tr:"Bu hafta kahveye veda… Tamam, biraz daha çıkıyorum!",es:"Adiós al café esta semana… ¡Bueno, subo un poco!",de:"Tschüss Kaffeegeld diese Woche… Na gut, ich erhöhe!"},{ru:"Ты жёстко торгуешься! Держи ещё чуток, но это почти потолок.",en:"You drive a hard bargain! Here’s a little extra.",tr:"Sıkı pazarlıkçısın! Biraz daha ekledim.",es:"¡Negocias duro! Toma un poco más.",de:"Du verhandelst hart! Hier ist noch ein Zuschlag."}],legendSuccessLines:[{ru:"Серьёзно?! Это реально принадлежало легенде?! Беру дороже!!",en:"Seriously?! That backstory is epic!! Raising my bid right now!",tr:"Ciddi misin?! Hikâyesi efsaneymiş!! Hemen artırıyorum!",es:"¿En serio?! ¡Qué historia tan épica! ¡Subo la oferta!",de:"Echt jetzt?! Was für eine Story!! Ich biete sofort mehr!"},{ru:"Вау, с такой историей эта вещь бесценна! Накидываю за легенду!",en:"Whoa, with lore like that it’s priceless! Adding extra!",tr:"Vay, bu hikâyeyle paha biçilmez! Ekstra veriyorum!",es:"¡Con esa historia vale oro! ¡Te pago más!",de:"Mit dieser Geschichte ist es unbezahlbar! Ich lege drauf!"}],legendFailLines:[{ru:"Ха, я сам так на экзаменах сочиняю! Не прокатило.",en:"Haha, I bluff like that in exams too! Nice try.",tr:"Haha, ben de sınavlarda böyle sallarım! Yemedim.",es:"Ja, yo también improviso así en exámenes. No cuela.",de:"Haha, so rede ich mich auch durch Prüfungen! Zieht nicht."},{ru:"Слишком красиво звучит, бро… Давай без сказок, по делу.",en:"Sounds way too good to be true, bro… Let’s stick to facts.",tr:"Fazla masal gibi geldi dostum… Gerçekçi olalım.",es:"Demasiado bonito para ser verdad… Seamos serios.",de:"Klingt zu schön, um wahr zu sein… Bleiben wir sachlich."}],refuseLines:[{ru:"Не, бюджет вообще по швам трещит! Выше не дам.",en:"No way, my budget is already stretched! Can’t go higher.",tr:"Olmaz, bütçem zaten sınırda! Daha fazla veremem.",es:"¡Qué va, no me da la cartera! No subo más.",de:"Geht nicht, mein Budget ist am Limit! Mehr zahle ich nicht."},{ru:"Карманы уже пустые, серьёзно! Бери, что предлагаю.",en:"My pockets are empty, seriously! Take my current offer.",tr:"Cebimde başka altın kalmadı! Bu teklifi kabul et.",es:"¡Tengo los bolsillos vacíos! Acepta mi oferta.",de:"Meine Taschen sind leer! Nimm das Angebot an."}],leaveLines:[{ru:"Дороговато… Пойду лучше лапши куплю.",en:"Too steep for me… I’ll just grab ramen.",tr:"Çok pahalı… Gidip makarna yiyeyim.",es:"Demasiado caro… Mejor compro fideos.",de:"Zu teuer… Ich hol mir lieber Nudeln."},{ru:"Не потяну, извини! Зайду после следующей стипендии.",en:"Can’t swing it, sorry! Catch you next month.",tr:"Bütçemi aşıyor, kusura bakma! Haftaya uğrarım.",es:"No me llega, perdón. ¡Vuelvo el mes que viene!",de:"Schaffe ich nicht, sorry! Bis zum nächsten Monat."}]},{id:"grandma",minLocationOrder:0,favoriteCollections:["antiques","art"],startOfferMult:.82,maxPatience:4,greedFactor:.45,name:{ru:"Баба Зоя",en:"Granny Rose",tr:"Zehra Teyze",es:"Abuela Rosa",de:"Oma Helga"},role:{ru:"Хитрая бабушка",en:"Cunning Grandma",tr:"Kurnaz Nine",es:"Abuela Astuta",de:"Schlaue Oma"},greetLines:[{ru:"Внучок, да этой штуке красная цена — пара монет! Ну так и быть…",en:"Sweetie, this old thing? I’ll take it off your hands cheap!",tr:"Evladım bu eski şeye çok isteme, ucuza alayım!",es:"Cariño, eso es viejísimo… ¡te doy unas monedas!",de:"Schätzchen, das alte Ding nehme ich dir günstig ab!"},{ru:"У меня в серванте точно такая же стояла в 75‑м!",en:"I had one just like this back in ’75!",tr:"75 yılında bende aynısından vardı!",es:"¡Tenía una igualita en el 75!",de:"Genau so eins hatte ich 1975 im Schrank!"},{ru:"Ох, пыль одна да царапины… Ну ладно, заберу из жалости!",en:"Oh my, just dusty clutter… Fine, I’ll take it out of kindness!",tr:"Ah canım, toz içinde kalmış… Neyse, hatırın için alayım!",es:"Ay, qué trasto viejo… Bueno, te lo compro por cariño.",de:"Ach herrje, alter Kram… Na gut, ich nehme es aus Mitleid!"}],favoriteGreetLines:[{ru:"Ой, батюшки, какая прелесть!! Только не подумай цену задирать!",en:"Oh heavens, what a charming piece!! Don’t you dare overcharge Granny!",tr:"Aman Allah’ım, ne zarif parça!! Sakın fiyatını şişirme!",es:"¡Ay cielos, qué preciosidad! ¡Ni se te ocurra cobrarme de más!",de:"Ach du meine Güte, wie reizend!! Wage es nicht, zu übertreiben!"},{ru:"Настоящая старинная работа — у меня глаз намётан! Отдавай бабушке!",en:"True classic craftsmanship — Granny knows her treasures!",tr:"Gerçek eski işçilik — ninenin gözünden kaçmaz!",es:"¡Auténtica artesanía clásica! ¡La abuela entiende de tesoros!",de:"Echte klassische Handwerkskunst — Oma erkennt Schätze sofort!"}],rareGreetLines:[{ru:"Матушки родные, аж очки запотели!! Где ты такое сокровище откопал?!",en:"Good gracious, my glasses just fogged up!! What a royal treasure!",tr:"Vay başıma, gözlüğüm buğulandı!! Ne müthiş hazine bu!",es:"¡Madre mía, se me empañan las gafas! ¡Menudo tesoro!",de:"Meine Güte, meine Brille beschlägt!! Was für ein Schatz!"},{ru:"Такое в Эрмитаже показывают, а не на прилавке! Придётся потрясти кубышку…",en:"That belongs in a palace, not a counter! Let me open my secret stash…",tr:"Bu saraylara layık! Gizli çıkınımı açmam gerekecek…",es:"¡Esto es de museo! Tendré que abrir mi hucha secreta…",de:"Das gehört in ein Schloss! Ich hole mal mein Erspartes…"}],restoredGreetLines:[{ru:"Чистенькая какая, ни пылинки! Сразу видно — золотые руки у тебя, внучок!",en:"Spotless, not a speck of dust! Golden hands you’ve got, dear!",tr:"Tertemiz olmuş, tek toz yok! Ellerin dert görmesin evladım!",es:"¡Ni una mota de polvo! ¡Tienes manos de oro, cariño!",de:"Blitzsauber, kein Staubkorn! Du hast goldene Hände, mein Kind!"},{ru:"Ого, ты даже клеймо отыскал! Ну, за подлинность бабушка не поскупится.",en:"Ooh, polished to perfection! Granny pays properly for fine care.",tr:"Vay, pırıl pırıl etmişsin! Nine emeğin hakkını verir.",es:"¡Pulido a la perfección! La abuela paga bien el buen trabajo.",de:"Glänzend restauriert! Oma weiß gute Arbeit zu schätzen."}],acceptLines:[{ru:"Ох, умеешь ты бабушку уговорить! Держи денежку!",en:"Oh, you charmer! Here’s my cash!",tr:"Dilini sevsinler! Al bakalım paranı!",es:"¡Qué labia tienes! ¡Toma el dinero!",de:"Du Charmeur! Hier ist das Geld!"},{ru:"Ну и молодец! Заверни в газетку, а я тебе пирожков потом принесу!",en:"Wonderful! Wrap it nicely — I’ll bring you pie next time!",tr:"Aferin sana! Güzelce sar, bir dahaki sefere börek getiririm!",es:"¡Estupendo! Envuélvelo bien, luego te traigo pastel.",de:"Wunderbar! Pack es gut ein — nächstes Mal gibt es Kuchen!"}],pushbackLines:[{ru:"Ишь какой хитрый! Ладно, достану из заначки…",en:"Clever little fox! Fine, I’ll dig deeper…",tr:"Seni kurnaz! Pekâlâ, biraz daha çıkarayım…",es:"¡Qué listo! Bueno, sacaré de mis ahorros…",de:"Schlaues Kerlchen! Na gut, ich lege drauf…"},{ru:"Ох, разоришь ты старушку! Но так уж и быть — добавлю!",en:"Oh, you’ll bankrupt poor Granny! Alright, a little extra!",tr:"Nineni batıracaksın! Pekâlâ, biraz daha ekledim!",es:"¡Vas a arruinar a la abuela! Toma un poco más.",de:"Du machst mich noch arm! Na gut, ich gebe etwas dazu!"},{ru:"Прямо как мой дед на ярмарке торговался… Ладно, подниму цену!",en:"Bargaining just like my late husband… Fine, raising my offer!",tr:"Tıpkı rahmetli deden gibi pazarlık ediyorsun… Tamam, artırdım!",es:"Regateas igual que mi marido… ¡Vale, subo el precio!",de:"Du feilschst wie mein seliger Mann… Na gut, ich biete mehr!"}],legendSuccessLines:[{ru:"Ах, какая трогательная история!! У меня аж слёзы — держи прибавку!",en:"Oh, what a touching tale!! You moved Granny — here’s extra!",tr:"Ah, ne dokunaklı hikâye!! Gözlerim doldu — al bakalım fazlasını!",es:"¡Ay, qué historia tan conmovedora! ¡Toma un extra!",de:"Ach, was für eine rührende Geschichte!! Hier ist ein Zuschlag!"},{ru:"Правда от самой графини?! Ох, соседки ахнут! Плачу больше!",en:"Truly from a countess?! The neighbors will gasp! Paying extra!",tr:"Gerçekten bir kontesten mi?! Komşular şaşıracak! Fazlasını veriyorum!",es:"¿De una condesa de verdad?! ¡Qué envidia las vecinas! ¡Pago más!",de:"Wirklich von einer Gräfin?! Die Nachbarn werden staunen! Mehr Geld!"}],legendFailLines:[{ru:"Внучок, я 70 лет живу — сказки сразу чую! Не хитри!",en:"Sweetie, I wasn’t born yesterday — I smell tall tales a mile away!",tr:"Evladım ben 70 yaşındayım, masalı hemen anlarım! Kandırma!",es:"Cariño, tengo demasiados años para creerme ese cuento.",de:"Schätzchen, ich bin nicht von gestern — Märchen rieche ich sofort!"},{ru:"Ой, да не сочиняй! Эту байку ещё на базаре рассказывали!",en:"Oh stop making things up! I heard that yarn at the bazaar!",tr:"Uydurma bakalım! Bu masalı pazarda da anlatıyorlardı!",es:"¡No te inventes cuentos! Esa historia ya me la sé.",de:"Ach, hör auf zu flunkern! Den Trick kenne ich vom Markt!"}],refuseLines:[{ru:"Не морочь бабушке голову! Ни монеты сверх этого!",en:"Don’t try your tricks on Granny! Not a coin more!",tr:"Nineyi kandıramazsın! Tek altın fazla vermem!",es:"¡A mí no me engañas! ¡Ni una moneda más!",de:"Mach Oma nichts vor! Keine Münze mehr!"},{ru:"Ой, нет, кошелёк закрыт на замок! Бери, пока добрая.",en:"Oh no, my purse is snapped shut! Take it while I’m smiling.",tr:"Yok artık, cüzdan kapandı! İyiyken kabul et.",es:"¡Mi monedero se cerró! Acepta mientras estoy de buenas.",de:"Nein, meine Börse bleibt zu! Nimm es, solange ich nett bin."}],leaveLines:[{ru:"Тьфу на твои цены! Пойду на блошиный рынок!",en:"Outrageous prices! I’m heading to the flea market!",tr:"Bu ne fiyat! Bit pazarına gidiyorum!",es:"¡Qué robo! ¡Me voy al mercadillo!",de:"Wucherpreise! Ich gehe auf den Flohmarkt!"},{ru:"Ишь, жадина какой! Ни монеты тебе не оставлю, прощай!",en:"What a greedy rascal! Not a single coin from me, goodbye!",tr:"Ne açgözlüsün! Sana tek altın bırakmam, hoşça kal!",es:"¡Qué avaricia! Ni una moneda te dejo, ¡adiós!",de:"So ein Geizhals! Von mir siehst du keine Münze, tschüss!"}]},{id:"blogger",minLocationOrder:0,favoriteCollections:["gadgets","luxury"],startOfferMult:.96,maxPatience:3,greedFactor:.35,name:{ru:"Кира Эфир",en:"Kira Live",tr:"Selin Vlog",es:"Lia Directo",de:"Mila Live"},role:{ru:"Блогер",en:"Influencer",tr:"Fenomen",es:"Bloguera",de:"Bloggerin"},greetLines:[{ru:"Ребят, вы посмотрите на эту находку!! Для распаковки беру срочно!",en:"Chat, look at this insane find!! Need it for tonight’s stream!",tr:"Arkadaşlar şuna bakın!! Akşamki yayın için hemen almalıyım!",es:"¡Chicos, mirad esta locura! ¡Lo necesito para mi directo!",de:"Leute, schaut euch diesen Fund an!! Brauche ich für meine Sendung!"},{ru:"Эстетика 10 из 10! Давай договоримся — отмечу твой магазин в сторис!",en:"Aesthetic is 10/10! Make a deal and I’ll shout out your shop!",tr:"Estetik 10 üzerinden 10! Anlaşalım, dükkânını hikâyede paylaşayım!",es:"¡Estética de 10! ¡Hazme buen precio y etiqueto tu tienda!",de:"Ästhetik 10 von 10! Mach mir einen Deal, ich erwähne deinen Laden!"},{ru:"Я в прямом эфире! Покажи цену — чат уже ставит лайки!",en:"We’re live right now! Name your price — chat is spamming hearts!",tr:"Canlı yayındayız! Fiyatı söyle, sohbet kalp yağdırıyor!",es:"¡Estamos en directo! Dime el precio, ¡el chat está ardiendo!",de:"Wir sind live! Nenn den Preis — der Chat rastet aus!"}],favoriteGreetLines:[{ru:"О боже, это же хайп сезона!! В кадре будет смотреться на миллион просмотров!",en:"OMG, total trendsetter piece!! Guaranteed million views on camera!",tr:"Aman Tanrım, sezonun trendi!! Kamerada milyon izlenir bu!",es:"¡Madre mía, tendencia total! ¡Un millón de visitas asegurado!",de:"OMG, der totale Trend!! Garantiert eine Million Aufrufe!"},{ru:"Подписчики буквально требуют, чтобы я это купила! Делаю топ-оффер!",en:"My followers are begging me to buy this! Dropping a top offer!",tr:"Takipçiler bunu almam için yalvarıyor! En iyi teklifim geliyor!",es:"¡Mis seguidores me ruegan que lo compre! ¡Ahí va ofertón!",de:"Meine Follower flehen mich an! Ich mache ein Top-Angebot!"}],rareGreetLines:[{ru:"СТОП КАДР!! Это легендарка?! Вы только посмотрите, чат взрывается!!",en:"FREEZE FRAME!! Is that a grail?! Chat is literally exploding!!",tr:"DURUN!! Bu efsanevi mi?! Sohbet resmen çıldırdı!!",es:"¡PAUSA!! ¿Es una reliquia mítica?! ¡El chat explota!!",de:"STOPP!! Ist das ein Schatz?! Der Chat dreht völlig durch!!"},{ru:"Всё, снимаем главный выпуск года! На такой экспонат донатов не жалко!",en:"That’s my video of the year! Worth every single donation!",tr:"Yılın videosu çıktı! Tüm bağışlara değer bu parça!",es:"¡Vídeo del año asegurado! ¡Pago lo que haga falta!",de:"Video des Jahres gerettet! Dafür ist mir nichts zu teuer!"}],restoredGreetLines:[{ru:"Какой глянец!! Даже фильтр на камеру не нужен — блестит идеально!",en:"That glossy finish!! Doesn’t even need a filter — camera-ready!",tr:"Ne parlaklık ama!! Filtreye bile gerek yok, kameraya hazır!",es:"¡Qué brillo!! Ni filtro necesita, ¡listo para la cámara!",de:"Dieser Glanz!! Braucht nicht mal einen Filter — perfekt!"},{ru:"Идеальная реставрация — в крупном плане будет чистый восторг!",en:"Flawless restoration — close-up shots are gonna look unreal!",tr:"Kusursuz restorasyon — yakın çekimler efsane olacak!",es:"¡Restauración impecable! En primer plano se verá increíble.",de:"Makellos restauriert — Nahaufnahmen werden umwerfend!"}],acceptLines:[{ru:"Ролик будет огонь! Перевожу прямо сейчас!",en:"Pure viral content! Sending payment now!",tr:"Efsane içerik olacak! Hemen ödüyorum!",es:"¡Esto se hace viral! ¡Te pago ya!",de:"Das wird ein Riesenhit! Ich überweise sofort!"},{ru:"Снято и куплено! Ставьте колокольчик, мы победили!",en:"Clipped and bought! Smash that like button, we won!",tr:"Aldık bile! Beğenmeyi unutmayın, kazandık!",es:"¡Comprado y grabado! ¡Dadle al like, ganamos!",de:"Gekauft und im Kasten! Lasst ein Like da!"}],pushbackLines:[{ru:"Ладно, подписчики оценят — поднимаю ставку!",en:"Fine, my followers will love it — raising my offer!",tr:"Tamam, takipçiler bayılacak — artırıyorum!",es:"¡Vale, por mis seguidores subo la oferta!",de:"Na gut, die Zuschauer lieben es — ich biete mehr!"},{ru:"Ох, чат кричит «бери»! Окей, накину из рекламного бюджета!",en:"Chat is yelling “buy it”! Fine, tapping my sponsor budget!",tr:"Sohbet “al” diye bağırıyor! Sponsor bütçesinden ekledim!",es:"¡El chat grita que lo compre! Subo del presupuesto.",de:"Der Chat schreit „kauf es“! Na gut, ich lege drauf!"},{ru:"Ты прямо мастер интриги! Хорошо, держи плюс двадцать сверху!",en:"You love the drama! Alright, bumping the offer up!",tr:"Gerilimi seviyorsun! Tamam, teklifi yükseltiyorum!",es:"¡Te encanta el suspense! Vale, subo la apuesta.",de:"Du liebst Drama! Okay, ich schraube das Gebot hoch!"}],legendSuccessLines:[{ru:"ЧТО?! Это секретная история для обложки видео!! Доплачиваю срочно!",en:"WAIT WHAT?! That’s my thumbnail story!! Paying extra right now!",tr:"NE?! Bu tam kapak hikâyesi!! Hemen ekstra ödüyorum!",es:"¡¿QUÉ?! ¡Esa historia va directa al titular! ¡Pago más!",de:"WAS?! Das ist die perfekte Titel-Story!! Ich zahle mehr!"},{ru:"Клип сохранён! С такой легендой ролик залетит в тренды — накидываю!",en:"Clipped that! With this lore we’re trending #1 — raising my bid!",tr:"Klip alındı! Bu efsaneyle trend #1 oluruz — artırıyorum!",es:"¡Con esa leyenda somos tendencia! ¡Subo el precio!",de:"Geklippt! Mit der Story landen wir in den Trends — Zuschlag!"}],legendFailLines:[{ru:"Чат уже загуглил — фейк! Не вешай лапшу в прямом эфире!",en:"Chat just fact-checked you — fake! Don’t bluff live on stream!",tr:"Sohbet hemen araştırdı — sahte! Yayında yutturamazsın!",es:"¡El chat ya lo buscó y es falso! ¡No mientas en directo!",de:"Der Chat hat gegoogelt — Fake! Kein Bluff im Livestream!"},{ru:"Красивый кликбейт, но я сама блогер — вижу монтаж за версту!",en:"Cute clickbait, but I’m an influencer — I spot hype a mile away!",tr:"Güzel tık tuzağı ama benim işim bu — yemem!",es:"Buen clickbait, pero yo vivo de esto — no cuela.",de:"Netter Clickbait, aber ich bin vom Fach — zieht nicht!"}],refuseLines:[{ru:"Зрители пишут, что слишком дорого! Оставляю старую цену.",en:"Chat says that’s way overpriced! Keeping my offer.",tr:"Sohbet çok pahalı diyor! Teklifim aynı kalıyor.",es:"¡Mis seguidores dicen que es muy caro! Mantengo mi oferta.",de:"Die Zuschauer sagen überteuert! Mein Gebot bleibt gleich."},{ru:"Сорри, за такую цену меня отменят! Выше не пойду.",en:"Sorry, I’d get roasted for paying more! Offer stays put.",tr:"Üzgünüm, daha fazlası olmaz! Teklifim sabit.",es:"Lo siento, no puedo subir más. Mi oferta sigue igual.",de:"Sorry, mehr zahle ich nicht! Das Gebot bleibt."}],leaveLines:[{ru:"Не, без спонсора слишком дорого. Всем пока!",en:"Nah, too pricy without a sponsor. Bye chat!",tr:"Sponsorsuz çok pahalı. Görüşürüz!",es:"Demasiado caro sin patrocinador. ¡Chao!",de:"Ohne Sponsor zu teuer. Tschüss Leute!"},{ru:"Закрываем стрим, здесь цены космос! Увидимся в другом выпуске!",en:"Ending stream, these prices are wild! See ya next episode!",tr:"Yayını kapatıyorum, fiyatlar uçmuş! Sonra görüşürüz!",es:"¡Corto directo, qué precios! ¡Nos vemos en otro vídeo!",de:"Stream aus, die Preise sind irre! Bis zur nächsten Folge!"}]},{id:"dj",minLocationOrder:0,favoriteCollections:["retro","gadgets"],startOfferMult:.94,maxPatience:4,greedFactor:.32,name:{ru:"Денис Ритм",en:"DJ Beat",tr:"DJ Ritim",es:"DJ Ritmo",de:"DJ Beat"},role:{ru:"Диджей",en:"Retro DJ",tr:"Retro DJ",es:"DJ Retro",de:"Retro-DJ"},greetLines:[{ru:"Йоу! Чувствую отличный вайб от этой вещицы — давай в ритме сделки!",en:"Yo! Feeling serious groove off this piece — let’s drop a deal!",tr:"Yo! Bu parçadan süper enerji aldım — ritmi yakalayalım!",es:"¡Ey! ¡Esta pieza tiene muy buen rollo! ¡Cerramos trato!",de:"Yo! Richtig guter Vibe an dem Teil — lass uns einen Deal droppen!"},{ru:"После ночного сета заскочил к тебе! Есть что‑нибудь стильное?",en:"Swung by right after my late set! Got something fresh?",tr:"Gece setinden çıkıp geldim! Havalı bir şey mi var?",es:"¡Vengo directo de mi sesión! ¿Qué tienes de bueno?",de:"Komme direkt vom Nacht-Set! Hast du was Stylisches?"},{ru:"Приятная находка! Поставлю в студии рядом с вертушками.",en:"Sweet find! It’ll look sick next to my turntables.",tr:"Tatlı parça! Pikaplarımın yanında harika durur.",es:"¡Buen hallazgo! Quedará brutal junto a mis platos.",de:"Starker Fund! Macht sich super neben meinen Turntables."}],favoriteGreetLines:[{ru:"О да, чистый аналоговый кайф!! Я такие штуки ищу по всем клубам!",en:"Oh yeah, pure analog magic!! I’ve been hunting one like this!",tr:"İşte bu, saf analog büyüsü!! Her yerde bunu arıyordum!",es:"¡Oh sí, pura magia retro!! ¡Llevo meses buscándolo!",de:"Oh ja, pure Analog-Magie!! Danach suche ich schon ewig!"},{ru:"Бит сразу ускорился!! Это 100% мой стиль — забираю в студию!",en:"My BPM just spiked!! 100% my vibe — taking it to the booth!",tr:"Ritim hemen hızlandı!! %100 benim tarzım, stüdyoya götürüyorum!",es:"¡Me subió el ritmo!! ¡100% mi estilo, va a mi cabina!",de:"Mein Puls geht hoch!! 100 % mein Stil — ab ins Studio damit!"}],rareGreetLines:[{ru:"УАУ!! Это же главный хит всей коллекции — хэдлайнер вечера!!",en:"WHOA!! Total headliner piece — pure platinum energy!!",tr:"VAY!! Gecenin yıldızı bu — platin seviye parça!!",es:"¡GUAU!! ¡El cabeza de cartel de tu tienda! ¡Nivel platino!!",de:"WHOA!! Absoluter Headliner — pures Platin-Level!!"},{ru:"Зал бы взорвался, если б я показал это со сцены! Готов платить щедро!",en:"The crowd would lose it if I held this on stage! Paying a fortune!",tr:"Bunu sahnede göstersem salon yıkılır! Cömert ödüyorum!",es:"¡El público enloquecería viendo esto! ¡Te pago de lujo!",de:"Die Menge würde ausrasten! Dafür zahle ich richtig gut!"}],restoredGreetLines:[{ru:"Звучит и блестит чисто, без единого скрипа! Респект за реставрацию!",en:"Crisp, clean, zero static! Big respect for the polish!",tr:"Tertemiz, tek çizik yok! Restorasyona büyük saygı!",es:"¡Limpio y brillante, cero ruido! ¡Mis respetos por el pulido!",de:"Glasklar poliert, kein Kratzer! Großer Respekt für die Arbeit!"},{ru:"Ремастер просто на уровне! Как будто снова 1984‑й — добавляю к ставке!",en:"Studio-grade remaster! Looks mint — boosting my offer!",tr:"Stüdyo kalitesinde yenileme! Teklifi yükseltiyorum!",es:"¡Remasterización de estudio! Subo la oferta por ese brillo.",de:"Studio-Remaster vom Feinsten! Dafür lege ich gern drauf!"}],acceptLines:[{ru:"Еее, чёткий ремикс! Спасибо за сделку, бро!",en:"Yeah, smooth mix! Pleasure doing business!",tr:"İşte süper miks! Harika anlaşmaydı!",es:"¡Buena mezcla! ¡Un placer hacer tratos!",de:"Yeah, sauberer Mix! Danke für den Deal!"},{ru:"Дроп засчитан! Погнал обмывать покупку на танцполе!",en:"Beat dropped! Taking this straight to the party!",tr:"Ritim tuttu! Bunu hemen kutlamaya götürüyorum!",es:"¡Trato cerrado! ¡Directo a celebrarlo a la pista!",de:"Deal gedroppt! Ab damit auf die Tanzfläche!"}],pushbackLines:[{ru:"Окей, качаешь цену вверх! Добавлю басов и купюр!",en:"Okay, turning the volume up! Adding extra bass and cash!",tr:"Tamam, sesi açıyorsun! Biraz daha nakit ekledim!",es:"¡Subiendo el volumen! Añado un poco más de pasta.",de:"Okay, du drehst auf! Ich packe noch was drauf!"},{ru:"Поймал твой ритм — держи сверху, но не перегружай микшер!",en:"Caught your groove — raising my bid, don’t clip the mix!",tr:"Ritmini yakaladım — artırıyorum ama fazla zorlama!",es:"¡Pillo tu ritmo! Subo la oferta, pero sin saturar.",de:"Verstanden — ich erhöhe, aber übersteuere nicht!"},{ru:"За классный лот не жалко! Ещё чуть‑чуть накину с гонорара!",en:"Worth it for a cool find! Dipping into my gig pay!",tr:"Güzel parça için değer! Sahne kazancımdan ekledim!",es:"¡Vale la pena! Saco un extra de mi bolo de anoche.",de:"Für das Teil lohnt es sich! Noch ein Extra aus meiner Gage!"}],legendSuccessLines:[{ru:"ДА ЛАДНО?! Это реально с легендарного концерта?! Забираю дороже!!",en:"NO WAY?! Backstage tour history?! Raising my bid immediately!!",tr:"YOK ARTIK?! Efsane konserden mi kalma?! Hemen artırıyorum!!",es:"¿EN SERIO?! ¿Historia de gira legendaria?! ¡Subo el precio ya!!",de:"ECHT?! Von einer legendären Tour?! Ich biete sofort mehr!!"},{ru:"Мурашки по коже, бро! Такая легенда стоит бонуса — накидываю!",en:"Chills, man! A legend like that deserves a bonus!",tr:"Tüylerim diken diken oldu! Bu efsaneye bonus şart!",es:"¡Piel de gallina! ¡Una leyenda así merece un bonus!",de:"Gänsehaut pur! So eine Story verdient einen Bonus!"}],legendFailLines:[{ru:"Ха, этот трек я уже слышал — явный фальстарт, приятель!",en:"Haha, I’ve heard that sample before — total bluff, pal!",tr:"Haha, bu melodiyi daha önce duydum — yemezler dostum!",es:"Ja, ese truco ya me lo conozco — ¡puro cuento!",de:"Haha, den Sample kenne ich schon — klarer Bluff!"},{ru:"Фальшивая нота! Давай без выдумок, по честному ритму.",en:"Off-key note! Drop the fiction and keep it real.",tr:"Detone oldu! Hikâyeyi bırak, gerçeğe dönelim.",es:"¡Nota falsa! Deja los cuentos y vamos al grano.",de:"Falscher Ton! Lass die Märchen und bleib ehrlich."}],refuseLines:[{ru:"Стоп‑кран! Микшер уже в красной зоне — выше не подниму!",en:"Hold up! Levels are peaking in the red — that’s my max!",tr:"Dur bakalım! Ses kırmızıya vurdu — daha fazla çıkamam!",es:"¡Frena! Ya estoy en zona roja — no subo más.",de:"Stopp! Der Pegel ist im roten Bereich — mehr geht nicht!"},{ru:"Не, так темп сбивается! Моя ставка прежняя.",en:"Nah, that kills the vibe! My offer stays right here.",tr:"Yok, ritim bozuldu! Teklifim aynı kalıyor.",es:"¡Eso corta el rollo! Mi oferta no se mueve.",de:"Nee, das killt den Vibe! Mein Gebot bleibt."}],leaveLines:[{ru:"Не совпали по частоте… Погнал я на саундчек, бывай!",en:"Wrong frequency… Gotta bounce to soundcheck, peace!",tr:"Frekans tutmadı… Ses provasına kaçıyorum, görüşürüz!",es:"No conectamos… Me voy a la prueba de sonido, ¡nos vemos!",de:"Falsche Frequenz… Ich muss zum Soundcheck, ciao!"},{ru:"Слишком жёсткий прайс, бро. Выключаю пластинку — пока!",en:"Too steep, bro. Pulling the needle — catch you later!",tr:"Fiyat çok sert dostum. İğneyi kaldırıyorum — hoşça kal!",es:"Demasiado caro. Levanto la aguja — ¡hasta otra!",de:"Zu heftiger Preis. Ich nehme die Nadel runter — tschüss!"}]},{id:"collector",minLocationOrder:0,favoriteCollections:["retro","antiques","art"],startOfferMult:1.04,maxPatience:3,greedFactor:.38,name:{ru:"Артур Грей",en:"Arthur Grey",tr:"Kemal Bey",es:"Arturo Vega",de:"Arthur Grau"},role:{ru:"Коллекционер",en:"Collector",tr:"Koleksiyoner",es:"Coleccionista",de:"Sammler"},greetLines:[{ru:"Изумительный экземпляр! Именно его не хватает в моей витрине.",en:"Exquisite specimen! The missing jewel of my cabinet.",tr:"Harika bir parça! Vitrinimdeki eksik mücevher.",es:"¡Pieza exquisita! La joya que falta en mi vitrina.",de:"Vorzügliches Stück! Es fehlt in meiner Vitrine."},{ru:"Позвольте взглянуть через монокль… Любопытная вещица!",en:"Allow me a closer look through my monocle… Quite intriguing!",tr:"Monoklümden bir bakayım… Oldukça ilgi çekici!",es:"Permítame mirarlo con mi monóculo… ¡Muy interesante!",de:"Gestatten Sie einen Blick durch mein Monokel… Faszinierend!"},{ru:"Добрый день! У вас сегодня весьма достойный лот на прилавке.",en:"Good day! A remarkably respectable lot on your counter today.",tr:"İyi günler! Tezgâhınızda bugün gayet değerli bir parça var.",es:"¡Buenas! Hoy tiene una pieza muy digna sobre el mostrador.",de:"Guten Tag! Ein äußerst ansehnliches Stück auf Ihrem Tresen."}],favoriteGreetLines:[{ru:"Ах, моя профильная эпоха!! Я собираю этот каталог уже двадцать лет!",en:"Ah, my specialty era!! I’ve curated this series for twenty years!",tr:"Ah, tam uzmanlık dönemim!! Yirmi yıldır bu seriyi topluyorum!",es:"¡Ah, mi época favorita! ¡Llevo veinte años coleccionándola!",de:"Ah, genau mein Sammelgebiet!! Seit zwanzig Jahren suche ich das!"},{ru:"Невероятная удача! Этот экспонат закроет пробел в моей главной коллекции.",en:"Splendid fortune! This fills the exact gap in my prized showcase.",tr:"Büyük şans! Baş köşemdeki o boşluğu tam dolduracak.",es:"¡Qué fortuna! Completa el hueco exacto de mi vitrina principal.",de:"Welch ein Glück! Das schließt die Lücke in meiner Sammlung."}],rareGreetLines:[{ru:"Господи помилуй, да это же музейный раритет!! У меня дрожит монокль!",en:"Good heavens, a true museum rarity!! My monocle is trembling!",tr:"Aman Yarabbi, gerçek bir müze nadidesi!! Monoklüm titriyor!",es:"¡Santo cielo, una rareza de museo! ¡Me tiembla el monóculo!",de:"Gütiger Himmel, eine echte Rarität!! Mein Monokel zittert!"},{ru:"Подобный экземпляр встречается раз в десятилетие! Предлагаю высший разряд.",en:"A piece like this surfaces once a decade! Offering my finest sum.",tr:"Böylesi on yılda bir çıkar! En seçkin teklifimi sunuyorum.",es:"¡Algo así aparece una vez por década! Le ofrezco lo mejor.",de:"So etwas taucht nur einmal im Jahrzehnt auf! Mein bestes Gebot."}],restoredGreetLines:[{ru:"Браво! Бережная реставрация сохранила всю патину и благородный блеск.",en:"Bravo! Careful restoration preserved every ounce of noble luster.",tr:"Bravo! Özenli restorasyon tüm asaletini korumuş.",es:"¡Bravo! Una restauración delicada que conserva todo su esplendor.",de:"Bravo! Die sorgfältige Restaurierung bewahrt den edlen Glanz."},{ru:"Безупречное состояние — каталожный класс «А»! Оценю по достоинству.",en:"Immaculate grade-A condition! I shall price it accordingly.",tr:"Kusursuz A sınıfı kondisyon! Hakkını fazlasıyla vereceğim.",es:"¡Estado impecable de catálogo! Lo pagaré como merece.",de:"Makelloser Sammlerzustand! Das honoriere ich gebührend."}],acceptLines:[{ru:"Великолепная сделка. Приятно иметь дело со знатоком!",en:"Splendid deal. A pleasure trading with an expert!",tr:"Muhteşem anlaşma. Bir uzmanla çalışmak zevkti!",es:"¡Trato espléndido! Un placer tratar con expertos.",de:"Hervorragender Handel. Ein Vergnügen!"},{ru:"Благодарю сердечно! Этот предмет займёт почётное место под стеклом.",en:"My warmest thanks! It shall rest in a place of honor.",tr:"Gönülden teşekkürler! Cam vitrinimin baş köşesinde olacak.",es:"¡Mil gracias! Ocupará un lugar de honor en mi vitrina.",de:"Herzlichen Dank! Es bekommt einen Ehrenplatz unter Glas."}],pushbackLines:[{ru:"Вы знаете истинную цену вещей… Хорошо, добавлю.",en:"You know true value… Very well, I’ll increase it.",tr:"Gerçek değerini biliyorsun… Pekâlâ, artırıyorum.",es:"Conoces su valor… Muy bien, ofrezco más.",de:"Sie kennen den wahren Wert… Nun gut, ich erhöhe."},{ru:"Тонкий аргумент, коллега. Позволю себе пересмотреть оценку вверх.",en:"A refined point, colleague. I shall revise my appraisal upward.",tr:"İnce bir nokta. Değerlememi yukarı çekiyorum.",es:"Buen argumento, colega. Reviso mi tasación al alza.",de:"Ein feines Argument. Ich korrigiere mein Gebot nach oben."},{ru:"Непростой вы переговорщик… Но ради витрины соглашусь на надбавку.",en:"A shrewd negotiator… Very well, for the cabinet I’ll add more.",tr:"Çetin bir pazarlıkçısınız… Vitrinim uğruna biraz daha ekliyorum.",es:"Negociador astuto… Bien, por mi colección subo un poco.",de:"Ein kluger Verhandler… Für meine Vitrine lege ich drauf."}],legendSuccessLines:[{ru:"Невероятный провенанс!! Как я мог забыть эту главу истории — доплачиваю!",en:"Astonishing provenance!! How could I forget that chapter — raising my bid!",tr:"İnanılmaz bir köken!! Bu tarihi nasıl unuttum — teklifi artırıyorum!",es:"¡Qué procedencia tan asombrosa!! ¡Subo la tasación de inmediato!",de:"Erstaunliche Provenienz!! Wie konnte ich das vergessen — ich biete mehr!"},{ru:"Провенанс подтверждает ценность втройне! Снимаю шляпу и добавляю сумму.",en:"Such lineage triples its prestige! Hats off — adding to my offer.",tr:"Bu soyağacı değerini üçe katlar! Şapka çıkarıp artırıyorum.",es:"¡Ese linaje multiplica su prestigio! Me quito el sombrero y pago más.",de:"Diese Herkunft adelt das Stück! Hut ab — ich erhöhe deutlich."}],legendFailLines:[{ru:"Помилуйте, я наизусть знаю все архивы — этой истории там нет!",en:"Forgive me, I know the archives by heart — no such tale exists!",tr:"Affedersiniz, arşivleri ezbere bilirim — böyle bir kayıt yok!",es:"Disculpe, conozco los archivos de memoria — ¡eso es inventado!",de:"Verzeihung, ich kenne die Archive auswendig — das stimmt nicht!"},{ru:"Увлекательная басня, но мой справочник утверждает обратное.",en:"A charming fable, yet my reference guide says otherwise.",tr:"Hoş bir masal ama rehber kitabım aksini söylüyor.",es:"Fábula encantadora, pero mi catálogo dice lo contrario.",de:"Ein nettes Märchen, doch mein Katalog sagt etwas anderes."}],refuseLines:[{ru:"Увольте, мой каталог оценивает это скромнее. Цена прежняя.",en:"Pardon me, my appraisal says otherwise. My offer stands.",tr:"Kusura bakma, kataloğum farklı diyor. Teklifim sabit.",es:"Lo siento, mi tasación no da más. Mantengo la oferta.",de:"Verzeihung, meine Schätzung liegt darunter. Das Gebot bleibt."},{ru:"Джентльмен не переплачивает сверх разума. Сумма неизменна.",en:"A gentleman never overpays beyond reason. My figure holds.",tr:"Bir beyefendi mantığın ötesinde ödemez. Rakam sabit.",es:"Un caballero no paga sin medida. Mantengo mi cifra.",de:"Ein Gentleman zahlt nicht blind drauf. Mein Gebot steht."}],leaveLines:[{ru:"Увы, даже коллекционер знает предел. До встречи.",en:"Alas, even a collector has limits. Good day.",tr:"Ne yazık ki bir koleksiyonerin de sınırı vardır.",es:"Incluso un coleccionista tiene límites. Adiós.",de:"Selbst ein Sammler hat Grenzen. Auf Wiedersehen."},{ru:"Придётся подождать следующего аукциона. Всего наилучшего.",en:"I shall await the next estate sale. Farewell.",tr:"Bir sonraki mezatı bekleyeceğim. Hoşça kalın.",es:"Esperaré a la próxima subasta. Que tenga buen día.",de:"Ich warte auf die nächste Auktion. Leben Sie wohl."}]},{id:"agent",minLocationOrder:0,favoriteCollections:["secret","gadgets"],startOfferMult:1.1,maxPatience:2,greedFactor:.44,name:{ru:"Агент Х",en:"Agent X",tr:"Ajan X",es:"Agente X",de:"Agent X"},role:{ru:"Тайный агент",en:"Secret Agent",tr:"Gizli Ajan",es:"Agente Secreto",de:"Geheimagent"},greetLines:[{ru:"Этот предмет не должен попасть в прессу. Предлагаю щедрую сумму.",en:"This item cannot reach the press. Here is a discreet offer.",tr:"Bu eşya basına sızmamalı. Gizli ve cömert bir teklif.",es:"Esto no debe llegar a la prensa. Oferta discreta.",de:"Das darf nicht an die Presse. Ein diskretes Angebot."},{ru:"Камеры выключены? Отлично. Выкупаю объект без лишних вопросов.",en:"Cameras off? Good. Acquiring the asset, no questions asked.",tr:"Kameralar kapalı mı? Güzel. Soru sormadan alıyorum.",es:"¿Cámaras apagadas? Bien. Compro el objeto sin preguntas.",de:"Kameras aus? Gut. Ich übernehme das Objekt diskret."},{ru:"Центр отследил посылку до твоего стола. Закроем вопрос тихо.",en:"HQ traced the parcel to your desk. Let’s settle this quietly.",tr:"Merkez paketi masana kadar izledi. Sessizce halledelim.",es:"La central rastreó el paquete hasta aquí. Cerremos en silencio.",de:"Die Zentrale hat das Paket bis hier verfolgt. Lösen wir es leise."}],favoriteGreetLines:[{ru:"Объект под грифом «Совершенно секретно»… Откуда он у тебя?! Плачу премиум.",en:"Classified clearance item… Where did you get this?! Paying top tier.",tr:"Çok gizli seviye nesne… Bunu nereden buldun?! En yüksek ücreti veriyorum.",es:"Material clasificado… ¿De dónde salió?! Pago tarifa especial.",de:"Streng geheimes Objekt… Woher hast du das?! Zahle Höchstpreis."},{ru:"Спецотдел искал это три года. Отдай мне — и получишь щедрый гонорар.",en:"Special Ops searched three years for this. Hand it over for top pay.",tr:"Özel birim bunu üç yıldır arıyordu. Ver, cömert ödeyeyim.",es:"Llevamos tres años buscándolo. Entrégalo por una suma generosa.",de:"Wir suchen das seit drei Jahren. Übergib es gegen Top-Honorar."}],rareGreetLines:[{ru:"Код красный!! Это артефакт уровня «Омега» — бюджет снят с лимитов!",en:"Code Red!! Omega-level artifact — HQ just lifted the budget cap!",tr:"Kırmızı kod!! Omega seviyesi eser — bütçe limiti kaldırıldı!",es:"¡Código Rojo!! Artefacto nivel Omega — ¡presupuesto ilimitado!",de:"Code Rot!! Omega-Artefakt — das Budgetlimit wurde aufgehoben!"},{ru:"Если об этом узнают конкуренты, начнётся буря. Выкупаю немедленно!",en:"If rivals learn of this, chaos follows. Acquiring immediately!",tr:"Rakipler duyarsa kıyamet kopar. Derhal satın alıyorum!",es:"Si los rivales se enteran, habrá problemas. ¡Lo compro ya!",de:"Wenn Rivalen davon erfahren, gibt es Ärger. Sofortiger Kauf!"}],restoredGreetLines:[{ru:"Ни единого отпечатка и идеальная чистка… Работаешь как профи.",en:"Zero fingerprints and spotless polish… You work like a pro.",tr:"Sıfır parmak izi, kusursuz temizlik… Profesyonel gibi çalışıyorsun.",es:"Sin huellas y pulido perfecto… Trabajas como un profesional.",de:"Keine Fingerabdrücke, makellos sauber… Profi-Arbeit."},{ru:"Скрытая маркировка очищена идеально. Центр добавит премию за аккуратность.",en:"Hidden markings preserved cleanly. HQ approves a precision bonus.",tr:"Gizli işaretler kusursuz korunmuş. Merkez prim onaylıyor.",es:"Marcas ocultas intactas. La central aprueba una prima extra.",de:"Versteckte Zeichen perfekt erhalten. Die Zentrale zahlt Bonus."}],acceptLines:[{ru:"Мы никогда не встречались. Чемодан с оплатой у тебя.",en:"We never met. The payment is already cleared.",tr:"Hiç tanışmadık. Ödeme hesabında.",es:"Nunca nos vimos. El pago está listo.",de:"Wir haben uns nie gesehen. Zahlung erfolgt."},{ru:"Объект изъят. Перевод прошёл через три офшора — всё чисто.",en:"Asset secured. Wire cleared cleanly — stay discreet.",tr:"Nesne güvende. Transfer temiz geçti — sessiz kal.",es:"Objeto asegurado. Transferencia limpia — guarda silencio.",de:"Objekt gesichert. Überweisung sauber durch — bleib diskret."}],pushbackLines:[{ru:"Опасная настойчивость… Запросил доп. бюджет у Центра.",en:"Bold move… HQ approved a slight increase.",tr:"Cesur hamle… Merkez küçük bir artış onayladı.",es:"Audaz… La central aprobó un aumento.",de:"Mutig… Die Zentrale genehmigt einen Zuschlag."},{ru:"Хладнокровный торг. Одобряю — добавляю из резервного фонда.",en:"Ice-cold nerve. Impressive — drawing from the black fund.",tr:"Soğukkanlı pazarlık. Etkileyici — yedek fondan ekledim.",es:"Nervios de acero. Saco un extra del fondo reservado.",de:"Eiskalte Nerven. Ich greife in den Geheimfonds."},{ru:"Умеешь давить… Ладно, шифрую перевод на более крупную сумму.",en:"You know leverage… Fine, encrypting a larger transfer.",tr:"Baskı yapmayı biliyorsun… Tamam, daha yüksek transfer onaylandı.",es:"Sabes presionar… Vale, autorizo una transferencia mayor.",de:"Du kennst deinen Hebel… Gut, höherer Betrag freigegeben."}],legendSuccessLines:[{ru:"Стой… Это совпадает с досье «Сектор‑7»! Срочно поднимаю оплату!",en:"Wait… That matches Dossier Sector-7! Raising clearance pay now!",tr:"Dur… Bu Sektör-7 dosyasıyla örtüşüyor! Ödemeyi hemen artırıyorum!",es:"Espera… ¡Coincide con el dossier Sector-7! ¡Subo el pago ya!",de:"Moment… Das passt zu Akte Sektor-7! Zahle sofort deutlich mehr!"},{ru:"Ценные разведданные! За эту деталь Центр доплатит сверху.",en:"Valuable intel! HQ will gladly pay extra for that lead.",tr:"Değerli istihbarat! Merkez bu detay için ekstra öder.",es:"¡Información valiosa! La central paga extra por ese dato.",de:"Wertvolle Info! Für diesen Hinweis legt die Zentrale drauf."}],legendFailLines:[{ru:"Дезинформация. Мой детектор лжи сработал с первой секунды.",en:"Disinformation. My lie detector flagged that immediately.",tr:"Dezenformasyon. Yalan dedektörüm anında öttü.",es:"Desinformación. Detecto un engaño al instante.",de:"Desinformation. Mein Lügendetektor schlägt sofort an."},{ru:"Не пытайся водить агента за нос — слабая легенда.",en:"Don’t try to play a field agent — weak cover story.",tr:"Bir ajanı kandırmaya çalışma — zayıf hikâye.",es:"No intentes engañar a un agente — coartada floja.",de:"Versuch keinen Agenten zu täuschen — schwache Tarnstory."}],refuseLines:[{ru:"Центр отклонил надбавку. Прежняя цена — окончательная.",en:"HQ denied the increase. The current offer is final.",tr:"Merkez artışı reddetti. Mevcut teklif son.",es:"La central rechazó la subida. La oferta no cambia.",de:"Die Zentrale lehnt ab. Das aktuelle Gebot bleibt."},{ru:"Лимит операции исчерпан. Бери предложенное, пока я здесь.",en:"Mission budget capped. Accept now while I’m still here.",tr:"Operasyon bütçesi doldu. Buradayken kabul et.",es:"Presupuesto al límite. Acepta mientras sigo aquí.",de:"Missionsbudget erschöpft. Nimm es an, solange ich da bin."}],leaveLines:[{ru:"Сделка скомпрометирована. Исчезаю.",en:"Deal compromised. Vanishing.",tr:"Anlaşma bozuldu. Kayboluyorum.",es:"Trato comprometido. Me retiro.",de:"Geschäft gefährdet. Ich verschwinde."},{ru:"Связь прервана. Этот разговор не состоялся.",en:"Comms cut. This meeting never happened.",tr:"Bağlantı kesildi. Bu görüşme hiç olmadı.",es:"Comunicación cortada. Esta reunión nunca existió.",de:"Kontakt abgebrochen. Dieses Treffen fand nie statt."}]},{id:"jeweler",minLocationOrder:1,favoriteCollections:["luxury","antiques"],startOfferMult:1.06,maxPatience:3,greedFactor:.4,name:{ru:"Мадам Софи",en:"Madam Sophie",tr:"Madam Sofi",es:"Madame Sofía",de:"Madame Sophie"},role:{ru:"Ювелир‑оценщик",en:"Gem Appraiser",tr:"Mücevher Uzmanı",es:"Joyera Tasadora",de:"Juwelierin"},greetLines:[{ru:"Бонжур! Позвольте проверить огранку и пробу через мою лупу…",en:"Bonjour! Let me inspect the cut and hallmark through my loupe…",tr:"Bonjour! Büyütecimle işçiliğine ve ayarına bir bakayım…",es:"¡Bonjour! Permítame revisar el tallado con mi lupa…",de:"Bonjour! Lassen Sie mich Schliff und Punze mit meiner Lupe prüfen…"},{ru:"В моей лавке ценят только изящество. Что вы приберегли сегодня?",en:"My boutique deals only in elegance. What have you uncovered?",tr:"Butiğimde sadece zarafet geçer. Bugün ne buldunuz?",es:"En mi boutique solo entra elegancia. ¿Qué ha descubierto hoy?",de:"In meiner Boutique zählt nur Eleganz. Was haben Sie entdeckt?"},{ru:"У вас тонкий вкус — вещь достойна бархатной подушечки.",en:"Fine taste — this piece deserves a velvet cushion.",tr:"Zarif bir seçim — kadife yastığa layık bir parça.",es:"Buen gusto — esta pieza merece un cojín de terciopelo.",de:"Feiner Geschmack — dieses Stück verdient ein Samtkissen."}],favoriteGreetLines:[{ru:"О, шарман!! Какая игра света — мой бутик заберёт это без раздумий!",en:"Oh, charmant!! Such brilliance — my boutique must have this!",tr:"Ah, muhteşem!! Bu ışıltı — butiğim bunu hemen almalı!",es:"¡Oh, qué maravilla!! ¡Ese brillo es para mi boutique!",de:"Oh, charmant!! Welch ein Funkeln — meine Boutique muss das haben!"},{ru:"Настоящий люкс не спутаешь ни с чем! Предлагаю достойную цену.",en:"True luxury is unmistakable! Allowing a generous appraisal.",tr:"Gerçek lüks hemen belli olur! Cömert bir değerleme sunuyorum.",es:"¡El verdadero lujo es inconfundible! Le ofrezco una suma digna.",de:"Echter Luxus ist unverkennbar! Ein großzügiges Gebot für Sie."}],rareGreetLines:[{ru:"Мон дьё!! Чистейшие караты и королевский уровень — вы сделали мой день!",en:"Mon Dieu!! Royal caliber brilliance — you’ve dazzled me!",tr:"Aman Tanrım!! Kraliyet kalitesinde ışıltı — gözlerim kamaştı!",es:"¡Mon Dieu!! ¡Calidad real! ¡Me ha dejado deslumbrada!",de:"Mon Dieu!! Königliches Kaliber — Sie haben mich verzaubert!"},{ru:"За таким шедевром в Женеве выстроилась бы очередь! Беру по высшей ставке!",en:"Geneva collectors would queue all week for this! Top bid!",tr:"Cenevre’de bunun için sıraya girerlerdi! En yüksek teklifim!",es:"¡En Ginebra harían cola por esto! ¡Mi puja más alta!",de:"In Genf stünde man Schlange dafür! Mein Höchstgebot!"}],restoredGreetLines:[{ru:"О, какая зеркальная полировка!! В лупу не видно ни царапинки!",en:"Oh, mirror-grade polish!! Not a hairline scratch under my loupe!",tr:"Ayna gibi parlatılmış!! Büyüteçle bile tek çizik görünmüyor!",es:"¡Pulido de espejo!! ¡Ni un rasguño bajo mi lupa!",de:"Spiegelglanz-Politur!! Unter meiner Lupe kein einziger Kratzer!"},{ru:"Чистота работы и подлинное клеймо — вы прирождённый ювелир!",en:"Crisp finish and pristine hallmark — you’ve got a jeweler’s touch!",tr:"Kusursuz işçilik ve damga — doğuştan kuyumcu gibisiniz!",es:"¡Acabado impecable y sello intacto! ¡Manos de joyero!",de:"Reine Arbeit und echte Punze — Sie haben das Händchen einer Juwelierin!"}],acceptLines:[{ru:"Мерси боку! Упакую в бархатный футляр лично.",en:"Merci beaucoup! I’ll place it in velvet myself.",tr:"Merci! Bunu bizzat kadife kutuya koyacağım.",es:"¡Merci! Lo guardaré en terciopelo personalmente.",de:"Merci beaucoup! Das bette ich persönlich auf Samt."},{ru:"Изысканная сделка! Заглядывайте, если найдёте ещё блеск!",en:"An exquisite transaction! Call me whenever more sparkle arrives!",tr:"Zarif bir anlaşma! Yeni ışıltılar gelince haber verin!",es:"¡Trato exquisito! Avíseme cuando llegue más brillo.",de:"Ein erlesener Handel! Melden Sie sich bei neuen Kostbarkeiten!"}],pushbackLines:[{ru:"Ах, вы умеете ценить блеск… Хорошо, подниму ставку!",en:"Ah, you know your luster… Very well, raising my offer!",tr:"Parıltının değerini biliyorsunuz… Pekâlâ, artırıyorum!",es:"Ah, conoce bien el valor… Muy bien, ¡subo la oferta!",de:"Sie kennen den Wert von Glanz… Nun gut, ich erhöhe!"},{ru:"Смело, но справедливо. Для такой вещицы добавлю сверху.",en:"Bold, yet fair. For a gem like this, I’ll add extra.",tr:"Cesur ama adil. Bu parça için biraz daha eklerim.",es:"Atrevido, pero justo. Por esta joya añado un extra.",de:"Mutig, aber fair. Für dieses Schmuckstück lege ich drauf."},{ru:"Тонкая торговля, браво! Иду вам навстречу.",en:"Delicate bargaining, bravo! Meeting you higher.",tr:"Zarif pazarlık, bravo! Sizin için yükseltiyorum.",es:"¡Regateo elegante, bravo! Subo un poco más.",de:"Elegantes Feilschen, bravo! Ich komme Ihnen entgegen."}],legendSuccessLines:[{ru:"Из частной шкатулки парижского дома?! Ах, беру дороже без споров!",en:"From a Parisian private vault?! Oh, paying extra without hesitation!",tr:"Parisli özel bir koleksiyondan mı?! Hiç düşünmeden artırıyorum!",es:"¿De una caja privada de París?! ¡Pago más sin dudarlo!",de:"Aus einer Pariser Privatschatulle?! Ich zahle sofort mehr!"},{ru:"Какой романтичный провенанс!! Мои клиентки влюбятся — повышаю цену!",en:"What romantic provenance!! My clients will adore it — raising bid!",tr:"Ne romantik bir geçmiş!! Müşterilerim bayılacak — artırıyorum!",es:"¡Qué historia tan romántica!! Mis clientas la adorarán — ¡subo!",de:"Welch romantische Herkunft!! Meine Kundinnen werden es lieben!"}],legendFailLines:[{ru:"Ох, не обманывайте ювелира — лупа видит всё, и фальшь тоже!",en:"Oh please, never bluff a gemologist — my loupe sees right through it!",tr:"Kuyumcuyu kandıramazsınız — büyütecim her şeyi görür!",es:"No engañe a una joyera — ¡mi lupa lo ve todo!",de:"Täuschen Sie keine Juwelierin — meine Lupe durchschaut alles!"},{ru:"Прелестная выдумка, но проба говорит совсем о другом.",en:"A lovely story, darling, yet the hallmark says otherwise.",tr:"Hoş bir hikâye tatlım ama damga başka şey söylüyor.",es:"Bonito cuento, pero el contraste dice lo contrario.",de:"Hübsche Geschichte, doch die Punze spricht eine andere Sprache."}],refuseLines:[{ru:"Пардон, но это уже выше цены бутика. Моё предложение прежнее.",en:"Pardon, that exceeds boutique pricing. My offer remains.",tr:"Pardon, bu butik fiyatını aşıyor. Teklifim değişmez.",es:"Pardon, supera el precio de boutique. Mantengo mi oferta.",de:"Pardon, das übersteigt den Boutiquepreis. Mein Gebot bleibt."},{ru:"Увы, ни каратом больше. Рекомендую принять сейчас.",en:"Alas, not a carat higher. I advise accepting now.",tr:"Maalesef bir karat bile fazla olmaz. Kabul etmenizi öneririm.",es:"Ni un quilate más. Le aconsejo aceptar ahora.",de:"Kein Karat mehr. Ich empfehle, jetzt anzunehmen."}],leaveLines:[{ru:"Оревуар! С такими ценами я лучше загляну в Париж.",en:"Au revoir! At those prices I’ll shop in Paris instead.",tr:"Au revoir! Bu fiyatlarla Paris’ten alışveriş yaparım.",es:"¡Au revoir! Con esos precios compro mejor en París.",de:"Au revoir! Bei diesen Preisen kaufe ich lieber in Paris."},{ru:"Увы, не сошлись во вкусах. Прощайте!",en:"Alas, our tastes don’t align. Farewell!",tr:"Ne yazık ki anlaşamadık. Hoşça kalın!",es:"No coincidimos en cifras. ¡Hasta pronto!",de:"Leider passen unsere Vorstellungen nicht. Auf Wiedersehen!"}]},{id:"businessman",minLocationOrder:2,favoriteCollections:["luxury","art"],startOfferMult:1.1,maxPatience:3,greedFactor:.38,name:{ru:"Виктор В.",en:"Victor V.",tr:"Hakan V.",es:"Víctor V.",de:"Viktor V."},role:{ru:"Магнат",en:"Tycoon",tr:"İş İnsanı",es:"Magnate",de:"Geschäftsmann"},greetLines:[{ru:"Время — деньги. Называй цену, плачу наличкой прямо здесь.",en:"Time is money. Solid cash right now, no drama.",tr:"Vakit nakittir. Hemen nakit öderim, uzatmayalım.",es:"El tiempo es oro. Pago en efectivo ahora mismo.",de:"Zeit ist Geld. Ich zahle sofort bar."},{ru:"У меня вертолёт через пять минут. Берём сделку быстро и чётко.",en:"My chopper leaves in five. Fast deal, clean cash.",tr:"Helikopterim beş dakikaya kalkıyor. Hızlı ve net anlaşalım.",es:"Mi helicóptero sale en cinco minutos. Trato rápido.",de:"Mein Helikopter hebt gleich ab. Schneller Deal, bares Geld."},{ru:"Солидная вещь для кабинета в небоскрёбе. Вот моё предложение.",en:"Solid centerpiece for my penthouse office. Here’s my offer.",tr:"Gökdelendeki ofisime yakışır. İşte teklifim.",es:"Buena pieza para mi despacho en el ático. Mi oferta.",de:"Passend für mein Penthouse-Büro. Hier ist mein Angebot."}],favoriteGreetLines:[{ru:"Статусная вещь! Партнёры сразу поймут, с кем имеют дело. Беру дорого.",en:"Pure status symbol! My partners will respect this. Paying high.",tr:"Tam statü sembolü! Ortaklarım bayılacak. Yüksek ödüyorum.",es:"¡Puro símbolo de estatus! Mis socios lo admirarán. Pago alto.",de:"Pures Statussymbol! Meine Partner werden staunen. Top-Gebot."},{ru:"Вот это уровень! Такие активы только растут в цене — даю сильный оффер.",en:"Now that’s executive class! Assets like this appreciate fast.",tr:"İşte kalite bu! Böyle varlıklar hep değerlenir — güçlü teklif.",es:"¡Eso es clase ejecutiva! Activos así siempre suben de valor.",de:"Das ist Spitzenklasse! Solche Werte steigen rasant — starkes Gebot."}],rareGreetLines:[{ru:"Трофей высшего эшелона!! Не торгуясь выкладываю чек — смотри цифры!",en:"Top-tier trophy asset!! Signing a fat check right now!",tr:"Üst düzey bir ganimet!! Hemen dolgun bir çek yazıyorum!",es:"¡Un trofeo de primera división! ¡Firmo un gran cheque ya!",de:"Eine Trophäe der Extraklasse!! Ich schreibe sofort einen Scheck!"},{ru:"Такую вещь не стыдно поставить в зале совета директоров. Беру по крупному!",en:"Boardroom-worthy masterpiece. Putting serious money on the table!",tr:"Yönetim kurulu salonuna yakışır. Masaya ciddi para koyuyorum!",es:"Digno de mi sala de juntas. ¡Pongo dinero serio sobre la mesa!",de:"Reif für den Vorstandssaal. Ich lege ordentlich Geld auf den Tisch!"}],restoredGreetLines:[{ru:"Презентабельный вид, идеальная полировка. Уважаю качество — доплачу.",en:"Executive presentation, flawless polish. I pay for quality.",tr:"Kusursuz sunum ve parlaklık. Kalitenin hakkını öderim.",es:"Presentación impecable. Respeto la calidad — pago extra.",de:"Erstklassig hergerichtet. Qualität bezahle ich gern extra."},{ru:"Никакого брака, всё доведено до блеска. Вот это сервис.",en:"Zero flaws, finished to perfection. Now that’s service.",tr:"Sıfır kusur, mükemmel işçilik. İşte hizmet budur.",es:"Cero defectos, brillo perfecto. Así da gusto hacer negocios.",de:"Makellos aufbereitet. So stelle ich mir Service vor."}],acceptLines:[{ru:"Чётко. Вот за это уважаю профессионалов.",en:"Sharp deal. I respect a true pro.",tr:"Net anlaşma. Profesyonellere saygı duyarım.",es:"Rápido y limpio. Así se hacen negocios.",de:"Sauberes Geschäft. Ich schätze Profis."},{ru:"Сделка закрыта. Секретарь заберёт коробку через минуту.",en:"Closed. My assistant will pick it up in a minute.",tr:"Anlaştık. Asistanım bir dakikaya teslim alır.",es:"Trato cerrado. Mi asistente pasará a recogerlo.",de:"Erledigt. Mein Assistent holt es gleich ab."}],pushbackLines:[{ru:"Жёстко торгуешься! Ладно, но это последний шаг.",en:"Tough negotiator! Fine, but don’t push your luck.",tr:"Sert pazarlıkçı! Tamam ama son teklifim.",es:"¡Negocias duro! Vale, pero no abuses.",de:"Harter Verhandler! Na gut, aber mein letztes Wort."},{ru:"Хватка акулы. Одобряю — поднимаю чек.",en:"Shark instincts. I like it — bumping the check.",tr:"Köpekbalığı içgüdüsü. Beğendim — çeki artırıyorum.",es:"Instinto de tiburón. Me gusta — subo el cheque.",de:"Haifisch-Instinkt. Gefällt mir — ich erhöhe den Scheck."},{ru:"Хорошо, убедил цифрами. Накидываю, но дальше без игр.",en:"Fair enough, you know margins. Adding more, no games.",tr:"Tamam, hesabı biliyorsun. Artırıyorum ama son.",es:"Sabes de márgenes. Subo un poco, sin más rodeos.",de:"Gut, du kennst deine Marge. Zuschlag, aber keine Spielchen."}],legendSuccessLines:[{ru:"Эту историю я расскажу на закрытом ужине инвесторов! Доплачиваю!",en:"I’ll tell that story at the billionaire gala! Paying extra!",tr:"Bu hikâyeyi yatırımcı yemeğinde anlatırım! Fazlasını ödüyorum!",es:"¡Contaré esa historia en la cena de inversores! ¡Pago más!",de:"Die Geschichte erzähle ich beim Investoren-Dinner! Zuschlag!"},{ru:"История продаёт дороже золота. Блестящий питч — повышаю ставку!",en:"Prestige sells better than gold. Brilliant pitch — raising bid!",tr:"Prestij altından değerlidir. Harika sunum — artırıyorum!",es:"El prestigio vale más que el oro. ¡Buen discurso, subo!",de:"Prestige verkauft sich besser als Gold. Starker Pitch — mehr Geld!"}],legendFailLines:[{ru:"Я таких презентаций по десять в день слушаю. Слабо.",en:"I hear ten pitches like that before lunch. Weak.",tr:"Günde on tane böyle sunum dinliyorum. Zayıf.",es:"Escucho diez discursos así al día. Muy flojo.",de:"Solche Pitches höre ich zehnmal am Tag. Schwach."},{ru:"Дешёвый маркетинг на меня не работает. Ближе к делу.",en:"Cheap marketing doesn’t work on me. Stick to business.",tr:"Ucuz pazarlama bana sökmez. İşe odaklan.",es:"El marketing barato no funciona conmigo. Al grano.",de:"Billiges Marketing zieht bei mir nicht. Zur Sache."}],refuseLines:[{ru:"Не перегибай. Моё предложение на столе — бери или уходи.",en:"Don’t push it. My offer is on the table — take it or leave it.",tr:"Abartma. Teklifim masada — ya kabul et ya bırak.",es:"No te pases. Mi oferta sigue igual, tómalo o déjalo.",de:"Übertreib nicht. Mein Gebot steht — nimm es oder lass es."},{ru:"Это потолок рынка. Переплачивать я не привык.",en:"That’s market ceiling. I never overpay.",tr:"Piyasa tavanı bu. Fazla ödemeye alışık değilim.",es:"Es el techo del mercado. No pago de más.",de:"Das ist die Obergrenze. Ich zahle niemals drauf."}],leaveLines:[{ru:"Не трать моё время. Сделка отменена.",en:"Don’t waste my time. Deal’s off.",tr:"Vaktimi harcama. Anlaşma iptal.",es:"No me hagas perder el tiempo. Se acabó.",de:"Verschwende nicht meine Zeit. Abgebrochen."},{ru:"У меня есть дела поважнее. Куплю у конкурентов.",en:"I have bigger deals waiting. Buying elsewhere.",tr:"Daha önemli işlerim var. Başkasından alırım.",es:"Tengo negocios más importantes. Compraré en otro sitio.",de:"Ich habe Wichtigeres zu tun. Ich kaufe woanders."}]},{id:"curator",minLocationOrder:3,favoriteCollections:["art","luxury","antiques"],startOfferMult:1.12,maxPatience:3,greedFactor:.36,name:{ru:"Лео Вальс",en:"Leo Waltz",tr:"Leo Vals",es:"Leo Vals",de:"Leo Walz"},role:{ru:"Арт‑куратор",en:"Art Curator",tr:"Sanat Küratörü",es:"Curador de Arte",de:"Kunstkurator"},greetLines:[{ru:"Ах, какая композиция! Моя галерея жаждет свежих шедевров.",en:"Ah, what composition! My gallery craves bold masterpieces.",tr:"Ah, ne kompozisyon! Galerim taze başyapıtlara aç.",es:"¡Ah, qué composición! Mi galería ansía nuevas obras maestras.",de:"Ah, welch eine Komposition! Meine Galerie sucht Meisterwerke."},{ru:"Приветствую, маэстро! Позвольте оценить ауру этого экспоната…",en:"Greetings, maestro! Let me feel the aura of this piece…",tr:"Selamlar maestro! Bu eserin aurasını hissedeyim…",es:"¡Saludos, maestro! Déjeme sentir el aura de esta obra…",de:"Grüße, Maestro! Lassen Sie mich die Aura dieses Werks spüren…"},{ru:"Свет падает идеально — этот лот рождён для главной выставки!",en:"The lighting hits just right — born for my autumn exhibition!",tr:"Işık tam vurmuş — sonbahar sergim için doğmuş bu parça!",es:"La luz cae perfecta — ¡nació para mi próxima exposición!",de:"Das Licht fällt perfekt — geschaffen für meine Ausstellung!"}],favoriteGreetLines:[{ru:"О, чистая поэзия форм!! Зал галереи уже освобождает центральный подиум!",en:"Oh, pure visual poetry!! Clearing the center pedestal right now!",tr:"Saf görsel şiir!! Galerinin baş kaidesini hemen boşaltıyorum!",es:"¡Pura poesía visual!! ¡Despejo el pedestal central ahora mismo!",de:"Oh, reine Poesie der Formen!! Ich räume das Hauptpodest frei!"},{ru:"Какой темперамент, какая линия!! Я обязан выкупить это для вечности!",en:"Such expression, such line!! I must acquire this for posterity!",tr:"Ne ifade, ne çizgi!! Bunu geleceğe taşımalıyım!",es:"¡Qué trazo, qué alma!! ¡Debo adquirirla para la posteridad!",de:"Welch Ausdruck, welche Linie!! Das muss für die Ewigkeit in die Galerie!"}],rareGreetLines:[{ru:"МАГНИФИК!! Это шедевр эпохи — критики заплачут от восторга!!",en:"MAGNIFIQUE!! A defining masterpiece — critics will weep with joy!!",tr:"MUHTEŞEM!! Çağın başyapıtı — eleştirmenler sevinçten ağlayacak!!",es:"¡MAGNÍFICO!! ¡Una obra cumbre! ¡Los críticos llorarán de emoción!!",de:"MAGNIFIQUE!! Ein Jahrhundertwerk — die Kritiker werden weinen!!"},{ru:"Я отменяю все торги — отдайте этот шедевр моей галерее за щедрую сумму!",en:"Cancel the other bids — grant this triumph to my gallery!",tr:"Tüm teklifleri iptal edin — bu zaferi galerime verin!",es:"¡Cancelen las demás pujas! ¡Esta joya debe estar en mi galería!",de:"Alle anderen Gebote stoppen — dieses Werk gehört in meine Galerie!"}],restoredGreetLines:[{ru:"Вы реставратор от бога! Ни один мазок и штрих не потерян — браво!",en:"A restorer of genius! Every delicate detail sings again — bravo!",tr:"Doğuştan restoratörsünüz! Her detay yeniden parlıyor — bravo!",es:"¡Restaurador genial! ¡Cada detalle vuelve a brillar — bravo!",de:"Ein genialer Restaurator! Jedes Detail leuchtet wieder — bravo!"},{ru:"Музейная сохранность, готово на обложку каталога! Поднимаю оценку.",en:"Catalog-cover condition! Worth an immediate curator’s bonus.",tr:"Katalog kapağına layık kondisyon! Küratör primi ekliyorum.",es:"¡Nivel portada de catálogo! Merece un extra de curador.",de:"Katalog-Titelbild-Qualität! Dafür gibt es einen Kurator-Bonus."}],acceptLines:[{ru:"Браво! Жду вас в первом ряду на открытии вернисажа!",en:"Bravo! Saving you a front-row seat at the vernissage!",tr:"Bravo! Sergi açılışında ön sıradan yeriniz hazır!",es:"¡Bravo! Le reservo primera fila en la inauguración.",de:"Bravo! Ich reserviere Ihnen die erste Reihe zur Vernissage!"},{ru:"Искусство торжествует! Сделка достойна аплодисментов!",en:"Art triumphs! A deal worthy of a standing ovation!",tr:"Sanat kazandı! Ayakta alkışlanacak bir anlaşma!",es:"¡Triunfa el arte! ¡Un trato digno de ovación!",de:"Die Kunst triumphiert! Ein Handel, der Applaus verdient!"}],pushbackLines:[{ru:"Ах, тонкий вкус требует жертв… Хорошо, расширяю фонд галереи!",en:"Ah, fine taste demands sacrifice… Expanding the gallery fund!",tr:"İnce zevk fedakârlık ister… Galeri fonunu genişletiyorum!",es:"El buen gusto exige sacrificios… ¡Amplío el fondo!",de:"Feiner Geschmack hat seinen Preis… Ich erweitere das Budget!"},{ru:"Вы торгуетесь как сам Дали! Блестяще — добавляю сумму!",en:"You bargain like Dalí himself! Brilliant — adding more!",tr:"Dalí gibi pazarlık ediyorsunuz! Harika — artırıyorum!",es:"¡Regatea como el propio Dalí! ¡Brillante, subo el precio!",de:"Sie feilschen wie Dalí persönlich! Brillant — ich erhöhe!"},{ru:"Ради прекрасного нельзя скупиться… Принимайте новую ставку!",en:"One must never skimp on beauty… Accept my higher offer!",tr:"Güzellikten kısılmaz… Yeni teklifimi kabul edin!",es:"No se escatima en belleza… ¡Acepte mi nueva oferta!",de:"An Schönheit darf man nicht sparen… Mein höheres Gebot!"}],legendSuccessLines:[{ru:"Драма, страсть, тайна!! Эта легенда сделает выставку бессмертной — плачу больше!",en:"Drama, passion, mystery!! That backstory makes the exhibit immortal!",tr:"Dram, tutku, gizem!! Bu hikâye sergiyi ölümsüz kılar — fazlasını veriyorum!",es:"¡Drama, pasión, misterio!! ¡Esa historia inmortaliza la obra — pago más!",de:"Drama, Leidenschaft, Geheimnis!! Diese Story macht die Schau unsterblich!"},{ru:"Гениальный контекст!! Я уже слышу вздохи публики — удваиваю восторг и цену!",en:"Genius context!! I can already hear the crowd gasp — raising my bid!",tr:"Dâhice bir bağlam!! Kalabalığın hayranlığını şimdiden duyuyorum!",es:"¡Contexto genial!! Ya oigo los suspiros del público — ¡subo!",de:"Genialer Kontext!! Ich höre das Staunen schon — ich zahle mehr!"}],legendFailLines:[{ru:"Фи, какой китч! Слишком театрально даже для моего вернисажа!",en:"Pah, pure kitsch! Too melodramatic even for my gallery!",tr:"Pöh, tam bir klişe! Benim sergim için bile fazla abartılı!",es:"¡Puro kitsch! Demasiado teatral incluso para mi galería.",de:"Pfui, purer Kitsch! Zu theatralisch selbst für meine Galerie!"},{ru:"Красивый этюд, но фальшь я слышу с первой ноты.",en:"A cute sketch, yet I spot insincerity at first glance.",tr:"Sevimli bir deneme ama yapaylığı ilk bakışta anlarım.",es:"Bonito boceto, pero noto la falsedad al instante.",de:"Nette Skizze, aber Unechtheit erkenne ich sofort."}],refuseLines:[{ru:"Увы, меценаты не подпишут чек выше. Предложение прежнее.",en:"Alas, my patrons won’t sign higher. The offer stands.",tr:"Maalesef hamilerim daha fazlasını onaylamaz. Teklifim sabit.",es:"Mis mecenas no firmarán más alto. Mantengo mi oferta.",de:"Meine Mäzene genehmigen nicht mehr. Das Gebot bleibt."},{ru:"Искусство бесценно, но бюджет выставки — конечен. Берите сейчас.",en:"Art is priceless, yet budgets are finite. Accept now.",tr:"Sanat paha biçilmez ama bütçe sınırlı. Şimdi kabul edin.",es:"El arte no tiene precio, pero el presupuesto sí.",de:"Kunst ist unbezahlbar, mein Budget leider nicht."}],leaveLines:[{ru:"Трагедия! Непонятый гений уходит в закат. Прощайте!",en:"Tragedy! A misunderstood curator departs. Adieu!",tr:"Trajedi! Anlaşılamayan küratör gidiyor. Elveda!",es:"¡Tragedia! Este curador incomprendido se retira. ¡Adieu!",de:"Tragödie! Ein verkannter Kurator zieht von dannen. Adieu!"},{ru:"У вас нет души романтика! Выставка обойдётся без этого лота.",en:"No romantic soul! My exhibition shall manage without it.",tr:"Romantik ruhunuz yok! Sergim bu parçasız da olur.",es:"¡Sin alma de artista! Mi exposición seguirá sin esta obra.",de:"Keine romantische Seele! Meine Schau kommt ohne aus."}]},{id:"professor",minLocationOrder:4,favoriteCollections:["secret","antiques","gadgets"],startOfferMult:1.18,maxPatience:3,greedFactor:.34,name:{ru:"Профессор Орлов",en:"Prof. Orlov",tr:"Prof. Orlov",es:"Prof. Orlov",de:"Prof. Orlow"},role:{ru:"Исследователь",en:"Artifact Scholar",tr:"Araştırmacı",es:"Investigador",de:"Forscher"},greetLines:[{ru:"Эврика!! Не двигайтесь — я должен изучить этот образец в лаборатории!",en:"Eureka!! Hold still — I must study this specimen in my lab!",tr:"Evreka!! Kıpırdama — bunu laboratuvarda incelemeliyim!",es:"¡Eureka!! ¡No te muevas, necesito analizar esto en mi laboratorio!",de:"Heureka!! Stillhalten — das muss sofort in mein Labor!"},{ru:"Любопытнейший артефакт! Мои очки так и сверкают от предвкушения!",en:"Fascinating artifact! My goggles are practically sparkling!",tr:"Müthiş bir eser! Gözlüklerim heyecandan parlıyor!",es:"¡Artefacto fascinante! ¡Mis gafas brillan de emoción!",de:"Faszinierendes Artefakt! Meine Schutzbrille funkelt vor Neugier!"},{ru:"Институт выделил грант на редкие находки — давайте договоримся!",en:"The Institute granted fresh research funds — let’s make a deal!",tr:"Enstitü nadir buluntular için fon ayırdı — anlaşalım!",es:"El Instituto aprobó fondos para hallazgos raros — ¡cerremos trato!",de:"Das Institut gab Forschungsgelder frei — machen wir einen Deal!"}],favoriteGreetLines:[{ru:"НЕВЕРОЯТНО!! Я писал диссертацию об этом феномене!! Покупаю немедленно!",en:"ASTONISHING!! I wrote a whole thesis on this phenomenon!! Buying now!",tr:"İNANILMAZ!! Bunun hakkında tez yazmıştım!! Derhal alıyorum!",es:"¡ASOMBROSO!! ¡Escribí mi tesis sobre este fenómeno!! ¡Lo compro ya!",de:"UNGLAUBLICH!! Darüber schrieb ich meine Dissertation!! Sofort gekauft!"},{ru:"Святые атомы!! Мои расчёты были верны — это подлинное чудо науки!",en:"Great Scott!! My equations were right — a true marvel of science!",tr:"Vay canına!! Hesaplarım doğru çıktı — gerçek bir bilim harikası!",es:"¡Santo cielo!! ¡Mis cálculos eran correctos — una maravilla!",de:"Heilige Atome!! Meine Berechnungen stimmten — ein Wunder!"}],rareGreetLines:[{ru:"НОБЕЛЕВСКАЯ ПРЕМИЯ У НАС В КАРМАНЕ!! Отдаю весь грант до последней монеты!!",en:"THE NOBEL PRIZE IS OURS!! Putting my entire research grant down!!",tr:"NOBEL ÖDÜLÜ CEBİMİZDE!! Tüm araştırma fonumu masaya koyuyorum!!",es:"¡EL PREMIO NOBEL ES NUESTRO!! ¡Pongo toda mi beca sobre la mesa!!",de:"DER NOBELPREIS IST UNSER!! Ich setze den ganzen Forschungsetat ein!!"},{ru:"Аномалия высшего порядка!! За всю экспедицию я не видел ничего подобного!",en:"A first-order anomaly!! Never seen anything like it in 40 expeditions!",tr:"Birinci sınıf bir anomali!! 40 keşifte böylesini görmedim!",es:"¡Anomalía de primer orden!! ¡Jamás vi algo así en mis expediciones!",de:"Eine Anomalie erster Güte!! Nie gesehen auf 40 Expeditionen!"}],restoredGreetLines:[{ru:"Очищено с хирургической точностью! Все микросхемы и руны читаются!",en:"Cleaned with surgical precision! Every rune and seam is legible!",tr:"Cerrahi hassasiyetle temizlenmiş! Her detay okunuyor!",es:"¡Limpiado con precisión quirúrgica! ¡Se lee cada marca!",de:"Chirurgisch genau gereinigt! Jede Gravur ist lesbar!"},{ru:"Никакого окисления — образец готов для спектрометра! Накину премию!",en:"Zero oxidation — straight to the spectrometer! Adding a bonus!",tr:"Sıfır oksitlenme — doğrudan incelemeye hazır! Prim ekliyorum!",es:"Cero oxidación — ¡listo para análisis! Añado un extra.",de:"Keine Oxidation — direkt fürs Spektrometer! Bonus obendrauf!"}],acceptLines:[{ru:"Фантастика! Упомяну ваш магазин в своей научной статье!",en:"Fantastic! I’ll cite your shop in my next paper!",tr:"Harika! Bir sonraki makalemde dükkânınıza teşekkür edeceğim!",es:"¡Fantástico! ¡Citaré tu tienda en mi próximo artículo!",de:"Fantastisch! Ich zitiere deinen Laden in meiner Publikation!"},{ru:"Наука благодарит вас! Скорее в лабораторию, пока энергия не угасла!",en:"Science thanks you! Off to the lab before the readings fade!",tr:"Bilim size minnettar! Ölçümler kaybolmadan laboratuvara!",es:"¡La ciencia te lo agradece! ¡Corro al laboratorio!",de:"Die Wissenschaft dankt! Schnell ins Labor damit!"}],pushbackLines:[{ru:"Хм, любопытная экономическая гипотеза… Ладно, увеличу грант!",en:"Hmm, intriguing economic hypothesis… Fine, expanding the grant!",tr:"Hmm, ilginç bir ekonomik hipotez… Tamam, fonu artırıyorum!",es:"Hmm, interesante hipótesis… ¡Bueno, amplío la subvención!",de:"Hmm, spannende Wirtschaftshypothese… Ich erhöhe den Etat!"},{ru:"Ради великого открытия денег не считают! Добавляю к ставке!",en:"One cannot skimp on discovery! Adding extra funds!",tr:"Büyük keşiflerde hesap yapılmaz! Ek fon koyuyorum!",es:"¡No se ahorra ante un descubrimiento! Subo el presupuesto.",de:"Für große Entdeckungen spart man nicht! Ich lege drauf!"},{ru:"Вы убедительны, коллега! Выписываю дополнительный ордер.",en:"Persuasive argument, colleague! Authorizing extra funds.",tr:"İkna edicisiniz meslektaşım! Ek ödenek çıkarıyorum.",es:"Muy convincente, colega. Autorizo un fondo adicional.",de:"Überzeugend, Kollege! Ich gebe zusätzliche Mittel frei."}],legendSuccessLines:[{ru:"БОЖЕ МОЙ!! Это недостающее звено моей теории!! Плачу максимум!!",en:"MY GOODNESS!! That’s the missing link in my theory!! Paying extra!!",tr:"AMAN ALLAH’IM!! Teorimdeki eksik halka bu!! Ekstra ödüyorum!!",es:"¡CIELOS!! ¡El eslabón perdido de mi teoría!! ¡Pago mucho más!!",de:"MEINE GÜTE!! Das fehlende Glied meiner Theorie!! Sofort mehr Geld!!"},{ru:"Записываю каждое слово!! С такими данными университет удвоит бюджет!",en:"Writing down every word!! With this clue, the university will cheer!",tr:"Her kelimeyi not alıyorum!! Bu ipucu paha biçilmez!",es:"¡Apunto cada palabra!! ¡Con ese dato subo la oferta ya!",de:"Ich notiere jedes Wort!! Mit diesem Hinweis zahle ich gern mehr!"}],legendFailLines:[{ru:"Антинаучно! Мои приборы показывают чистую фантазию, голубчик!",en:"Unscientific! My instruments detect pure fiction, my friend!",tr:"Bilim dışı! Cihazlarım saf hayal gücü tespit etti!",es:"¡Anticientífico! ¡Mis instrumentos detectan pura fantasía!",de:"Unwissenschaftlich! Meine Geräte messen reine Fantasie!"},{ru:"Хм, эта гипотеза не проходит проверку фактами! Не обманете.",en:"Hmm, that hypothesis fails peer review! Nice try.",tr:"Hmm, bu hipotez kontrolden geçemedi! İyi denemeydi.",es:"Esa hipótesis no supera la revisión. Buen intento.",de:"Diese Hypothese besteht keinen Faktencheck! Netter Versuch."}],refuseLines:[{ru:"Декан и так схватится за сердце! Выше этой суммы никак.",en:"The Dean will already faint! Impossible to go higher.",tr:"Dekan zaten kalpten gidecek! Bundan fazlası imkânsız.",es:"¡El decano ya se va a desmayar! No puedo subir más.",de:"Der Dekan kippt ohnehin um! Mehr geht wirklich nicht."},{ru:"Расчёты точны: мой лимит достигнут. Предложение в силе.",en:"My math is final: grant limit reached. Offer stands.",tr:"Hesap kesin: fon limitine ulaştım. Teklifim geçerli.",es:"Cálculo exacto: límite alcanzado. Mi oferta sigue en pie.",de:"Meine Rechnung steht: Etatgrenze erreicht. Gebot bleibt."}],leaveLines:[{ru:"Ох, несоизмеримые затраты! Вернусь к чертежам — до свидания!",en:"Oh dear, unsustainable costs! Back to the chalkboard — farewell!",tr:"Ah, bütçe dayanmaz! Tahtamın başına dönüyorum — hoşça kalın!",es:"¡Coste insostenible! Vuelvo a mis cálculos — ¡adiós!",de:"Untragbare Kosten! Zurück an die Tafel — auf Wiedersehen!"},{ru:"Эксперимент с торгом провален! Ухожу искать новый грант.",en:"Bargaining experiment failed! Off to apply for another grant.",tr:"Pazarlık deneyi başarısız! Yeni fon aramaya gidiyorum.",es:"¡Experimento fallido! Me voy a pedir otra beca.",de:"Verhandlungsexperiment gescheitert! Ich beantrage neue Mittel."}]}],W=De(Ge),e="#2B1B12";function ue(o,t="happy",i){const s=`cust-${o}-${t}`;let r="",a="",l="#FEF3C7",d="#FFFBEB";switch(o){case"student":{l="#BAE6FD",d="#E0F2FE";const n=Te(s,t);r=n.defs,a=n.art;break}case"grandma":{l="#FCE7F3",d="#FDF2F8";const n=He(s,t);r=n.defs,a=n.art;break}case"blogger":{l="#EDE9FE",d="#F5F3FF";const n=Pe(s,t);r=n.defs,a=n.art;break}case"collector":{l="#FEF3C7",d="#FFFBEB";const n=Ne(s,t);r=n.defs,a=n.art;break}case"businessman":{l="#DBEAFE",d="#EFF6FF";const n=Ie(s,t);r=n.defs,a=n.art;break}case"agent":{l="#A7F3D0",d="#ECFDF5";const n=Oe(s,t);r=n.defs,a=n.art;break}case"dj":{l="#99F6E4",d="#F0FDFA";const n=Qe(s,t);r=n.defs,a=n.art;break}case"jeweler":{l="#D1FAE5",d="#ECFDF5";const n=Ze(s,t);r=n.defs,a=n.art;break}case"curator":{l="#FFE4E6",d="#FFF1F2";const n=Re(s,t);r=n.defs,a=n.art;break}case"professor":{l="#E0E7FF",d="#EEF2FF";const n=Ke(s,t);r=n.defs,a=n.art;break}case"gamer":{l="#F5D0FE",d="#FDF4FF";const n=Ve(s,t);r=n.defs,a=n.art;break}case"mechanic":{l="#FED7AA",d="#FFF7ED";const n=We(s,t);r=n.defs,a=n.art;break}case"captain":{l="#BAE6FD",d="#F0F9FF";const n=je(s,t);r=n.defs,a=n.art;break}case"baroness":{l="#F3E8FF",d="#FAF5FF";const n=qe(s,t);r=n.defs,a=n.art;break}}const u=!!i?.transparent,m=u?"":`
      <rect width="180" height="180" fill="${l}"/>
      <circle cx="90" cy="96" r="68" fill="${d}"/>
    `;return`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="${u?"0 0 180 196":"0 0 180 180"}" overflow="visible">
      <defs>
        <clipPath id="${s}-frame"><rect x="-16" y="-12" width="212" height="${u?236:192}"/></clipPath>
        ${r}
      </defs>
      ${m}
      <g clip-path="url(#${s}-frame)" stroke-linejoin="round" stroke-linecap="round">
        ${a}
      </g>
    </svg>
  `}function E(o,t=152,i=32){return o==="angry"?`
      <g transform="translate(${t}, ${i}) rotate(8)">
        <circle cx="0" cy="0" r="13.5" fill="#FFFDF6" stroke="${e}" stroke-width="2.4"/>
        <path d="M-6.8,-2.8 Q-2,-2 -2.8,-6.8" fill="none" stroke="#E6224C" stroke-width="2.6"/>
        <path d="M2.8,-6.8 Q2,-2 6.8,-2.8" fill="none" stroke="#E6224C" stroke-width="2.6"/>
        <path d="M-6.8,2.8 Q-2,2 -2.8,6.8" fill="none" stroke="#E6224C" stroke-width="2.6"/>
        <path d="M2.8,6.8 Q2,2 6.8,2.8" fill="none" stroke="#E6224C" stroke-width="2.6"/>
      </g>
    `:""}function A(o,t,i){const{lx:s,rx:r,y:a,rxEye:l=6.2,ryEye:d=6.8,iris:u="#2B1B12",irisHi:m,lashes:h=!1,skin:k}=i,n=(c,p)=>{const M=`${o}-eye-${p?"r":"l"}`,B=p?1:-1,b=Math.min(l,d)*.78,w=t==="neutral"?1.5:0,C=t==="angry"?.9:.2,L=h?`<path d="M${c+B*(l-1.2)} ${a-2.6} Q${c+B*(l+3.6)} ${a-4.8} ${c+B*(l+5.2)} ${a-7.2}" fill="none" stroke="${e}" stroke-width="2.3"/>
         <path d="M${c+B*(l+.1)} ${a+.1} Q${c+B*(l+3.2)} ${a-1.1} ${c+B*(l+4.2)} ${a-2.6}" fill="none" stroke="${e}" stroke-width="1.8"/>`:"";let P=`
      <path d="M${c-l-.8} ${a-1.2} Q${c} ${a-d-2.2} ${c+l+.8} ${a-1.2}" fill="none" stroke="${e}" stroke-width="${h?"3":"2.7"}"/>
    `,N="";if(t==="neutral")N=`<rect x="${c-l-3}" y="${a-d-3}" width="${(l+3)*2}" height="${d+2}" fill="${k}"/>`,P=`<path d="M${c-l-1.2} ${a-1} Q${c} ${a-.1} ${c+l+1.2} ${a-1}" fill="none" stroke="${e}" stroke-width="2.6"/>`;else if(t==="angry"){const R=a-d*.55,v=a+.4,S=c-l-2,T=c+l+2,H=p?v:R,Q=p?R:v;N=`<polygon points="${S},${a-d-4} ${T},${a-d-4} ${T},${Q} ${S},${H}" fill="${k}"/>`,P=`<line x1="${S+.8}" y1="${H}" x2="${T-.8}" y2="${Q}" stroke="${e}" stroke-width="2.7"/>`}const K=m?`<path d="M${c+w-b*.55} ${a+C+b*.45} Q${c+w} ${a+C+b*.92} ${c+w+b*.55} ${a+C+b*.45}" fill="none" stroke="${m}" stroke-width="1.6" opacity="0.85"/>`:"";return`
      <defs>
        <clipPath id="${M}">
          <ellipse cx="${c}" cy="${a}" rx="${l}" ry="${d}"/>
        </clipPath>
      </defs>
      <!-- Soft warm eye white without heavy staring bottom ring -->
      <ellipse cx="${c}" cy="${a}" rx="${l}" ry="${d}" fill="#FFFDF6" stroke="rgba(43,27,18,0.22)" stroke-width="1.1"/>
      <g clip-path="url(#${M})">
        <!-- Rich glossy iris + pupil -->
        <circle cx="${c+w}" cy="${a+C}" r="${b}" fill="${u}"/>
        <circle cx="${c+w}" cy="${a+C}" r="${b*.52}" fill="#170E09"/>
        ${K}
        <!-- Dual crisp warm studio catchlights -->
        <circle cx="${c+w-b*.36}" cy="${a+C-b*.36}" r="1.95" fill="#FFFDF6"/>
        <circle cx="${c+w+b*.34}" cy="${a+C+b*.35}" r="0.95" fill="#FFFDF6" opacity="0.88"/>
        ${N}
      </g>
      ${P}
      ${L}
    `};return n(s,!1)+n(r,!0)}function Te(o,t){const i="#F6CBA6",s="#DDA67D",r="#5C3A23",a="#3E2514",l="#8E5F3E",d="#3B6FA6",u="#558AC2",m="#254C78",h="#EE5B3B",k="#FF8C6B",n="#2C3440",c=`
    <linearGradient id="${o}-denim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${u}"/>
      <stop offset="55%" stop-color="${d}"/>
      <stop offset="100%" stop-color="${m}"/>
    </linearGradient>
    <linearGradient id="${o}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#FCE0C6"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#E7B38B"/>
    </linearGradient>
  `;let p="",f="";t==="happy"?(p=`
      <path d="M62 71 Q71 67 80 70" fill="none" stroke="${a}" stroke-width="3.2"/>
      <path d="M100 70 Q109 67 118 71" fill="none" stroke="${a}" stroke-width="3.2"/>
    `,f=`<path d="M78 106 Q91 114 104 104" fill="none" stroke="${e}" stroke-width="2.7"/>`):t==="neutral"?(p=`
      <line x1="62" y1="72" x2="80" y2="72" stroke="${a}" stroke-width="3.2"/>
      <path d="M100 70 Q109 65 118 70" fill="none" stroke="${a}" stroke-width="3.2"/>
    `,f=`<path d="M80 108 Q90 106 101 107" fill="none" stroke="${e}" stroke-width="2.7"/>`):(p=`
      <path d="M62 68 L81 75" stroke="${a}" stroke-width="3.6"/>
      <path d="M118 68 L99 75" stroke="${a}" stroke-width="3.6"/>
    `,f=`<path d="M78 111 Q90 104 102 111" fill="none" stroke="${e}" stroke-width="2.9"/>`);const M=`
    <!-- Open Indigo Denim Overshirt / Collegiate Jacket (extended cleanly behind counter) -->
    <path d="M21 218 L23 184 C27 147 44 136 68 133 H112 C136 136 153 147 157 184 L159 218 Z" fill="url(#${o}-denim)" stroke="${e}" stroke-width="3.2"/>
    <path d="M128 136 C146 143 154 156 156 184 L158 218 H136 V184 C135 162 130 146 121 136 Z" fill="${m}" opacity="0.34"/>

    <!-- Warm Cream Graphic Tee Underneath -->
    <path d="M68 133 H112 L109 218 H71 Z" fill="#FFF8EB" stroke="${e}" stroke-width="2.5"/>
    <!-- Subtle retro varsity chest stripes on tee -->
    <rect x="72" y="168" width="36" height="6" fill="${h}" opacity="0.88"/>
    <rect x="72" y="177" width="36" height="3.5" fill="${d}" opacity="0.82"/>
    <path d="M71 133 H109 L109 218 H71 Z" fill="none" stroke="${e}" stroke-width="2.3"/>

    <!-- Denim Jacket Folded Collar & Open Front Edges -->
    <path d="M64 133 L73 134 L74 218 H61 L55 154 L62 146 L57 141 Z" fill="${u}" stroke="${e}" stroke-width="2.5"/>
    <path d="M116 133 L107 134 L106 218 H119 L125 154 L118 146 L123 141 Z" fill="${d}" stroke="${e}" stroke-width="2.5"/>
    <!-- Subtle denim breast pocket on viewer's right -->
    <path d="M122 162 H140 V176 C140 179 137 181 131 181 C125 181 122 179 122 176 Z" fill="${m}" opacity="0.35" stroke="${e}" stroke-width="1.9"/>
    <line x1="122" y1="167" x2="140" y2="167" stroke="${e}" stroke-width="1.7"/>

    <!-- Backpack Strap across Left Shoulder (classic student touch!) -->
    <path d="M40 140 L52 136 L47 218 H34 Z" fill="#334155" stroke="${e}" stroke-width="2.5"/>
    <rect x="37" y="166" width="13.5" height="7" rx="2" fill="#CBD5E1" stroke="${e}" stroke-width="1.8"/>

    <!-- Neck + under-chin shadow -->
    <rect x="78" y="114" width="24" height="23" rx="9" fill="${i}" stroke="${e}" stroke-width="2.8"/>
    <path d="M79 119 Q90 129 101 119 V127 Q90 132 79 127 Z" fill="${s}"/>

    <!-- Studio Headphones Resting Casually Around His Neck! -->
    <path d="M67 133 C67 151 113 151 113 133" fill="none" stroke="${e}" stroke-width="8.6"/>
    <path d="M67 133 C67 151 113 151 113 133" fill="none" stroke="${n}" stroke-width="4.2"/>
    <!-- Left resting earcup -->
    <g transform="translate(69, 146) rotate(24)">
      <rect x="-8" y="-10" width="16" height="20" rx="7" fill="${h}" stroke="${e}" stroke-width="2.6"/>
      <rect x="3" y="-8" width="6" height="16" rx="3" fill="${n}" stroke="${e}" stroke-width="2"/>
      <line x1="-3" y1="-5" x2="-3" y2="5" stroke="${k}" stroke-width="2.2"/>
    </g>
    <!-- Right resting earcup -->
    <g transform="translate(111, 146) rotate(-24)">
      <rect x="-8" y="-10" width="16" height="20" rx="7" fill="${h}" stroke="${e}" stroke-width="2.6"/>
      <rect x="-9" y="-8" width="6" height="16" rx="3" fill="${n}" stroke="${e}" stroke-width="2"/>
      <line x1="3" y1="-5" x2="3" y2="5" stroke="${k}" stroke-width="2.2"/>
    </g>

    <!-- Sculpted Ears -->
    <ellipse cx="53" cy="86" rx="6.8" ry="9.5" fill="${i}" stroke="${e}" stroke-width="2.7"/>
    <path d="M52 82 Q50 86 53 90" fill="none" stroke="${s}" stroke-width="1.7"/>
    <ellipse cx="127" cy="86" rx="6.8" ry="9.5" fill="${s}" stroke="${e}" stroke-width="2.7"/>
    <path d="M128 82 Q130 86 127 90" fill="none" stroke="#BE845E" stroke-width="1.7"/>

    <!-- Youthful Yet Mature Student Face (lean jawline, NO childish pink ovals!) -->
    <path d="M55 79 C55 53 69 44 90 44 C111 44 125 53 125 79 L123 99 C121 113 108 124 90 124 C72 124 59 113 57 99 Z" fill="url(#${o}-skin)" stroke="${e}" stroke-width="3.1"/>
    <!-- Right-side subtle cheek cel-shadow -->
    <path d="M122 70 L121 98 C119 111 108 120 96 122 C111 120 122 111 123 97 Z" fill="${s}" opacity="0.46"/>
    <!-- Soft bangs cast shadow on forehead -->
    <path d="M58 63 Q78 56 96 63 Q111 58 122 65 L121 55 Q90 46 59 55 Z" fill="${s}" opacity="0.34"/>

    <!-- Clean Pop-Craft Nose -->
    <path d="M90 83 L88 92 Q90 95 94 93" fill="none" stroke="#BD7E56" stroke-width="2.2"/>

    <!-- Calibrated Warm Eyes (same optical scale as Victor & Arthur!) -->
    ${A(o,t,{lx:72,rx:108,y:84,rxEye:5.6,ryEye:5.6,iris:"#4A3121",irisHi:"#7F563A",skin:i})}
    ${p}
    ${f}

    <!-- Volumetric Tousled Collegiate Hair (single cohesive organic silhouette!) -->
    <path d="M51 81 C46 53 54 29 77 25 C86 21 101 23 111 28 C126 35 134 50 130 80 L123 77 C122 64 116 58 109 62 C105 55 96 54 88 61 C81 52 70 54 64 64 C59 61 56 67 56 78 Z" fill="${r}" stroke="${e}" stroke-width="3.1"/>
    <!-- Glossy warm hair highlight & sideburns -->
    <path d="M61 44 C76 32 100 33 116 44" fill="none" stroke="${l}" stroke-width="4" opacity="0.78"/>
    <path d="M55 69 L57 82" stroke="${r}" stroke-width="3.8"/>
    <path d="M125 69 L123 82" stroke="${r}" stroke-width="3.8"/>

    ${E(t,152,32)}
  `;return{defs:c,art:M}}function He(o,t){const i="#FCE0C8",s="#E6B795",r="#E2E8F2",a="#BAC6DA",l="#E8438A",d="#BD2869",u="#F9A8D4",m="#F59E0B",h=`
    <linearGradient id="${o}-card" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F665A4"/>
      <stop offset="55%" stop-color="${l}"/>
      <stop offset="100%" stop-color="${d}"/>
    </linearGradient>
    <linearGradient id="${o}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#FFECD9"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#EFC5A5"/>
    </linearGradient>
  `;let k="",n="";t==="happy"?(k=`
      <path d="M62 71 Q71 66 80 70" fill="none" stroke="#8090A8" stroke-width="2.8"/>
      <path d="M100 70 Q109 66 118 71" fill="none" stroke="#8090A8" stroke-width="2.8"/>
    `,n=`<path d="M77 107 Q90 115 103 107" fill="none" stroke="${e}" stroke-width="2.7"/>`):t==="neutral"?(k=`
      <path d="M62 72 Q71 70 80 72" fill="none" stroke="#8090A8" stroke-width="2.8"/>
      <path d="M100 70 Q109 64 118 69" fill="none" stroke="#8090A8" stroke-width="2.8"/>
    `,n=`<path d="M80 109 Q90 107 100 109" fill="none" stroke="${e}" stroke-width="2.6"/>`):(k=`
      <path d="M62 68 L81 74" stroke="#708098" stroke-width="3.1"/>
      <path d="M118 68 L99 74" stroke="#708098" stroke-width="3.1"/>
    `,n=`<path d="M79 112 Q90 105 101 112" fill="none" stroke="${e}" stroke-width="2.8"/>`);const c=`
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
    <path d="M24 218 L26 184 C29 149 46 138 69 134 H111 C134 138 151 149 154 184 L156 218 Z" fill="url(#${o}-card)" stroke="${e}" stroke-width="3.2"/>
    <path d="M52 150 V218 M66 156 V218 M114 156 V218 M128 150 V218" stroke="${d}" stroke-width="1.9" opacity="0.32"/>
    <path d="M126 138 C143 145 151 157 153 184 L155 218 H134 V184 C133 163 128 147 120 138 Z" fill="${d}" opacity="0.32"/>
    <!-- Cardigan button placket -->
    <rect x="85" y="152" width="10" height="66" fill="${u}" stroke="${e}" stroke-width="2.1"/>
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
    <path d="M54 82 C54 56 69 47 90 47 C111 47 126 56 126 82 C128 105 114 124 90 124 C66 124 52 105 54 82 Z" fill="url(#${o}-skin)" stroke="${e}" stroke-width="3.1"/>
    <path d="M122 72 C126 91 119 114 96 122 C113 119 126 104 125 84 Z" fill="${s}" opacity="0.45"/>

    <!-- Soft cute nose -->
    <path d="M88 90 Q90 97 94 94" fill="none" stroke="#C68962" stroke-width="2.2"/>

    <!-- Warm expressive eyes, brows & mouth -->
    ${A(o,t,{lx:73,rx:107,y:85,rxEye:5.5,ryEye:5.8,iris:"#46332B",irisHi:"#7C5D50",skin:i})}
    ${k}
    ${n}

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
    <circle cx="73" cy="86" r="13.2" fill="none" stroke="${m}" stroke-width="2.3"/>
    <path d="M65 81 L71 75" stroke="#FFFFFF" stroke-width="2.5" opacity="0.82"/>

    <circle cx="107" cy="86" r="13.2" fill="rgba(224, 245, 255, 0.34)" stroke="${e}" stroke-width="4.4"/>
    <circle cx="107" cy="86" r="13.2" fill="none" stroke="${m}" stroke-width="2.3"/>
    <path d="M99 81 L105 75" stroke="#FFFFFF" stroke-width="2.5" opacity="0.82"/>

    <path d="M86 85 Q90 82 94 85" fill="none" stroke="${e}" stroke-width="4"/>
    <path d="M86 85 Q90 82 94 85" fill="none" stroke="${m}" stroke-width="2"/>
    <line x1="59.8" y1="84" x2="53" y2="83" stroke="${e}" stroke-width="2.5"/>
    <line x1="120.2" y1="84" x2="127" y2="83" stroke="${e}" stroke-width="2.5"/>

    ${E(t,152,32)}
  `;return{defs:h,art:c}}function Pe(o,t){const i="#FDE1CC",s="#E9B99B",r="#FF4D7D",a="#CC2458",l="#FF9BB7",d="#9B59F6",u="#7634D4",m="#FFE047",h=`
    <linearGradient id="${o}-hair" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0%" stop-color="#FF6B94"/>
      <stop offset="55%" stop-color="${r}"/>
      <stop offset="100%" stop-color="${a}"/>
    </linearGradient>
    <linearGradient id="${o}-jacket" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#B077FF"/>
      <stop offset="60%" stop-color="${d}"/>
      <stop offset="100%" stop-color="${u}"/>
    </linearGradient>
    <linearGradient id="${o}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#FFEEE0"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#F1C3A5"/>
    </linearGradient>
  `;let k="",n="";t==="happy"?(k=`
      <path d="M64 73 Q72 68 81 72" fill="none" stroke="${a}" stroke-width="2.6"/>
      <path d="M99 72 Q108 68 116 73" fill="none" stroke="${a}" stroke-width="2.6"/>
    `,n=`
      <path d="M79 104 Q90 115 101 104 Q90 107 79 104 Z" fill="#FF5C82" stroke="${e}" stroke-width="2.3"/>
      <path d="M82 105 Q90 108 98 105" fill="none" stroke="#FFFDF6" stroke-width="2.2"/>
    `):t==="neutral"?(k=`
      <path d="M64 74 L81 73" stroke="${a}" stroke-width="2.6"/>
      <path d="M99 72 Q108 66 116 71" fill="none" stroke="${a}" stroke-width="2.6"/>
    `,n='<path d="M82 107 Q90 105 99 108" fill="none" stroke="#D63B66" stroke-width="2.8"/>'):(k=`
      <path d="M64 70 L81 76" stroke="${a}" stroke-width="2.9"/>
      <path d="M116 70 L99 76" stroke="${a}" stroke-width="2.9"/>
    `,n=`
      <path d="M81 110 Q90 103 99 110" fill="none" stroke="${e}" stroke-width="2.6"/>
      <ellipse cx="70" cy="100" rx="5.5" ry="3.8" fill="#FF5C82" opacity="0.28"/>
      <ellipse cx="110" cy="100" rx="5.5" ry="3.8" fill="#FF5C82" opacity="0.28"/>
    `);const c=`
    <!-- Lush Back Hair (flowing layered bob behind shoulders!) -->
    <path d="M43 84 C40 46 61 36 90 36 C119 36 140 46 137 84 C139 114 146 136 132 146 C122 152 114 144 114 144 H66 C66 144 58 152 48 146 C34 136 41 114 43 84 Z" fill="${a}" stroke="${e}" stroke-width="3.1"/>

    <!-- Streetwear Lilac Bomber Jacket + White Tee (extended behind counter) -->
    <path d="M27 218 L29 184 C32 151 47 139 69 135 H111 C133 139 148 151 151 184 L153 218 Z" fill="url(#${o}-jacket)" stroke="${e}" stroke-width="3.2"/>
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
    <polygon points="90,144 92,148.5 97,149 93.3,152.2 94.3,157 90,154.5 85.7,157 86.7,152.2 83,149 88,148.5" fill="${m}" stroke="${e}" stroke-width="1.5"/>

    <!-- Subtle Ears -->
    <ellipse cx="55" cy="89" rx="6" ry="8.5" fill="${i}" stroke="${e}" stroke-width="2.6"/>
    <ellipse cx="125" cy="89" rx="6" ry="8.5" fill="${s}" stroke="${e}" stroke-width="2.6"/>

    <!-- Delicate Heart-Shaped Face -->
    <path d="M56 80 C56 56 70 46 90 46 C110 46 124 56 124 80 C124 102 108 122 90 123 C72 122 56 102 56 80 Z" fill="url(#${o}-skin)" stroke="${e}" stroke-width="3.1"/>
    <path d="M120 71 C123 89 116 111 95 121 C111 117 123 101 123 82 Z" fill="${s}" opacity="0.4"/>

    <!-- Cute rosy peach blush -->
    <ellipse cx="68" cy="96" rx="6.8" ry="3.5" fill="#FF6B94" opacity="0.36"/>
    <ellipse cx="112" cy="96" rx="6.8" ry="3.5" fill="#FF6B94" opacity="0.36"/>

    <!-- Dainty nose -->
    <path d="M89 90 Q87.5 94 91.5 95" fill="none" stroke="#C98A68" stroke-width="2"/>

    <!-- Expressive Eyes with Winged Lashes, Brows & Lips -->
    ${A(o,t,{lx:73,rx:107,y:85,rxEye:6.2,ryEye:6.8,iris:"#5B2B82",irisHi:"#C084FC",lashes:!0,skin:i})}
    ${k}
    ${n}

    <!-- Lush Pink-Coral Front Hair & Face-Framing Side Locks (gives brows airy headroom!) -->
    <path d="M47 92 C45 55 62 39 90 39 C118 39 135 55 133 92 C133 112 138 128 126 138 C122 124 123 103 121 77 C115 65 106 59 96 60 C93 55 86 56 80 63 C73 58 65 62 59 75 C57 103 58 124 54 138 C42 128 47 112 47 92 Z" fill="url(#${o}-hair)" stroke="${e}" stroke-width="3.1"/>
    <!-- Glossy Pop-Craft hair halo sheen -->
    <path d="M62 54 Q78 45 98 49" fill="none" stroke="${l}" stroke-width="4.4" opacity="0.88"/>
    <path d="M106 52 Q115 55 120 60" fill="none" stroke="${l}" stroke-width="3.2" opacity="0.72"/>
    <!-- Cute crossed gold hairpins on left temple -->
    <line x1="56" y1="63" x2="67" y2="67" stroke="${e}" stroke-width="4.2"/>
    <line x1="56" y1="63" x2="67" y2="67" stroke="${m}" stroke-width="2"/>
    <line x1="58" y1="69" x2="66" y2="60" stroke="${e}" stroke-width="4.2"/>
    <line x1="58" y1="69" x2="66" y2="60" stroke="${m}" stroke-width="2"/>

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

    ${E(t,152,32)}
  `;return{defs:h,art:c}}function Ne(o,t){const i="#F3C7A5",s="#DA9F76",r="#6E7F96",a="#4D5C70",l="#CBD5E1",d="#D68029",u="#AA5B12",m="#1D6B53",h="#BE1847",k="#F59E0B",n=`
    <linearGradient id="${o}-tweed" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E6953D"/>
      <stop offset="55%" stop-color="${d}"/>
      <stop offset="100%" stop-color="${u}"/>
    </linearGradient>
    <linearGradient id="${o}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#FADAC0"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#E6B28B"/>
    </linearGradient>
  `;let c="",p="";t==="happy"?(c=`
      <path d="M62 71 Q71 65 81 70" fill="none" stroke="${a}" stroke-width="3.6"/>
      <path d="M99 70 Q109 65 118 71" fill="none" stroke="${a}" stroke-width="3.6"/>
    `,p=`<path d="M80 109 Q90 116 100 109" fill="none" stroke="${e}" stroke-width="2.6"/>`):t==="neutral"?(c=`
      <line x1="62" y1="71" x2="81" y2="72" stroke="${a}" stroke-width="3.6"/>
      <path d="M99 69 Q109 62 119 69" fill="none" stroke="${a}" stroke-width="3.6"/>
    `,p=`<path d="M82 111 Q90 110 98 111" fill="none" stroke="${e}" stroke-width="2.6"/>`):(c=`
      <path d="M62 67 L81 75" stroke="${a}" stroke-width="3.8"/>
      <path d="M118 67 L99 75" stroke="${a}" stroke-width="3.8"/>
    `,p=`<path d="M81 114 Q90 108 99 114" fill="none" stroke="${e}" stroke-width="2.8"/>`);const f=`
    <!-- Tweed Blazer + Emerald Vest + Bow Tie (extended behind counter) -->
    <path d="M20 218 L22 184 C26 146 43 135 68 132 H112 C137 135 154 146 158 184 L160 218 Z" fill="url(#${o}-tweed)" stroke="${e}" stroke-width="3.2"/>
    <path d="M128 135 C146 142 154 155 157 184 L159 218 H136 V184 C135 162 130 146 121 135 Z" fill="${u}" opacity="0.32"/>

    <!-- Emerald Waistcoat inside V opening -->
    <polygon points="69,133 111,133 106,218 74,218" fill="${m}" stroke="${e}" stroke-width="2.5"/>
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
    <polygon points="90,142 75,135 75,149" fill="${h}" stroke="${e}" stroke-width="2.3"/>
    <polygon points="90,142 105,135 105,149" fill="${h}" stroke="${e}" stroke-width="2.3"/>
    <rect x="86.2" y="138" width="7.6" height="8" rx="2.8" fill="#E11D58" stroke="${e}" stroke-width="2.1"/>

    <!-- Ears -->
    <ellipse cx="52" cy="87" rx="7" ry="10" fill="${i}" stroke="${e}" stroke-width="2.8"/>
    <path d="M51 83 Q49 87 52 91" fill="none" stroke="${s}" stroke-width="1.8"/>
    <ellipse cx="128" cy="87" rx="7" ry="10" fill="${s}" stroke="${e}" stroke-width="2.8"/>
    <path d="M129 83 Q131 87 128 91" fill="none" stroke="#BE845E" stroke-width="1.8"/>

    <!-- Refined Oval Gentleman Face -->
    <path d="M54 81 C54 53 69 43 90 43 C111 43 126 53 126 81 C126 108 110 125 90 125 C70 125 54 108 54 81 Z" fill="url(#${o}-skin)" stroke="${e}" stroke-width="3.1"/>
    <path d="M122 68 C126 89 118 115 95 123 C112 120 125 104 125 82 Z" fill="${s}" opacity="0.45"/>

    <!-- Subtle nose with bridge contour -->
    <path d="M90 83 L88 92 Q90 95 94 93" fill="none" stroke="#BD7E56" stroke-width="2.3"/>

    <!-- Refined Warm Gentleman Eyes & Brows -->
    ${A(o,t,{lx:72,rx:108,y:83,rxEye:5.6,ryEye:5.8,iris:"#334155",irisHi:"#64748B",skin:i})}
    ${c}

    <!-- Mouth (cleanly below mustache) + subtle goatee tuft -->
    ${p}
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
    <path d="M119 92 C127 109 124 126 114 146" fill="none" stroke="${k}" stroke-width="2"/>
    <circle cx="108" cy="84" r="13.2" fill="rgba(186, 230, 253, 0.34)" stroke="${e}" stroke-width="4.4"/>
    <circle cx="108" cy="84" r="13.2" fill="none" stroke="${k}" stroke-width="2.3"/>
    <path d="M100 79 L106 73" stroke="#FFFFFF" stroke-width="2.5" opacity="0.85"/>
    <circle cx="120" cy="89" r="2.7" fill="${k}" stroke="${e}" stroke-width="1.6"/>

    ${E(t,152,32)}
  `;return{defs:n,art:f}}function Ie(o,t){const i="#F0BE96",s="#D3976B",r="#2D3748",a="#647692",l="#273449",d="#172030",u="#E6224C",m="#FF5E7E",h=`
    <linearGradient id="${o}-suit" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#384966"/>
      <stop offset="55%" stop-color="${l}"/>
      <stop offset="100%" stop-color="${d}"/>
    </linearGradient>
    <linearGradient id="${o}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#F7CFAF"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#E2AA80"/>
    </linearGradient>
  `;let k="",n="";t==="happy"?(k=`
      <path d="M61 68 L81 67" stroke="${r}" stroke-width="3.6"/>
      <path d="M99 67 Q109 63 119 68" fill="none" stroke="${r}" stroke-width="3.6"/>
    `,n=`<path d="M77 107 Q92 112 104 103" fill="none" stroke="${e}" stroke-width="2.8"/>`):t==="neutral"?(k=`
      <line x1="61" y1="69" x2="81" y2="69" stroke="${r}" stroke-width="3.6"/>
      <line x1="99" y1="67" x2="119" y2="69" stroke="${r}" stroke-width="3.6"/>
    `,n=`<line x1="78" y1="108" x2="102" y2="107" stroke="${e}" stroke-width="2.8"/>`):(k=`
      <path d="M61 66 L81 73" stroke="${r}" stroke-width="4"/>
      <path d="M119 66 L99 73" stroke="${r}" stroke-width="4"/>
    `,n=`<path d="M77 111 Q90 104 103 111" fill="none" stroke="${e}" stroke-width="3"/>`);const c=`
    <!-- Broad Tailored Charcoal-Navy Executive Suit (extended behind counter) -->
    <path d="M16 218 L18 184 C22 145 41 134 67 131 H113 C139 134 158 145 162 184 L164 218 Z" fill="url(#${o}-suit)" stroke="${e}" stroke-width="3.2"/>
    <path d="M130 134 C149 141 158 155 160 184 L162 218 H139 V184 C137 162 132 145 123 134 Z" fill="${d}" opacity="0.45"/>

    <!-- Crisp White Dress Shirt V -->
    <polygon points="71,131 109,131 99,218 81,218" fill="#FFFDF6" stroke="${e}" stroke-width="2.5"/>

    <!-- Crimson Silk Power Tie + Windsor Knot -->
    <polygon points="85,147 95,147 101,218 79,218" fill="${u}" stroke="${e}" stroke-width="2.3"/>
    <line x1="87" y1="154" x2="85.5" y2="206" stroke="${m}" stroke-width="2.2" opacity="0.72"/>
    <polygon points="83,138 97,138 94,148 86,148" fill="${u}" stroke="${e}" stroke-width="2.3"/>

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
    <path d="M54 78 C54 52 68 43 90 43 C112 43 126 52 126 78 L125 99 C124 113 111 124 90 124 C69 124 56 113 55 99 Z" fill="url(#${o}-skin)" stroke="${e}" stroke-width="3.2"/>
    <path d="M123 70 L122 98 C121 111 110 120 96 122 C111 121 124 112 125 97 Z" fill="${s}" opacity="0.5"/>
    <path d="M87 117 Q90 119 93 117" fill="none" stroke="${s}" stroke-width="2"/>

    <!-- Defined Nose -->
    <path d="M90 82 L88 93 Q91 96 95 94" fill="none" stroke="#BD8056" stroke-width="2.3"/>

    <!-- Confident Executive Eyes, Brows & Mouth -->
    ${A(o,t,{lx:72,rx:108,y:84,rxEye:5.7,ryEye:5.4,iris:"#1E293B",irisHi:"#475569",skin:i})}
    ${k}
    ${n}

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

    ${E(t,152,32)}
  `;return{defs:h,art:c}}function Oe(o,t){const i="#EAC09E",s="#C99771",r="#23343B",a="#324852",l="#131E24",d="#10B981",u="#6EE7B7",m=`
    <linearGradient id="${o}-coat" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${a}"/>
      <stop offset="55%" stop-color="${r}"/>
      <stop offset="100%" stop-color="${l}"/>
    </linearGradient>
    <linearGradient id="${o}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#F2CEB0"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#D9A882"/>
    </linearGradient>
    <linearGradient id="${o}-lens" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E3538"/>
      <stop offset="55%" stop-color="#0E1B20"/>
      <stop offset="100%" stop-color="#060D10"/>
    </linearGradient>
  `;let h="",k="";const n=t==="angry"?"#FF5E7E":u;t==="happy"?(h=`
      <path d="M62 71 L81 70" stroke="#1E293B" stroke-width="3.2"/>
      <path d="M99 70 Q109 66 118 70" fill="none" stroke="#1E293B" stroke-width="3.2"/>
    `,k=`<path d="M79 109 Q92 112 103 105" fill="none" stroke="${e}" stroke-width="2.7"/>`):t==="neutral"?(h=`
      <line x1="62" y1="72" x2="81" y2="72" stroke="#1E293B" stroke-width="3.2"/>
      <path d="M99 70 Q109 66 118 71" fill="none" stroke="#1E293B" stroke-width="3.2"/>
    `,k=`<line x1="80" y1="109" x2="100" y2="109" stroke="${e}" stroke-width="2.7"/>`):(h=`
      <path d="M62 67 L82 74" stroke="#1E293B" stroke-width="3.8"/>
      <path d="M118 67 L98 74" stroke="#1E293B" stroke-width="3.8"/>
    `,k=`<path d="M78 112 Q90 106 102 112" fill="none" stroke="${e}" stroke-width="2.9"/>`);const c=`
    <!-- Fedora Back Brim Shadow -->
    <ellipse cx="90" cy="56" rx="58" ry="12" fill="${l}" stroke="${e}" stroke-width="3"/>

    <!-- Popped Trench Coat Rear Collar -->
    <path d="M52 142 L61 114 L90 120 L119 114 L128 142 Z" fill="${l}" stroke="${e}" stroke-width="3"/>

    <!-- Trench Coat Shoulders & Body (extended cleanly behind counter) -->
    <path d="M17 218 L19 184 C23 145 42 135 68 132 H112 C138 135 157 145 161 184 L163 218 Z" fill="url(#${o}-coat)" stroke="${e}" stroke-width="3.2"/>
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
    <path d="M126 95 C132 101 124 106 130 111 C135 115 123 119 124 126" fill="none" stroke="${u}" stroke-width="1.8"/>

    <!-- Sculpted Ears + Earpiece Bud -->
    <ellipse cx="54" cy="87" rx="6.5" ry="9.5" fill="${i}" stroke="${e}" stroke-width="2.7"/>
    <ellipse cx="126" cy="87" rx="6.5" ry="9.5" fill="${s}" stroke="${e}" stroke-width="2.7"/>
    <circle cx="125" cy="89" r="3.4" fill="${d}" stroke="${e}" stroke-width="1.8"/>

    <!-- Lean Angular Spy Face -->
    <path d="M56 76 C56 54 70 46 90 46 C110 46 124 54 124 76 L122 100 C120 114 107 125 90 125 C73 125 60 114 58 100 Z" fill="url(#${o}-skin)" stroke="${e}" stroke-width="3.1"/>
    <path d="M57 59 Q90 66 123 59 L123 73 Q90 79 57 73 Z" fill="${s}" opacity="0.58"/>
    <path d="M121 72 L120 99 C118 112 108 121 95 123 C110 122 121 112 122 99 Z" fill="${s}" opacity="0.46"/>

    <!-- Short dark cropped hair visible beneath hat at temples -->
    <path d="M55 64 L59 80 L55 78 Z" fill="#1E293B"/>
    <path d="M125 64 L121 80 L125 78 Z" fill="#1E293B"/>

    <!-- Sharp Nose & Expressive Mouth -->
    <path d="M90 86 L88 95 Q91 98 95 96" fill="none" stroke="#B77E58" stroke-width="2.2"/>
    ${k}

    <!-- Sleek Angular Mirror Spy Sunglasses -->
    <path d="M56 77 H86 L84 91 C82 95 62 96 58 90 Z" fill="url(#${o}-lens)" stroke="${e}" stroke-width="3"/>
    <path d="M94 77 H124 L122 90 C118 96 98 95 96 91 Z" fill="url(#${o}-lens)" stroke="${e}" stroke-width="3"/>
    <line x1="86" y1="80" x2="94" y2="80" stroke="${e}" stroke-width="3.2"/>
    <line x1="56" y1="79" x2="52" y2="81" stroke="${e}" stroke-width="2.8"/>
    <line x1="124" y1="79" x2="128" y2="81" stroke="${e}" stroke-width="2.8"/>
    <path d="M62 88 L71 80 M70 89 L76 83" stroke="${n}" stroke-width="2.6" opacity="0.9"/>
    <path d="M100 88 L109 80 M108 89 L114 83" stroke="${n}" stroke-width="2.6" opacity="0.9"/>

    <!-- Expressive Brows cleanly above sunglasses -->
    ${h}

    <!-- Sleek Dark Spy Fedora Crown & Vivid Emerald Hatband -->
    <path d="M52 54 C54 30 67 19 82 21 C87 22 90 25 90 25 C90 25 93 22 98 21 C113 19 126 30 128 54 Z" fill="${r}" stroke="${e}" stroke-width="3.1"/>
    <path d="M62 39 C64 29 73 25 81 26" fill="none" stroke="${a}" stroke-width="3.6" opacity="0.85"/>
    <!-- Signature Emerald Hatband clearly visible above brim -->
    <path d="M52.5 44 Q90 50 127.5 44 L128 52 Q90 58 52 52 Z" fill="${d}" stroke="${e}" stroke-width="2.4"/>
    <path d="M62 47.5 Q76 50.5 89 50.5" fill="none" stroke="${u}" stroke-width="2.1" opacity="0.85"/>
    <!-- Swept Front Brim -->
    <path d="M33 56 C55 64 125 64 147 56 C133 49 47 49 33 56 Z" fill="${a}" stroke="${e}" stroke-width="3"/>
    <path d="M44 56 Q90 62 136 56" fill="none" stroke="${l}" stroke-width="2.2" opacity="0.55"/>

    ${E(t,155,28)}
  `;return{defs:m,art:c}}function Qe(o,t){const i="#E8B388",s="#CA8E61",r="#1E1A24",a="#0EA5B7",l="#38D4E6",d="#0A7484",u="#F43F5E",m="#FF7A91",h="#23283A",k="#3E4663",n="#FACC15",c=`
    <linearGradient id="${o}-jacket" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${l}"/>
      <stop offset="55%" stop-color="${a}"/>
      <stop offset="100%" stop-color="${d}"/>
    </linearGradient>
    <linearGradient id="${o}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#F6CAA4"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#D79C6E"/>
    </linearGradient>
    <linearGradient id="${o}-shades" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="60%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
  `;let p="",f="";t==="happy"?(p=`
      <path d="M62 72 Q71 67 80 71" fill="none" stroke="${r}" stroke-width="3.4"/>
      <path d="M100 71 Q109 67 118 72" fill="none" stroke="${r}" stroke-width="3.4"/>
    `,f=`<path d="M77 106 Q91 115 105 104" fill="none" stroke="${e}" stroke-width="2.8"/>`):t==="neutral"?(p=`
      <line x1="62" y1="73" x2="80" y2="73" stroke="${r}" stroke-width="3.4"/>
      <path d="M100 71 Q109 65 118 70" fill="none" stroke="${r}" stroke-width="3.4"/>
    `,f=`<path d="M80 108 Q91 107 102 105" fill="none" stroke="${e}" stroke-width="2.7"/>`):(p=`
      <path d="M62 69 L81 76" stroke="${r}" stroke-width="3.7"/>
      <path d="M118 69 L99 76" stroke="${r}" stroke-width="3.7"/>
    `,f=`<path d="M79 112 Q90 104 101 112" fill="none" stroke="${e}" stroke-width="2.9"/>`);const M=`
    <!-- Retro 90s Colorblock Windbreaker Jacket (extended down to y=218) -->
    <path d="M20 218 L22 184 C26 146 43 135 67 132 H113 C137 135 154 146 158 184 L160 218 Z" fill="url(#${o}-jacket)" stroke="${e}" stroke-width="3.2"/>
    <path d="M128 135 C146 142 154 155 157 184 L159 218 H136 V184 C135 162 130 146 121 135 Z" fill="${d}" opacity="0.34"/>
    <!-- Bold Coral & Gold Retro Chevron V-Stripes on Jacket -->
    <polygon points="34,158 90,183 146,158 148,174 90,199 32,174" fill="${u}" stroke="${e}" stroke-width="2.4"/>
    <polygon points="33,174 90,199 147,174 148,184 90,209 32,184" fill="${n}" stroke="${e}" stroke-width="2.2"/>
    <!-- Dark High-Zip Street Collar + Central Zipper -->
    <path d="M64 131 L90 156 L116 131 L110 124 H70 Z" fill="${h}" stroke="${e}" stroke-width="2.6"/>
    <line x1="90" y1="156" x2="90" y2="218" stroke="${e}" stroke-width="2.6"/>
    <!-- Chunky Gold DJ Chain Necklace + Cassette/Vinyl Charm -->
    <path d="M69 134 C72 162 108 162 111 134" fill="none" stroke="${e}" stroke-width="6.5"/>
    <path d="M69 134 C72 162 108 162 111 134" fill="none" stroke="${n}" stroke-width="3.2"/>
    <circle cx="90" cy="158" r="5" fill="${n}" stroke="${e}" stroke-width="2"/>
    <circle cx="90" cy="158" r="1.8" fill="${u}"/>

    <!-- Neck + under-chin shadow -->
    <rect x="78" y="114" width="24" height="23" rx="9" fill="${i}" stroke="${e}" stroke-width="2.8"/>
    <path d="M79 119 Q90 129 101 119 V127 Q90 132 79 127 Z" fill="${s}"/>

    <!-- Sculpted Ears + Gold Hoop Earring on Left Ear -->
    <ellipse cx="53" cy="87" rx="6.8" ry="9.5" fill="${i}" stroke="${e}" stroke-width="2.7"/>
    <path d="M52 83 Q50 87 53 91" fill="none" stroke="${s}" stroke-width="1.7"/>
    <circle cx="51" cy="96" r="4.5" fill="none" stroke="${e}" stroke-width="3.8"/>
    <circle cx="51" cy="96" r="4.5" fill="none" stroke="${n}" stroke-width="1.8"/>
    <ellipse cx="127" cy="87" rx="6.8" ry="9.5" fill="${s}" stroke="${e}" stroke-width="2.7"/>
    <path d="M128 83 Q130 87 127 91" fill="none" stroke="#AF7348" stroke-width="1.7"/>

    <!-- Warm Charismatic DJ Face -->
    <path d="M55 78 C55 54 69 45 90 45 C111 45 125 54 125 78 L123 99 C121 114 108 125 90 125 C72 125 59 114 57 99 Z" fill="url(#${o}-skin)" stroke="${e}" stroke-width="3.1"/>
    <path d="M122 70 L121 98 C119 111 108 120 96 122 C111 120 122 111 123 97 Z" fill="${s}" opacity="0.46"/>
    <!-- Subtle Cap Brim Cast Shadow across Upper Forehead -->
    <path d="M56 61 Q90 67 124 61 L124 69 Q90 74 56 69 Z" fill="${s}" opacity="0.48"/>

    <!-- Cropped Dark Sideburns & Stylish Soul-Patch Stubble -->
    <path d="M55 66 L59 83 L55 81 Z" fill="${r}"/>
    <path d="M125 66 L121 83 L125 81 Z" fill="${r}"/>
    <path d="M84 117 Q90 121 96 117" fill="none" stroke="${r}" stroke-width="2.8" opacity="0.72"/>

    <!-- Nose, Expressive Eyes, Brows & Smirk -->
    <path d="M90 83 L88 93 Q90 96 94 94" fill="none" stroke="#B4764B" stroke-width="2.2"/>
    ${A(o,t,{lx:72,rx:108,y:85,rxEye:5.7,ryEye:5.7,iris:"#3A261B",irisHi:"#7C543A",skin:i})}
    ${p}
    ${f}

    <!-- Flat-Brim Retro DJ Snapback Cap Tilted Jauntily -->
    <path d="M51 58 C51 28 67 20 90 20 C113 20 129 28 129 58 Z" fill="${h}" stroke="${e}" stroke-width="3.1"/>
    <path d="M62 34 C72 25 96 24 114 33" fill="none" stroke="${k}" stroke-width="3.6" opacity="0.8"/>
    <circle cx="90" cy="20" r="3.4" fill="${u}" stroke="${e}" stroke-width="1.8"/>
    <!-- Neon Coral Flat Snapback Brim -->
    <path d="M40 58 C60 66 120 66 141 56 C130 48 52 48 40 58 Z" fill="${u}" stroke="${e}" stroke-width="3"/>
    <path d="M55 56 Q90 61 126 55" fill="none" stroke="${m}" stroke-width="2.2" opacity="0.85"/>
    <!-- Amber Festival Shades Pushed Up Onto the Cap Crown! -->
    <rect x="61" y="38" width="25" height="15" rx="6" fill="url(#${o}-shades)" stroke="${e}" stroke-width="2.8"/>
    <rect x="94" y="38" width="25" height="15" rx="6" fill="url(#${o}-shades)" stroke="${e}" stroke-width="2.8"/>
    <line x1="86" y1="44" x2="94" y2="44" stroke="${e}" stroke-width="3"/>
    <path d="M66 49 L73 41 M99 49 L106 41" stroke="#FFFDF6" stroke-width="2.4" opacity="0.88"/>

    ${E(t,154,30)}
  `;return{defs:c,art:M}}function Ze(o,t){const i="#FBE0C8",s="#E2B492",r="#311E1A",a="#634139",l="#0F766E",d="#1E9A8E",u="#08524C",m="#F59E0B",h="#FFE44D",k="#2563EB",n="#D92654",c=`
    <linearGradient id="${o}-blazer" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${d}"/>
      <stop offset="55%" stop-color="${l}"/>
      <stop offset="100%" stop-color="${u}"/>
    </linearGradient>
    <linearGradient id="${o}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#FFF0DF"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#ECC2A2"/>
    </linearGradient>
  `;let p="",f="";t==="happy"?(p=`
      <path d="M62 71 Q71 65 80 70" fill="none" stroke="${r}" stroke-width="2.8"/>
      <path d="M100 70 Q109 65 118 71" fill="none" stroke="${r}" stroke-width="2.8"/>
    `,f=`<path d="M80 107 Q90 114 100 107" fill="none" stroke="${n}" stroke-width="3.2"/>`):t==="neutral"?(p=`
      <path d="M62 72 Q71 70 80 72" fill="none" stroke="${r}" stroke-width="2.8"/>
      <path d="M100 69 Q109 62 119 69" fill="none" stroke="${r}" stroke-width="2.8"/>
    `,f=`<path d="M82 109 Q90 107 99 109" fill="none" stroke="${n}" stroke-width="3"/>`):(p=`
      <path d="M62 67 L81 74" stroke="${r}" stroke-width="3.2"/>
      <path d="M118 67 L99 74" stroke="${r}" stroke-width="3.2"/>
    `,f=`<path d="M81 112 Q90 106 99 112" fill="none" stroke="${n}" stroke-width="3"/>`);const M=`
    <!-- Sculpted Back Espresso French Bob Hair -->
    <path d="M46 72 C42 96 46 119 59 125 H121 C134 119 138 96 134 72 C133 42 115 24 90 24 C65 24 47 42 46 72 Z" fill="${r}" stroke="${e}" stroke-width="3.1"/>

    <!-- Tailored Emerald Velvet Blazer (extended cleanly to y=218) -->
    <path d="M23 218 L25 184 C29 149 46 138 69 134 H111 C134 138 151 149 155 184 L157 218 Z" fill="url(#${o}-blazer)" stroke="${e}" stroke-width="3.2"/>
    <path d="M126 137 C144 144 152 157 154 184 L156 218 H135 V184 C134 162 129 147 120 137 Z" fill="${u}" opacity="0.34"/>
    <!-- Silk Cream Blouse V-Neck & Crisp Lapels -->
    <polygon points="70,134 90,174 110,134" fill="#FFFDF6" stroke="${e}" stroke-width="2.4"/>
    <polygon points="69,134 77,135 84,167 60,157 67,147 61,143" fill="${d}" stroke="${e}" stroke-width="2.4"/>
    <polygon points="111,134 103,135 96,167 120,157 113,147 119,143" fill="${l}" stroke="${e}" stroke-width="2.4"/>

    <!-- Neck + under-chin shadow -->
    <rect x="79" y="114" width="22" height="24" rx="9" fill="${i}" stroke="${e}" stroke-width="2.8"/>
    <path d="M80 119 Q90 129 100 119 V127 Q90 131 80 127 Z" fill="${s}"/>

    <!-- Gold Chain & Faceted Sapphire Pendant Necklace -->
    <path d="M76 135 Q90 154 104 135" fill="none" stroke="${m}" stroke-width="2.4"/>
    <polygon points="90,145 96,154 90,163 84,154" fill="${k}" stroke="${e}" stroke-width="2.2"/>
    <polygon points="90,148 93,154 90,159 87,154" fill="#93C5FD"/>

    <!-- Ears & Pearl Drop Earrings -->
    <ellipse cx="54" cy="87" rx="6" ry="8.8" fill="${i}" stroke="${e}" stroke-width="2.6"/>
    <ellipse cx="126" cy="87" rx="6" ry="8.8" fill="${s}" stroke="${e}" stroke-width="2.6"/>
    <circle cx="53" cy="97.5" r="4" fill="#FFFDF6" stroke="${e}" stroke-width="2"/>
    <circle cx="127" cy="97.5" r="4" fill="#FFFDF6" stroke="${e}" stroke-width="2"/>

    <!-- Refined Oval Parisian Face -->
    <path d="M56 79 C56 54 70 44 90 44 C110 44 124 54 124 79 C124 106 109 123 90 123 C71 123 56 106 56 79 Z" fill="url(#${o}-skin)" stroke="${e}" stroke-width="3.1"/>
    <path d="M121 70 C123 91 116 113 96 121 C111 118 122 104 123 82 Z" fill="${s}" opacity="0.4"/>
    <circle cx="67" cy="97" r="4.5" fill="#FB7185" opacity="0.24"/>
    <circle cx="113" cy="97" r="4.5" fill="#FB7185" opacity="0.24"/>

    <!-- Delicate Nose, Lash-Framed Emerald Eyes, Brows & Crimson Smile -->
    <path d="M90 83 L88.5 91 Q90.5 94 93.5 92" fill="none" stroke="#C48763" stroke-width="2"/>
    ${A(o,t,{lx:72,rx:108,y:84,rxEye:5.7,ryEye:5.9,iris:"#166534",irisHi:"#4ADE80",lashes:!0,skin:i})}
    ${p}
    ${f}

    <!-- Sweeping Side-Parted French Bob Bangs + Golden Hair Clip -->
    <path d="M47 77 C48 45 64 25 91 25 C115 25 132 42 133 77 L124 76 C122 57 109 49 95 49 C80 49 67 57 58 75 Z" fill="${r}" stroke="${e}" stroke-width="3.1"/>
    <path d="M61 42 C76 31 99 31 116 42" fill="none" stroke="${a}" stroke-width="4" opacity="0.82"/>
    <!-- Gold geometric barrette hair clip -->
    <rect x="108" y="45" width="15" height="5.5" rx="2.5" transform="rotate(24 115 48)" fill="${h}" stroke="${e}" stroke-width="2"/>

    <!-- Chic Golden Cat-Eye Glasses + Clipped Brass Jeweler's Loupe on Right Temple! -->
    <path d="M55 78 C55 75 70 74 84 78 L83 90 C81 95 62 96 58 89 Z" fill="rgba(224, 242, 254, 0.25)" stroke="${e}" stroke-width="4"/>
    <path d="M55 78 C55 75 70 74 84 78 L83 90 C81 95 62 96 58 89 Z" fill="none" stroke="${m}" stroke-width="2.1"/>
    <path d="M125 78 C125 75 110 74 96 78 L97 90 C99 95 118 96 122 89 Z" fill="rgba(224, 242, 254, 0.25)" stroke="${e}" stroke-width="4"/>
    <path d="M125 78 C125 75 110 74 96 78 L97 90 C99 95 118 96 122 89 Z" fill="none" stroke="${m}" stroke-width="2.1"/>
    <line x1="84" y1="81" x2="96" y2="81" stroke="${m}" stroke-width="2.4"/>
    <!-- Signature Flip-Up Brass Jeweler's Magnifying Loupe Clipped to Right Rim -->
    <circle cx="122" cy="70" r="8.2" fill="rgba(186, 230, 253, 0.65)" stroke="${e}" stroke-width="4.2"/>
    <circle cx="122" cy="70" r="8.2" fill="none" stroke="${h}" stroke-width="2.2"/>
    <path d="M118 67 L122 64" stroke="#FFFFFF" stroke-width="2" opacity="0.9"/>

    ${E(t,152,32)}
  `;return{defs:c,art:M}}function Re(o,t){const i="#F7CFB1",s="#DCA680",r="#6B2F23",a="#9B4C3B",l="#9F1239",d="#E11D48",u="#700C27",m="#F5EBDC",h="#DCC9AE",k="#25212C",n="#92400E",c=`
    <linearGradient id="${o}-coat" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFDF8"/>
      <stop offset="58%" stop-color="${m}"/>
      <stop offset="100%" stop-color="${h}"/>
    </linearGradient>
    <linearGradient id="${o}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#FDE3CD"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#E7B794"/>
    </linearGradient>
  `;let p="",f="";t==="happy"?(p=`
      <path d="M62 71 Q71 66 80 70" fill="none" stroke="${r}" stroke-width="3.2"/>
      <path d="M100 70 Q109 66 118 71" fill="none" stroke="${r}" stroke-width="3.2"/>
    `,f=`<path d="M79 106 Q90 113 101 105" fill="none" stroke="${e}" stroke-width="2.6"/>`):t==="neutral"?(p=`
      <line x1="62" y1="72" x2="80" y2="72" stroke="${r}" stroke-width="3.2"/>
      <path d="M100 69 Q109 63 118 69" fill="none" stroke="${r}" stroke-width="3.2"/>
    `,f=`<path d="M81 108 Q90 107 99 108" fill="none" stroke="${e}" stroke-width="2.6"/>`):(p=`
      <path d="M62 67 L81 74" stroke="${r}" stroke-width="3.6"/>
      <path d="M118 67 L99 74" stroke="${r}" stroke-width="3.6"/>
    `,f=`<path d="M80 111 Q90 105 100 111" fill="none" stroke="${e}" stroke-width="2.8"/>`);const M=`
    <!-- Curly Auburn Artistic Hair Behind Ears -->
    <path d="M47 68 C42 84 44 103 55 110 H125 C136 103 138 84 133 68 Z" fill="${r}" stroke="${e}" stroke-width="2.9"/>

    <!-- Cream Gallery Linen Blazer Over Chic Black Turtleneck (extended to y=218) -->
    <path d="M21 218 L23 184 C27 146 44 135 69 132 H111 C136 135 153 146 157 184 L159 218 Z" fill="url(#${o}-coat)" stroke="${e}" stroke-width="3.2"/>
    <path d="M128 135 C146 142 154 155 156 184 L158 218 H136 V184 C135 162 130 146 121 135 Z" fill="${h}" opacity="0.45"/>
    <!-- Black Gallery Turtleneck Inside Jacket -->
    <path d="M69 132 H111 L107 218 H73 Z" fill="${k}" stroke="${e}" stroke-width="2.5"/>
    <!-- Crimson Silk Pocket Square & Jacket Lapels -->
    <polygon points="122,165 132,155 140,165" fill="${l}" stroke="${e}" stroke-width="2"/>
    <line x1="120" y1="166" x2="142" y2="166" stroke="${e}" stroke-width="2.2"/>
    <polygon points="68,132 76,133 76,166 59,156 66,146 61,142" fill="#FFFDF8" stroke="${e}" stroke-width="2.4"/>
    <polygon points="112,132 104,133 104,166 121,156 114,146 119,142" fill="${h}" stroke="${e}" stroke-width="2.4"/>

    <!-- Turtleneck Collar Ribbed Band + Neck -->
    <rect x="78" y="114" width="24" height="17" rx="8" fill="${i}" stroke="${e}" stroke-width="2.7"/>
    <rect x="73" y="125" width="34" height="15" rx="6" fill="${k}" stroke="${e}" stroke-width="2.8"/>
    <line x1="82" y1="127" x2="82" y2="138" stroke="#453E52" stroke-width="1.8"/>
    <line x1="90" y1="127" x2="90" y2="138" stroke="#453E52" stroke-width="1.8"/>
    <line x1="98" y1="127" x2="98" y2="138" stroke="#453E52" stroke-width="1.8"/>

    <!-- Sculpted Ears -->
    <ellipse cx="53" cy="87" rx="6.6" ry="9.4" fill="${i}" stroke="${e}" stroke-width="2.7"/>
    <ellipse cx="127" cy="87" rx="6.6" ry="9.4" fill="${s}" stroke="${e}" stroke-width="2.7"/>

    <!-- Expressive Artistic Oval Face -->
    <path d="M55 79 C55 54 69 44 90 44 C111 44 125 54 125 79 C125 107 110 124 90 124 C70 124 55 107 55 79 Z" fill="url(#${o}-skin)" stroke="${e}" stroke-width="3.1"/>
    <path d="M122 69 C125 90 117 114 96 122 C111 119 124 104 124 82 Z" fill="${s}" opacity="0.44"/>

    <!-- Refined Nose, Eyes, Brows, Mouth & Neat Van Dyke Artistic Goatee -->
    <path d="M90 83 L88 92 Q90 95 94 93" fill="none" stroke="#BD7E56" stroke-width="2.2"/>
    ${A(o,t,{lx:72,rx:108,y:84,rxEye:5.5,ryEye:5.6,iris:"#4B3224",irisHi:"#8D6147",skin:i})}
    ${p}
    <!-- Thin Artistic Mustache & Pointed Van Dyke Chin Goatee -->
    <path d="M81 101 Q90 97 99 101" fill="none" stroke="${r}" stroke-width="2.8"/>
    ${f}
    <path d="M83 116 L90 125 L97 116 Q90 118 83 116 Z" fill="${r}" stroke="${e}" stroke-width="1.9"/>

    <!-- Bold Round Tortoiseshell Art-Critic Glasses -->
    <circle cx="72" cy="84" r="12.2" fill="rgba(255, 253, 246, 0.2)" stroke="${e}" stroke-width="4.4"/>
    <circle cx="72" cy="84" r="12.2" fill="none" stroke="${n}" stroke-width="2.3"/>
    <circle cx="108" cy="84" r="12.2" fill="rgba(255, 253, 246, 0.2)" stroke="${e}" stroke-width="4.4"/>
    <circle cx="108" cy="84" r="12.2" fill="none" stroke="${n}" stroke-width="2.3"/>
    <line x1="84" y1="83" x2="96" y2="83" stroke="${e}" stroke-width="2.8"/>
    <path d="M64 79 L69 75 M100 79 L105 75" stroke="#FFFFFF" stroke-width="2.2" opacity="0.82"/>

    <!-- Curly Auburn Fringe Peeking Under Beret -->
    <path d="M52 75 C52 57 62 49 77 52 C85 45 99 46 108 53 C119 51 128 60 128 75 L121 73 C118 61 110 57 101 60 C95 54 83 54 75 61 C66 57 59 63 57 74 Z" fill="${r}" stroke="${e}" stroke-width="2.8"/>
    <path d="M63 56 Q72 51 82 54" fill="none" stroke="${a}" stroke-width="2.6" opacity="0.8"/>

    <!-- Iconic Tilted Burgundy Velvet Parisian Beret! -->
    <path d="M41 53 C38 30 62 17 95 20 C124 22 141 34 134 52 C121 59 56 59 41 53 Z" fill="${l}" stroke="${e}" stroke-width="3.2"/>
    <path d="M110 23 C129 27 139 36 134 52 C126 55 113 57 100 57 C114 50 121 37 110 23 Z" fill="${u}" opacity="0.52"/>
    <path d="M56 36 C71 26 96 25 113 32" fill="none" stroke="${d}" stroke-width="4" opacity="0.78"/>
    <!-- Cute Little Beret Top Stem -->
    <path d="M90 19 Q93 12 99 13" fill="none" stroke="${e}" stroke-width="5.2"/>
    <path d="M90 19 Q93 12 99 13" fill="none" stroke="${l}" stroke-width="2.4"/>

    ${E(t,155,29)}
  `;return{defs:c,art:M}}function Ke(o,t){const i="#F5CAA8",s="#DA9F78",r="#EEF2F8",a="#C4D0E2",l="#7A6849",d="#9B8662",u="#574830",m="#D97706",h="#0D9488",k="#F59E0B",n="#FFE44D",c=`
    <linearGradient id="${o}-coat" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${d}"/>
      <stop offset="55%" stop-color="${l}"/>
      <stop offset="100%" stop-color="${u}"/>
    </linearGradient>
    <linearGradient id="${o}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#FCE0C8"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#E5B28B"/>
    </linearGradient>
  `;let p="",f="";t==="happy"?(p=`
      <path d="M60 72 Q70 64 81 70" fill="none" stroke="${r}" stroke-width="5.2"/>
      <path d="M60 72 Q70 64 81 70" fill="none" stroke="${e}" stroke-width="1.6"/>
      <path d="M99 70 Q110 64 120 72" fill="none" stroke="${r}" stroke-width="5.2"/>
      <path d="M99 70 Q110 64 120 72" fill="none" stroke="${e}" stroke-width="1.6"/>
    `,f=`<path d="M81 112 Q90 119 99 112" fill="none" stroke="${e}" stroke-width="2.6"/>`):t==="neutral"?(p=`
      <line x1="60" y1="72" x2="81" y2="73" stroke="${r}" stroke-width="5.2"/>
      <line x1="60" y1="72" x2="81" y2="73" stroke="${e}" stroke-width="1.6"/>
      <path d="M99 69 Q110 62 120 70" fill="none" stroke="${r}" stroke-width="5.2"/>
      <path d="M99 69 Q110 62 120 70" fill="none" stroke="${e}" stroke-width="1.6"/>
    `,f=`<path d="M82 114 Q90 113 98 114" fill="none" stroke="${e}" stroke-width="2.6"/>`):(p=`
      <path d="M60 67 L81 76" stroke="${r}" stroke-width="5.4"/>
      <path d="M60 67 L81 76" stroke="${e}" stroke-width="1.8"/>
      <path d="M120 67 L99 76" stroke="${r}" stroke-width="5.4"/>
      <path d="M120 67 L99 76" stroke="${e}" stroke-width="1.8"/>
    `,f=`<path d="M81 117 Q90 111 99 117" fill="none" stroke="${e}" stroke-width="2.8"/>`);const M=`
    <!-- Wild Fluffy White Einstein Hair Tufts Bursting Out Left & Right! -->
    <path d="M44 96 C29 94 24 81 33 72 C24 62 32 44 47 46 C48 30 67 21 90 22 C113 21 132 30 133 46 C148 44 156 62 147 72 C156 81 151 94 136 96 Z" fill="${r}" stroke="${e}" stroke-width="3.2"/>
    <path d="M35 80 C39 87 48 92 56 91 M145 80 C141 87 132 92 124 91" fill="none" stroke="${a}" stroke-width="4"/>

    <!-- Explorer Field Coat + Mustard Sweater Vest + Teal Bowtie (extended to y=218) -->
    <path d="M20 218 L22 184 C26 146 43 135 68 132 H112 C137 135 154 146 158 184 L160 218 Z" fill="url(#${o}-coat)" stroke="${e}" stroke-width="3.2"/>
    <path d="M128 135 C146 142 154 155 157 184 L159 218 H136 V184 C135 162 130 146 121 135 Z" fill="${u}" opacity="0.35"/>
    <!-- Mustard Knit Sweater Vest Inside Coat -->
    <polygon points="70,133 110,133 106,218 74,218" fill="${m}" stroke="${e}" stroke-width="2.4"/>
    <polygon points="75,131 90,152 105,131" fill="#FFFDF6" stroke="${e}" stroke-width="2.2"/>
    <!-- Field Coat Lapels + Brass Pocket Compass Button -->
    <polygon points="68,132 76,133 78,164 60,154 66,144 61,140" fill="${d}" stroke="${e}" stroke-width="2.4"/>
    <polygon points="112,132 104,133 102,164 120,154 114,144 119,140" fill="${u}" stroke="${e}" stroke-width="2.4"/>
    <circle cx="131" cy="172" r="4.5" fill="${k}" stroke="${e}" stroke-width="1.8"/>

    <!-- Neck + under-chin shadow -->
    <rect x="78" y="114" width="24" height="23" rx="9" fill="${i}" stroke="${e}" stroke-width="2.8"/>
    <path d="M79 119 Q90 129 101 119 V127 Q90 132 79 127 Z" fill="${s}"/>

    <!-- Quirky Teal Scholar Bowtie -->
    <polygon points="90,143 74,136 74,150" fill="${h}" stroke="${e}" stroke-width="2.3"/>
    <polygon points="90,143 106,136 106,150" fill="${h}" stroke="${e}" stroke-width="2.3"/>
    <rect x="86" y="139" width="8" height="8" rx="2.8" fill="#14B8A6" stroke="${e}" stroke-width="2.1"/>

    <!-- Ears -->
    <ellipse cx="52" cy="88" rx="6.8" ry="9.8" fill="${i}" stroke="${e}" stroke-width="2.7"/>
    <ellipse cx="128" cy="88" rx="6.8" ry="9.8" fill="${s}" stroke="${e}" stroke-width="2.7"/>

    <!-- Friendly Wise Professor Face -->
    <path d="M54 81 C54 54 69 44 90 44 C111 44 126 54 126 81 C126 108 110 125 90 125 C70 125 54 108 54 81 Z" fill="url(#${o}-skin)" stroke="${e}" stroke-width="3.1"/>
    <path d="M122 70 C125 91 117 115 95 123 C112 120 125 104 125 82 Z" fill="${s}" opacity="0.44"/>

    <!-- Warm Round Nose, Bright Curious Eyes & Bushy White Brows -->
    <path d="M90 83 L87.5 92 Q90 96 95 93" fill="none" stroke="#BD7E56" stroke-width="2.3"/>
    ${A(o,t,{lx:72,rx:108,y:84,rxEye:5.8,ryEye:6,iris:"#1E40AF",irisHi:"#60A5FA",skin:i})}
    ${p}
    ${f}

    <!-- Big Friendly Fluffy White Professor Mustache! -->
    <path d="M90 98 C81 94 69 98 64 107 C72 111 83 109 90 105 C97 109 108 111 116 107 C111 98 99 94 90 98 Z" fill="${r}" stroke="${e}" stroke-width="2.6"/>
    <path d="M72 104 Q81 100 88 102" fill="none" stroke="#FFFFFF" stroke-width="2.2"/>

    <!-- Iconic Brass Steampunk Expedition Goggles Pushed Up Onto Forehead! -->
    <path d="M47 56 Q90 48 133 56" fill="none" stroke="${e}" stroke-width="9.5"/>
    <path d="M47 56 Q90 48 133 56" fill="none" stroke="${u}" stroke-width="4.5"/>
    <circle cx="71" cy="52" r="14.5" fill="${k}" stroke="${e}" stroke-width="3.2"/>
    <circle cx="71" cy="52" r="9.5" fill="#38BDF8" stroke="${e}" stroke-width="2.3"/>
    <path d="M65 48 A6.5 6.5 0 0 1 73 45" fill="none" stroke="#FFFDF6" stroke-width="2.4"/>
    <circle cx="109" cy="52" r="14.5" fill="${k}" stroke="${e}" stroke-width="3.2"/>
    <circle cx="109" cy="52" r="9.5" fill="#38BDF8" stroke="${e}" stroke-width="2.3"/>
    <path d="M103 48 A6.5 6.5 0 0 1 111 45" fill="none" stroke="#FFFDF6" stroke-width="2.4"/>
    <rect x="84.5" y="49" width="11" height="6" rx="2.5" fill="${n}" stroke="${e}" stroke-width="2"/>

    ${E(t,155,29)}
  `;return{defs:c,art:M}}function Ve(o,t){const i="#FBD5BC",s="#E3AE8E",r="#7E22CE",a="#C084FC",l="#4C1D95",d="#1E293B",u="#334155",m="#2DD4BF",h="#F43F5E",k=`
    <linearGradient id="${o}-hoodie" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${u}"/>
      <stop offset="55%" stop-color="${d}"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
    <linearGradient id="${o}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#FFE8D6"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#EBB99A"/>
    </linearGradient>
  `;let n="",c="";t==="happy"?(n=`
      <path d="M62 72 Q72 66 80 71" fill="none" stroke="${l}" stroke-width="3.2"/>
      <path d="M100 71 Q108 66 118 72" fill="none" stroke="${l}" stroke-width="3.2"/>
    `,c=`
      <path d="M77 104 Q90 116 103 104 Z" fill="${h}" stroke="${e}" stroke-width="2.4"/>
      <path d="M81 105 H99" stroke="#FFFDF6" stroke-width="2.4"/>
    `):t==="neutral"?(n=`
      <line x1="62" y1="73" x2="80" y2="73" stroke="${l}" stroke-width="3.2"/>
      <path d="M100 71 Q109 66 118 72" fill="none" stroke="${l}" stroke-width="3.2"/>
    `,c=`<path d="M82 108 Q90 106 98 108" fill="none" stroke="${e}" stroke-width="2.6"/>`):(n=`
      <path d="M62 67 L81 75" stroke="${l}" stroke-width="3.5"/>
      <path d="M118 67 L99 75" stroke="${l}" stroke-width="3.5"/>
    `,c=`<path d="M79 111 Q90 103 101 111" fill="none" stroke="${e}" stroke-width="2.8"/>`);const p=`
    <!-- Twin Violet Space Buns & Flowing Bob Back Hair -->
    <circle cx="51" cy="39" r="16" fill="${r}" stroke="${e}" stroke-width="3.1"/>
    <path d="M43 32 Q50 26 57 31" fill="none" stroke="${a}" stroke-width="3.2" opacity="0.85"/>
    <circle cx="129" cy="39" r="16" fill="${r}" stroke="${e}" stroke-width="3.1"/>
    <path d="M122 31 Q130 26 137 33" fill="none" stroke="${a}" stroke-width="3.2" opacity="0.85"/>
    <path d="M46 66 C40 88 43 116 56 126 H124 C137 116 140 88 134 66 Z" fill="${l}" stroke="${e}" stroke-width="3"/>

    <!-- Oversized Dark Esports Hoodie with Mint Accent Stripes (extended to y=218) -->
    <path d="M22 218 L25 182 C29 146 45 135 70 132 H110 C135 135 151 146 155 182 L158 218 Z" fill="url(#${o}-hoodie)" stroke="${e}" stroke-width="3.2"/>
    <!-- Mint Hood Collar Fold & Drawstrings -->
    <path d="M58 133 C66 150 114 150 122 133 C114 127 66 127 58 133 Z" fill="${m}" stroke="${e}" stroke-width="2.6"/>
    <line x1="78" y1="145" x2="75" y2="177" stroke="#FFFDF6" stroke-width="3.4"/>
    <line x1="102" y1="145" x2="105" y2="177" stroke="#FFFDF6" stroke-width="3.4"/>
    <circle cx="75" cy="178" r="2.8" fill="${h}" stroke="${e}" stroke-width="1.6"/>
    <circle cx="105" cy="178" r="2.8" fill="${h}" stroke="${e}" stroke-width="1.6"/>
    <!-- Cute Retro Pixel-Heart Emblem on Chest -->
    <path d="M119 164 H123 V161 H127 V164 H131 V161 H135 V164 H139 V170 H135 V174 H131 V178 H127 V174 H123 V170 H119 Z" fill="${h}" stroke="${e}" stroke-width="1.8"/>

    <!-- Neck -->
    <rect x="79" y="114" width="22" height="22" rx="8" fill="${i}" stroke="${e}" stroke-width="2.7"/>
    <path d="M80 118 Q90 126 100 118 V125 Q90 130 80 125 Z" fill="${s}"/>

    <!-- Cat-Ear Gaming Headset Band (behind front fringe) -->
    <path d="M46 84 C43 44 65 25 90 25 C115 25 137 44 134 84" fill="none" stroke="${e}" stroke-width="10.5"/>
    <path d="M46 84 C43 44 65 25 90 25 C115 25 137 44 134 84" fill="none" stroke="${m}" stroke-width="5.2"/>
    <!-- Iconic Cat Ears on Headset! -->
    <polygon points="56,36 60,15 76,27" fill="${d}" stroke="${e}" stroke-width="3"/>
    <polygon points="60,31 62,21 71,27" fill="${h}"/>
    <polygon points="124,36 120,15 104,27" fill="${d}" stroke="${e}" stroke-width="3"/>
    <polygon points="120,31 118,21 109,27" fill="${h}"/>

    <!-- Expressive Youthful Oval Face -->
    <path d="M55 81 C55 56 69 45 90 45 C111 45 125 56 125 81 C125 107 110 123 90 123 C70 123 55 107 55 81 Z" fill="url(#${o}-skin)" stroke="${e}" stroke-width="3.1"/>
    <path d="M122 72 C125 91 116 113 96 121 C111 118 124 103 124 83 Z" fill="${s}" opacity="0.4"/>

    <!-- Rosy Gamer Cheeks & Tiny Freckles -->
    <ellipse cx="64" cy="96" rx="6.5" ry="3.8" fill="#FB7185" opacity="0.45"/>
    <ellipse cx="116" cy="96" rx="6.5" ry="3.8" fill="#FB7185" opacity="0.45"/>
    <circle cx="62" cy="95" r="1.1" fill="#A16244" opacity="0.65"/>
    <circle cx="67" cy="97" r="1.1" fill="#A16244" opacity="0.65"/>
    <circle cx="113" cy="97" r="1.1" fill="#A16244" opacity="0.65"/>
    <circle cx="118" cy="95" r="1.1" fill="#A16244" opacity="0.65"/>

    <!-- Cute Nose, Big Glossy Teal-Violet Eyes with Lashes, Brows & Mouth -->
    <path d="M89 88 Q90 93 93 92" fill="none" stroke="#C58865" stroke-width="2.1"/>
    ${A(o,t,{lx:72,rx:108,y:85,rxEye:6.4,ryEye:7,iris:"#6D28D9",irisHi:"#38BDF8",lashes:!0,skin:i})}
    ${n}
    ${c}

    <!-- Swept Violet-Pink Bangs with Mint Hairclip -->
    <path d="M51 79 C51 53 67 41 90 41 C113 41 129 53 129 79 L121 75 C117 61 108 55 97 62 L92 54 C84 63 72 60 64 67 L58 76 Z" fill="${r}" stroke="${e}" stroke-width="2.9"/>
    <path d="M64 51 Q84 42 108 49" fill="none" stroke="${a}" stroke-width="3.6" opacity="0.82"/>
    <rect x="104" y="55" width="14" height="5" rx="2.5" transform="rotate(18 111 58)" fill="${m}" stroke="${e}" stroke-width="2"/>

    <!-- Chunky Glowing LED Earcups + Slim Boom Mic -->
    <rect x="40" y="71" width="14" height="31" rx="7" fill="${d}" stroke="${e}" stroke-width="3"/>
    <rect x="44" y="77" width="6" height="19" rx="3" fill="${h}"/>
    <rect x="126" y="71" width="14" height="31" rx="7" fill="${d}" stroke="${e}" stroke-width="3"/>
    <rect x="130" y="77" width="6" height="19" rx="3" fill="${h}"/>
    <path d="M47 98 C50 113 62 115 73 112" fill="none" stroke="${e}" stroke-width="3.6"/>
    <circle cx="74" cy="112" r="3.4" fill="${m}" stroke="${e}" stroke-width="2"/>

    ${E(t,154,30)}
  `;return{defs:k,art:p}}function We(o,t){const i="#F2C19B",s="#D69970",r="#3B261B",a="#DC2626",l="#F87171",d="#991B1B",u="#1D4ED8",m="#1E3A8A",h="#FEF3C7",k=`
    <linearGradient id="${o}-denim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="55%" stop-color="${u}"/>
      <stop offset="100%" stop-color="${m}"/>
    </linearGradient>
    <linearGradient id="${o}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#FBD5B6"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#E0A880"/>
    </linearGradient>
  `;let n="",c="";t==="happy"?(n=`
      <path d="M59 71 Q71 65 81 71" fill="none" stroke="${r}" stroke-width="4.4"/>
      <path d="M99 71 Q109 65 121 71" fill="none" stroke="${r}" stroke-width="4.4"/>
    `,c=`<path d="M77 107 Q90 117 104 106" fill="none" stroke="${e}" stroke-width="2.9"/>`):t==="neutral"?(n=`
      <line x1="59" y1="72" x2="81" y2="72" stroke="${r}" stroke-width="4.4"/>
      <path d="M99 70 Q109 65 121 71" fill="none" stroke="${r}" stroke-width="4.4"/>
    `,c=`<path d="M80 110 Q90 109 100 110" fill="none" stroke="${e}" stroke-width="2.8"/>`):(n=`
      <path d="M59 66 L81 75" stroke="${r}" stroke-width="4.8"/>
      <path d="M121 66 L99 75" stroke="${r}" stroke-width="4.8"/>
    `,c=`<path d="M79 114 Q90 106 101 114" fill="none" stroke="${e}" stroke-width="3"/>`);const p=`
    <!-- Broad Workshop Shoulders + Warm Cream Tee (extended to y=218) -->
    <path d="M16 218 L19 182 C23 144 41 134 67 131 H113 C139 134 157 144 161 182 L164 218 Z" fill="${h}" stroke="${e}" stroke-width="3.2"/>
    <path d="M24 170 H156 M20 190 H160" stroke="#F59E0B" stroke-width="4" opacity="0.45"/>

    <!-- Heavy Blue Denim Mechanic Overalls + Brass Clips + Steel Wrench in Pocket! -->
    <path d="M44 134 H61 V160 H119 V134 H136 V218 H44 Z" fill="url(#${o}-denim)" stroke="${e}" stroke-width="3"/>
    <rect x="61" y="160" width="58" height="58" fill="url(#${o}-denim)" stroke="${e}" stroke-width="2.8"/>
    <!-- Brass Overall Strap Buckles -->
    <circle cx="53" cy="164" r="4.5" fill="#FBBF24" stroke="${e}" stroke-width="2"/>
    <circle cx="127" cy="164" r="4.5" fill="#FBBF24" stroke="${e}" stroke-width="2"/>
    <!-- Shiny Silver Wrench Handle Peeking Out of Bib Pocket -->
    <g transform="rotate(16 106 168)">
      <rect x="102" y="148" width="9" height="28" rx="3" fill="#CBD5E1" stroke="${e}" stroke-width="2.4"/>
      <path d="M98 148 C98 139 115 139 115 148 L110 148 V144 H103 V148 Z" fill="#E2E8F0" stroke="${e}" stroke-width="2.4"/>
    </g>
    <!-- Stitched Front Bib Pocket -->
    <path d="M68 174 H112 V196 C112 201 107 205 102 205 H78 C73 205 68 201 68 196 Z" fill="${m}" stroke="${e}" stroke-width="2.6"/>
    <line x1="73" y1="180" x2="107" y2="180" stroke="#93C5FD" stroke-width="1.8" stroke-dasharray="4 3"/>

    <!-- Sturdy Neck -->
    <rect x="76" y="114" width="28" height="24" rx="9" fill="${i}" stroke="${e}" stroke-width="2.8"/>
    <path d="M77 119 Q90 130 103 119 V128 Q90 134 77 128 Z" fill="${s}"/>

    <!-- Backwards Red Baseball Cap Brim Peeking Out Right! -->
    <path d="M122 50 C142 50 156 57 154 66 C152 72 136 72 121 67 Z" fill="${d}" stroke="${e}" stroke-width="3.1"/>

    <!-- Ears -->
    <ellipse cx="50" cy="88" rx="7.2" ry="10.2" fill="${i}" stroke="${e}" stroke-width="2.8"/>
    <ellipse cx="130" cy="88" rx="7.2" ry="10.2" fill="${s}" stroke="${e}" stroke-width="2.8"/>

    <!-- Strong Friendly Square-Jawed Face -->
    <path d="M53 80 C53 54 68 44 90 44 C112 44 127 54 127 80 C127 109 113 125 90 125 C67 125 53 109 53 80 Z" fill="url(#${o}-skin)" stroke="${e}" stroke-width="3.2"/>
    <path d="M123 70 C126 92 117 115 96 123 C113 120 126 105 126 83 Z" fill="${s}" opacity="0.45"/>

    <!-- Warm Beard Stubble Jaw Shadow + Cute Workshop Grease Smudge on Left Cheek -->
    <path d="M57 96 C59 115 73 124 90 124 C107 124 121 115 123 96 C116 108 105 113 90 113 C75 113 64 108 57 96 Z" fill="${r}" opacity="0.16"/>
    <path d="M62 96 Q67 93 71 97" fill="none" stroke="#475569" stroke-width="3.4" opacity="0.62"/>
    <path d="M64 100 Q68 99 70 101" fill="none" stroke="#475569" stroke-width="2.2" opacity="0.48"/>

    <!-- Broad Nose, Warm Brown Eyes, Thick Brows & Grin -->
    <path d="M90 82 L87 93 Q90 97 96 93" fill="none" stroke="#B6764E" stroke-width="2.5"/>
    ${A(o,t,{lx:71,rx:109,y:84,rxEye:5.8,ryEye:5.9,iris:"#4E342E",irisHi:"#8D6E63",skin:i})}
    ${n}
    ${c}

    <!-- Tousled Dark Hair Peeking Out Front of Backwards Cap -->
    <path d="M51 75 C51 59 58 53 69 57 L75 49 C84 57 95 57 104 51 L110 58 C120 55 128 62 128 75 L122 72 C117 64 108 61 99 63 C90 59 79 59 69 63 C61 62 56 66 55 74 Z" fill="${r}" stroke="${e}" stroke-width="2.7"/>

    <!-- Iconic Backwards Crimson Mechanic Cap + Front Plastic Snapback Arch! -->
    <path d="M50 61 C48 33 65 21 90 21 C115 21 132 33 130 61 C116 55 64 55 50 61 Z" fill="${a}" stroke="${e}" stroke-width="3.2"/>
    <path d="M112 25 C126 32 131 44 130 61 C122 58 113 57 104 56 C115 47 118 35 112 25 Z" fill="${d}" opacity="0.45"/>
    <path d="M63 34 C76 26 98 26 111 33" fill="none" stroke="${l}" stroke-width="3.8" opacity="0.78"/>
    <!-- Snapback Cutout Strap in Front (unmistakably backwards cap!) -->
    <path d="M77 56 C77 48 103 48 103 56 Z" fill="${r}" stroke="${e}" stroke-width="2.2"/>
    <line x1="78" y1="53" x2="102" y2="53" stroke="${d}" stroke-width="3.4"/>
    <circle cx="90" cy="21" r="4" fill="${d}" stroke="${e}" stroke-width="2.2"/>

    ${E(t,155,29)}
  `;return{defs:k,art:p}}function je(o,t){const i="#EAB58D",s="#CB8D62",r="#64748B",a="#CBD5E1",l="#334155",d="#1E3A5F",u="#0F2340",m="#F59E0B",h="#FDE047",k=`
    <linearGradient id="${o}-navy" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2B4F7E"/>
      <stop offset="55%" stop-color="${d}"/>
      <stop offset="100%" stop-color="${u}"/>
    </linearGradient>
    <linearGradient id="${o}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#F7CCA9"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#D79C71"/>
    </linearGradient>
  `;let n="",c="";t==="happy"?(n=`
      <path d="M60 72 Q70 66 80 71" fill="none" stroke="${l}" stroke-width="4.4"/>
      <path d="M100 71 Q110 66 120 72" fill="none" stroke="${l}" stroke-width="4.4"/>
    `,c=`<path d="M80 112 Q90 119 100 112" fill="none" stroke="${e}" stroke-width="2.7"/>`):t==="neutral"?(n=`
      <line x1="60" y1="73" x2="80" y2="73" stroke="${l}" stroke-width="4.4"/>
      <path d="M100 70 Q110 64 120 71" fill="none" stroke="${l}" stroke-width="4.4"/>
    `,c=`<path d="M82 114 Q90 113 98 114" fill="none" stroke="${e}" stroke-width="2.6"/>`):(n=`
      <path d="M60 67 L81 76" stroke="${l}" stroke-width="4.8"/>
      <path d="M120 67 L99 76" stroke="${l}" stroke-width="4.8"/>
    `,c=`<path d="M80 117 Q90 111 100 117" fill="none" stroke="${e}" stroke-width="2.8"/>`);const p=`
    <!-- Heavy Navy Pea-Coat + Golden Shoulder Epaulettes + Striped Breton Sailor Shirt (extended to y=218) -->
    <path d="M18 218 L20 183 C24 145 42 135 68 132 H112 C138 135 156 145 160 183 L162 218 Z" fill="url(#${o}-navy)" stroke="${e}" stroke-width="3.2"/>
    <!-- Golden Naval Epaulettes -->
    <rect x="27" y="135" width="32" height="10" rx="4" transform="rotate(-14 43 140)" fill="${m}" stroke="${e}" stroke-width="2.4"/>
    <rect x="121" y="135" width="32" height="10" rx="4" transform="rotate(14 137 140)" fill="${m}" stroke="${e}" stroke-width="2.4"/>
    <!-- Striped Breton Sailor Shirt V-Panel -->
    <polygon points="69,132 111,132 104,218 76,218" fill="#FFFDF6" stroke="${e}" stroke-width="2.5"/>
    <path d="M72 146 H108 M73 158 H107 M74 170 H106 M75 182 H105" stroke="#2563EB" stroke-width="4.2"/>
    <!-- Double-Breasted Brass Buttons & Lapels -->
    <polygon points="68,132 76,134 77,168 57,156 64,146 59,141" fill="${d}" stroke="${e}" stroke-width="2.4"/>
    <polygon points="112,132 104,134 103,168 123,156 116,146 121,141" fill="${u}" stroke="${e}" stroke-width="2.4"/>
    <circle cx="58" cy="176" r="4.5" fill="${m}" stroke="${e}" stroke-width="2"/>
    <circle cx="122" cy="176" r="4.5" fill="${m}" stroke="${e}" stroke-width="2"/>

    <!-- Neck -->
    <rect x="78" y="116" width="24" height="20" rx="8" fill="${i}" stroke="${e}" stroke-width="2.7"/>

    <!-- Ears -->
    <ellipse cx="52" cy="87" rx="6.8" ry="9.8" fill="${i}" stroke="${e}" stroke-width="2.7"/>
    <ellipse cx="128" cy="87" rx="6.8" ry="9.8" fill="${s}" stroke="${e}" stroke-width="2.7"/>

    <!-- Weathered Sea-Captain Face -->
    <path d="M54 80 C54 55 69 46 90 46 C111 46 126 55 126 80 C126 108 111 124 90 124 C69 124 54 108 54 80 Z" fill="url(#${o}-skin)" stroke="${e}" stroke-width="3.1"/>
    <path d="M122 70 C125 90 117 112 96 121 C111 118 124 103 124 82 Z" fill="${s}" opacity="0.45"/>

    <!-- Full Salt-and-Pepper Sailor Beard Framing Chin & Jaw! -->
    <path d="M53 89 C52 114 66 135 90 137 C114 135 128 114 127 89 C121 97 115 103 107 104 C100 100 80 100 73 104 C65 103 59 97 53 89 Z" fill="${r}" stroke="${e}" stroke-width="3.1"/>
    <path d="M64 114 Q77 125 90 125 M103 121 Q113 116 118 107" fill="none" stroke="${a}" stroke-width="3.4" opacity="0.8"/>

    <!-- Sea-Weathered Nose, Steel-Blue Eyes, Brows, Big Sailor Mustache & Mouth -->
    <path d="M90 83 L87.5 92 Q90 96 95 93" fill="none" stroke="#B0704A" stroke-width="2.4"/>
    ${A(o,t,{lx:71,rx:109,y:84,rxEye:5.6,ryEye:5.8,iris:"#0369A1",irisHi:"#7DD3FC",skin:i})}
    ${n}
    ${c}
    <path d="M90 98 C81 94 69 98 63 107 C72 111 83 109 90 105 C97 109 108 111 117 107 C111 98 99 94 90 98 Z" fill="${a}" stroke="${e}" stroke-width="2.6"/>

    <!-- Iconic White-Crown Captain's Peaked Hat + Gold Braid + Anchor Emblem! -->
    <path d="M40 44 C36 22 61 14 90 14 C119 14 144 22 140 44 L129 55 H51 Z" fill="#FFFDF6" stroke="${e}" stroke-width="3.2"/>
    <path d="M114 17 C134 21 143 29 140 44 L129 55 H108 C119 44 123 29 114 17 Z" fill="#E2E8F0" opacity="0.72"/>
    <!-- Dark Navy Cap Band + Gold Chin Braid -->
    <rect x="49" y="45" width="82" height="13" rx="3" fill="${u}" stroke="${e}" stroke-width="2.8"/>
    <line x1="52" y1="53" x2="128" y2="53" stroke="${h}" stroke-width="3.2"/>
    <!-- Glossy Black Captain's Visor -->
    <path d="M48 56 Q90 66 132 56 C127 65 111 69 90 69 C69 69 53 65 48 56 Z" fill="#0F172A" stroke="${e}" stroke-width="2.8"/>
    <path d="M62 61 Q90 66 116 61" fill="none" stroke="#64748B" stroke-width="2" opacity="0.7"/>
    <!-- Golden Anchor Badge on Hat Crown -->
    <circle cx="90" cy="34" r="9.5" fill="${d}" stroke="${h}" stroke-width="2.4"/>
    <path d="M90 27 V40 M85 31 H95 M84 36 Q90 42 96 36" fill="none" stroke="${h}" stroke-width="2.2"/>

    ${E(t,155,29)}
  `;return{defs:k,art:p}}function qe(o,t){const i="#FCE0CC",s="#E4B79B",r="#F5D08A",a="#FFF5CC",l="#C99646",d="#7E22CE",u="#A855F7",m="#4C1D95",h="#E11D48",k="#F59E0B",n=`
    <linearGradient id="${o}-plum" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${u}"/>
      <stop offset="55%" stop-color="${d}"/>
      <stop offset="100%" stop-color="${m}"/>
    </linearGradient>
    <linearGradient id="${o}-skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#FFF0E3"/>
      <stop offset="68%" stop-color="${i}"/>
      <stop offset="100%" stop-color="#ECC2A7"/>
    </linearGradient>
  `;let c="",p="";t==="happy"?(c=`
      <path d="M62 73 Q71 67 80 72" fill="none" stroke="${l}" stroke-width="2.8"/>
      <path d="M100 72 Q109 67 118 73" fill="none" stroke="${l}" stroke-width="2.8"/>
    `,p=`
      <path d="M80 105 Q90 113 100 105 Q95 103 90 105 Q85 103 80 105 Z" fill="${h}" stroke="${e}" stroke-width="2"/>
    `):t==="neutral"?(c=`
      <path d="M62 74 Q71 72 80 74" fill="none" stroke="${l}" stroke-width="2.8"/>
      <path d="M100 70 Q109 64 118 71" fill="none" stroke="${l}" stroke-width="2.8"/>
    `,p=`<path d="M82 108 Q90 106 98 108" fill="none" stroke="${h}" stroke-width="3.2"/>`):(c=`
      <path d="M62 68 L81 75" stroke="${l}" stroke-width="3.2"/>
      <path d="M118 68 L99 75" stroke="${l}" stroke-width="3.2"/>
    `,p=`<path d="M80 111 Q90 104 100 111" fill="none" stroke="${h}" stroke-width="3.2"/>`);const f=`
    <!-- Wide Dramatic Plum Velvet Hat Back Brim -->
    <ellipse cx="90" cy="54" rx="74" ry="20" fill="${m}" stroke="${e}" stroke-width="3.2"/>

    <!-- Flowing Platinum-Blonde Vintage Waves Behind Neck -->
    <path d="M48 72 C42 92 45 116 58 126 H122 C135 116 138 92 132 72 Z" fill="${r}" stroke="${e}" stroke-width="2.9"/>

    <!-- Royal Plum Velvet Evening Capelet + Fluffy Cream Fur Collar (extended to y=218) -->
    <path d="M20 218 L24 182 C29 148 46 138 71 134 H109 C134 138 151 148 156 182 L160 218 Z" fill="url(#${o}-plum)" stroke="${e}" stroke-width="3.2"/>
    <!-- Fluffy White Fur Stole Wrap Around Shoulders -->
    <path d="M40 144 C46 131 63 128 76 134 C83 139 97 139 104 134 C117 128 134 131 140 144 C144 156 132 167 116 164 C106 169 74 169 64 164 C48 167 36 156 40 144 Z" fill="#FFFDF6" stroke="${e}" stroke-width="2.8"/>
    <path d="M52 156 Q68 161 86 158 M102 158 Q118 160 130 154" fill="none" stroke="#E2E8F0" stroke-width="2.5"/>
    <!-- Ruby & Gold Brooch Clasp -->
    <polygon points="90,156 97,165 90,174 83,165" fill="${h}" stroke="${k}" stroke-width="2.4"/>
    <polygon points="90,156 97,165 90,174 83,165" fill="none" stroke="${e}" stroke-width="1.6"/>

    <!-- Graceful Neck + Pearl Choker Necklace -->
    <rect x="80" y="114" width="20" height="24" rx="8" fill="${i}" stroke="${e}" stroke-width="2.6"/>
    <circle cx="79" cy="133" r="3.4" fill="#FFFDF6" stroke="${e}" stroke-width="1.5"/>
    <circle cx="84.5" cy="135" r="3.4" fill="#FFFDF6" stroke="${e}" stroke-width="1.5"/>
    <circle cx="90" cy="136" r="3.6" fill="#FFFDF6" stroke="${e}" stroke-width="1.5"/>
    <circle cx="95.5" cy="135" r="3.4" fill="#FFFDF6" stroke="${e}" stroke-width="1.5"/>
    <circle cx="101" cy="133" r="3.4" fill="#FFFDF6" stroke="${e}" stroke-width="1.5"/>

    <!-- Ears + Dangling Ruby Teardrop Earrings -->
    <ellipse cx="55" cy="87" rx="5.8" ry="8.4" fill="${i}" stroke="${e}" stroke-width="2.5"/>
    <ellipse cx="125" cy="87" rx="5.8" ry="8.4" fill="${s}" stroke="${e}" stroke-width="2.5"/>
    <polygon points="54,96 58,104 54,110 50,104" fill="${h}" stroke="${e}" stroke-width="1.8"/>
    <polygon points="126,96 130,104 126,110 122,104" fill="${h}" stroke="${e}" stroke-width="1.8"/>

    <!-- Aristocratic Delicate Oval Face -->
    <path d="M57 80 C57 57 70 47 90 47 C110 47 123 57 123 80 C123 106 108 122 90 122 C72 122 57 106 57 80 Z" fill="url(#${o}-skin)" stroke="${e}" stroke-width="3"/>
    <path d="M120 71 C123 90 115 111 96 120 C110 117 122 103 122 83 Z" fill="${s}" opacity="0.38"/>

    <!-- Delicate Nose, Chic Emerald Eyes with Lashes, Classic Beauty Mark & Ruby Lips -->
    <path d="M90 84 L88.5 92 Q90 94 93 92" fill="none" stroke="#C89172" stroke-width="2"/>
    ${A(o,t,{lx:73,rx:107,y:85,rxEye:5.8,ryEye:6,iris:"#059669",irisHi:"#6EE7B7",lashes:!0,skin:i})}
    <circle cx="106" cy="100" r="1.5" fill="${e}"/>
    ${c}
    ${p}

    <!-- Sculpted Side-Swept Platinum Blonde Waves Under Hat -->
    <path d="M53 76 C53 56 68 48 88 50 C106 47 125 56 127 76 L120 74 C116 62 105 58 93 60 C78 58 64 62 59 75 Z" fill="${r}" stroke="${e}" stroke-width="2.7"/>
    <path d="M64 56 Q81 51 102 55" fill="none" stroke="${a}" stroke-width="3.2" opacity="0.9"/>

    <!-- Dramatic Sweeping Cream Ostrich Plume Feather on Hat! -->
    <path d="M110 38 C126 14 152 12 162 24 C149 32 135 41 116 46 Z" fill="#FFFDF6" stroke="${e}" stroke-width="2.7"/>
    <path d="M116 40 C130 27 144 22 155 24" fill="none" stroke="#E2E8F0" stroke-width="2.2"/>

    <!-- Aristocratic Plum Velvet Hat Crown + Gold Satin Ribbon -->
    <path d="M51 50 C52 24 68 17 90 17 C112 17 128 24 129 50 C114 56 66 56 51 50 Z" fill="url(#${o}-plum)" stroke="${e}" stroke-width="3.2"/>
    <path d="M51 44 Q90 52 129 44 L129 51 Q90 59 51 51 Z" fill="${k}" stroke="${e}" stroke-width="2.4"/>
    <circle cx="113" cy="48" r="4.5" fill="${h}" stroke="${e}" stroke-width="2"/>

    ${E(t,154,30)}
  `;return{defs:n,art:f}}const me={ru:["Барон К.","Леди В.","ТокиоЛот","МаксЗолото","АртЛис","Сейф99","МадамЛюкс","ПрофВинтаж"],en:["Baron_K","Lady_V","TokyoBid","GoldMax","ArtFox","Vault99","MadamLux","ProfMint"],tr:["Baron_K","Leydi_V","TokyoTeklif","AltınMert","SanatTilki","Kasa99","MadamLüks","ProfNadir"],es:["Barón_K","Lady_V","TokioPuja","OroMax","ArteZorro","Bóveda99","MadameLujo","ProfÉlite"],de:["Baron_K","Lady_V","TokioGebot","GoldMax","KunstFuchs","Tresor99","MadamLux","ProfRar"]};let ee=null,ke="";function x(o){if(o.length===0)return"";const t=o.map(a=>O(a)),i=t.length>1?t.filter(a=>a!==ke):t,s=i.length>0?i:t,r=s[Math.floor(Math.random()*s.length)];return ke=r,r}class Xe{constructor(t,i,s,r){$(this,"root");$(this,"items");$(this,"onFinishAll");$(this,"onToast");$(this,"lastOutcome","sold");$(this,"idx",0);$(this,"customer",W[0]);$(this,"offer",0);$(this,"marketValueAtOffer",0);$(this,"isFavorite",!1);$(this,"patience",3);$(this,"maxPatience",3);$(this,"raiseAttempts",0);$(this,"legendUsed",!1);$(this,"legendSucceeded",!1);$(this,"firstMissShieldReady",!1);$(this,"customerLeft",!1);$(this,"callbackUsed",!1);$(this,"dialogue","");$(this,"reaction","enter");$(this,"auctionTimer",null);$(this,"destroyed",!1);$(this,"busy",!1);this.root=t,this.items=i.filter(a=>a.soldPrice===void 0),this.onFinishAll=s,this.onToast=r}mount(){if(this.destroyed=!1,this.busy=!1,this.items.length===0){this.busy=!0,this.onFinishAll(this.lastOutcome);return}this.setupCustomerForCurrentItem()}destroy(){this.destroyed=!0,this.auctionTimer!==null&&(clearInterval(this.auctionTimer),this.auctionTimer=null)}refresh(){if(this.destroyed||this.busy||this.auctionTimer!==null)return;const t=this.items[this.idx];if(!t||t.soldPrice!==void 0)return;let i=!1;const s=this.customer.maxPatience+U(y.data);if(s>this.maxPatience){const a=s-this.maxPatience;this.maxPatience=s,this.customerLeft||(this.patience=Math.min(this.maxPatience,this.patience+a)),i=!0}const r=I(t,y.data);this.marketValueAtOffer>0&&r!==this.marketValueAtOffer&&(this.offer=Math.max(10,Math.round(this.offer*r/this.marketValueAtOffer)),this.marketValueAtOffer=r,i=!0),i&&this.persistTradeState(),this.renderCounter()}persistTradeState(){const t=this.items[this.idx];if(!t||t.soldPrice!==void 0){y.updateTradeState(null);return}y.updateTradeState({itemUid:t.uid,customerId:this.customer.id,offer:this.offer,isFavorite:this.isFavorite,patience:this.patience,maxPatience:this.maxPatience,raiseAttempts:this.raiseAttempts,legendUsed:this.legendUsed,legendSucceeded:this.legendSucceeded,firstMissShieldReady:this.firstMissShieldReady,customerLeft:this.customerLeft,callbackUsed:this.callbackUsed})}setupCustomerForCurrentItem(){const t=this.items[this.idx];if(!t){this.busy=!0,this.onFinishAll(this.lastOutcome);return}const i=Y[t.templateId];if(!i){this.advanceItem();return}y.discoverItemsForMuseum([i.id]).length>0&&this.onToast(g("museumAutoAddedOne"),"museum");const r=J.indexOf(t.rarity),a=y.data.activeSession?.tradeState;if(a&&a.itemUid===t.uid){const f=W.find(M=>M.id===a.customerId);if(f){ee=f.id,this.customer=f,this.offer=a.offer,this.marketValueAtOffer=I(t,y.data),this.isFavorite=a.isFavorite,this.maxPatience=Math.max(a.maxPatience,f.maxPatience+U(y.data)),this.patience=Math.max(0,Math.min(this.maxPatience,a.patience)),this.raiseAttempts=a.raiseAttempts,this.legendUsed=a.legendUsed,this.legendSucceeded=a.legendSucceeded,this.firstMissShieldReady=a.firstMissShieldReady,this.customerLeft=a.customerLeft,this.callbackUsed=!!a.callbackUsed,this.reaction=this.customerLeft?"annoyed":"idle",this.dialogue=this.customerLeft?x(f.leaveLines):this.pickContextualGreeting(t,f,r),this.renderCounter();return}}const l=te(y.data.currentLocation).order,d=Math.max(l,...y.data.unlockedLocations.map(f=>te(f).order)),u=W.filter(f=>f.minLocationOrder<=d?!0:r>=2&&f.favoriteCollections.includes(i.collection)),m=u.length>1?u.filter(f=>f.id!==ee):u,h=m.length>0?m:W,k=(y.data.upgrades.collector||0)>=5,n=[];for(const f of h)n.push(f),f.favoriteCollections.includes(i.collection)&&(n.push(f),k&&n.push(f)),f.minLocationOrder===l&&l>0&&n.push(f);const c=n[Math.floor(Math.random()*n.length)];ee=c.id,this.customer=c;const p=ye(t,c,y.data);this.offer=p.offer,this.marketValueAtOffer=I(t,y.data),this.isFavorite=p.isFavorite,this.maxPatience=c.maxPatience+U(y.data),this.patience=this.maxPatience,this.raiseAttempts=0,this.legendUsed=!1,this.legendSucceeded=!1,this.firstMissShieldReady=ge(y.data),this.customerLeft=!1,this.callbackUsed=!1,this.reaction="enter",this.dialogue=this.pickContextualGreeting(t,c,r),this.persistTradeState(),this.renderCounter()}pickContextualGreeting(t,i,s){return s>=3?this.isFavorite&&Math.random()<.25?x(i.favoriteGreetLines):x(i.rareGreetLines):t.authenticStamp||t.restored&&Math.random()<.55?x(i.restoredGreetLines):this.isFavorite&&Math.random()<.8?x(i.favoriteGreetLines):x(i.greetLines)}renderCounter(){const t=this.items[this.idx],i=Y[t.templateId];if(!i)return;const s=re[t.rarity],r=I(t,y.data),a=_(y.data),l=ae(t.rarity,y.data),d=y.data.boosters?.auctionTickets||0,u=!l&&d>0,m=J.indexOf(t.rarity)>=2,h=Math.round(this.patience/this.maxPatience*100),k=h>60?"#16BA52":h>30?"#FFAD14":"#E6224C",n=this.customerLeft?"angry":this.reaction==="annoyed"?h<=35?"angry":"neutral":this.reaction==="agree"||h>60?"happy":h>30?"neutral":"angry",c=Array.from({length:this.maxPatience},(b,w)=>{const C=w<this.patience;return`<span class="patience-seg ${C?"filled":""}" style="${C?`background:${k}`:""}"></span>`}).join(""),p=Math.round((this.offer-r)/Math.max(1,r)*100),f=p>=5?"is-good":p<=-5?"is-low":"is-fair",M=p>=5?Z(p,{signed:!0}):p<=-5?Z(p,{signed:!0}):g("marketFair"),B=ie(this.dialogue);if(this.root.innerHTML=`
      <div class="phase-trade">
        <div class="customer-card ${this.customerLeft?"customer-left":""}">
          <div class="customer-wall">
            ${be(y.data.currentLocation)}
            <div class="trade-room-top">
              <div class="trade-top-left">
                <span class="trade-step-chip" title="${g("itemCounter")} ${this.idx+1}/${this.items.length}">${this.idx+1}/${this.items.length}</span>
              </div>
              <div class="trade-top-actions">
                ${!this.customerLeft&&(a||this.raiseAttempts===0&&!this.legendUsed)&&(l||u||G.isRewardedAvailable())?`
                      <button
                        class="trade-chip-btn ${l?"is-auction-free":u?"is-auction-ticket":"is-auction"} ${l&&(y.data.missionStats?.auctions||0)===0?"is-auction-cta":""}"
                        type="button"
                        data-action="auction"
                        title="${l?g("vipAuction"):u?g("shopTicketTitle"):g("vipAuctionAd")}"
                      >
                        ${F("gavel","sm")}
                        <span>${l||u?g("vipAuction"):g("vipAuctionAd")}</span>
                        ${l?F("sparkle","sm"):u?`<span class="ticket-mini-pill">${F("ticket","xs")}×${d}</span>`:""}
                      </button>
                    `:""}
              </div>
            </div>

            <div class="customer-dialogue-zone">
              <div class="customer-bubble">${B}</div>

              <div class="customer-stage">
                <div class="customer-figure mood-${n} ${this.reaction!=="idle"?`react-${this.reaction}`:""}">${ue(this.customer.id,n,{transparent:!0})}</div>
                <div class="customer-plate">
                  <div class="customer-name-line">
                    <b>${O(this.customer.name)}</b>
                    <span class="customer-role">${O(this.customer.role)}</span>
                  </div>
                  ${this.isFavorite?`<div class="fav-pill">${F("heart","xs")} ${g("favoriteBonus")}</div>`:""}
                  <div class="patience-wrap" title="${g("patience")}: ${this.patience}/${this.maxPatience}">
                    <span class="patience-label">${g("patience")}</span>
                    <div class="patience-segments" aria-label="${this.patience}/${this.maxPatience}">${c}</div>
                    ${this.firstMissShieldReady&&!this.customerLeft?`<span class="patience-shield-pill" title="${g("charismaShieldHint")}">${we("shield","xs")}</span>`:""}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="customer-desk">
            <div class="desk-deal-row">
              <div class="desk-item-card ${m?"is-high-rar":""}" style="--rar:${s.color}; --rar-glow:${s.glow}">
                <div class="rarity-top-bar"></div>
                <div class="desk-item-art">${se(i,{size:52})}</div>
                <div class="desk-item-info">
                  <div class="desk-item-name">${O(i.name)}</div>
                  <div class="desk-item-meta">
                    <span class="rar-tag ${s.darkText?"rar-dark":""}" style="background:${s.color}">${O(s.name)}</span>
                    ${t.restored?`<span class="desk-bonus-pill is-clean">${F("check","xs")} ${g("restoreGradeClean")}${t.restoreBonusPct>0?` ${Z(t.restoreBonusPct,{signed:!0})}`:""}</span>`:""}
                    ${t.authenticStamp?`<span class="desk-bonus-pill is-authentic">${F("star","xs")} ${g("authenticTag")}</span>`:""}
                    <span class="desk-est">${D(r)}</span>
                    ${m?`<button class="desk-share-pill" type="button" data-action="tg-share" title="${g("tgShareBtn")}">
                            ${F("share","xs")}
                            <span>${g("tgShareBtn")}${Fe()?` +${X}`:""}</span>
                          </button>`:""}
                  </div>
                </div>
              </div>

              <div class="desk-offer-col">
                <div class="offer-amount">${D(this.offer)}</div>
                <span class="offer-delta ${f}">${M}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="trade-actions">
          ${this.renderTradeActionsHtml(t)}
        </div>
      </div>
    `,this.bindActionButtons(),this.root.querySelector('[data-action="auction"]')?.addEventListener("click",()=>{if(this.busy||this.destroyed)return;const b=ae(t.rarity,y.data),w=!b&&(y.data.boosters?.auctionTickets||0)>0;this.handleStartAuction(b,w)}),m){const b=this.root.querySelector('[data-action="tg-share"]');b?.addEventListener("click",()=>{if(this.busy||this.destroyed)return;z.playClick();const w=Math.max(r,this.offer);if(ze(xe(ne(),O(i.name),O(s.name),D(w))),G.haptic("success"),G.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`trade_${t.rarity}`,location_id:y.data.currentLocation}),Ee()){y.refillXray(X),z.playUpgrade(),this.onToast(`+${X} ${g("xrayScan")}!`,"xray");const C=b.querySelector("span");C&&(C.textContent=g("tgShareBtn"))}})}}bindActionButtons(){const t=this.items[this.idx];t&&(this.root.querySelector('[data-action="sell"]')?.addEventListener("click",()=>{if(this.busy||this.destroyed)return;this.lastOutcome="sold";const i=this.legendSucceeded?oe(y.data):1,s=i>1?Math.round(this.offer*i):this.offer;this.sellFor(s)}),this.root.querySelector('[data-action="raise"]')?.addEventListener("click",()=>{this.busy||this.destroyed||this.handleRaisePrice()}),this.root.querySelector('[data-action="legend"]')?.addEventListener("click",()=>{this.busy||this.destroyed||this.handleTellLegend()}),this.root.querySelector('[data-action="callback"]')?.addEventListener("click",async()=>{if(this.busy||this.destroyed||this.callbackUsed||!G.isRewardedAvailable())return;this.busy=!0,this.setActionButtonsDisabled(!0);const i=await G.showRewardedVideo();this.destroyed||(this.busy=!1,i?(this.callbackUsed=!0,this.customerLeft=!1,this.patience=1,this.reaction="enter",this.dialogue=x(this.customer.greetLines),this.persistTradeState(),z.playUpgrade(),this.renderCounter()):(this.onToast(g("adUnavailable")),this.setActionButtonsDisabled(!1)))}),this.root.querySelector('[data-action="pawn"]')?.addEventListener("click",()=>{if(this.busy||this.destroyed)return;this.lastOutcome="wholesale";const i=Math.round(I(t,y.data)*le(y.data));this.sellFor(i)}))}renderTradeActionsHtml(t){const i=I(t,y.data),s=Math.round(i*le(y.data)),r=this.legendSucceeded?oe(y.data):1,a=r>1?Math.round(this.offer*r):this.offer,l=Math.round(de(this.customer,this.raiseAttempts,y.data)*100),d=Math.round(ce(this.customer,y.data)*100);return this.customerLeft?`
        ${!this.callbackUsed&&G.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-action="callback">
                ${F("refresh","md")} ${g("callBackAd")} (${D(this.offer)})
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-action="pawn">
          ${F("cash","md")} ${g("sellCheap")} (${D(s)})
        </button>
      `:`
      <button class="btn btn-primary btn-sell-main" type="button" data-action="sell">
        ${F("cash","md")} ${g("sellNow")} ${D(a)}${r>1?' <span class="sell-tip-tag">+10%</span>':""}
      </button>
      <div class="trade-sub-row">
        <button class="btn btn-secondary btn-haggle" type="button" data-action="raise">
          ${F("trendUp","md")}
          <span class="btn-haggle-text">${g("raisePrice")} <small>(${Z(l)})</small></span>
        </button>
        <button class="btn btn-legend btn-haggle ${this.legendUsed?"btn-disabled":""}" type="button" data-action="legend" ${this.legendUsed?"disabled":""}>
          ${F("mask","md")}
          <span class="btn-haggle-text">${g("tellLegend")} <small>(${Z(d)})</small></span>
        </button>
      </div>
    `}updateCounterInPlace(t,i=!1){const s=this.root.querySelector(".customer-card"),r=this.items[this.idx];if(!s||!r){this.renderCounter();return}s.classList.toggle("customer-left",this.customerLeft);const a=this.root.querySelector(".trade-top-actions"),l=_(y.data);a&&(this.customerLeft||!l&&(this.raiseAttempts>0||this.legendUsed))&&(a.innerHTML="");const d=this.root.querySelector(".customer-bubble");d&&(d.textContent=ie(this.dialogue),d.classList.remove("bubble-pop"),d.offsetWidth,d.classList.add("bubble-pop"));const u=Math.round(this.patience/this.maxPatience*100),m=u>60?"#16BA52":u>30?"#FFAD14":"#E6224C",h=this.customerLeft?"angry":this.reaction==="annoyed"?u<=35?"angry":"neutral":this.reaction==="agree"||u>60?"happy":u>30?"neutral":"angry",k=this.root.querySelector(".customer-figure");k&&(k.className=`customer-figure mood-${h}`,k.offsetWidth,this.reaction!=="idle"&&!this.customerLeft&&k.classList.add(`react-${this.reaction}`),k.innerHTML=ue(this.customer.id,h,{transparent:!0})),Array.from(this.root.querySelectorAll(".patience-seg")).forEach((L,P)=>{const N=P<this.patience;L.classList.toggle("filled",N),L.style.background=N?m:""});const c=this.root.querySelector(".patience-wrap");if(c){c.title=`${g("patience")}: ${this.patience}/${this.maxPatience}`;const L=c.querySelector(".patience-shield-pill");L&&(!this.firstMissShieldReady||this.customerLeft)&&L.remove()}const p=I(r,y.data),f=Math.round((this.offer-p)/Math.max(1,p)*100),M=f>=5?"is-good":f<=-5?"is-low":"is-fair",B=f>=5||f<=-5?Z(f,{signed:!0}):g("marketFair"),b=this.root.querySelector(".offer-amount");b&&(b.textContent=D(this.offer),t&&(b.classList.remove("offer-bump"),b.offsetWidth,b.classList.add("offer-bump")));const w=this.root.querySelector(".offer-delta");if(w&&(w.className=`offer-delta ${M}`,w.textContent=B),i){const L=this.root.querySelector(".customer-wall");L&&$e(L,50,62,[Ce,"#E4D2FF",Le,Se],12)}const C=this.root.querySelector(".trade-actions");C&&(C.innerHTML=this.renderTradeActionsHtml(r),this.bindActionButtons())}setActionButtonsDisabled(t){this.root.querySelectorAll(".trade-actions button, .trade-chip-btn").forEach(i=>{i.classList.contains("owned")||i.dataset.action==="legend"&&this.legendUsed?i.disabled=!0:i.disabled=t})}handleRaisePrice(){if(this.customerLeft||this.busy||this.destroyed)return;const t=de(this.customer,this.raiseAttempts,y.data);this.raiseAttempts+=1;let i=!1;Math.random()<t?(this.offer=Math.round(this.offer*1.2),this.patience=Math.max(1,this.patience-1),this.reaction="agree",this.dialogue=x(this.customer.pushbackLines),z.playBidTick(),i=!0):this.firstMissShieldReady?(this.firstMissShieldReady=!1,this.reaction="annoyed",this.dialogue=x(this.customer.refuseLines),this.onToast(g("charismaShieldSaved")),z.playClick()):(this.patience-=1,this.reaction="annoyed",this.patience<=0?(this.customerLeft=!0,this.dialogue=x(this.customer.leaveLines),z.playError()):(this.dialogue=x(this.customer.refuseLines),z.playError())),this.persistTradeState(),this.updateCounterInPlace(i,!1)}handleTellLegend(){if(this.customerLeft||this.legendUsed||this.busy||this.destroyed)return;this.legendUsed=!0;const t=ce(this.customer,y.data);let i=!1;Math.random()<t?(this.legendSucceeded=!0,this.offer=Math.round(this.offer*1.35),this.reaction="agree",this.dialogue=x(this.customer.legendSuccessLines),z.playRarityFanfare("rare"),this.onToast(g("legendSuccess")),i=!0):this.firstMissShieldReady?(this.firstMissShieldReady=!1,this.reaction="annoyed",this.dialogue=x(this.customer.legendFailLines),this.onToast(g("charismaShieldSaved")),z.playClick()):(this.patience-=1,this.reaction="annoyed",this.onToast(g("legendFail")),this.patience<=0?(this.customerLeft=!0,this.dialogue=x(this.customer.leaveLines)):this.dialogue=x(this.customer.legendFailLines),z.playError()),this.persistTradeState(),this.updateCounterInPlace(i,i)}async handleStartAuction(t,i){const s=_(y.data);if(this.busy||this.destroyed||this.customerLeft||!s&&(this.raiseAttempts>0||this.legendUsed))return;this.busy=!0,this.setActionButtonsDisabled(!0);let r=!1;if(!t)if(i&&y.consumeAuctionTicket())r=!0;else{const v=await G.showRewardedVideo();if(this.destroyed)return;if(!v){this.busy=!1,this.onToast(g("adUnavailable")),this.setActionButtonsDisabled(!1);return}}const a=this.items[this.idx],l=a?Y[a.templateId]:void 0;if(!a||!l){this.busy=!1;return}ve.trackMilestone("auction_started",t?"free":r?"ticket":"ad",y.data.currentLocation,y.data.parcelsOpened);const d=I(a,y.data),u=Me(y.data,r);let m=Math.max(15,Math.round(d*u.startMult)),h=5e3;const k=[...me[ne()]??me.en];for(let v=k.length-1;v>0;v--){const S=Math.floor(Math.random()*(v+1));[k[v],k[S]]=[k[S],k[v]]}const n=k.slice(0,u.bidderCount);let c=n[0],p=5e3;const f=re[a.rarity],M=J.indexOf(a.rarity)>=2;this.root.innerHTML=`
      <div class="phase-auction">
        <div class="auction-header">${F("gavel","lg")} ${g("auctionTitle")}</div>
        <div class="auction-item-card ${M?"is-high-rar":""}" style="--rar:${f.color}; --rar-glow:${f.glow}">
          <div class="rarity-top-bar"></div>
          <div class="auction-art">${se(l,{size:96})}</div>
          <div class="auction-item-name">${O(l.name)}</div>
        </div>

        <div class="auction-timer-row">
          <span data-role="auction-status">${g("auctionEndsIn")}</span>
          <b data-role="auction-timer">${he(h/1e3,1)}</b>
        </div>

        <div class="auction-bid-box" data-role="auction-box">
          <div class="auction-leader">${g("auctionLeading")}: <b data-role="auction-leader">${c}</b></div>
          <div class="auction-price" data-role="auction-price">${D(m)}</div>
          <div class="auction-sold-stamp" data-role="auction-stamp" style="display:none">${g("auctionSold")}</div>
        </div>

        <div class="auction-bots">
          ${n.map(v=>`
                <div class="bot-chip ${v===c?"leading":""}" data-bot="${v}">
                  <span>${F("user","xs")} ${v}</span>
                </div>
              `).join("")}
        </div>

        <div class="auction-win-actions" data-role="auction-win-actions" style="display:none"></div>
      </div>
    `;const B=this.root.querySelector('[data-role="auction-status"]'),b=this.root.querySelector('[data-role="auction-timer"]'),w=this.root.querySelector('[data-role="auction-box"]'),C=this.root.querySelector('[data-role="auction-leader"]'),L=this.root.querySelector('[data-role="auction-price"]'),P=this.root.querySelector('[data-role="auction-stamp"]'),N=Array.from(this.root.querySelectorAll("[data-bot]")),K=()=>{L&&(L.classList.remove("bid-pop"),L.offsetWidth,L.classList.add("bid-pop")),w&&(w.classList.remove("bid-bump"),w.offsetWidth,w.classList.add("bid-bump"))},R=(v,S=!1)=>{B&&(B.textContent=v?g("auctionSold"):g("auctionEndsIn")),b&&(v?b.innerHTML=F("gavel","md"):b.textContent=he(h/1e3,1)),w&&w.classList.toggle("sold",v),P&&v&&(P.style.display="inline-flex"),C&&(C.textContent=c),L&&(L.textContent=D(m));for(const T of N)T.classList.toggle("leading",T.dataset.bot===c);S&&K()};z.playBidTick(),K(),this.auctionTimer=window.setInterval(()=>{if(this.destroyed){this.auctionTimer!==null&&(clearInterval(this.auctionTimer),this.auctionTimer=null);return}if(document.hidden||G.isPaused||G.isAdOpen)return;h-=100;let v=!1;if(p-h>=u.tickIntervalMs&&h>200){p=h;const S=n.filter(H=>H!==c);c=S[Math.floor(Math.random()*S.length)];const T=u.minJump+Math.random()*(u.maxJump-u.minJump);m=Math.round(m*T),z.playBidTick(),v=!0}if(h<=0){this.auctionTimer!==null&&(clearInterval(this.auctionTimer),this.auctionTimer=null),z.playGavel(),this.lastOutcome="auction",y.recordAuctionCompleted(),R(!0,!0);const S=this.root.querySelector('[data-role="auction-win-actions"]');if(S&&G.isRewardedAvailable()){const T=m*2;S.style.display="flex",S.innerHTML=`
            <button class="btn btn-primary btn-wide" type="button" data-action="auction-collect">
              ${F("cash","md")} ${g("collectNormal")} ${D(m)}
            </button>
            <button class="btn btn-ad btn-wide" type="button" data-action="auction-double">
              ${F("sparkle","sm")} ${g("auctionDoubleAd")} • ${D(T)}
            </button>
          `;let H=!1;const Q=S.querySelector('[data-action="auction-collect"]'),j=S.querySelector('[data-action="auction-double"]'),q=V=>{Q&&(Q.disabled=V),j&&(j.disabled=V)};Q?.addEventListener("click",()=>{H||this.destroyed||(H=!0,q(!0),this.busy=!1,this.sellFor(m,!0))}),j?.addEventListener("click",async()=>{if(H||this.destroyed)return;q(!0),z.playClick();const V=await G.showRewardedVideo();this.destroyed||(V?(H=!0,G.trackEvent("milestone_reached",{milestone_id:"auction_double_ad",target_id:a.rarity,location_id:y.data.currentLocation}),this.busy=!1,this.sellFor(T,!1)):(q(!1),this.onToast(g("adUnavailable"))))})}else this.busy=!1,this.sellFor(m,!0);return}else R(!1,v)},100)}sellFor(t,i=!1){if(this.busy||this.destroyed)return;const s=this.items[this.idx];s&&(s.soldPrice=t,y.updateTradeState(null),y.addMoney(t),y.saveNow(!0),i||z.playCoins(),this.onToast(`+${D(t)} • ${g("dealClosed")}`),this.advanceItem())}advanceItem(){this.idx+=1,this.idx>=this.items.length?(this.busy=!0,this.setActionButtonsDisabled(!0),this.onFinishAll(this.lastOutcome)):this.setupCustomerForCurrentItem()}}export{Xe as PhaseTrade};
