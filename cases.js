// Fallstudien – wie in der Fachkundeprüfung: eine Geschichte, mehrere Fragen.
// Jede Fallstudie ist eine Funktion, die die Hilfsfunktionen bekommt und ein Objekt zurückgibt.
// make() erzeugt bei jedem Start neue Zahlen (bei Rechenfällen) und liefert Geschichte + Fragen.
// Frage-Typen: {type:'num', q, a, u, dec, s:[Schritte], w, war, wtr}  ·  {type:'mc', q, o:[...], c:[richtige Indizes], w, war, wtr}
// w = Erklärung Deutsch, war = Arabisch, wtr = Türkisch.  Inhalte: eigene Formulierungen, Stand Dez. 2026.
window.CASES_SRC = [

// ===================== PBefG =====================
({}) => ({
  id:'pbefg-anfrage', subj:'pbefg', kind:'law', n:5,
  t:'Die erste Konzession', ar:'أول ترخيص', tr:'İlk ruhsat',
  lead:'Murat will ein Taxiunternehmen mit 3 Fahrzeugen gründen. Was braucht er?',
  arLead:'مراد بدو يفتح شركة تاكسي فيها 3 سيارات. شو بيلزمه؟',
  trLead:'Murat 3 araçlı bir taksi şirketi kurmak istiyor. Neye ihtiyacı var?',
  make(){return{
    story:`Murat Kaya (34) fährt seit 6 Jahren als angestellter Taxifahrer in Bielefeld. Jetzt will er sich selbstständig machen und ein eigenes Taxiunternehmen mit 3 Fahrzeugen gründen.
Er hat 5.000 € auf dem Konto. Die Fachkundeprüfung bei der IHK hat er noch nicht gemacht. Sein Bruder Emre, der bereits die Fachkunde hat, würde als Betriebsleiter einsteigen.
Murat möchte außerdem später Flughafenfahrten anbieten, bei denen Kunden nur über eine App vorbestellen.`,
    arStory:`مراد بدو يفتح شركة تاكسي بـ3 سيارات. عنده 5000 يورو، وما قدّم امتحان الكفاءة لسا. أخوه عنده الكفاءة وممكن يكون مدير التشغيل. وبعدين بدو يعمل رحلات مطار بالحجز المسبق عن طريق تطبيق.`,
    trStory:`Murat 3 araçlı bir taksi şirketi kurmak istiyor. 5.000 € birikimi var, yeterlilik sınavına henüz girmedi. Kardeşi Emre’nin yeterliliği var ve işletme müdürü olabilir. Sonra uygulama üzerinden ön rezervasyonlu havalimanı yolculukları yapmak istiyor.`,
    qs:[
     {type:'mc',q:'Bei welcher Stelle beantragt Murat die Genehmigung?',o:['Bei der Genehmigungsbehörde der Stadt bzw. des Landkreises','Bei der IHK','Beim Finanzamt','Bei der Straßenverkehrsbehörde'],c:[0],
      w:'Die Genehmigung nach PBefG erteilt die Genehmigungsbehörde der Stadt oder des Landkreises. Die IHK nimmt nur die Fachkundeprüfung ab.',
      war:'الترخيص بيطلع من دائرة الترخيص بالمدينة أو المقاطعة (Landkreis). غرفة التجارة IHK بس بتعمل امتحان الكفاءة.',
      wtr:'Ruhsatı şehrin veya ilçenin (Landkreis) ruhsat dairesi verir. IHK sadece yeterlilik sınavını yapar.'},
     {type:'num',q:'Wie viel Eigenkapital muss Murat für 3 Taxis mindestens nachweisen?',a:6750,u:'€',dec:0,s:['3 Fahrzeuge × 2.250 € = 6.750 €'],
      w:'Für die finanzielle Leistungsfähigkeit gilt: 2.250 € Eigenkapital pro Fahrzeug. Murat hat nur 5.000 € – das reicht nicht.',
      war:'لازم يثبت رأس مال 2250 يورو عن كل سيارة. يعني 3 × 2250 = 6750 يورو. مراد معه بس 5000، فما بيكفي.',
      wtr:'Araç başına 2.250 € öz sermaye gerekir: 3 × 2.250 = 6.750 €. Murat’ın sadece 5.000 €’su var, yetmez.'},
     {type:'mc',q:'Murat hat keine Fachkundeprüfung. Kann er trotzdem eine Genehmigung bekommen?',o:['Ja, wenn ein fachlich geeigneter Betriebsleiter (z. B. Emre) die Führung übernimmt','Nein, nie','Ja, die Fachkunde braucht man erst nach 2 Jahren','Ja, wenn er lange genug als Fahrer gearbeitet hat'],c:[0],
      w:'Die fachliche Eignung kann der Inhaber selbst oder ein angestellter Betriebsleiter nachweisen. Berufserfahrung als Fahrer ersetzt die Fachkunde nicht.',
      war:'الكفاءة المهنية ممكن يثبتها صاحب الشركة أو مدير تشغيل موظف (Betriebsleiter). الخبرة كسائق ما بتغني عن الامتحان.',
      wtr:'Mesleki yeterliliği işletme sahibi ya da çalışan bir işletme müdürü (Betriebsleiter) kanıtlayabilir. Şoförlük deneyimi sınavın yerini tutmaz.'},
     {type:'mc',q:'Für wie lange bekommt Murat seine erste Taxi-Genehmigung höchstens?',o:['2 Jahre','5 Jahre','10 Jahre','unbefristet'],c:[0],
      w:'Die erstmalige Taxi-Genehmigung gilt höchstens 2 Jahre (Mietwagen: 5 Jahre). Eine Verlängerung ist danach bis zu 5 Jahre möglich – nur auf Antrag.',
      war:'أول ترخيص تاكسي مدته سنتين بالكتير (المِيتفاغن 5 سنين). بعدين ممكن تجديده لحد 5 سنين، بس بطلب.',
      wtr:'İlk taksi ruhsatı en fazla 2 yıl geçerlidir (kiralık araç: 5 yıl). Sonra başvuruyla 5 yıla kadar uzatılabilir.'},
     {type:'mc',q:'Für die Flughafenfahrten, die nur per App vorbestellt werden, will Murat einen Mietwagen einsetzen. Was gilt dann?',o:['Rückkehrpflicht zum Betriebssitz nach jeder Fahrt, außer es liegt schon ein neuer Auftrag vor','Der Mietwagen darf am Taxistand am Flughafen warten','Er muss den Taxitarif berechnen','Er darf ein Taxischild auf das Dach setzen'],c:[0],
      w:'Mietwagen fahren nur auf Vorbestellung und müssen nach der Fahrt zum Betriebssitz zurückkehren, wenn kein neuer Auftrag vorliegt (§ 49 PBefG). Taxistand, Taxischild und Taxitarif sind tabu.',
      war:'الميتفاغن بيشتغل بس بالحجز المسبق، ولازم يرجع على مقر الشركة بعد الرحلة إذا ما في طلب جديد. ممنوع يوقف بموقف التاكسي أو يحط شارة تاكسي.',
      wtr:'Kiralık araç sadece ön siparişle çalışır ve yeni sipariş yoksa yolculuktan sonra işletme merkezine dönmek zorundadır. Taksi durağı, taksi tabelası ve taksi tarifesi yasaktır.'}
    ]}}
}),
({}) => ({
  id:'pbefg-nacht', subj:'pbefg', kind:'law', n:5,
  t:'Eine Nacht am Taxistand', ar:'ليلة بموقف التاكسي', tr:'Taksi durağında bir gece',
  lead:'Fahrerin Sandra erlebt in einer Nachtschicht mehrere schwierige Fahrgäste.',
  arLead:'السائقة ساندرا بتواجه كذا زبون صعب بشفت الليل.',
  trLead:'Şoför Sandra bir gece vardiyasında birkaç zor yolcuyla karşılaşıyor.',
  make(){return{
    story:`Sandra fährt Taxi in der Nachtschicht. Um 23:40 Uhr will ein Fahrgast nur 600 Meter zum Bahnhof fahren. Sandra findet die Fahrt zu kurz.
Um 1:15 Uhr steigt ein stark betrunkener Mann ein, der kaum stehen kann und laut pöbelt.
Um 2:30 Uhr bietet ein Stammkunde an: „Mach mir 20 % Rabatt auf den Taxameterpreis, dann fahre ich immer mit dir.“
Um 4:00 Uhr wird Sandra zu einer Fahrt in die Nachbarstadt 70 km außerhalb des Pflichtfahrgebiets gerufen.`,
    arStory:`ساندرا بشفت الليل: زبون بدو مشوار قصير كتير، رجّال سكران كتير، زبون دايم بدو خصم 20%، وطلب رحلة لمدينة تانية برّا منطقة الإلزام.`,
    trStory:`Sandra gece vardiyasında: çok kısa yol isteyen bir yolcu, aşırı sarhoş bir adam, %20 indirim isteyen düzenli bir müşteri ve zorunlu bölgenin dışında başka bir şehre yolculuk talebi.`,
    qs:[
     {type:'mc',q:'Darf Sandra die kurze Fahrt zum Bahnhof (600 m) ablehnen?',o:['Nein, im Pflichtfahrgebiet gilt die Beförderungspflicht – auch für kurze Fahrten','Ja, Fahrten unter 1 km darf man ablehnen','Ja, nachts gilt keine Beförderungspflicht','Ja, wenn sie freundlich bleibt'],c:[0],
      w:'Taxis haben im Pflichtfahrgebiet Beförderungspflicht. Eine kurze Strecke ist kein Grund zur Ablehnung.',
      war:'التاكسي عليه واجب النقل (Beförderungspflicht) بمنطقة الإلزام. قصر المشوار مش سبب للرفض.',
      wtr:'Taksinin zorunlu bölgede taşıma yükümlülüğü vardır. Kısa mesafe reddetme sebebi değildir.'},
     {type:'mc',q:'Darf Sandra den stark betrunkenen, pöbelnden Mann ablehnen?',o:['Ja, stark betrunkene oder berauschte Personen sind eine Ausnahme von der Beförderungspflicht','Nein, sie muss jeden befördern','Nur wenn er nicht bezahlen kann','Nur mit Erlaubnis der Polizei'],c:[0],
      w:'Ausnahmen von der Beförderungspflicht sind u. a. stark betrunkene oder berauschte Personen, ansteckend Kranke und Gefahr für Fahrer oder Fahrzeug.',
      war:'من الاستثناءات من واجب النقل: الشخص السكران كتير أو المخدّر، المريض بمرض معدي، أو إذا في خطر على السائق أو السيارة.',
      wtr:'Taşıma yükümlülüğünün istisnaları: aşırı sarhoş veya uyuşturucu etkisindeki kişiler, bulaşıcı hastalar ve şoför ya da araç için tehlike.'},
     {type:'mc',q:'Darf Sandra dem Stammkunden 20 % Rabatt auf den Taxameterpreis geben?',o:['Nein, im Pflichtfahrgebiet gilt die Tarifpflicht – der Tarif darf weder über- noch unterschritten werden','Ja, Rabatte sind immer erlaubt','Ja, aber nur nachts','Ja, wenn er bar bezahlt'],c:[0],
      w:'Tarifpflicht: Im Pflichtfahrgebiet muss genau der festgesetzte Tarif berechnet werden – weder mehr noch weniger.',
      war:'واجب التعرفة (Tarifpflicht): لازم تحسب التعرفة المحددة بالضبط، لا أكتر ولا أقل.',
      wtr:'Tarife yükümlülüğü: Zorunlu bölgede belirlenen tarife tam olarak uygulanmalıdır, ne fazla ne eksik.'},
     {type:'mc',q:'Die Fahrt geht 70 km in eine Stadt außerhalb des Pflichtfahrgebiets. Was stimmt?',o:['Sandra muss diese Fahrt nicht annehmen; der Preis kann vorher frei vereinbart werden','Sie muss die Fahrt annehmen und den Taxitarif berechnen','Taxis dürfen das Pflichtfahrgebiet nie verlassen','Für diese Fahrt braucht sie eine Mietwagen-Genehmigung'],c:[0],
      w:'Außerhalb des Pflichtfahrgebiets gibt es keine Beförderungs- und Tarifpflicht. Der Preis kann vor Fahrtbeginn frei vereinbart werden – ohne Vereinbarung gilt der Tarif.',
      war:'برّا منطقة الإلزام ما في واجب نقل ولا واجب تعرفة. الأحسن تتفق على السعر قبل ما تبلّش.',
      wtr:'Zorunlu bölgenin dışında taşıma ve tarife yükümlülüğü yoktur. Fiyat yolculuktan önce serbestçe kararlaştırılabilir.'},
     {type:'mc',q:'Wie viel Umsatzsteuer gilt für die 70-km-Fahrt in die Nachbarstadt?',o:['19 %','7 %','0 %','Das entscheidet der Fahrgast'],c:[0],
      w:'Taxi: 7 % innerhalb der Gemeinde oder bis 50 km. Über die Gemeindegrenze UND über 50 km: 19 %.',
      war:'التاكسي: 7% جوّا البلدية أو لحد 50 كم. إذا طلعت برّا البلدية وكانت أكتر من 50 كم: 19%.',
      wtr:'Taksi: belediye içinde veya 50 km’ye kadar %7. Belediye sınırının dışına VE 50 km’den fazla: %19.'}
    ]}}
}),

// ===================== Gewerberecht =====================
({}) => ({
  id:'gewerbe-gruendung', subj:'gewerberecht', kind:'law', n:5,
  t:'Zwei Freunde gründen eine Firma', ar:'صاحبين بيأسسوا شركة', tr:'İki arkadaş şirket kuruyor',
  lead:'Ali und Jonas wollen zusammen ein Taxiunternehmen – welche Rechtsform passt?',
  arLead:'علي ويوناس بدهم يفتحوا شركة تاكسي سوا. أي شكل قانوني بيناسبهم؟',
  trLead:'Ali ve Jonas birlikte bir taksi şirketi kurmak istiyor. Hangi şirket türü uygun?',
  make(){return{
    story:`Ali und Jonas wollen gemeinsam ein Taxiunternehmen mit 4 Fahrzeugen gründen. Jonas hat ein Haus, das er auf keinen Fall verlieren möchte, falls das Unternehmen Schulden macht.
Ali schlägt eine GbR vor, weil sie „einfach und billig“ sei. Jonas möchte lieber eine GmbH, hat aber nur 8.000 € Startkapital.
Als Namen wollen sie „TaxiKing“ verwenden.`,
    arStory:`علي ويوناس بدهم شركة تاكسي بـ4 سيارات. يوناس ما بدو يخسر بيته إذا الشركة صار عليها ديون. علي بدو GbR، يوناس بدو GmbH بس معه 8000 يورو بس. الاسم: TaxiKing.`,
    trStory:`Ali ve Jonas 4 araçlı bir taksi şirketi kurmak istiyor. Jonas, şirket borçlanırsa evini kaybetmek istemiyor. Ali GbR öneriyor, Jonas GmbH istiyor ama sadece 8.000 € sermayesi var. İsim: TaxiKing.`,
    qs:[
     {type:'mc',q:'Wie haften Ali und Jonas in einer GbR?',o:['Unbeschränkt, auch mit ihrem Privatvermögen (also auch mit Jonas’ Haus)','Nur mit dem Geld, das sie eingezahlt haben','Gar nicht','Nur bis 25.000 €'],c:[0],
      w:'In Personengesellschaften (GbR, OHG) haften die Gesellschafter grundsätzlich unbeschränkt – auch privat.',
      war:'بالشركات الشخصية (GbR, OHG) الشركاء مسؤولين بدون حدود، حتى من أملاكهم الخاصة.',
      wtr:'Şahıs şirketlerinde (GbR, OHG) ortaklar sınırsız sorumludur – özel mal varlıklarıyla da.'},
     {type:'mc',q:'Wie viel Stammkapital braucht eine GmbH mindestens?',o:['25.000 €','1 €','8.000 €','50.000 €'],c:[0],
      w:'Die GmbH braucht mindestens 25.000 € Stammkapital, einen notariellen Vertrag und den Eintrag ins Handelsregister.',
      war:'الـGmbH بدها رأس مال 25000 يورو على الأقل، وعقد عند الكاتب العدل، وتسجيل بالسجل التجاري.',
      wtr:'GmbH için en az 25.000 € esas sermaye, noter sözleşmesi ve ticaret siciline kayıt gerekir.'},
     {type:'mc',q:'Mit 8.000 € wollen beide trotzdem beschränkt haften. Welche Rechtsform passt?',o:['UG (haftungsbeschränkt)','OHG','Einzelunternehmen','GbR'],c:[0],
      w:'Die UG (haftungsbeschränkt) ist die „Mini-GmbH“: ab 1 € Stammkapital, Haftung nur mit dem Gesellschaftsvermögen. Ein Teil des Gewinns muss zurückgelegt werden, bis 25.000 € erreicht sind.',
      war:'الـUG هي "GmbH صغيرة": بتبلّش من 1 يورو، والمسؤولية بس من أموال الشركة. لازم يحطوا جزء من الربح على جنب لحد ما يوصلوا 25000.',
      wtr:'UG (sınırlı sorumlu) “mini GmbH”dir: 1 € sermayeyle kurulur, sorumluluk sadece şirket varlığıyla sınırlıdır. 25.000 €’ya ulaşana kadar kârın bir kısmı ayrılmalıdır.'},
     {type:'mc',q:'Welche Pflichtmitgliedschaften hat das neue Taxiunternehmen?',o:['IHK','Berufsgenossenschaft Verkehr (BG Verkehr)','Bundesverband Taxi und Mietwagen','Taxizentrale'],c:[0,1],
      w:'Pflicht sind IHK und BG Verkehr. Verband und Taxizentrale sind freiwillig.',
      war:'العضوية الإلزامية: غرفة التجارة IHK والـBG Verkehr. الاتحاد ومركز التاكسي اختياريين.',
      wtr:'Zorunlu üyelikler: IHK ve BG Verkehr. Dernek ve taksi merkezi isteğe bağlıdır.'},
     {type:'mc',q:'Sie gründen eine UG. Wie muss der Firmenname geschrieben werden?',o:['Mit Rechtsformzusatz, z. B. „TaxiKing UG (haftungsbeschränkt)“','Einfach „TaxiKing“','Nur mit den Vornamen der Gründer','Der Name ist egal'],c:[0],
      w:'Gesellschaften müssen den Rechtsformzusatz im Firmennamen führen. Der Name darf nicht irreführend sein.',
      war:'الشركات لازم تكتب نوعها القانوني بالاسم، متل "TaxiKing UG (haftungsbeschränkt)". والاسم ما لازم يكون مضلّل.',
      wtr:'Şirketler unvanlarında şirket türünü belirtmek zorundadır, örn. “TaxiKing UG (haftungsbeschränkt)”. İsim yanıltıcı olmamalıdır.'}
    ]}}
}),
({}) => ({
  id:'gewerbe-verkauf', subj:'gewerberecht', kind:'law', n:4,
  t:'Herr Schulz geht in Rente', ar:'السيد شولتس بيتقاعد', tr:'Bay Schulz emekli oluyor',
  lead:'Ein Unternehmer will seine Konzession an einen Kollegen verkaufen.',
  arLead:'صاحب شركة بدو يبيع ترخيصه لزميل.',
  trLead:'Bir işletmeci ruhsatını bir meslektaşına satmak istiyor.',
  make(){return{
    story:`Taxiunternehmer Schulz (66) will in Rente gehen. Er hat 2 Taxi-Konzessionen und 2 Fahrzeuge. Kollegin Petrova will ihm „nur die Konzessionen“ für 30.000 € abkaufen – die alten Fahrzeuge will sie nicht.
Schulz hat noch 4.000 € Schulden bei einer Werkstatt. Einen Kunden fährt er seit Jahren: Die Bestellungen kommen über die Taxizentrale.`,
    arStory:`شولتس بدو يتقاعد وعنده ترخيصين تاكسي وسيارتين. بتروفا بدها تشتري "بس التراخيص" بـ30000 يورو. عليه ديون 4000 يورو للكراج.`,
    trStory:`Schulz emekli olmak istiyor; 2 taksi ruhsatı ve 2 aracı var. Petrova “sadece ruhsatları” 30.000 €’ya almak istiyor. Schulz’un tamirhaneye 4.000 € borcu var.`,
    qs:[
     {type:'mc',q:'Darf Schulz die Konzessionen allein (ohne Unternehmen) verkaufen?',o:['Nein, eine Konzession kann nur mit dem Unternehmen oder einem abgrenzbaren Unternehmensteil übertragen werden','Ja, Konzessionen sind frei handelbar','Ja, aber nur an Verwandte','Ja, nach 10 Jahren'],c:[0],
      w:'§ 2 PBefG: Die Genehmigung kann nicht isoliert verkauft werden – nur zusammen mit dem Unternehmen bzw. einem abgrenzbaren Teil, und die Behörde muss zustimmen.',
      war:'حسب § 2 PBefG: ما بتنباع الترخيص لحالها – بس مع الشركة أو جزء منها، ولازم الدائرة توافق.',
      wtr:'§ 2 PBefG: Ruhsat tek başına satılamaz – sadece işletmeyle veya ayrılabilir bir işletme parçasıyla birlikte, ve dairenin onayıyla.'},
     {type:'mc',q:'Was geht beim Verkauf des Unternehmens auf Petrova über?',o:['Rechte und Pflichten – auch die Schulden bei der Werkstatt','Nur die Konzessionen','Nur die Fahrzeuge','Nur die Kunden'],c:[0],
      w:'Beim Unternehmenskauf gehen Rechte und Pflichten über, auch Schulden. Deshalb vorher alles genau prüfen.',
      war:'لما تشتري الشركة، بتنتقل الحقوق والواجبات، حتى الديون. عشان هيك لازم تفحص كل شي قبل.',
      wtr:'İşletme satışında haklar ve yükümlülükler – borçlar dahil – devredilir. Bu yüzden önceden her şey kontrol edilmelidir.'},
     {type:'mc',q:'Ein Kunde bestellt über die Taxizentrale. Zwischen wem besteht der Beförderungsvertrag?',o:['Zwischen dem Taxiunternehmer und dem Fahrgast','Zwischen Zentrale und Fahrgast','Zwischen Fahrer und Zentrale','Es gibt keinen Vertrag'],c:[0],
      w:'Die Zentrale vermittelt nur (Vermittlungsvertrag). Der Beförderungsvertrag besteht zwischen Unternehmer und Fahrgast.',
      war:'المركز بس وسيط (عقد وساطة). عقد النقل بين صاحب التاكسي والراكب.',
      wtr:'Merkez sadece aracılık eder (aracılık sözleşmesi). Taşıma sözleşmesi işletmeci ile yolcu arasındadır.'},
     {type:'mc',q:'Welche Vertragsart ist der Beförderungsvertrag?',o:['Werkvertrag – geschuldet ist der Erfolg (Ankunft am Ziel)','Dienstvertrag','Kaufvertrag','Mietvertrag'],c:[0],
      w:'Der Beförderungsvertrag ist ein Werkvertrag (§ 631 BGB): Der Unternehmer schuldet den Erfolg – den Fahrgast sicher ans Ziel zu bringen.',
      war:'عقد النقل هو عقد عمل/مقاولة (Werkvertrag): المطلوب النتيجة، يعني توصل الراكب لمكانه.',
      wtr:'Taşıma sözleşmesi bir eser sözleşmesidir (Werkvertrag): borçlu olunan sonuçtur – yolcuyu hedefe ulaştırmak.'}
    ]}}
}),

// ===================== Arbeitsrecht =====================
({}) => ({
  id:'arbeit-neuer-fahrer', subj:'arbeitsrecht', kind:'mix', n:5,
  t:'Der neue Fahrer', ar:'السائق الجديد', tr:'Yeni şoför',
  lead:'Ein Unternehmer stellt einen Fahrer ein: Vertrag, Probezeit, Pausen, Lohn.',
  arLead:'صاحب شركة بيوظّف سائق: العقد، فترة التجربة، الاستراحة، الراتب.',
  trLead:'Bir işletmeci şoför işe alıyor: sözleşme, deneme süresi, molalar, ücret.',
  make({rnd,fmt,r2}){const h=rnd(120,170,5),ml=13.90,pay=r2(h*ml);return{
    story:`Taxiunternehmerin Weber stellt zum 1. März den Fahrer Hasan ein. Sie vereinbaren alles mündlich am Telefon. Hasan soll ${h} Stunden im Monat arbeiten und den Mindestlohn bekommen (13,90 € pro Stunde, Stand 2026).
Eine Probezeit von 6 Monaten wird vereinbart. In seiner ersten Schicht fährt Hasan 9,5 Stunden. Zwischen den Fahrten wartet er insgesamt 2 Stunden am Taxistand und meint, das sei seine Pause.`,
    arStory:`السيدة فيبر وظّفت حسن بالتلفون. بيشتغل ${h} ساعة بالشهر بالحد الأدنى للأجور 13,90 يورو. فترة تجربة 6 شهور. أول شفت 9,5 ساعات، واستنى ساعتين بموقف التاكسي وقال هاي استراحته.`,
    trStory:`Weber, Hasan’ı telefonda sözlü olarak işe aldı. Ayda ${h} saat asgari ücretle (13,90 €) çalışacak. 6 ay deneme süresi var. İlk vardiyası 9,5 saat; durakta 2 saat bekledi ve bunun mola olduğunu düşünüyor.`,
    qs:[
     {type:'mc',q:'Ist der mündliche Arbeitsvertrag gültig?',o:['Ja, aber die wesentlichen Bedingungen müssen schriftlich festgehalten werden (Nachweisgesetz)','Nein, ein Arbeitsvertrag ist nur schriftlich gültig','Nur mit Notar','Nur wenn ein Zeuge dabei war'],c:[0],
      w:'Ein Arbeitsvertrag ist auch mündlich gültig. Nach dem Nachweisgesetz müssen die wesentlichen Bedingungen aber schriftlich ausgehändigt werden (spätestens am 1. Arbeitstag für die wichtigsten Punkte).',
      war:'عقد العمل الشفهي صالح، بس حسب قانون الإثبات لازم الشروط الأساسية تنكتب وتنعطى للموظف.',
      wtr:'Sözlü iş sözleşmesi geçerlidir, ama Kanıt Kanunu’na göre temel şartlar yazılı olarak verilmelidir.'},
     {type:'num',q:'Wie viel Bruttolohn bekommt Hasan im Monat mindestens?',a:pay,u:'€',s:[`${h} Std × 13,90 € = ${fmt(pay)} €`],
      w:'Bruttolohn = Stunden × Stundenlohn. Der Mindestlohn darf nicht unterschritten werden.',
      war:'الراتب الإجمالي = عدد الساعات × أجر الساعة. ممنوع يكون أقل من الحد الأدنى.',
      wtr:'Brüt ücret = saat × saat ücreti. Asgari ücretin altına inilemez.'},
     {type:'mc',q:'Welche Kündigungsfrist gilt während der Probezeit?',o:['2 Wochen','4 Wochen zum 15. oder Monatsende','1 Monat','Keine'],c:[0],
      w:'In der Probezeit (höchstens 6 Monate) gilt eine Kündigungsfrist von 2 Wochen.',
      war:'بفترة التجربة (6 شهور بالكتير) مدة الإنذار أسبوعين.',
      wtr:'Deneme süresinde (en fazla 6 ay) fesih bildirim süresi 2 haftadır.'},
     {type:'mc',q:'Hasan arbeitet 9,5 Stunden. Wie viel Pause steht ihm mindestens zu?',o:['45 Minuten','30 Minuten','15 Minuten','60 Minuten'],c:[0],
      w:'Mehr als 6 Stunden: 30 Minuten Pause, mehr als 9 Stunden: 45 Minuten.',
      war:'أكتر من 6 ساعات: نص ساعة استراحة. أكتر من 9 ساعات: 45 دقيقة.',
      wtr:'6 saatten fazla: 30 dakika mola. 9 saatten fazla: 45 dakika.'},
     {type:'mc',q:'Ist die Wartezeit am Taxistand eine Pause?',o:['Nein, Wartezeit am Taxistand ist Arbeitszeit','Ja, jede Wartezeit ist Pause','Nur wenn er im Auto sitzt','Nur nachts'],c:[0],
      w:'Am Taxistand muss der Fahrer jederzeit bereit sein. Das ist Arbeitszeit (Bereitschaft), keine Pause.',
      war:'بموقف التاكسي السائق لازم يكون جاهز. هاد وقت عمل، مش استراحة.',
      wtr:'Durakta şoför her an hazır olmalıdır. Bu çalışma süresidir, mola değildir.'}
    ]}}
}),
({}) => ({
  id:'arbeit-kuendigung', subj:'arbeitsrecht', kind:'law', n:4,
  t:'Kündigung per WhatsApp', ar:'فصل عن طريق واتساب', tr:'WhatsApp ile fesih',
  lead:'Ein Unternehmer kündigt einer langjährigen Fahrerin per Nachricht.',
  arLead:'صاحب شركة بيفصل سائقة قديمة برسالة.',
  trLead:'Bir işletmeci uzun süredir çalışan bir şoförü mesajla işten çıkarıyor.',
  make(){return{
    story:`Unternehmer Brandt schickt der Fahrerin Elena am 3. Mai eine WhatsApp-Nachricht: „Ich kündige dir. Letzter Arbeitstag ist der 31. Mai.“
Elena arbeitet seit 6 Jahren bei ihm. Sie ist im 4. Monat schwanger, was Brandt weiß. Im Betrieb arbeiten 7 Fahrer, ein Betriebsrat existiert nicht.`,
    arStory:`براندت بعت لإيلينا رسالة واتساب إنه فصلها. هي بتشتغل عنده من 6 سنين، وحامل بالشهر الرابع.`,
    trStory:`Brandt, Elena’ya WhatsApp’tan işten çıkarma mesajı gönderdi. Elena 6 yıldır orada çalışıyor ve 4 aylık hamile.`,
    qs:[
     {type:'mc',q:'Ist die Kündigung per WhatsApp wirksam?',o:['Nein, eine Kündigung muss schriftlich mit Originalunterschrift erfolgen','Ja, wenn die Nachricht gelesen wurde','Ja, WhatsApp gilt als schriftlich','Nur mit Lesebestätigung'],c:[0],
      w:'Kündigungen müssen schriftlich mit eigenhändiger Unterschrift erfolgen. E-Mail, SMS, WhatsApp oder Fax sind unwirksam.',
      war:'الفصل لازم يكون مكتوب على ورق وموقّع بخط اليد. إيميل، رسالة، واتساب أو فاكس ما بيمشوا.',
      wtr:'Fesih, ıslak imzalı yazılı belgeyle yapılmalıdır. E-posta, SMS, WhatsApp veya faks geçersizdir.'},
     {type:'mc',q:'Welche Kündigungsfrist hätte Brandt nach 6 Jahren Betriebszugehörigkeit einhalten müssen?',o:['2 Monate zum Monatsende','4 Wochen','2 Wochen','6 Monate'],c:[0],
      w:'Verlängerte Fristen für den Arbeitgeber: ab 2 Jahren 1 Monat, ab 5 Jahren 2 Monate, ab 8 Jahren 3 Monate … jeweils zum Monatsende.',
      war:'مدد إنذار أطول على صاحب العمل: بعد سنتين شهر، بعد 5 سنين شهرين، بعد 8 سنين 3 شهور... لآخر الشهر.',
      wtr:'İşveren için uzatılmış süreler: 2 yıldan sonra 1 ay, 5 yıldan sonra 2 ay, 8 yıldan sonra 3 ay … ay sonuna.'},
     {type:'mc',q:'Elena ist schwanger. Was gilt?',o:['Sie hat Sonderkündigungsschutz – eine Kündigung ist grundsätzlich unzulässig','Sie darf mit 2 Wochen Frist gekündigt werden','Schwangerschaft spielt keine Rolle','Nur der Betriebsrat entscheidet'],c:[0],
      w:'Schwangere (bis 4 Monate nach der Entbindung) haben Sonderkündigungsschutz. Eine Kündigung ist nur in seltenen Ausnahmen mit Zustimmung der Behörde möglich.',
      war:'الحامل (ولحد 4 شهور بعد الولادة) عندها حماية خاصة من الفصل. الفصل ممنوع إلا باستثناءات نادرة وبموافقة الدائرة.',
      wtr:'Hamileler (doğumdan sonra 4 aya kadar) özel fesih korumasına sahiptir. Fesih sadece nadir istisnalarda ve resmi onayla mümkündür.'},
     {type:'mc',q:'Elena will klagen. Wo und wie?',o:['Beim Arbeitsgericht – in der 1. Instanz ohne Anwaltspflicht','Beim Amtsgericht mit Anwalt','Bei der IHK','Beim Landesarbeitsgericht direkt'],c:[0],
      w:'Erste Instanz ist das Arbeitsgericht; dort besteht keine Anwaltspflicht. Erst ab dem Landesarbeitsgericht braucht man einen Anwalt.',
      war:'أول درجة هي محكمة العمل، وهناك مش لازم محامي. من محكمة العمل بالولاية وطالع لازم محامي.',
      wtr:'İlk derece iş mahkemesidir; orada avukat zorunlu değildir. Eyalet iş mahkemesinden itibaren avukat gerekir.'}
    ]}}
}),

// ===================== Kaufmännisch / Finanzen =====================
({}) => ({
  id:'kfm-neues-taxi', subj:'kaufmaennisch', kind:'calc', n:5,
  t:'Ein neues Taxi im Juli', ar:'تاكسي جديد بشهر 7', tr:'Temmuz’da yeni bir taksi',
  lead:'Kauf, Abschreibung, Privatnutzung: Was steht in der Steuer?',
  arLead:'شراء، إهلاك، استعمال خاص: شو بيطلع بالضريبة؟',
  trLead:'Alım, amortisman, özel kullanım: Vergide ne çıkar?',
  make({rnd,fmt,r2}){const p=rnd(36000,52000,500),ue=rnd(600,1200,50),rab=rnd(1000,3000,250),ak=p+ue-rab,m=rnd(4,10),mon=13-m,ja=ak/6,erst=ja/12*mon,bl=rnd(45000,62000,1000);
  const MN=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'][m-1];return{
    story:`Taxiunternehmer Okafor kauft im ${MN} ein neues Taxi. Kaufpreis: ${fmt(p,0)} € netto. Dazu kommen ${fmt(ue,0)} € netto Überführungskosten. Der Händler gibt ihm ${fmt(rab,0)} € Rabatt.
Okafor ist vorsteuerabzugsberechtigt. Die Nutzungsdauer laut AfA-Tabelle beträgt 6 Jahre. Er nutzt das Fahrzeug auch privat; der Bruttolistenpreis beträgt ${fmt(bl,0)} €. Ein Fahrtenbuch führt er nicht.`,
    arStory:`أوكافور اشترى تاكسي جديد بشهر ${m}. السعر ${fmt(p,0)} صافي + ${fmt(ue,0)} تكاليف نقل − ${fmt(rab,0)} خصم. الإهلاك على 6 سنين. وبيستعمله كمان للخاص، وسعر القائمة الإجمالي ${fmt(bl,0)}.`,
    trStory:`Okafor ${m}. ayda yeni bir taksi alıyor: ${fmt(p,0)} € net + ${fmt(ue,0)} € nakliye − ${fmt(rab,0)} € indirim. Kullanım ömrü 6 yıl. Aracı özel olarak da kullanıyor; brüt liste fiyatı ${fmt(bl,0)} €.`,
    qs:[
     {type:'num',q:'Wie hoch sind die Anschaffungskosten (netto)?',a:ak,u:'€',s:[`${fmt(p,0)} + ${fmt(ue,0)} − ${fmt(rab,0)} = ${fmt(ak)} €`],
      w:'Anschaffungskosten = Kaufpreis + Nebenkosten (z. B. Überführung) − Rabatt. Die Umsatzsteuer gehört nicht dazu, weil Okafor Vorsteuer abziehen darf.',
      war:'تكلفة الشراء = السعر + المصاريف الجانبية (متل النقل) − الخصم. الضريبة مش داخلة لأنه بيسترجعها.',
      wtr:'Alış maliyeti = fiyat + yan masraflar (örn. nakliye) − indirim. KDV dahil değildir, çünkü Okafor ön vergiyi düşebilir.'},
     {type:'num',q:'Wie hoch ist die AfA für ein volles Jahr?',a:r2(ja),u:'€',s:[`${fmt(ak)} ÷ 6 = ${fmt(ja)} €`],
      w:'Lineare AfA: Anschaffungskosten ÷ Nutzungsdauer.',
      war:'الإهلاك الخطي: تكلفة الشراء ÷ سنين الاستعمال.',
      wtr:'Doğrusal amortisman: alış maliyeti ÷ kullanım ömrü.'},
     {type:'num',q:`Wie hoch ist die AfA im Kaufjahr (Kauf im ${MN})?`,a:r2(erst),u:'€',s:[`${MN} bis Dezember = ${mon} Monate`,`${fmt(ja)} ÷ 12 × ${mon} = ${fmt(erst)} €`],
      w:'Im Kaufjahr nur zeitanteilig: ab dem Kaufmonat (der Kaufmonat zählt voll).',
      war:'بسنة الشراء بس جزء: من شهر الشراء لآخر السنة (شهر الشراء بينحسب كامل).',
      wtr:'Alış yılında sadece orantılı: alış ayından yıl sonuna kadar (alış ayı tam sayılır).'},
     {type:'num',q:'Wie hoch ist der private Nutzungswert pro Monat nach der 1-%-Regel?',a:r2(bl/100),u:'€',s:[`1 % von ${fmt(bl,0)} € = ${fmt(bl/100)} €`],
      w:'1-%-Regel: Jeden Monat 1 % des Bruttolistenpreises als private Nutzung versteuern (ohne Fahrtenbuch).',
      war:'قاعدة 1%: كل شهر 1% من سعر القائمة الإجمالي بيتسجّل كاستعمال خاص (بدون دفتر رحلات).',
      wtr:'%1 kuralı: Her ay brüt liste fiyatının %1’i özel kullanım olarak vergilendirilir (seyir defteri yoksa).'},
     {type:'mc',q:'Okafor hätte das Taxi auch leasen können. Was wäre dann anders?',o:['Die Leasingraten sind Betriebsausgaben; eine AfA gibt es nicht, weil der Leasinggeber Eigentümer bleibt','Er könnte trotzdem AfA machen','Leasing ist für Taxis verboten','Er wäre sofort Eigentümer'],c:[0],
      w:'Beim Leasing bleibt der Leasinggeber Eigentümer. Die Raten sind Betriebsausgaben – AfA macht nur der Eigentümer.',
      war:'بالليزنغ الشركة المؤجّرة بتضل صاحبة السيارة. الأقساط مصاريف تشغيل، والإهلاك بس للمالك.',
      wtr:'Leasingde araç leasing şirketinin malı kalır. Taksitler işletme gideridir; amortismanı sadece mal sahibi yapar.'}
    ]}}
}),
({}) => ({
  id:'kfm-ust-quartal', subj:'kaufmaennisch', kind:'calc', n:5,
  t:'Die Umsatzsteuer-Voranmeldung', ar:'الإقرار المسبق لضريبة المبيعات', tr:'KDV ön beyannamesi',
  lead:'Fahrten mit 7 % und 19 %, Vorsteuer aus Rechnungen – wie hoch ist die Zahllast?',
  arLead:'رحلات بـ7% و19%، وضريبة مدفوعة على الفواتير – قديش لازم تدفع؟',
  trLead:'%7 ve %19’luk yolculuklar, faturalardaki ön vergi – ödenecek vergi ne kadar?',
  make({rnd,fmt,r2}){const b7=rnd(14000,26000,50),b19=rnd(2000,6000,50),v=rnd(900,2400,10),u7=b7/1.07*0.07,u19=b19/1.19*0.19,za=u7+u19-v;return{
    story:`Taxiunternehmerin Nowak hat im März folgende Bruttoumsätze (alle Fahrten mit dem Taxi):
– Fahrten innerhalb der Stadt und bis 50 km: ${fmt(b7)} € brutto
– Fahrten über die Stadtgrenze und über 50 km: ${fmt(b19)} € brutto
Aus Rechnungen für Tanken, Werkstatt und Funk hat sie ${fmt(v)} € Vorsteuer. Sie gibt die Voranmeldung monatlich ab.`,
    arStory:`نوفاك عندها بشهر 3: رحلات بـ7% بقيمة ${fmt(b7)} إجمالي، ورحلات بـ19% بقيمة ${fmt(b19)} إجمالي. والضريبة المدفوعة على الفواتير ${fmt(v)}.`,
    trStory:`Nowak’ın Mart ayında %7’lik yolculukları ${fmt(b7)} € brüt, %19’luk yolculukları ${fmt(b19)} € brüt. Faturalardan ${fmt(v)} € ön vergisi var.`,
    qs:[
     {type:'num',q:'Wie viel Umsatzsteuer steckt in den 7-%-Fahrten?',a:r2(u7),u:'€',s:[`${fmt(b7)} ÷ 1,07 × 0,07 = ${fmt(u7)} €`],
      w:'Aus dem Brutto die Steuer herausrechnen: Brutto ÷ 1,07 × 0,07. Nicht einfach 7 % vom Brutto!',
      war:'بتطلّع الضريبة من الإجمالي: الإجمالي ÷ 1,07 × 0,07. مش 7% من الإجمالي مباشرة!',
      wtr:'Vergi brütten çıkarılır: brüt ÷ 1,07 × 0,07. Brütün doğrudan %7’si değil!'},
     {type:'num',q:'Wie viel Umsatzsteuer steckt in den 19-%-Fahrten?',a:r2(u19),u:'€',s:[`${fmt(b19)} ÷ 1,19 × 0,19 = ${fmt(u19)} €`],
      w:'Gleiches Prinzip mit 19 %: Brutto ÷ 1,19 × 0,19.',
      war:'نفس الطريقة بـ19%: الإجمالي ÷ 1,19 × 0,19.',
      wtr:'Aynı yöntem %19 ile: brüt ÷ 1,19 × 0,19.'},
     {type:'num',q:'Wie hoch ist die Zahllast an das Finanzamt?',a:r2(za),u:'€',s:[`${fmt(u7)} + ${fmt(u19)} = ${fmt(u7+u19)} € Umsatzsteuer`,`− ${fmt(v)} € Vorsteuer = ${fmt(za)} €`],
      w:'Zahllast = Umsatzsteuer − Vorsteuer. Ist das Ergebnis negativ, bekommt man eine Erstattung.',
      war:'المبلغ المستحق = ضريبة المبيعات − الضريبة المدفوعة. إذا طلع بالسالب، بترجعلك مصاري.',
      wtr:'Ödenecek vergi = satış KDV’si − ön vergi. Sonuç eksiyse iade alınır.'},
     {type:'mc',q:'Bis wann muss Nowak die Voranmeldung für März abgeben?',o:['Bis zum 10. April (elektronisch)','Bis zum 31. März','Bis zum 31. Dezember','Bis zum 15. Mai'],c:[0],
      w:'Die Umsatzsteuer-Voranmeldung ist elektronisch bis zum 10. des Folgemonats abzugeben (§ 18 UStG).',
      war:'الإقرار المسبق لازم ينبعت إلكترونياً لحد يوم 10 من الشهر اللي بعده.',
      wtr:'Ön beyanname elektronik olarak takip eden ayın 10’una kadar verilmelidir.'},
     {type:'mc',q:'Eine Krankenfahrt mit dem MIETWAGEN über 20 km – welcher Steuersatz?',o:['19 %','7 %','0 %','Hängt von der Krankenkasse ab'],c:[0],
      w:'Mietwagen: immer 19 % – auch bei Krankenfahrten. Nur das Taxi bekommt bis 50 km bzw. innerorts 7 %.',
      war:'الميتفاغن دايماً 19%، حتى رحلات المرضى. بس التاكسي بياخد 7% لحد 50 كم أو جوّا البلد.',
      wtr:'Kiralık araç: her zaman %19 – hasta taşımada da. Sadece taksi 50 km’ye kadar veya şehir içinde %7 alır.'}
    ]}}
}),
({}) => ({
  id:'kfm-offene-rechnung', subj:'kaufmaennisch', kind:'mix', n:4,
  t:'Die Firma zahlt nicht', ar:'الشركة ما دفعت', tr:'Firma ödemiyor',
  lead:'Eine Firmenkundin zahlt eine Sammelrechnung nicht – Mahnung, Zinsen, Verjährung.',
  arLead:'شركة زبونة ما دفعت فاتورة مجمّعة – إنذار، فوايد، تقادم.',
  trLead:'Kurumsal bir müşteri toplu faturayı ödemiyor – ihtar, faiz, zamanaşımı.',
  make({rnd,fmt,r2}){const K=rnd(1800,6500,50),z=rnd(8,12)/1,t=rnd(30,120,10),zi=K*z/100*t/360;return{
    story:`Taxiunternehmer Demir fährt seit Monaten für die Firma Holz-Meyer GmbH. Am 20. Dezember 2025 stellt er eine Sammelrechnung über ${fmt(K)} € aus. Die Firma zahlt nicht.
Demir schickt im Februar 2026 eine Mahnung per Post. Sein Steuerberater sagt, er könne ${z} % Verzugszinsen verlangen.`,
    arStory:`دمير عمل فاتورة مجمّعة ${fmt(K)} يورو لشركة بتاريخ 20.12.2025، والشركة ما دفعت. بعت إنذار بالبريد. الفايدة ${z}%.`,
    trStory:`Demir 20.12.2025’te bir şirkete ${fmt(K)} € toplu fatura kesti, şirket ödemedi. Posta ile ihtar gönderdi. Faiz %${z}.`,
    qs:[
     {type:'num',q:`Wie viel Verzugszinsen fallen für ${t} Tage an? (deutsche Zinsmethode, 360 Tage)`,a:r2(zi),u:'€',s:[`${fmt(K)} × ${z} ÷ 100 × ${t} ÷ 360 = ${fmt(zi)} €`],
      w:'Zinsen = Kapital × Zinssatz ÷ 100 × Tage ÷ 360 (ein Jahr = 360 Tage, ein Monat = 30 Tage).',
      war:'الفايدة = المبلغ × النسبة ÷ 100 × الأيام ÷ 360 (السنة 360 يوم، الشهر 30 يوم).',
      wtr:'Faiz = anapara × faiz oranı ÷ 100 × gün ÷ 360 (yıl = 360 gün, ay = 30 gün).'},
     {type:'mc',q:'Wann verjährt Demirs Forderung (Rechnung vom 20.12.2025)?',o:['Am 31.12.2028','Am 20.12.2028','Am 31.12.2026','Nie'],c:[0],
      w:'Regelverjährung 3 Jahre. Sie beginnt am Ende des Jahres, in dem die Forderung entstanden ist: 31.12.2025 + 3 Jahre = 31.12.2028.',
      war:'التقادم العادي 3 سنين، وبيبلّش من آخر السنة اللي صار فيها الدين: 31.12.2025 + 3 = 31.12.2028.',
      wtr:'Olağan zamanaşımı 3 yıldır ve alacağın doğduğu yılın sonunda başlar: 31.12.2025 + 3 yıl = 31.12.2028.'},
     {type:'mc',q:'Hemmt die einfache Mahnung per Post die Verjährung?',o:['Nein – nur z. B. ein gerichtlicher Mahnbescheid, eine Klage, eine Teilzahlung oder ein Schuldanerkenntnis','Ja, jede Mahnung stoppt die Verjährung','Ja, wenn sie per Einschreiben kommt','Ja, für 6 Monate'],c:[0],
      w:'Eine einfache Mahnung hemmt die Verjährung nicht. Hemmung z. B. durch Mahnbescheid, Klage, Teilzahlung oder Schuldanerkenntnis.',
      war:'الإنذار العادي ما بيوقّف التقادم. اللي بيوقّفه: أمر دفع من المحكمة، دعوى، دفعة جزئية أو اعتراف بالدين.',
      wtr:'Basit bir ihtar zamanaşımını durdurmaz. Durduran şeyler: mahkeme ödeme emri, dava, kısmi ödeme veya borç ikrarı.'},
     {type:'mc',q:'Die Holz-Meyer GmbH ist zahlungsunfähig. Was muss die Geschäftsführung tun?',o:['Unverzüglich Insolvenz beantragen – sonst droht Insolvenzverschleppung','Abwarten, bis sich die Lage bessert','Privatinsolvenz beantragen','Nichts, eine GmbH haftet nicht'],c:[0],
      w:'Bei Zahlungsunfähigkeit oder Überschuldung muss unverzüglich Insolvenz beantragt werden. Privatinsolvenz gibt es nur für natürliche Personen.',
      war:'إذا الشركة ما عادت تقدر تدفع، لازم تقدّم طلب إفلاس فوراً، وإلا بتصير جريمة تأخير الإفلاس.',
      wtr:'Ödeme aczi veya borca batıklık durumunda derhal iflas başvurusu yapılmalıdır; aksi hâlde iflas erteleme suçu oluşur.'}
    ]}}
}),

