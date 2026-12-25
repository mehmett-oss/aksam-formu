// Dört pilot formunun soru metinleri. Metin değişiklikleri yalnızca burada yapılır.

// ---------- Akşam formu (Ek 3) ----------
const DUYGU=[
  'Sıkıntılı',
  'Mutsuz',
  'Suçlu',
  'Ürkmüş',
  'Düşmanca',
  'Asabi',
  'Utanmış',
  'Sinirli',
  'Tedirgin',
  'Korkmuş'
];
const DERECE=[
  'Çok az veya hiç',
  'Az',
  'Orta',
  'Fazla',
  'Çok fazla'
];
const OLAY=[
  'Bugün biriyle tartıştın mı?',
  'Bugün bir tartışmaya dönüşebilecek bir durumu, tartışmamak için geçiştirdin mi?',
  'Bugün okulda ya da işte stresli bir şey oldu mu?',
  'Bugün evde stresli bir şey oldu mu?',
  'Bugün yaşın, cinsiyetin, kökenin ya da başka bir özelliğin nedeniyle haksız bir muameleye uğradın mı?',
  'Bugün yakın bir arkadaşının ya da akrabanın başına stresli bir şey geldi mi?',
  'Bugün çoğu insanın stresli bulacağı başka bir şey oldu mu?'
];
const UC=[
  '… kendine ait hissettiğin zamanlar oldu?',
  '… kendinden bir parça hissettiğin zamanlar oldu?',
  '… kendine ayırdığın zamanlar oldu?'
];
// Kavram açıklaması: üç dereceli sorunun başında ve 28 maddenin her sayfasında (dokununca) görünür.
const ACIKLAMA='Bazı zamanları kendimize ait hisseder, kendimizden bir parça gibi yaşar ya da kendimize ayırırız. Bu uzun bir süre de olabilir, kısacık bir an da. Tek başınayken, başkalarıyla, derste ya da işte yaşanabilir. Bugün aklına gelen geçmiş bir zaman ya da geleceğe dair bir düşünce de olabilir.';
// Güne uyarlanmış 28 madde; sıra ve sayı değişirse Kod.gs içindeki ZKO da değişmeli.
const MADDE=[
  "Bugün kendimden bir parça hissettiğim zamanlarda kontrol bendeydi.",
  "Bugün kendime ait hissettiğim zamanların beni büyüttüğünü hissettim.",
  "Bugün kendimden bir parça hissettiğim zamanlara bağlı hissettim.",
  "Bugün kendimden bir parça hissettiğim zamanları sahiplendim.",
  "Bugün kendime ait hissettiğim zamanlar benim için özeldi.",
  "Bugün kendime ayırdığım zamanlar olmazsa olmazımdı.",
  "Bugün kendime ait hissettiğim zamanlarda daha disiplinli oldum.",
  "Bugün kendimden bir parça hissettiğim zamanlarda daha özgür hissettim.",
  "Bugün kendimden bir parça hissettiğim zamanları korumaya dikkat ettim.",
  "Bugün kendime ait hissettiğim zamanlarda dingin hissettim.",
  "Bugün kendime ait hissettiğim zamanlarda canım ne istediyse onu yaptım.",
  "Bugün kendime ayırdığım zamanlarda hayattan beklentilerimi daha çok gerçekleştirebildim.",
  "Bugün kendimden bir parça hissettiğim zamanlarda kendimi daha iyi tanıyabildiğimi fark ettim.",
  "Bugün kendimden bir parça hissettiğim zamanlarda daha çok kendim gibi hissettim.",
  "Bugün kendime ait hissettiğim zamanlarda ne istediğimin daha çok farkında oldum.",
  "Bugün kendime ait hissettiğim zamanlarda kendimi daha sakin hissettim.",
  "Bugün kendimden bir parça hissettiğim zamanlarda içinde bulunduğum anın tadına varabildiğimi hissettim.",
  "Bugün kendimden bir parça hissettiğim zamanlarda yaptıklarımın anlamını aradım.",
  "Bugün kendime ait hissettiğim zamanlarda daha manevi duygular hissettim.",
  "Bugün kendimden bir parça hissettiğim zamanlarda kendimi daha iradeli hissettim.",
  "Bugün kendime ait hissettiğim zamanlarda daha memnun hissettim.",
  "Bugün kendime ait hissettiğim zamanlarda yaşamım beni daha çok tatmin etti.",
  "Bugün kendimden bir parça hissettiğim zamanlarda yaşamımın anlamını daha çok hissettim.",
  "Bugün kendime ait hissettiğim zamanlarda başkalarına karşı daha şefkatli hissettim.",
  "Bugün kendime ait hissettiğim zamanlarda hayatımın iplerini elime almış gibi hissettim.",
  "Bugün kendimden bir parça hissettiğim zamanlarda “gerçek ben” ile temas ettiğimi hissettim.",
  "Bugün kendime ait hissettiğim zamanlarda dünya görüşüme daha uygun yaşadığımı fark ettim.",
  "Bugün kendime ait hissettiğim zamanlarda kendimle daha barışık olduğumu hissettim."
];
const GERI=[
  '“Bugün yaşanan olaylar” bölümünde anlamadığın ya da nasıl yanıtlayacağından emin olamadığın bir soru oldu mu? Olduysa hangisi ve neden?',
  '“Kendine ait hissettiğin”, “kendinden bir parça hissettiğin” ve “kendine ayırdığın” zamanlardan ne anladın? Kendi sözlerinle kısaca açıklar mısın? Baştaki açıklama yeterince anlaşılır mıydı?',
  'Zamanla ilgili ifadelerden anlamadığın ya da bugüne uymayan bir ifade oldu mu? Olduysa hangisi?',
  'Formu doldurmak genellikle kaç dakikanı aldı? Formda seni yoran ya da değiştirilmesini önerdiğin bir şey var mı?'
];

