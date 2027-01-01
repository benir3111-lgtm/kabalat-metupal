/* שיחה עם המטופל: אותם משפטים, באותו סדר, בכל שפה. השורה הראשונה היא המקור בעברית.
   התרגומים לא נבדקו על ידי דובר שפה או איש רפואה */
(()=>{
const T={
he:`שלום, אני חובש. אני כאן כדי לעזור.
אפשר לענות בלחיצה על המסך.
אפשר לבדוק אותך?
מה הגיל שלך?
יש לך כאב?
איפה כואב?
כמה חזק הכאב, מ-0 עד 10?
קשה לך לנשום?
יש לך סחרחורת?
יש לך בחילה או הקאה?
נפלת או קיבלת מכה?
איבדת את ההכרה?
מתי זה התחיל?
יש לך אלרגיה לתרופות?
יש לך אחת מהמחלות האלה?
יש תרופות שלוקחים כל יום?
יש תרופה לדילול הדם?
יש היריון?
לנשום לאט ועמוק.
לא לזוז, בבקשה.
אפשר לראות את התרופות שלך?
נוסעים לבית החולים.
העזרה בדרך.
כן
לא
לא יודע
ראש
צוואר
חזה
גב
בטן
יד
רגל
לפני פחות משעה
לפני כמה שעות
אתמול או לפני כן
סוכרת
מחלת לב
לחץ דם גבוה
אסתמה
אפילפסיה
אף אחת מהן`,
en:`Hello, I am a medic. I am here to help.
You can answer by pressing the screen.
May I examine you?
How old are you?
Are you in pain?
Where does it hurt?
How strong is the pain, from 0 to 10?
Is it hard for you to breathe?
Do you feel dizzy?
Do you have nausea or vomiting?
Did you fall or get hit?
Did you lose consciousness?
When did it start?
Are you allergic to any medicine?
Do you have one of these illnesses?
Do you take medicine every day?
Do you take a blood thinner?
Are you pregnant?
Breathe slowly and deeply.
Please do not move.
Can I see your medicines?
We are going to the hospital.
Help is on the way.
Yes
No
I don't know
Head
Neck
Chest
Back
Belly
Arm
Leg
Less than an hour ago
A few hours ago
Yesterday or earlier
Diabetes
Heart disease
High blood pressure
Asthma
Epilepsy
None of them`,
ar:`مرحبًا، أنا مسعف. أنا هنا للمساعدة.
يمكنك الإجابة بالضغط على الشاشة.
هل يمكنني أن أفحصك؟
كم عمرك؟
هل تشعر بألم؟
أين الألم؟
ما شدة الألم، من 0 إلى 10؟
هل تجد صعوبة في التنفس؟
هل تشعر بدوار؟
هل لديك غثيان أو تقيؤ؟
هل سقطت أو تلقيت ضربة؟
هل فقدت الوعي؟
متى بدأ ذلك؟
هل لديك حساسية من أدوية؟
هل لديك أحد هذه الأمراض؟
هل تتناول أدوية كل يوم؟
هل تتناول دواء مميعًا للدم؟
هل يوجد حمل؟
تنفس ببطء وعمق.
من فضلك لا تتحرك.
هل يمكنني رؤية أدويتك؟
سنذهب إلى المستشفى.
المساعدة في الطريق.
نعم
لا
لا أعرف
الرأس
الرقبة
الصدر
الظهر
البطن
اليد أو الذراع
الساق
قبل أقل من ساعة
قبل عدة ساعات
أمس أو قبل ذلك
السكري
مرض في القلب
ضغط دم مرتفع
الربو
الصرع
لا شيء منها`,
ru:`Здравствуйте, я медик. Я здесь, чтобы помочь.
Можно ответить, нажав на экран.
Можно вас осмотреть?
Сколько вам лет?
У вас что-нибудь болит?
Где болит?
Насколько сильная боль, от 0 до 10?
Вам трудно дышать?
У вас кружится голова?
У вас тошнота или рвота?
Вы упали или ударились?
Вы теряли сознание?
Когда это началось?
У вас есть аллергия на лекарства?
У вас есть одна из этих болезней?
Вы принимаете лекарства каждый день?
Вы принимаете лекарство, разжижающее кровь?
Вы беременны?
Дышите медленно и глубоко.
Пожалуйста, не двигайтесь.
Можно посмотреть ваши лекарства?
Мы едем в больницу.
Помощь уже едет.
Да
Нет
Не знаю
Голова
Шея
Грудь
Спина
Живот
Рука
Нога
Меньше часа назад
Несколько часов назад
Вчера или раньше
Диабет
Болезнь сердца
Высокое давление
Астма
Эпилепсия
Ничего из этого`,
fr:`Bonjour, je suis secouriste. Je suis là pour vous aider.
Vous pouvez répondre en touchant l'écran.
Puis-je vous examiner ?
Quel âge avez-vous ?
Avez-vous mal ?
Où avez-vous mal ?
Quelle est l'intensité de la douleur, de 0 à 10 ?
Avez-vous du mal à respirer ?
Avez-vous la tête qui tourne ?
Avez-vous des nausées ou des vomissements ?
Êtes-vous tombé ou avez-vous reçu un coup ?
Avez-vous perdu connaissance ?
Quand cela a-t-il commencé ?
Êtes-vous allergique à un médicament ?
Avez-vous une de ces maladies ?
Prenez-vous des médicaments tous les jours ?
Prenez-vous un médicament qui fluidifie le sang ?
Êtes-vous enceinte ?
Respirez lentement et profondément.
Ne bougez pas, s'il vous plaît.
Puis-je voir vos médicaments ?
Nous allons à l'hôpital.
Les secours arrivent.
Oui
Non
Je ne sais pas
Tête
Cou
Poitrine
Dos
Ventre
Bras
Jambe
Il y a moins d'une heure
Il y a quelques heures
Hier ou avant
Diabète
Maladie du cœur
Tension élevée
Asthme
Épilepsie
Aucune`,
es:`Hola, soy socorrista. Estoy aquí para ayudar.
Puede responder tocando la pantalla.
¿Puedo examinarle?
¿Cuántos años tiene?
¿Tiene dolor?
¿Dónde le duele?
¿Qué tan fuerte es el dolor, de 0 a 10?
¿Le cuesta respirar?
¿Tiene mareo?
¿Tiene náuseas o vómitos?
¿Se cayó o recibió un golpe?
¿Perdió el conocimiento?
¿Cuándo empezó?
¿Es alérgico a algún medicamento?
¿Tiene alguna de estas enfermedades?
¿Toma medicamentos todos los días?
¿Toma un anticoagulante, una medicina para hacer la sangre más líquida?
¿Está embarazada?
Respire lento y profundo.
Por favor, no se mueva.
¿Puedo ver sus medicamentos?
Vamos al hospital.
La ayuda está en camino.
Sí
No
No sé
Cabeza
Cuello
Pecho
Espalda
Abdomen
Brazo
Pierna
Hace menos de una hora
Hace unas horas
Ayer o antes
Diabetes
Enfermedad del corazón
Presión alta
Asma
Epilepsia
Ninguna`,
uk:`Вітаю, я медик. Я тут, щоб допомогти.
Можна відповісти, натиснувши на екран.
Можна вас оглянути?
Скільки вам років?
У вас щось болить?
Де болить?
Наскільки сильний біль, від 0 до 10?
Вам важко дихати?
У вас паморочиться голова?
У вас нудота або блювання?
Ви впали або вдарилися?
Ви втрачали свідомість?
Коли це почалося?
У вас є алергія на ліки?
У вас є одна з цих хвороб?
Ви приймаєте ліки щодня?
Ви приймаєте ліки, що розріджують кров?
Ви вагітні?
Дихайте повільно й глибоко.
Будь ласка, не рухайтеся.
Можна подивитися ваші ліки?
Ми їдемо до лікарні.
Допомога вже їде.
Так
Ні
Не знаю
Голова
Шия
Груди
Спина
Живіт
Рука
Нога
Менше години тому
Кілька годин тому
Учора або раніше
Діабет
Хвороба серця
Високий тиск
Астма
Епілепсія
Нічого з цього`,
ro:`Bună ziua, sunt salvator. Sunt aici ca să vă ajut.
Puteți răspunde apăsând pe ecran.
Pot să vă examinez?
Ce vârstă aveți?
Vă doare ceva?
Unde vă doare?
Cât de tare vă doare, de la 0 la 10?
Respirați greu?
Aveți amețeli?
Aveți greață sau vărsături?
Ați căzut sau v-ați lovit?
V-ați pierdut cunoștința?
Când a început?
Aveți alergie la medicamente?
Aveți una dintre aceste boli?
Luați medicamente în fiecare zi?
Luați un medicament care subțiază sângele?
Sunteți însărcinată?
Respirați încet și adânc.
Vă rog să nu vă mișcați.
Pot să văd medicamentele dumneavoastră?
Mergem la spital.
Ajutorul este pe drum.
Da
Nu
Nu știu
Cap
Gât
Piept
Spate
Burtă
Braț
Picior
Acum mai puțin de o oră
Acum câteva ore
Ieri sau mai demult
Diabet
Boală de inimă
Tensiune mare
Astm
Epilepsie
Niciuna`,
tl:`Kumusta po, medic po ako. Narito ako para tumulong.
Puwede po kayong sumagot sa pagpindot sa screen.
Puwede ko po ba kayong suriin?
Ilang taon na po kayo?
May masakit po ba sa inyo?
Saan po masakit?
Gaano po kasakit, mula 0 hanggang 10?
Nahihirapan po ba kayong huminga?
Nahihilo po ba kayo?
Nasusuka o sumusuka po ba kayo?
Nahulog po ba kayo o nabunggo?
Nawalan po ba kayo ng malay?
Kailan po ito nagsimula?
May allergy po ba kayo sa gamot?
May isa po ba kayo sa mga sakit na ito?
Umiinom po ba kayo ng gamot araw-araw?
Umiinom po ba kayo ng pampalabnaw ng dugo?
Buntis po ba kayo?
Huminga po nang mabagal at malalim.
Huwag po kayong gumalaw.
Puwede ko po bang makita ang mga gamot ninyo?
Pupunta po tayo sa ospital.
Parating na po ang tulong.
Oo
Hindi
Hindi ko alam
Ulo
Leeg
Dibdib
Likod
Tiyan
Braso
Binti
Wala pang isang oras
Ilang oras na ang nakalipas
Kahapon o mas maaga pa
Diabetes
Sakit sa puso
Mataas na presyon ng dugo
Hika
Epilepsy
Wala sa mga ito`,
th:`สวัสดี ฉันเป็นเจ้าหน้าที่กู้ภัย ฉันมาช่วยคุณ
คุณตอบได้โดยแตะที่หน้าจอ
ขอตรวจร่างกายคุณได้ไหม
คุณอายุเท่าไร
คุณเจ็บหรือปวดไหม
เจ็บตรงไหน
เจ็บมากแค่ไหน จาก 0 ถึง 10
คุณหายใจลำบากไหม
คุณเวียนหัวไหม
คุณคลื่นไส้หรืออาเจียนไหม
คุณหกล้มหรือถูกกระแทกไหม
คุณหมดสติไปหรือไม่
เริ่มเป็นเมื่อไร
คุณแพ้ยาไหม
คุณมีโรคเหล่านี้ไหม
คุณกินยาทุกวันไหม
คุณกินยาละลายลิ่มเลือดไหม
คุณตั้งครรภ์ไหม
หายใจช้าๆ และลึกๆ
กรุณาอย่าขยับ
ขอดูยาของคุณได้ไหม
เรากำลังจะไปโรงพยาบาล
ความช่วยเหลือกำลังมา
ใช่
ไม่
ไม่รู้
ศีรษะ
คอ
หน้าอก
หลัง
ท้อง
แขน
ขา
ไม่ถึงหนึ่งชั่วโมงที่แล้ว
หลายชั่วโมงที่แล้ว
เมื่อวานหรือก่อนหน้านั้น
เบาหวาน
โรคหัวใจ
ความดันโลหิตสูง
หอบหืด
ลมชัก
ไม่มีเลย`,
hi:`नमस्ते, मैं मेडिक हूँ। मैं मदद के लिए यहाँ हूँ।
आप स्क्रीन दबाकर जवाब दे सकते हैं।
क्या मैं आपकी जाँच कर सकता हूँ?
आपकी उम्र क्या है?
क्या आपको दर्द है?
दर्द कहाँ है?
दर्द कितना तेज़ है, 0 से 10 तक?
क्या साँस लेने में दिक्कत है?
क्या चक्कर आ रहा है?
क्या जी मिचला रहा है या उल्टी हो रही है?
क्या आप गिरे या चोट लगी?
क्या आप बेहोश हुए थे?
यह कब शुरू हुआ?
क्या आपको किसी दवा से एलर्जी है?
क्या आपको इनमें से कोई बीमारी है?
क्या आप रोज़ दवा लेते हैं?
क्या आप खून पतला करने की दवा लेते हैं?
क्या आप गर्भवती हैं?
धीरे और गहरी साँस लें।
कृपया हिलें नहीं।
क्या मैं आपकी दवाएँ देख सकता हूँ?
हम अस्पताल जा रहे हैं।
मदद आ रही है।
हाँ
नहीं
पता नहीं
सिर
गर्दन
छाती
पीठ
पेट
बाँह
पैर
एक घंटे से कम पहले
कुछ घंटे पहले
कल या उससे पहले
डायबिटीज़
दिल की बीमारी
हाई ब्लड प्रेशर
अस्थमा
मिर्गी
इनमें से कोई नहीं`,
am:`ሰላም፣ የሕክምና ረዳት ነኝ። ለመርዳት ነው የመጣሁት።
ስክሪኑን በመንካት መመለስ ይችላሉ።
ልመረምርዎ እችላለሁ?
ዕድሜዎ ስንት ነው?
ሕመም አለዎት?
የት ነው የሚያምዎት?
ሕመሙ ምን ያህል ከባድ ነው፣ ከ0 እስከ 10?
መተንፈስ ይከብድዎታል?
ያዞርዎታል?
ማቅለሽለሽ ወይም ማስታወክ አለዎት?
ወድቀዋል ወይም ተመትተዋል?
ራስዎን ስተው ነበር?
መቼ ጀመረ?
ለመድኃኒት አለርጂ አለዎት?
ከእነዚህ በሽታዎች አንዱ አለዎት?
በየቀኑ መድኃኒት ይወስዳሉ?
ደም የሚያቀጥን መድኃኒት ይወስዳሉ?
እርጉዝ ነዎት?
በዝግታና በጥልቀት ይተንፍሱ።
እባክዎ አይንቀሳቀሱ።
መድኃኒቶችዎን ማየት እችላለሁ?
ወደ ሆስፒታል እንሄዳለን።
እርዳታ በመንገድ ላይ ነው።
አዎ
አይ
አላውቅም
ራስ
አንገት
ደረት
ጀርባ
ሆድ
ክንድ
እግር
ከአንድ ሰዓት በታች
ከጥቂት ሰዓታት በፊት
ትናንት ወይም ከዚያ በፊት
ስኳር በሽታ
የልብ በሽታ
ከፍተኛ የደም ግፊት
አስም
የሚጥል በሽታ
አንዳቸውም የለም`,
yi:`שלום, איך בין א חובש. איך בין דא צו העלפן.
איר קענט ענטפערן דורך דריקן אויפן סקרין.
מעג איך אייך אונטערזוכן?
ווי אלט זענט איר?
טוט אייך עפעס וויי?
וואו טוט וויי?
ווי שטארק איז דער ווייטיק, פון 0 ביז 10?
איז אייך שווער צו אטעמען?
שווינדלט אייך דער קאפ?
האט איר ניט־גוטקייט אדער ברעכן?
זענט איר געפאלן אדער באקומען א קלאפ?
האט איר פארלוירן דאס באוואוסטזיין?
ווען האט עס זיך אנגעהויבן?
האט איר אן אלערגיע צו מעדיצינען?
האט איר איינע פון די קראנקייטן?
נעמט איר מעדיצינען יעדן טאג?
נעמט איר א מעדיצין וואס מאכט דין דאס בלוט?
זענט איר שוואנגער?
אטעמט לאנגזאם און טיף.
ביטע רירט אייך נישט.
קען איך זען אייערע מעדיצינען?
מיר פארן אין שפיטאל.
הילף איז אויפן וועג.
יא
ניין
איך ווייס נישט
קאפ
האלדז
ברוסט
רוקן
בויך
האנט
פוס
ווייניגער ווי א שעה צוריק
עטליכע שעה צוריק
נעכטן אדער פריער
צוקער
הארץ־קראנקייט
הויכער בלוט־דרוק
אסטמע
עפילעפסיע
קיינע פון זיי`};
const L={};for(const k in T)L[k]=T[k].split('\n').map(x=>x.trim());
const yn=(y,n)=>({a:[[23,y],[24,n],[25,'']]});
/* q = מספר המשפט. a = תשובות: [מספר המשפט, מה נרשם באירוע]. many = כמה תשובות יחד. מה שלא ידוע לא נרשם, ונשאר ברשימת החסרים */
window.TALK={L,open:[0,1],say:[18,19,20,21,22],q:[
 {q:2,...yn('','')},
 {q:3,age:1},
 {q:4,...yn('כאב','ללא כאב')},
 {q:5,many:1,a:[[26,'כאב ראש'],[27,'כאב בצוואר'],[28,'כאב בחזה'],[29,'כאב גב'],[30,'כאב בטן'],[31,'כאב ביד'],[32,'כאב ברגל']]},
 {q:6,scale:1},
 {q:7,...yn('קוצר נשימה','אין קוצר נשימה')},
 {q:8,...yn('סחרחורת','אין סחרחורת')},
 {q:9,...yn('בחילה או הקאה','אין בחילה')},
 {q:10,...yn('נפילה או מכה','אין נפילה')},
 {q:11,b:1,...yn('היה איבוד הכרה','אין איבוד הכרה')},
 {q:12,a:[[33,'התחיל לפני פחות משעה'],[34,'התחיל לפני כמה שעות'],[35,'התחיל אתמול או לפני כן']]},
 {q:13,b:1,...yn('יש אלרגיה לתרופה','אין אלרגיה לתרופות')},
 {q:14,b:1,many:1,none:41,a:[[36,'ברקע סוכרת'],[37,'ברקע מחלת לב'],[38,'ברקע יתר לחץ דם'],[39,'ברקע אסטמה'],[40,'ברקע אפילפסיה'],[41,'אין סוכרת, אין מחלת לב, אין יתר לחץ דם, אין אסטמה, אין אפילפסיה']]},
 {q:15,b:1,...yn('לוקח תרופות קבועות','ללא תרופות קבועות')},
 {q:16,b:1,...yn('לוקח מדללי דם','לא לוקח מדללי דם')},
 {q:17,b:1,...yn('הריון','אין הריון')}]};
})();