// ===================== Kostenrechnung =====================
({}) => ({
  id:'kosten-etaxi', subj:'kostenrechnung', kind:'calc', n:6,
  t:'Umstellung auf E-Taxis', ar:'تحويل الأسطول لسيارات كهربا', tr:'Elektrikli taksiye geçiş',
  lead:'Ein Unternehmer ersetzt seine Hybrid-Flotte durch Elektro-Taxis. Lohnt sich das?',
  arLead:'صاحب شركة بيبدّل سيارات الهايبرد بسيارات كهربا. بتوفّي؟',
  trLead:'Bir işletmeci hibrit filosunu elektrikli taksilerle değiştiriyor. Değer mi?',
  make({rnd,fmt,r2}){const n=rnd(3,8),km=rnd(50000,90000,1000),l=r2(rnd(45,65)/10),bp=r2(rnd(165,195)/100),kwh=rnd(16,22),hof=rnd(60,80,5),sp=r2(rnd(25,32)/100),op=r2(rnd(49,69)/100),
  pr=rnd(38000,52000,500),nd=6,lp=Math.ceil(n/2),lpk=rnd(2000,6000,250),lnd=5;
  const alt=n*km*l/100*bp,mix=(hof*sp+(100-hof)*op)/100,stromJ=km*kwh/100*mix,neu=n*stromJ,spar=alt-neu,afa=n*pr/nd,lafa=lp*lpk/lnd;return{
  story:`Taxiunternehmer Yilmaz hat ${n} Hybrid-Taxis. Jedes Taxi fährt ${fmt(km,0)} km im Jahr und verbraucht ${fmt(l,1)} l Benzin auf 100 km. Der Liter kostet ${fmt(bp)} € netto.
Er ersetzt alle Fahrzeuge auf einmal durch Elektro-Taxis. Ein E-Taxi kostet ${fmt(pr,0)} € netto und wird linear über ${nd} Jahre abgeschrieben. Ein E-Taxi verbraucht ${kwh} kWh auf 100 km; die Fahrleistung bleibt gleich.
${hof} % des Stroms lädt er auf dem Betriebshof für ${fmt(sp)} €/kWh, den Rest an öffentlichen Ladesäulen für ${fmt(op)} €/kWh (alle Preise netto).
Auf dem Betriebshof baut er ${lp} Ladepunkte für je ${fmt(lpk,0)} € netto; sie werden über ${lnd} Jahre linear abgeschrieben.`,
  arStory:`صاحب تاكسي عنده ${n} سيارات هايبرد، وبدّلهم كلهم مرة وحدة بسيارات كهربا. كل الأرقام اللي بتلزمك موجودة بالقصة: خدها وحلّ خطوة خطوة.`,
  trStory:`Bir taksi işletmecisinin ${n} hibrit aracı var ve hepsini bir kerede elektrikli araçlarla değiştiriyor. Gereken tüm sayılar hikâyede: adım adım çöz.`,
  qs:[
   {type:'num',q:'Wie hoch sind die Benzinkosten der ganzen Flotte (alte Fahrzeuge) pro Jahr?',a:r2(alt),u:'€',s:[`${n} × ${fmt(km,0)} km × ${fmt(l,1)} l ÷ 100 = ${fmt(n*km*l/100)} l`,`× ${fmt(bp)} €/l = ${fmt(alt)} €`],
    w:'Liter = Taxis × km × Verbrauch ÷ 100 (der Verbrauch gilt pro 100 km). Dann mal den Literpreis.',war:'عدد اللترات = السيارات × الكيلومترات × الاستهلاك ÷ 100. بعدين × سعر اللتر.',wtr:'Litre = taksi sayısı × km × tüketim ÷ 100. Sonra litre fiyatıyla çarp.'},
   {type:'num',q:'Wie hoch ist der durchschnittliche Strompreis pro kWh (gemischt aus Betriebshof und öffentlich)?',a:r2(mix),u:'€/kWh',s:[`${hof} % × ${fmt(sp)} + ${100-hof} % × ${fmt(op)}`,`= ${fmt(mix,4)} €/kWh`],
    w:'Mischpreis: Jeder Preis zählt so viel, wie oft dort geladen wird. Anteil Betriebshof × Preis + Anteil öffentlich × Preis.',war:'السعر المتوسط: كل سعر بينحسب حسب نسبة الشحن عنده. نسبة الحوش × سعره + نسبة الشحن العام × سعره.',wtr:'Ortalama fiyat: her fiyat, orada şarj edilen oran kadar sayılır. Garaj payı × fiyat + kamu payı × fiyat.'},
   {type:'num',q:'Wie hoch sind die Stromkosten der ganzen Flotte pro Jahr?',a:r2(neu),u:'€',s:[`Pro Taxi: ${fmt(km,0)} × ${kwh} ÷ 100 = ${fmt(km*kwh/100,0)} kWh`,`× ${fmt(mix,4)} €/kWh = ${fmt(stromJ)} €`,`× ${n} Taxis = ${fmt(neu)} €`],
    w:'kWh pro Taxi = km × Verbrauch ÷ 100. Mal den Mischpreis aus Frage 2, dann mal die Anzahl der Taxis.',war:'الكيلوواط لكل سيارة = كم × الاستهلاك ÷ 100. × السعر المتوسط، وبعدين × عدد السيارات.',wtr:'Taksi başına kWh = km × tüketim ÷ 100. Ortalama fiyatla, sonra taksi sayısıyla çarp.'},
   {type:'num',q:'Wie viel spart er pro Jahr bei den Energiekosten (Benzin minus Strom)?',a:r2(spar),u:'€',s:[`${fmt(alt)} − ${fmt(neu)} = ${fmt(spar)} €`],
    w:'Ersparnis = alte Energiekosten (Benzin) minus neue Energiekosten (Strom).',war:'التوفير = تكلفة البنزين القديمة − تكلفة الكهربا الجديدة.',wtr:'Tasarruf = eski enerji maliyeti (benzin) − yeni enerji maliyeti (elektrik).'},
   {type:'num',q:'Wie hoch ist die jährliche Abschreibung (AfA) für alle neuen E-Taxis?',a:r2(afa),u:'€',s:[`${n} × ${fmt(pr,0)} € = ${fmt(n*pr,0)} €`,`÷ ${nd} Jahre = ${fmt(afa)} €`],
    w:'Lineare AfA: Kaufpreis aller Taxis ÷ Nutzungsdauer in Jahren.',war:'الإهلاك الخطي: سعر كل السيارات ÷ سنين الاستعمال.',wtr:'Doğrusal amortisman: tüm taksilerin fiyatı ÷ kullanım ömrü.'},
   {type:'num',q:'Wie hoch ist die jährliche AfA für alle Ladepunkte auf dem Betriebshof?',a:r2(lafa),u:'€',s:[`${lp} × ${fmt(lpk,0)} € = ${fmt(lp*lpk,0)} €`,`÷ ${lnd} Jahre = ${fmt(lafa)} €`],
    w:'Genauso wie bei den Taxis: Preis aller Ladepunkte ÷ Nutzungsdauer.',war:'نفس الشي: سعر كل نقاط الشحن ÷ سنين الاستعمال.',wtr:'Taksilerdeki gibi: tüm şarj noktalarının fiyatı ÷ kullanım ömrü.'}
  ]}}
}),
({}) => ({
  id:'kosten-tagesumsatz', subj:'kostenrechnung', kind:'calc', n:5,
  t:'Was muss ein Taxi pro Tag einfahren?', ar:'قديش لازم يجيب التاكسي باليوم؟', tr:'Bir taksi günde ne kazanmalı?',
  lead:'Fixe und variable Kosten, Mindestumsatz, Gewinnschwelle.',
  arLead:'تكاليف ثابتة ومتغيرة، الحد الأدنى للدخل، نقطة التعادل.',
  trLead:'Sabit ve değişken maliyetler, asgari ciro, başabaş noktası.',
  make({rnd,fmt,r2}){const fix=rnd(38000,62000,500),km=rnd(55000,85000,1000),vk=r2(rnd(18,32)/100),tage=rnd(280,330),erl=r2(rnd(170,240)/100);
  const vges=km*vk,ges=fix+vges,ft=fix/tage,mt=ges/tage,db=erl-vk,be=Math.ceil(fix/db);return{
  story:`Unternehmerin Kovač plant für das nächste Jahr mit einem Taxi:
– Fixkosten (Versicherung, Steuer, Fahrerlohn, AfA, Funk …): ${fmt(fix,0)} € im Jahr
– variable Kosten (Kraftstoff, Reifen, Wartung): ${fmt(vk)} € pro km
– geplante Fahrleistung: ${fmt(km,0)} km im Jahr, davon sind etwa 55 % Besetztkilometer
– Einsatztage: ${tage}
Im Durchschnitt nimmt sie ${fmt(erl)} € netto pro gefahrenem Kilometer ein (alle km eingerechnet).`,
  arStory:`كوفاتش بتخطط لتاكسي: تكاليف ثابتة ${fmt(fix,0)} بالسنة، متغيرة ${fmt(vk)} لكل كم، ${fmt(km,0)} كم بالسنة، ${tage} يوم شغل، والدخل ${fmt(erl)} صافي لكل كم.`,
  trStory:`Kovač bir taksi için plan yapıyor: yıllık sabit maliyet ${fmt(fix,0)} €, km başına değişken ${fmt(vk)} €, yılda ${fmt(km,0)} km, ${tage} çalışma günü, km başına ${fmt(erl)} € net gelir.`,
  qs:[
   {type:'num',q:'Wie hoch sind die variablen Kosten im Jahr?',a:r2(vges),u:'€',s:[`${fmt(km,0)} km × ${fmt(vk)} €/km = ${fmt(vges)} €`],
    w:'Variable Kosten hängen von den Kilometern ab: km × variable Kosten pro km.',war:'التكاليف المتغيرة بتعتمد على الكيلومترات: كم × التكلفة لكل كم.',wtr:'Değişken maliyetler kilometreye bağlıdır: km × km başına değişken maliyet.'},
   {type:'num',q:'Wie hoch sind die Fixkosten pro Einsatztag?',a:r2(ft),u:'€',s:[`${fmt(fix,0)} € ÷ ${tage} Tage = ${fmt(ft)} €`],
    w:'Fixkosten pro Tag = Fixkosten ÷ Einsatztage.',war:'التكاليف الثابتة باليوم = الثابتة ÷ أيام الشغل.',wtr:'Günlük sabit maliyet = sabit maliyetler ÷ çalışma günleri.'},
   {type:'num',q:'Welchen Umsatz (netto) muss das Taxi pro Einsatztag mindestens machen, damit alle Kosten gedeckt sind?',a:r2(mt),u:'€',s:[`Gesamtkosten = ${fmt(fix,0)} + ${fmt(vges)} = ${fmt(ges)} €`,`÷ ${tage} Tage = ${fmt(mt)} €`],
    w:'Mindestumsatz pro Tag = alle Kosten (fix + variabel) ÷ Einsatztage. Weniger Umsatz heißt Verlust.',war:'الحد الأدنى للدخل باليوم = كل التكاليف ÷ أيام الشغل. أقل من هيك يعني خسارة.',wtr:'Günlük asgari ciro = tüm maliyetler ÷ çalışma günleri. Daha azı zarar demektir.'},
   {type:'num',q:'Wie hoch ist der Deckungsbeitrag pro km?',a:r2(db),u:'€',s:[`${fmt(erl)} − ${fmt(vk)} = ${fmt(db)} €/km`],
    w:'Deckungsbeitrag = Erlös pro km minus variable Kosten pro km. Er „deckt“ die Fixkosten.',war:'هامش المساهمة = الدخل لكل كم − التكلفة المتغيرة لكل كم. هاد اللي بيغطي التكاليف الثابتة.',wtr:'Katkı payı = km başına gelir − km başına değişken maliyet. Sabit maliyetleri karşılar.'},
   {type:'num',q:'Ab wie vielen Kilometern im Jahr erreicht sie die Gewinnschwelle?',a:be,u:'km',dec:0,s:[`${fmt(fix,0)} € ÷ ${fmt(db)} €/km = ${fmt(fix/db)} km`,`aufgerundet: ${fmt(be,0)} km`],
    w:'Gewinnschwelle = Fixkosten ÷ Deckungsbeitrag pro km. Immer aufrunden.',war:'نقطة التعادل = التكاليف الثابتة ÷ هامش المساهمة لكل كم. دايماً قرّب لفوق.',wtr:'Başabaş = sabit maliyetler ÷ km başına katkı payı. Her zaman yukarı yuvarla.'}
  ]}}
}),
({}) => ({
  id:'kosten-unfall', subj:'kostenrechnung', kind:'calc', n:4,
  t:'Unfall: 12 Tage in der Werkstatt', ar:'حادث: 12 يوم بالكراج', tr:'Kaza: 12 gün serviste',
  lead:'Ein Taxi steht nach einem unverschuldeten Unfall still. Wie viel Nutzungsausfall?',
  arLead:'تاكسي واقف بعد حادث مش غلطته. قديش التعويض؟',
  trLead:'Kusursuz bir kazadan sonra taksi duruyor. Kullanım kaybı ne kadar?',
  make({rnd,fmt,r2}){const ju=rnd(70000,110000,1000),t=rnd(280,320),kmT=rnd(180,280,10),vk=r2(rnd(18,30)/100),d=rnd(8,15);
  const nt=ju/1.07/t,ve=kmT*vk,pt=nt-ve,an=pt*d;return{
  story:`Ein Lkw fährt auf das Taxi von Unternehmer Rossi auf. Der Lkw-Fahrer ist schuld. Das Taxi steht ${d} Tage in der Werkstatt; ein Ersatzfahrzeug gibt es nicht.
Rossi hat im letzten Jahr ${fmt(ju,0)} € brutto Umsatz gemacht (alles 7 %), an ${t} Einsatztagen. Das Taxi fährt im Schnitt ${kmT} km pro Tag; die variablen Kosten betragen ${fmt(vk)} € pro km. Die Fixkosten und der Fahrerlohn laufen weiter.`,
  arStory:`شاحنة صدمت تاكسي روسي، والغلط على السائق التاني. التاكسي واقف ${d} أيام. الدخل السنوي ${fmt(ju,0)} إجمالي على ${t} يوم، ${kmT} كم باليوم، والتكلفة المتغيرة ${fmt(vk)} لكل كم.`,
  trStory:`Bir kamyon Rossi’nin taksisine çarptı, kusur kamyon şoföründe. Taksi ${d} gün serviste. Yıllık ciro ${fmt(ju,0)} € brüt, ${t} gün; günde ${kmT} km; km başına değişken maliyet ${fmt(vk)} €.`,
  qs:[
   {type:'num',q:'Wie hoch ist der Nettoumsatz pro Einsatztag?',a:r2(nt),u:'€',s:[`${fmt(ju,0)} ÷ 1,07 = ${fmt(ju/1.07)} € netto`,`÷ ${t} Tage = ${fmt(nt)} €`],
    w:'Zuerst die Umsatzsteuer herausrechnen (÷ 1,07), dann durch die Einsatztage teilen.',war:'أول شي طلّع الضريبة (÷ 1,07)، بعدين قسّم على أيام الشغل.',wtr:'Önce KDV’yi çıkar (÷ 1,07), sonra çalışma günlerine böl.'},
   {type:'num',q:'Wie viel variable Kosten spart Rossi pro Tag, weil das Taxi steht?',a:r2(ve),u:'€',s:[`${kmT} km × ${fmt(vk)} € = ${fmt(ve)} €`],
    w:'Wenn das Taxi steht, fallen keine km-abhängigen Kosten an. Diese werden abgezogen.',war:'لما التاكسي واقف، ما في تكاليف متعلقة بالكيلومترات. هاي بتنطرح.',wtr:'Taksi dururken km’ye bağlı maliyet oluşmaz. Bunlar düşülür.'},
   {type:'num',q:'Wie hoch ist der Nutzungsausfall für alle Ausfalltage?',a:r2(an),u:'€',s:[`${fmt(nt)} − ${fmt(ve)} = ${fmt(pt)} € pro Tag`,`× ${d} Tage = ${fmt(an)} €`],
    w:'Nutzungsausfall = (Nettoumsatz pro Tag − ersparte variable Kosten) × Ausfalltage.',war:'التعويض = (الدخل الصافي باليوم − التكاليف المتغيرة الموفّرة) × أيام التوقف.',wtr:'Kullanım kaybı = (günlük net ciro − tasarruf edilen değişken maliyet) × arıza günleri.'},
   {type:'mc',q:'Warum werden Fixkosten und Fahrerlohn NICHT abgezogen?',o:['Weil sie trotz Stillstand weiterlaufen – Rossi spart sie nicht','Weil sie zu klein sind','Weil der Lkw-Fahrer sie zahlt','Weil sie steuerfrei sind'],c:[0],
    w:'Abgezogen wird nur, was Rossi durch den Stillstand spart. Fixkosten und Lohn muss er trotzdem bezahlen.',war:'بينطرح بس اللي روسي بيوفّره بسبب التوقف. الثابت والراتب لازم يدفعهم بكل الأحوال.',wtr:'Sadece duruş sayesinde tasarruf edilen düşülür. Sabit maliyetleri ve ücreti Rossi yine öder.'}
  ]}}
}),