// ---------- Onam ve iletişim formu (Ek 1, pilot sürümü) ----------
// Köşeli ayraçlı yerler henüz kesinleşmedi; formda işaretli görünür.
const ONAM={
  arastirma:"Üniversite Öğrencilerinde Zamanı Kendileme, Stres ve Psikolojik Dayanıklılık",
  arastirmacilar:"Doç. Dr. Mehmet Karasu, Sümeyra Öğuzlu ve Şüheda Işık Durur, Van Yüzüncü Yıl Üniversitesi Psikoloji Bölümü",
  metin:[
    "Bu araştırma, insanların zamanlarını nasıl yaşadıklarının günlük duygu durumu ve stresle ilişkisini incelemektedir. Araştırmaya katılırsanız önce yaklaşık 20 dakikalık bir başlangıç anketi dolduracaksınız. Ardından ertesi akşamdan başlayarak 7 akşam boyunca her akşam saat 20.00’de telefonunuza Samply uygulaması üzerinden bir bildirim gelecek ve bu bildirim sizi yaklaşık 7–8 dakikalık kısa bir forma yönlendirecektir. Saat 22.00’de bir hatırlatma gelecektir; formu doldurduysanız bu hatırlatmayı dikkate almayabilirsiniz. Form gece 02.00’ye kadar açık kalacaktır.",
    "Katılım tamamen gönüllüdür. İstediğiniz zaman, hiçbir gerekçe göstermeden ve hiçbir yaptırımla karşılaşmadan çalışmadan ayrılabilirsiniz. Ayrılmak için Samply uygulamasında çalışmadan çıkmanız ya da vanspag@gmail.com adresine yazmanız yeterlidir; bu adresi yalnızca araştırmacılar Sümeyra Öğuzlu ve Şüheda Işık Durur okur. Veri toplama bitene kadar isterseniz o güne kadarki verileriniz de silinir; bunun için aynı adrese yazabilirsiniz. Veri toplama bittiğinde kimlik bilgilerinizle kodunuzu eşleştiren dosya silinir; bu tarihten sonra verilerinizin size ait olduğu belirlenemeyeceği için silme talebi karşılanamaz. Araştırmanın yürütücüsünün verdiği ve ilave puan duyurusu yapılan bir derse kayıtlıysanız, katılımınız karşılığında bu dersten en fazla 9 ilave puan alabilirsiniz. Diğer katılımcılara puan verilmez; isteyenlere katılım belgesi ve kişisel özet gönderilir. Haklarınız her iki durumda da aynıdır. Puan, başlangıç anketi ve doldurduğunuz akşam sayısıyla orantılıdır; çalışmadan erken ayrılırsanız o güne kadar kazandığınız puan korunur. Katılmak istemezseniz eşdeğer bir alternatif görevle tam puanı alabilirsiniz. Kimin katıldığını yalnızca araştırmacılar Sümeyra Öğuzlu ve Şüheda Işık Durur bilir; alternatif görevleri de onlar değerlendirir. Dersin sorumlusu olan yürütücü dönem boyunca kimin katıldığını bilmez; dönem sonunda yalnızca ad, öğrenci numarası ve puan miktarını içeren bir liste alır ve puanı hangi yolla kazandığınızı, yanıtlarınızı görmez. Katılıp katılmamanız ders notunuzu başka hiçbir biçimde etkilemez. Çalışmanın sonunda, isteyen herkese kendi 7 gününe ilişkin kısa bir kişisel özet ve genel sonuçların özeti e-postayla gönderilecektir. Para ödülü ya da çekiliş yoktur.",
    "Yanıtlarınız araştırma ekibi tarafından anlık olarak izlenmemektedir. Kendinizi kötü hissettiğiniz ya da acil yardıma ihtiyaç duyduğunuz bir durumda araştırmacıların size ulaşmasını beklemeyiniz; 112’yi arayınız ya da her formun sonunda yer alan destek kaynaklarına başvurunuz: Van Yüzüncü Yıl Üniversitesi Psikolojik Danışmanlık ve Rehberlik, Araştırma ve Uygulama Merkezi (PDR Merkezi; üniversite öğrencilerine ücretsiz psikolojik destek) (Eğitim Fakültesi arkası, Zeve Kampüsü, Van; telefon: 0432 225 17 01 ve 444 50 65 (dahili 23527, 23528)). Art arda üç akşam en az orta düzeyde olumsuz duygu bildirirseniz size destek kaynaklarını hatırlatan otomatik bir mesaj e-postayla gönderilebilir.",
    "Çalışmanın bilinen bir riski yoktur; bazı sorular günlük zorluklarınızı düşünmenize yol açabilir. Başlangıç anketinde son bir yıl içinde bir yakınınızı kaybedip kaybetmediğinize ilişkin isteğe bağlı sorular vardır; bu soruları “yanıtlamak istemiyorum” diyerek geçebilirsiniz ve bu, katılımınızı ya da puanınızı etkilemez. Size doğrudan bir yararı olmayabilir; ancak yanıtlarınız zamanın günlük iyi oluşla ilişkisini anlamamıza katkı sağlayacaktır.",
    "Samply uygulamasına e-posta adresinizle kaydolacaksınız. Bu adres araştırmacılarla paylaşılmaz ve Almanya’daki Konstanz Üniversitesi sunucusunda tutulur. Form yanıtlarınız üniversitenin kurumsal Google hesabında, adınızla değil bir kodla saklanacaktır. Form sayfası GitHub üzerinden açılabilir; yanıtlarınız GitHub’a gönderilmez ve orada saklanmaz. Kimlik ve iletişim bilgileriniz yanıtlarınızdan ayrı, şifreli bir dosyada tutulacak ve veri toplama bittikten sonra silinecektir. Aşağıda e-posta adresinizi, adınızı ve öğrenci numaranızı ayrıca istiyoruz: E-posta adresiniz otomatik destek mesajını ve isterseniz kişisel özetinizi, genel sonuçları ve katılım belgenizi göndermek için kullanılacaktır. Adınız ilave puan listesi ve isterseniz katılım belgeniz için, öğrenci numaranız yalnızca ilave puan listesi için kullanılacaktır. Samply sunucuları Almanya’dadır ve Google hizmetleri verileri, GitHub ise sayfayı açtığınızda IP adresiniz gibi bağlantı bilgilerini yurt dışındaki sunucularda işleyebilir; bu nedenle verileriniz yurt dışına aktarılmış olacaktır ve bunun için ayrıca açık rızanızı istiyoruz. Bu rızayı vermezseniz çalışmaya teknik olarak katılamazsınız, ancak alternatif görevle aynı puanı alabilirsiniz. Kodlanmış yanıtlar ilk yayından sonra 5 yıl saklanacak ve sonra imha edilecektir. Sonuçlar yalnızca toplu olarak, kimliğinizi ortaya çıkarmayacak biçimde raporlanacaktır. Başlangıç anketinde ruh sağlığınıza ilişkin sorular yer almaktadır. Bu yanıtlar 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında özel nitelikli kişisel veridir ve yalnızca açık rızanızla, bu araştırma amacıyla işlenecektir.",
    "Bu araştırma Van Yüzüncü Yıl Üniversitesi Sosyal ve Beşeri Bilimleri Yayın Etik Kurulu tarafından [TARİH] tarih ve [SAYI] sayılı kararla onaylanmıştır. Sorularınız için: Sümeyra Öğuzlu ve Şüheda Işık Durur, vanspag@gmail.com"
  ],
  onaylar:[
    "Yukarıdaki bilgileri okudum ve anladım. 18 yaşından büyüğüm ve bu araştırmaya gönüllü olarak katılmayı kabul ediyorum.",
    "Ruh sağlığıma ilişkin yanıtlarımın (özel nitelikli kişisel veri) yukarıda açıklanan amaçla işlenmesine açık rıza veriyorum.",
    "Kişisel verilerimin yukarıda açıklanan biçimde yurt dışındaki sunuculara (Samply, Almanya; Google; GitHub) aktarılmasına açık rıza veriyorum."
  ],
  iletisim:"Yanıtlarınızdan ayrı, şifreli tabloda saklanır.",
  alanlar:[["ad","Ad-soyad"],["ogrno","Öğrenci numarası (yalnızca ilave puan alacaksanız)"],["eposta","E-posta"]],
  istekler:[
    "Çalışma sonunda kendi günlerime ilişkin kişisel özeti ve genel sonuçları e-postayla almak istiyorum.",
    "Katılım belgesi istiyorum."
  ]
};