// ===================== Straßenverkehrsrecht =====================
({}) => ({
  id:'stvo-kontrolle', subj:'strassenverkehr', kind:'law', n:5,
  t:'Polizeikontrolle mit Familie an Bord', ar:'تفتيش شرطة والعيلة بالسيارة', tr:'Aile araçtayken polis kontrolü',
  lead:'Ein Fahrer bringt eine Familie mit zwei Kindern zum Bahnhof und wird kontrolliert.',
  arLead:'سائق بيوصّل عيلة مع ولدين للمحطة، وبيوقفوه للتفتيش.',
  trLead:'Bir şoför iki çocuklu bir aileyi istasyona götürürken kontrol ediliyor.',
  make(){return{
    story:`Taxifahrer Bogdan holt eine Familie ab: Mutter, Vater, ein Baby (7 kg) und ein Kind (4 Jahre, 16 kg). Im Kofferraum hat er einen Kindersitz für 9–18 kg, aber keine Babyschale.
Unterwegs wird er von der Polizei kontrolliert. Sein P-Schein liegt zu Hause. Das Handy liegt in der Halterung, er hat kurz vorher einen Anruf über die Freisprechanlage angenommen. Er hat am Vorabend „nur ein kleines Bier“ getrunken; der Test zeigt 0,1 Promille.`,
    arStory:`بوغدان بيوصّل عيلة مع رضيع (7 كغ) وولد (16 كغ). معه كرسي أطفال 9–18 كغ بس، وما معه كرسي رضّع. الشرطة وقفته، وشهادة الركاب (P-Schein) بالبيت، وفحص الكحول 0,1 بالألف.`,
    trStory:`Bogdan bir bebeği (7 kg) ve bir çocuğu (16 kg) olan bir aileyi alıyor. 9–18 kg için çocuk koltuğu var ama bebek koltuğu yok. Polis kontrolünde P-Schein evde, alkol testi binde 0,1.`,
    qs:[
     {type:'mc',q:'Darf Bogdan das Baby (7 kg) mitnehmen?',o:['Nein, ohne Babyschale keine Fahrt mit dem Baby – auch nicht auf dem Arm der Mutter','Ja, auf dem Arm der Mutter','Ja, angeschnallt mit dem normalen Gurt','Ja, im Sitz für 9–18 kg'],c:[0],
      w:'Eine Babyschale muss das Taxi nicht vorhalten. Ohne Babyschale darf das Baby aber nicht befördert werden – nie ungesichert auf dem Arm.',
      war:'التاكسي مش ملزوم يكون معه كرسي رضّع، بس بدونه ممنوع ينقل الرضيع. أبداً مش على إيد أمه.',
      wtr:'Taksinin bebek koltuğu bulundurma zorunluluğu yoktur, ama bebek koltuğu olmadan bebek taşınamaz – asla kucakta değil.'},
     {type:'mc',q:'Und das Kind mit 16 kg?',o:['Ja, im mitgeführten Kindersitz für 9–18 kg','Nein, Kinder unter 12 dürfen nicht Taxi fahren','Ja, ohne Sitz mit Gurt','Nur auf dem Beifahrersitz'],c:[0],
      w:'Der Sitz der Gruppe I (9–18 kg) passt. Taxis müssen mindestens einen solchen Sitz dabeihaben.',
      war:'كرسي الفئة I (9–18 كغ) مناسب. التاكسي لازم يكون معه كرسي متل هاد على الأقل.',
      wtr:'Grup I koltuk (9–18 kg) uygundur. Taksilerde en az bir tane böyle koltuk bulunmalıdır.'},
     {type:'mc',q:'Der P-Schein liegt zu Hause. Was gilt?',o:['Er muss den P-Schein mitführen – das ist eine Ordnungswidrigkeit','Kein Problem, ein Foto auf dem Handy reicht','Der Führerschein reicht','Der P-Schein ist nur für Mietwagen nötig'],c:[0],
      w:'Bei Fahrten mit Fahrgästen müssen Führerschein, P-Schein, Personalausweis, Zulassungsbescheinigung Teil I und Konzessionsauszug mitgeführt werden.',
      war:'لازم يكون معه: رخصة السواقة، شهادة نقل الركاب (P-Schein)، الهوية، رخصة السيارة، وصورة الترخيص.',
      wtr:'Ehliyet, P-Schein, kimlik, ruhsat (Teil I) ve ruhsat özeti yanında olmalıdır.'},
     {type:'mc',q:'Die Kontrolle ergibt 0,1 Promille. Was gilt für Bogdan?',o:['Für Taxi- und Mietwagenfahrer gilt 0,0 Promille – das ist ein Verstoß','0,1 Promille ist erlaubt, die Grenze liegt bei 0,5','Kein Problem, weil das Bier vom Vorabend ist','Nur bei Fahrgästen unter 18 ein Problem'],c:[0],
      w:'Bei der Fahrgastbeförderung gilt ein absolutes Alkoholverbot: 0,0 Promille.',
      war:'سائق التاكسي والميتفاغن ممنوع عليه الكحول تماماً: 0,0 بالألف.',
      wtr:'Yolcu taşımacılığında mutlak alkol yasağı vardır: binde 0,0.'},
     {type:'mc',q:'War das Telefonieren erlaubt?',o:['Ja, mit Freisprechanlage und Handy in der Halterung','Nein, Telefonieren ist im Taxi immer verboten','Ja, auch mit dem Handy in der Hand','Nur an der roten Ampel mit Handy in der Hand'],c:[0],
      w:'Mit Freisprechanlage ist Telefonieren erlaubt. Das Handy in die Hand nehmen nur bei stehendem Fahrzeug mit ausgeschaltetem Motor.',
      war:'الحكي بالتلفون مسموح بسماعة السيارة. تمسك التلفون بإيدك بس والسيارة واقفة والموتور مطفي.',
      wtr:'Ahizesiz sistemle konuşmak serbesttir. Telefonu ele almak sadece araç durup motor kapalıyken.'}
    ]}}
}),
({}) => ({
  id:'stvo-hu-unfall', subj:'strassenverkehr', kind:'law', n:4,
  t:'Blechschaden und abgelaufene HU', ar:'حادث بسيط وفحص منتهي', tr:'Hafif kaza ve süresi geçmiş muayene',
  lead:'Ein kleiner Unfall – und dabei fällt auf, dass die HU überzogen ist.',
  arLead:'حادث صغير، وبيتبيّن إنه الفحص الدوري منتهي.',
  trLead:'Küçük bir kaza – ve muayenenin geçtiği ortaya çıkıyor.',
  make(){return{
    story:`Fahrerin Aylin berührt beim Ausparken einen anderen Pkw. Es gibt nur einen kleinen Kratzer, niemand ist verletzt. Ein Fahrgast sitzt hinten.
Beim Austausch der Daten bemerkt die Polizei: Die HU-Plakette des Taxis zeigt einen Monat, der vor 10 Wochen abgelaufen ist.`,
    arStory:`أيلين صدمت سيارة صغيرة وهي طالعة من الصفّة. خدش بسيط وما حدا انصاب. الشرطة لاحظت إنه الفحص الدوري (HU) منتهي من 10 أسابيع.`,
    trStory:`Aylin park yerinden çıkarken başka bir araca hafifçe çarptı. Küçük bir çizik, yaralı yok. Polis, taksinin muayenesinin 10 hafta önce dolduğunu fark ediyor.`,
    qs:[
     {type:'mc',q:'Wie oft muss ein Taxi zur Hauptuntersuchung?',o:['Alle 12 Monate (plus Untersuchung nach BOKraft)','Alle 24 Monate','Alle 36 Monate','Nur nach Unfällen'],c:[0],
      w:'Privat-Pkw alle 24 Monate, Taxi und Mietwagen alle 12 Monate.',
      war:'السيارة الخاصة كل 24 شهر، التاكسي والميتفاغن كل 12 شهر.',
      wtr:'Özel otomobil 24 ayda bir, taksi ve kiralık araç 12 ayda bir.'},
     {type:'mc',q:'Die HU ist seit mehr als 2 Monaten überzogen. Was droht?',o:['Bußgeld und ein Punkt; bei Taxis kann die Genehmigungsbehörde informiert werden','Gar nichts','Nur eine Verwarnung ohne Folgen','Sofortiger Entzug des Führerscheins'],c:[0],
      w:'Schon ab dem 1. Tag ist eine Überziehung eine Ordnungswidrigkeit; ab mehr als 2 Monaten gibt es einen Punkt. Bei Taxis kann die Genehmigungsbehörde eingeschaltet werden.',
      war:'من أول يوم بتكون مخالفة. بعد أكتر من شهرين بتاخد نقطة. وبالتاكسي ممكن يبلّغوا دائرة الترخيص.',
      wtr:'İlk günden itibaren kabahattir; 2 aydan fazlası için bir ceza puanı verilir. Taksilerde ruhsat dairesine bildirilebilir.'},
     {type:'mc',q:'Was muss Aylin nach dem Blechschaden tun?',o:['Anhalten, Unfallstelle sichern, bei Bagatelle beiseite fahren','Auf Verlangen Name, Anschrift und Versicherung angeben','Weiterfahren, weil ein Fahrgast im Auto sitzt','Einen Zettel hinterlassen und wegfahren'],c:[0,1],
      w:'§ 34 StVO: anhalten, sichern, bei Bagatellen beiseite fahren und Daten austauschen. Wegfahren wäre Unfallflucht.',
      war:'حسب § 34 StVO: وقّف، أمّن المكان، إذا بسيط زيح السيارة على جنب، وعطي اسمك وعنوانك والتأمين. إذا مشيت بتكون هروب من حادث.',
      wtr:'§ 34 StVO: dur, yeri güvenceye al, hafif kazada kenara çek ve bilgileri ver. Gitmek kaza yerini terk etmek olur.'},
     {type:'mc',q:'Der Fahrgast muss weiter. Was ist richtig?',o:['Ein Ersatzfahrzeug für den Fahrgast organisieren','Der Fahrgast muss warten, bis alles geklärt ist','Den Fahrgast zahlen lassen und aussteigen lassen','Das Taxameter weiterlaufen lassen'],c:[0],
      w:'Bei Panne oder Unfall mit Fahrgast: Unternehmer bzw. Zentrale informieren und ein Ersatzfahrzeug organisieren.',
      war:'إذا صار عطل أو حادث والراكب معك: بلّغ صاحب الشركة أو المركز ورتّب سيارة بديلة للراكب.',
      wtr:'Yolcuyla arıza veya kaza olursa: işletmeciyi ya da merkezi bilgilendir ve yolcu için yedek araç ayarla.'}
    ]}}
}),

// ===================== Umweltschutz =====================
({}) => ({
  id:'umwelt-fahrer', subj:'umweltschutz', kind:'mix', n:4,
  t:'Spritsparen am Taxistand', ar:'توفير البنزين بموقف التاكسي', tr:'Durakta yakıt tasarrufu',
  lead:'Ein Unternehmer will den Verbrauch seiner Fahrer senken.',
  arLead:'صاحب شركة بدو يقلّل استهلاك البنزين عند السائقين.',
  trLead:'Bir işletmeci şoförlerinin yakıt tüketimini düşürmek istiyor.',
  make({rnd,fmt,r2}){const km=rnd(60000,90000,1000),a=r2(rnd(70,85)/10),b=r2(a-rnd(5,12)/10),pr=r2(rnd(165,189)/100),sp=km*(a-b)/100*pr;return{
    story:`Unternehmer Haddad hat bemerkt, dass seine Fahrer im Winter am Taxistand den Motor laufen lassen, um zu heizen. Ein Taxi verbraucht ${fmt(a,1)} l auf 100 km und fährt ${fmt(km,0)} km im Jahr.
Nach einem Spritspar-Training sinkt der Verbrauch auf ${fmt(b,1)} l auf 100 km. Der Liter kostet ${fmt(pr)} € netto.`,
    arStory:`السائقين عند حداد بيخلّوا الموتور شغّال بموقف التاكسي بالشتا. بعد تدريب، الاستهلاك نزل من ${fmt(a,1)} لـ${fmt(b,1)} لتر لكل 100 كم.`,
    trStory:`Haddad’ın şoförleri kışın durakta ısınmak için motoru çalışır bırakıyor. Eğitimden sonra tüketim ${fmt(a,1)} l’den ${fmt(b,1)} l’ye (100 km’de) düşüyor.`,
    qs:[
     {type:'mc',q:'Darf der Motor am Taxistand zum Heizen laufen?',o:['Nein, § 30 StVO verbietet unnötiges Laufenlassen des Motors','Ja, im Winter immer','Ja, wenn ein Fahrgast im Auto sitzt','Ja, bis 30 Minuten'],c:[0],
      w:'§ 30 StVO: Unnötiger Lärm und vermeidbare Abgasbelästigung sind verboten – auch das Warmlaufenlassen im Stand.',
      war:'§ 30 StVO: ممنوع الضجيج والعوادم اللي ما إلها لزوم، حتى تشغيل الموتور والسيارة واقفة.',
      wtr:'§ 30 StVO: Gereksiz gürültü ve önlenebilir egzoz yasaktır – dururken motoru çalıştırmak da.'},
     {type:'num',q:'Wie viel Kraftstoffkosten spart ein Taxi pro Jahr nach dem Training?',a:r2(sp),u:'€',s:[`Ersparnis: ${fmt(a,1)} − ${fmt(b,1)} = ${fmt(a-b,1)} l pro 100 km`,`${fmt(km,0)} km ÷ 100 × ${fmt(a-b,1)} l = ${fmt(km*(a-b)/100)} l`,`× ${fmt(pr)} € = ${fmt(sp)} €`],
      w:'Gesparte Liter = km ÷ 100 × eingesparter Verbrauch. Mal Literpreis.',war:'اللترات الموفّرة = الكيلومترات ÷ 100 × الفرق بالاستهلاك. × سعر اللتر.',wtr:'Tasarruf edilen litre = km ÷ 100 × tüketim farkı. Litre fiyatıyla çarp.'},
     {type:'mc',q:'Welche Tipps gehören zum umweltbewussten Fahren?',o:['Früh hochschalten und gleichmäßig fahren','Reifendruck regelmäßig prüfen','Unnötiges Gewicht aus dem Kofferraum nehmen','Möglichst lange im niedrigen Gang fahren'],c:[0,1,2],
      w:'Früh hochschalten, vorausschauend und gleichmäßig fahren, Reifendruck prüfen, Ballast entfernen. Hohe Drehzahlen kosten Sprit.',
      war:'غيّر الغيار لفوق بكّير، سوق بهدوء وتوقّع، افحص ضغط الدواليب، وشيل الوزن الزايد. الدورات العالية بتصرف بنزين.',
      wtr:'Erken vites yükselt, öngörülü ve düzenli sür, lastik basıncını kontrol et, gereksiz yükü çıkar. Yüksek devir yakıt harcar.'},
     {type:'mc',q:'Mit welcher Feinstaubplakette darf das Taxi in jede Umweltzone fahren?',o:['Grün','Gelb','Rot','Ohne Plakette'],c:[0],
      w:'Nur mit der grünen Plakette ist die Einfahrt in jede Umweltzone erlaubt.',
      war:'بس الملصق الأخضر بيسمحلك تفوت على أي منطقة بيئية.',
      wtr:'Her çevre bölgesine sadece yeşil etiketle girilebilir.'}
    ]}}
}),