// ---------- Başlangıç anketi (Ek 2) ----------
// tur: liste (alt alta seçenek), sayi, yazi; secenek: [kayıt değeri, görünen yazı, etiket]
// Alan adları (k, on) ve madde sayıları değişirse Kod.gs de değişmeli.
const HAKKINDA=[
  {k:"yas",metin:"Yaşınız",tur:"sayi",enAz:18,enCok:99},
  {k:"cinsiyet",metin:"Cinsiyetiniz",tur:"liste",secenek:[["kadin","Kadın"],["erkek","Erkek"],["belirtmedi","Belirtmek istemiyorum"]]},
  {k:"bolum",metin:"Bölümünüz",tur:"yazi"},
  {k:"sinif",metin:"Sınıfınız",tur:"liste",secenek:[["hazirlik","Hazırlık"],["1","1"],["2","2"],["3","3"],["4","4"],["diger","Diğer"]]},
  {k:"calisma",metin:"Çalışma durumunuz",tur:"liste",secenek:[["yok","Çalışmıyorum"],["yari","Yarı zamanlı çalışıyorum"],["tam","Tam zamanlı çalışıyorum"]]},
  {k:"yasam",metin:"Kiminle yaşıyorsunuz?",tur:"liste",secenek:[["aile","Ailemle"],["yurt","Yurtta"],["ev","Ev arkadaşlarımla"],["yalniz","Yalnız"],["diger","Diğer"]]}
];
// sayfada: bir ekranda kaç madde görüneceği; uclar: yalnızca iki ucu adlandırılmış dereceler
const OLCEKLER=[
  {on:"zk",sayfada:7,yonerge:"Aşağıda zamanla kurduğumuz ilişkiye dair birtakım ifadeler yer almaktadır. Her bir ifade için deneyiminizi en iyi anlatan yanıtı işaretleyiniz.",
    secenek:[["1",1],["2",2],["3",3],["4",4],["5",5]],uclar:["Kesinlikle katılmıyorum","Kesinlikle katılıyorum"],
    maddeler:[
      "Kendimden bir parça hissettiğim zamanlarda kontrol genellikle bendedir.",
      "Kendime ait hissettiğim zamanların beni büyüttüğünü hissederim.",
      "Kendimden bir parça hissettiğim zamanlara bağlı hissediyorum.",
      "Kendimden bir parça hissettiğim zamanları sahiplenirim.",
      "Kendime ait hissettiğim zamanlar benim için özeldir.",
      "Kendime ayırdığım zamanlar olmazsa olmazımdır.",
      "Kendime ait hissettiğim zamanlarda daha disiplinli olurum.",
      "Kendimden bir parça hissettiğim zamanlarda genellikle daha özgür hissederim.",
      "Kendimden bir parça hissettiğim zamanları korumaya dikkat ederim.",
      "Kendime ait hissettiğim zamanlarda genellikle dingin hissederim.",
      "Kendime ait hissettiğim zamanlarda canım ne isterse onu yaparım.",
      "Kendime ayırdığım zamanlarda hayattan beklentilerimi daha çok gerçekleştirebiliyorum.",
      "Kendimden bir parça hissettiğim zamanlarda kendimi daha iyi tanıyabildiğimi fark ediyorum.",
      "Kendimden bir parça hissettiğim zamanlarda daha çok kendim gibi hissediyorum.",
      "Kendime ait hissettiğim zamanlarda ne istediğimin daha çok farkında olurum.",
      "Kendime ait hissettiğim zamanlarda kendimi daha sakin hissederim.",
      "Kendimden bir parça hissettiğim zamanlarda içinde bulunduğum anın tadına varabildiğimi hissederim.",
      "Kendimden bir parça hissettiğim zamanlarda yaptıklarımın anlamını ararım.",
      "Kendime ait hissettiğim zamanlarda genellikle daha manevi duygular hissederim.",
      "Kendimden bir parça hissettiğim zamanlarda kendimi daha iradeli hissederim.",
      "Kendime ait hissettiğim zamanlarda genellikle daha memnun hissederim.",
      "Kendime ait hissettiğim zamanlarda yaşamım beni daha çok tatmin eder.",
      "Kendimden bir parça hissettiğim zamanlarda yaşamımın anlamını daha çok hissederim.",
      "Kendime ait hissettiğim zamanlarda başkalarına karşı daha şefkatli hissederim.",
      "Kendime ait hissettiğim zamanlarda hayatımın iplerini elime almış gibi hissederim.",
      "Kendimden bir parça hissettiğim zamanlarda “gerçek ben” ile temas ettiğimi hissediyorum.",
      "Kendime ait hissettiğim zamanlarda dünya görüşüme daha uygun yaşadığımı fark ediyorum.",
      "Kendime ait hissettiğim zamanlarda kendimle daha barışık olduğumu hissederim."
    ]},
  {on:"sag",sayfada:6,yonerge:"",
    secenek:[["1",1,"Hiç uygun değil"],["2",2,"Uygun değil"],["3",3,"Biraz uygun"],["4",4,"Uygun"],["5",5,"Tamamen uygun"]],
    maddeler:[
      "Sıkıntılı zamanlardan sonra kendimi çabucak toparlayabilirim.",
      "Stresli olayların üstesinden gelmekte güçlük çekerim.",
      "Stresli durumlardan sonra kendime gelmem uzun zaman almaz.",
      "Kötü bir şeyler olduğunda bunu atlatmak benim için zordur.",
      "Zor zamanları çok az sıkıntıyla atlatırım.",
      "Hayatımdaki olumsuzlukların etkisinden kurtulmam uzun zaman alır."
    ]},
  {on:"stres",sayfada:5,yonerge:"Aşağıda geçtiğimiz ay içerisindeki kişisel deneyimleriniz hakkında bir dizi soru yöneltilmektedir. Her soruyu dikkatlice okuyarak size en uygun seçeneğe dokununuz. Soruların doğru veya yanlış cevabı yoktur. Önemli olan sizin duygu ve düşüncelerinizi yansıtan yanıtları vermenizdir.",
    secenek:[["0","Hiçbir zaman"],["1","Neredeyse hiçbir zaman"],["2","Bazen"],["3","Oldukça sık"],["4","Çok sık"]],
    maddeler:[
      "Geçen ay, beklenmedik bir şeylerin olması nedeniyle ne sıklıkta rahatsızlık duydunuz?",
      "Geçen ay, hayatınızdaki önemli şeyleri kontrol edemediğinizi ne sıklıkta hissettiniz?",
      "Geçen ay, kendinizi ne sıklıkta sinirli ve stresli hissettiniz?",
      "Geçen ay, kişisel sorunlarınızı ele alma yeteneğinize ne sıklıkta güven duydunuz?",
      "Geçen ay, her şeyin yolunda gittiğini ne sıklıkta hissettiniz?",
      "Geçen ay, ne sıklıkta yapmanız gereken şeylerle başa çıkamadığınızı fark ettiniz?",
      "Geçen ay, hayatınızdaki zorlukları ne sıklıkta kontrol edebildiniz?",
      "Geçen ay, ne sıklıkta her şeyin üstesinden geldiğinizi hissettiniz?",
      "Geçen ay, ne sıklıkta kontrolünüz dışında gelişen olaylar yüzünden öfkelendiniz?",
      "Geçen ay, ne sıklıkta problemlerin üstesinden gelemeyeceğiniz kadar biriktiğini hissettiniz?"
    ]},
  {on:"phq",sayfada:8,yonerge:"Son 2 hafta içerisinde, aşağıdaki sorunlardan herhangi biri sizi ne sıklıkla rahatsız etti?",
    secenek:[["0",0,"Hiçbir zaman"],["1",1,"Bazı günler"],["2",2,"Günlerin yarıdan fazlasında"],["3",3,"Hemen hemen her gün"]],
    maddeler:[
      "Bir şeyleri yapmaya az ilgi veya zevk duymak",
      "Üzgün, depresif veya umutsuz hissetmek",
      "Uykuya dalmada veya uyumaya devam etmekte zorluk, veya çok fazla uyumak",
      "Yorgun hissetmek veya enerjinizin az olması",
      "İştahsızlık veya çok fazla yemek",
      "Kendinizi kötü hissetmeniz — veya kendinizi başarısız ya da kendinizi veya ailenizi hayal kırıklığına uğrattığınızı düşünmeniz",
      "Gazete okumak veya televizyon seyretmek gibi faaliyetlerde dikkatinizi toplamakta güçlük çekmeniz",
      "Başkalarının fark edebileceği kadar yavaş hareket etmeniz veya konuşmanız? Veya tam aksine — normalden çok daha fazla hareket edecek kadar kıpır kıpır veya huzursuz olmanız"
    ]},
  {on:"destek",sayfada:6,yonerge:"Aşağıda 12 cümle ve her bir cümle altında da cevaplarınızı işaretlemeniz için 1’den 7’ye kadar rakamlar verilmiştir. Her cümlede söylenenin sizin için ne kadar çok doğru olduğunu veya olmadığını belirtmek için o cümle altındaki rakamlardan yalnız bir tanesine dokununuz. Bu şekilde 12 cümlenin her biri için cevabınızı veriniz. Lütfen hiçbir cümleyi cevapsız bırakmayınız. Sizce doğruya en yakın olan rakamı işaretleyiniz.",
    secenek:[["1",1],["2",2],["3",3],["4",4],["5",5],["6",6],["7",7]],uclar:["Kesinlikle hayır","Kesinlikle evet"],
    maddeler:[
      "Ailem ve arkadaşlarım dışında olan ve ihtiyacım olduğunda yanımda olan bir insan (örneğin, flört, nişanlı, sözlü, akraba, komşu, doktor) var.",
      "Ailem ve arkadaşlarım dışında olan ve sevinç ve kederlerimi paylaşabileceğim bir insan (örneğin, flört, nişanlı, sözlü, akraba, komşu, doktor) var.",
      "Ailem (örneğin, annem, babam, eşim, çocuklarım, kardeşlerim) bana gerçekten yardımcı olmaya çalışır.",
      "İhtiyacım olan duygusal yardımı ve desteği ailemden (örneğin, annemden, babamdan, eşimden, çocuklarımdan, kardeşlerimden) alırım.",
      "Ailem ve arkadaşlarım dışında olan ve beni gerçekten rahatlatan bir insan (örneğin, flört, nişanlı, sözlü, akraba, komşu, doktor) var.",
      "Arkadaşlarım bana gerçekten yardımcı olmaya çalışırlar.",
      "İşler kötü gittiğinde arkadaşlarıma güvenebilirim.",
      "Sorunlarımı ailemle (örneğin, annemle, babamla, eşimle, çocuklarımla, kardeşlerimle) konuşabilirim.",
      "Sevinç ve kederlerimi paylaşabileceğim arkadaşlarım var.",
      "Ailem ve arkadaşlarım dışında olan ve duygularıma önem veren bir insan (örneğin, flört, nişanlı, sözlü, akraba, komşu, doktor) var.",
      "Kararlarımı vermede ailem (örneğin, annem, babam, eşim, çocuklarım, kardeşlerim) bana yardımcı olmaya isteklidir.",
      "Sorunlarımı arkadaşlarımla konuşabilirim."
    ]}
];
// İsteğe bağlı; ikinci ve üçüncü soru yalnızca "Evet" yanıtından sonra gelir.
const KAYIP=[
  {k:"kayip",istege:true,metin:"Son bir yıl içinde size yakın birini ölüm nedeniyle kaybettiniz mi?",tur:"liste",secenek:[["evet","Evet"],["hayir","Hayır"],["istemiyor","Yanıtlamak istemiyorum"]]},
  {k:"kayip_kim",istege:true,metin:"Kaybettiğiniz kişi sizin neyinizdi?",tur:"liste",secenek:[["ebeveyn","Anne ya da baba"],["kardes","Kardeş"],["es","Eş ya da partner"],["buyukebeveyn","Büyükanne ya da büyükbaba"],["akraba","Diğer akraba"],["arkadas","Arkadaş"],["diger","Diğer"],["istemiyor","Yanıtlamak istemiyorum"]]},
  {k:"kayip_ay",istege:true,metin:"Kayıp yaklaşık kaç ay önce oldu?",tur:"sayi",birim:"ay",enAz:0,enCok:12}
];