// ===================== Versicherungen =====================
({}) => ({
  id:'vers-schaden', subj:'versicherung', kind:'law', n:4,
  t:'Wer zahlt den Schaden?', ar:'مين بيدفع الضرر؟', tr:'Zararı kim öder?',
  lead:'Ein Taxi verursacht einen Unfall – welche Versicherung zahlt was?',
  arLead:'تاكسي عمل حادث – أي تأمين بيدفع شو؟',
  trLead:'Bir taksi kazaya sebep oluyor – hangi sigorta neyi öder?',
  make(){return{
    story:`Fahrer Tomasz übersieht an einer Kreuzung ein vorfahrtberechtigtes Auto. Am anderen Auto entsteht ein Schaden von 6.000 €, am eigenen Taxi von 4.500 €. Der Fahrgast im Taxi verletzt sich leicht an der Hand.
Das Taxi ist haftpflicht- und vollkaskoversichert. Tomasz ist angestellter Fahrer.`,
    arStory:`توماس ما انتبه لسيارة إلها أولوية. الضرر عند السيارة التانية 6000، وعند التاكسي 4500، والراكب انصاب بإيده. التاكسي عليه تأمين ضد الغير وتأمين شامل.`,
    trStory:`Tomasz geçiş hakkı olan bir aracı görmedi. Diğer araçta 6.000 €, taksinin kendisinde 4.500 € hasar var; yolcu elinden hafif yaralandı. Taksinin zorunlu trafik ve tam kasko sigortası var.`,
    qs:[
     {type:'mc',q:'Wer zahlt den Schaden am anderen Auto?',o:['Die Kfz-Haftpflichtversicherung des Taxis','Die Vollkasko des Taxis','Tomasz privat','Die BG Verkehr'],c:[0],
      w:'Die Kfz-Haftpflicht ist Pflicht und zahlt Schäden, die man anderen zufügt.',
      war:'تأمين المسؤولية تجاه الغير (Haftpflicht) إلزامي، وبيدفع الضرر اللي بتعمله للناس.',
      wtr:'Zorunlu trafik sigortası (Haftpflicht), başkalarına verilen zararları öder.'},
     {type:'mc',q:'Wer zahlt den Schaden am eigenen Taxi?',o:['Die Vollkaskoversicherung (abzüglich Selbstbeteiligung)','Die Haftpflicht des Taxis','Die Teilkasko','Niemand'],c:[0],
      w:'Eigene Schäden bei selbst verschuldeten Unfällen zahlt nur die Vollkasko. Teilkasko zahlt z. B. Diebstahl, Glasbruch, Sturm – keinen selbst verschuldeten Unfall.',
      war:'ضرر سيارتك إذا الغلط عليك بيدفعه بس التأمين الشامل (Vollkasko). التأمين الجزئي للسرقة والزجاج والعواصف.',
      wtr:'Kendi kusurunla oluşan kendi hasarını sadece tam kasko öder. Kısmi kasko hırsızlık, cam kırılması, fırtına gibi durumları öder.'},
     {type:'mc',q:'Der Fahrgast ist verletzt. Wem muss der Personenschaden gemeldet werden?',o:['Der BG Verkehr','Der Genehmigungsbehörde (§ 6 BOKraft)','Der Kfz-Versicherung','Der IHK'],c:[0,1,2],
      w:'Personenschäden bei der Fahrgastbeförderung: BG Verkehr, Genehmigungsbehörde und Kfz-Versicherung informieren.',
      war:'إذا انصاب شخص: بلّغ BG Verkehr، ودائرة الترخيص، وشركة تأمين السيارة.',
      wtr:'Yolcu taşımada yaralanma olursa: BG Verkehr, ruhsat dairesi ve araç sigortası bilgilendirilir.'},
     {type:'mc',q:'Muss Tomasz als angestellter Fahrer den Schaden selbst zahlen?',o:['Bei normaler Fahrlässigkeit wird der Schaden geteilt, bei grober Fahrlässigkeit haftet er voll','Ja, immer voll','Nein, nie','Nur wenn der Fahrgast klagt'],c:[0],
      w:'Arbeitnehmerhaftung: leichte Fahrlässigkeit trägt der Arbeitgeber, normale wird geteilt, grobe Fahrlässigkeit trägt der Fahrer voll.',
      war:'مسؤولية الموظف: الإهمال البسيط على صاحب الشغل، العادي بيتقسم، والإهمال الكبير على السائق كامل.',
      wtr:'Çalışan sorumluluğu: hafif ihmal işverene aittir, normal ihmalde zarar paylaşılır, ağır ihmalde şoför tamamen sorumludur.'}
    ]}}
}),

// ===================== Grenzüberschreitender Verkehr =====================
({}) => ({
  id:'grenze-niederlande', subj:'grenzverkehr', kind:'mix', n:4,
  t:'Fahrt nach Venlo (Niederlande)', ar:'رحلة لفينلو (هولندا)', tr:'Venlo’ya (Hollanda) yolculuk',
  lead:'Ein Fahrgast will von Düsseldorf in die Niederlande – was gilt bei der Steuer?',
  arLead:'راكب بدو يروح من دوسلدورف لهولندا – شو بيصير بالضريبة؟',
  trLead:'Bir yolcu Düsseldorf’tan Hollanda’ya gitmek istiyor – vergi nasıl?',
  make({rnd,fmt,r2}){const tk=rnd(80,100),ik=rnd(55,70),P=rnd(190,290,5),pk=P/tk,ia=pk*ik,u=ia/1.19*0.19;return{
    story:`Taxifahrer Karim fährt einen Fahrgast von Düsseldorf nach Venlo in den Niederlanden. Die Strecke ist ${tk} km lang, davon ${ik} km in Deutschland. Sie vereinbaren vorher einen Festpreis von ${fmt(P,0)} € brutto.
Auch der deutsche Teil der Strecke führt über die Gemeindegrenze und ist länger als 50 km.`,
    arStory:`كريم بيوصّل راكب من دوسلدورف لفينلو بهولندا: ${tk} كم، منها ${ik} كم بألمانيا. السعر المتفق عليه ${fmt(P,0)} يورو إجمالي.`,
    trStory:`Karim bir yolcuyu Düsseldorf’tan Hollanda’daki Venlo’ya götürüyor: ${tk} km, bunun ${ik} km’si Almanya’da. Önceden anlaşılan sabit fiyat ${fmt(P,0)} € brüt.`,
    qs:[
     {type:'mc',q:'Welcher Steuersatz gilt für den deutschen Teil der Fahrt?',o:['19 %, weil schon die deutsche Teilstrecke über die Gemeindegrenze geht und länger als 50 km ist','7 %','0 %, weil es ins Ausland geht','Niederländischer Steuersatz'],c:[0],
      w:'Besteuert wird nur die Strecke in Deutschland. Für sie gilt die Taxi-Regel: 7 % innerorts oder bis 50 km, sonst 19 %. Hier ist der deutsche Teil länger als 50 km und geht über die Gemeindegrenze: 19 %. (Wäre der deutsche Teil höchstens 50 km, gälten 7 %.)',
      war:'الضريبة الألمانية بس على الطريق جوّا ألمانيا. وعليه قاعدة التاكسي: 7% جوّا البلد أو لحد 50 كم، غير هيك 19%. هون الجزء الألماني أكتر من 50 كم وطالع برّا البلدية: 19%. (لو كان 50 كم أو أقل، بتكون 7%.)',
      wtr:'Sadece Almanya’daki yol vergilendirilir ve ona taksi kuralı uygulanır: şehir içi veya 50 km’ye kadar %7, değilse %19. Burada Almanya’daki kısım 50 km’den uzun ve belediye dışına çıkıyor: %19. (Almanya kısmı en fazla 50 km olsaydı %7 olurdu.)'},
     {type:'num',q:'Welcher Anteil des Preises entfällt auf Deutschland (brutto)?',a:r2(ia),u:'€',s:[`Preis je km = ${fmt(P,0)} ÷ ${tk} = ${fmt(pk,4)} €`,`× ${ik} km = ${fmt(ia)} €`],
      w:'Nur der Inlandsanteil ist in Deutschland steuerpflichtig: Preis pro km × Inlands-km.',war:'بس الجزء الألماني عليه ضريبة بألمانيا: السعر لكل كم × الكيلومترات بألمانيا.',wtr:'Almanya’da sadece yurt içi payı vergilendirilir: km başına fiyat × yurt içi km.'},
     {type:'num',q:'Wie viel deutsche Umsatzsteuer steckt im Inlandsanteil?',a:r2(u),u:'€',s:[`${fmt(ia)} ÷ 1,19 × 0,19 = ${fmt(u)} €`],
      w:'Aus dem Bruttobetrag herausrechnen: ÷ 1,19 × 0,19.',war:'طلّع الضريبة من الإجمالي: ÷ 1,19 × 0,19.',wtr:'Brüt tutardan çıkar: ÷ 1,19 × 0,19.'},
     {type:'mc',q:'Darf Karim in Venlo einen neuen Fahrgast für eine Fahrt innerhalb der Niederlande aufnehmen?',o:['Grundsätzlich nein – Fahrgäste im Ausland aufnehmen ist verboten, außer ein Abkommen bzw. eine Genehmigung erlaubt es oder es gibt eine ausdrückliche Vorbestellung','Ja, das ist in der EU immer erlaubt','Ja, wenn der Fahrgast Deutscher ist','Ja, wenn das Dachzeichen eingeschaltet ist'],c:[0],
      w:'Fahrgäste im Ausland aufnehmen ist grundsätzlich verboten – außer ein bilaterales Abkommen oder eine Genehmigung erlaubt es, oder die Fahrt wurde ausdrücklich vorbestellt. Im Ausland bleibt das Dachzeichen aus.',
      war:'ممنوع مبدئياً تاخد ركاب بالخارج، إلا إذا في اتفاقية أو ترخيص بيسمح، أو في حجز مسبق صريح. وبالخارج لازم شارة التاكسي تكون مطفية.',
      wtr:'Yurt dışında yolcu almak kural olarak yasaktır – ikili anlaşma veya izin varsa ya da açık bir ön sipariş varsa hariç. Yurt dışında taksi tabelası kapalı kalır.'}
    ]}}
}),

// ===================== Technische Normen =====================
({}) => ({
  id:'technik-taxameter', subj:'technik', kind:'calc', n:4,
  t:'Der Taxameter fällt aus', ar:'العداد خرب', tr:'Taksimetre bozuldu',
  lead:'Mitten in der Fahrt zeigt der Taxameter nichts mehr an. Was kostet die Fahrt?',
  arLead:'بنص الرحلة العداد وقف. قديش حق الرحلة؟',
  trLead:'Yolculuğun ortasında taksimetre durdu. Yolculuk ne kadar?',
  make({rnd,fmt,r2}){const bis=r2(rnd(1200,2800)/100),rk=r2(rnd(30,120)/10),kp=r2(rnd(210,260)/100),wm=rnd(5,15),wh=rnd(30,42),tot=bis+rk*kp+wh/60*wm;return{
    story:`Fahrer Luca fährt einen Gast zum Klinikum. Nach ${fmt(bis)} € auf dem Taxameter fällt das Gerät aus. Es bleiben noch ${fmt(rk,1)} km bis zum Ziel. Wegen eines Staus wartet er unterwegs ${wm} Minuten.
Laut Tarif kostet jeder weitere Kilometer ${fmt(kp)} €, die Wartezeit ${fmt(wh,0)} € pro Stunde.`,
    arStory:`العداد وقف عند ${fmt(bis)} يورو. ضل ${fmt(rk,1)} كم، واستنى ${wm} دقايق بالأزمة. الكيلو ${fmt(kp)}، والانتظار ${wh} يورو بالساعة.`,
    trStory:`Taksimetre ${fmt(bis)} €’da durdu. ${fmt(rk,1)} km kaldı ve trafikte ${wm} dakika beklendi. Km ${fmt(kp)} €, bekleme saatte ${wh} €.`,
    qs:[
     {type:'num',q:'Wie viel kosten die restlichen Kilometer?',a:r2(rk*kp),u:'€',s:[`${fmt(rk,1)} km × ${fmt(kp)} € = ${fmt(rk*kp)} €`],
      w:'Rest-Kilometer × Kilometerpreis aus dem Tarif.',war:'الكيلومترات الباقية × سعر الكيلو حسب التعرفة.',wtr:'Kalan km × tarifedeki km fiyatı.'},
     {type:'num',q:'Wie viel kostet die Wartezeit?',a:r2(wh/60*wm),u:'€',s:[`${fmt(wh,0)} € ÷ 60 = ${fmt(wh/60,4)} € pro Minute`,`× ${wm} Min = ${fmt(wh/60*wm)} €`],
      w:'Der Tarif ist pro Stunde angegeben, die Wartezeit in Minuten: Stundenpreis ÷ 60 × Minuten.',war:'التعرفة بالساعة والانتظار بالدقايق: سعر الساعة ÷ 60 × الدقايق.',wtr:'Tarife saat başına, bekleme dakika olarak: saat ücreti ÷ 60 × dakika.'},
     {type:'num',q:'Wie hoch ist der gesamte Fahrpreis?',a:r2(tot),u:'€',s:[`${fmt(bis)} + ${fmt(rk*kp)} + ${fmt(wh/60*wm)} = ${fmt(tot)} €`],
      w:'Betrag bis zum Ausfall + Rest-km + Wartezeit.',war:'المبلغ لحد ما خرب العداد + الكيلومترات الباقية + الانتظار.',wtr:'Arızaya kadarki tutar + kalan km + bekleme.'},
     {type:'mc',q:'Was muss Luca nach dem Ausfall tun?',o:['Den Fahrgast sofort informieren, den Taxameter unverzüglich instand setzen und danach neu eichen lassen','Einfach ohne Taxameter weiterarbeiten','Nur noch Festpreise anbieten','Den Fahrgast umsonst fahren'],c:[0],
      w:'Den Fahrgast sofort informieren und die Störung unverzüglich beheben lassen; nach einer Reparatur muss der Taxameter neu geeicht werden. Die laufende Fahrt: letzter Anzeigewert + Rest-km × km-Preis (+ Wartezeit).',
      war:'العداد الخربان لازم ينصلّح فوراً وبعدين ينفحص من جديد. الرحلة الحالية بتنحسب حسب التعرفة.',
      wtr:'Bozuk taksimetre hemen tamir ettirilmeli, ardından yeniden muayene/ayar gerekir. Devam eden yolculuk tarifeye göre hesaplanır.'}
    ]}}
}),

// ===================== Beförderungsentgelte & -bedingungen =====================
({}) => ({
  id:'befoerd-flughafen', subj:'befoerderung', kind:'mix', n:4,
  t:'Gepäck, Hund und Sonderwunsch', ar:'شنط، كلب، وطلب خاص', tr:'Bagaj, köpek ve özel istek',
  lead:'Eine Fahrt mit viel Gepäck, einem Hund und einem Zwischenstopp.',
  arLead:'رحلة مع شنط كتير، كلب، ووقفة بالنص.',
  trLead:'Çok bagajlı, köpekli ve ara duraklı bir yolculuk.',
  make({rnd,fmt,r2}){const ta=r2(rnd(1200,2600)/100),z=r2(rnd(10,30)/10),n=rnd(2,4);return{
    story:`Familie Sommer fährt mit Taxifahrer Ivan zum Flughafen. Sie haben ${n+2} große Koffer und einen großen Hund dabei. Unterwegs wollen sie kurz an einer Apotheke halten.
Laut Tarif gilt ein Zuschlag von ${fmt(z)} € pro Gepäckstück ab dem 3. Stück. Am Ende zeigt der Taxameter ${fmt(ta)} €. Herr Sommer bittet um eine Quittung und gibt 5 € Trinkgeld.`,
    arStory:`عيلة زومر رايحين على المطار مع ${n+2} شنط كبار وكلب كبير، وبدهم يوقفوا عند صيدلية. الإضافة ${fmt(z)} يورو لكل شنطة من الشنطة التالتة. العداد ${fmt(ta)} يورو.`,
    trStory:`Sommer ailesi ${n+2} büyük bavul ve büyük bir köpekle havalimanına gidiyor, yolda eczanede durmak istiyorlar. 3. bavuldan itibaren bavul başına ${fmt(z)} € ek ücret. Taksimetre ${fmt(ta)} €.`,
    qs:[
     {type:'num',q:'Wie hoch ist der Fahrpreis inkl. Gepäckzuschlag?',a:r2(ta+n*z),u:'€',s:[`Zuschlag ab dem 3. Stück: ${n} Koffer × ${fmt(z)} € = ${fmt(n*z)} €`,`${fmt(ta)} + ${fmt(n*z)} = ${fmt(ta+n*z)} €`],
      w:'Zuschlag nur für die Stücke ab dem 3. Koffer. Dann zum Taxameterpreis addieren.',war:'الإضافة بس على الشنط من التالتة وطالع. بعدين بتنضاف على سعر العداد.',wtr:'Ek ücret sadece 3. bavuldan itibaren. Sonra taksimetre fiyatına eklenir.'},
     {type:'mc',q:'Muss Ivan den großen Hund mitnehmen?',o:['Nur wenn keine Gefahr oder erhebliche Belästigung besteht – sonst darf er ablehnen','Immer, ohne Ausnahme','Nie','Nur gegen doppelten Preis'],c:[0],
      w:'Gepäck und Tiere dürfen abgelehnt werden, wenn sie eine Gefahr darstellen oder erheblich belästigen. Blindenführhunde müssen immer befördert werden.',
      war:'ممكن يرفض الشنط أو الحيوانات إذا فيها خطر أو إزعاج كبير. كلب المكفوفين لازم ينقله دايماً.',
      wtr:'Bagaj ve hayvanlar tehlike veya ciddi rahatsızlık oluşturuyorsa reddedilebilir. Rehber köpekler her zaman taşınmalıdır.'},
     {type:'mc',q:'Was steht auf der Quittung?',o:['Nur der tatsächliche Fahrpreis – das Trinkgeld nicht','Fahrpreis plus Trinkgeld','Nur das Trinkgeld','Was der Fahrgast möchte'],c:[0],
      w:'Auf die Quittung gehört nur der tatsächliche Fahrpreis (mit Steuersatz, Datum, Strecke usw.), nicht das Trinkgeld.',
      war:'على الوصل بينكتب بس سعر الرحلة الحقيقي، مش البقشيش.',
      wtr:'Makbuza sadece gerçek yolculuk ücreti yazılır, bahşiş yazılmaz.'},
     {type:'mc',q:'Ivan ist angestellt. Wie wird das Trinkgeld behandelt?',o:['Für angestellte Fahrer ist Trinkgeld steuerfrei','Es ist eine Betriebseinnahme des Fahrers','Es muss an den Unternehmer abgegeben werden','Es wird mit 19 % versteuert'],c:[0],
      w:'Trinkgeld ist für Angestellte steuerfrei. Nur für den Unternehmer selbst ist Trinkgeld eine Betriebseinnahme.',
      war:'البقشيش للموظف معفى من الضريبة. بس لصاحب الشركة نفسه بيعتبر دخل.',
      wtr:'Bahşiş çalışanlar için vergiden muaftır. Sadece işletme sahibi için işletme geliridir.'}
    ]}}
})
];
