/**
 * Tırtılın Büyüme Yolculuğu - Soru Bankası
 * Konu: Erken çocukluk dönemi (2-6 yaş) bedensel gelişim (ebeveyn bakış açısı)
 * Kaynak: Gallahue vd. (2014); Neyzi vd. (2008); ders içeriği: Dr. Taşkın Taştepe, Ankara Üniversitesi.
 *
 * Yeni soru eklemek için diziye aynı yapıda bir nesne ekleyebilirsiniz:
 * { id, soru, secenekler: [...], dogruIndex, aciklama, konu }
 * Geçerli konular: "boy" | "kilo" | "kemik" | "dis" | "oran" | "agirlikMerkezi" | "persentil"
 */
const QUESTIONS = [
  {
    id: 1,
    soru: "Çocuğunuz 2 yaşına ulaştığında, boy uzunluğunun doğumdaki boyuna göre yaklaşık ne kadar olmasını beklersiniz?",
    secenekler: [
      "Doğumdaki boyunun yaklaşık 1,5 katına ulaşır",
      "Doğumdaki boyuyla neredeyse aynı kalır",
      "Doğumdaki boyunun yaklaşık 3 katına çıkar",
      "Doğumdaki boyundan yalnızca %10 daha uzun olur"
    ],
    dogruIndex: 0,
    aciklama: "Bebeklik ve ilk iki yıldaki hızlı büyüme sayesinde çocuk 2 yaşına kadar doğumdaki boy uzunluğunun yaklaşık 1,5 katına ulaşır.",
    konu: "boy"
  },
  {
    id: 2,
    soru: "Bir ebeveyn olarak çocuğunuzun 2 yaştan 5 yaşa kadar kazanacağı toplam kilo artışını ilk 1 yaşındaki kilo artışıyla karşılaştırdığınızda nasıl bir fark gözlemlersiniz?",
    secenekler: [
      "2-5 yaş arası toplam kilo artışı, ilk 1 yaştaki artıştan daha fazladır",
      "2-5 yaş arası toplam ağırlık artışı, ilk 1 yaşta kazanılan artıştan daha azdır",
      "Her iki dönemde de kazanılan toplam ağırlık miktarı birbirine eşittir",
      "2 yaşından sonra çocuklar 5 yaşına kadar hiç kilo almaz"
    ],
    dogruIndex: 1,
    aciklama: "Büyüme hızı bebeklik dönemine göre yavaşladığı için, 2 yaştan 5 yaşa kadar kazanılan toplam ağırlık artışı ilk bir yıldaki ağırlık artışından daha azdır.",
    konu: "kilo"
  },
  {
    id: 3,
    soru: "Çocuğunuz 2-6 yaş dönemindeyken iskelet sisteminde kemikleşmeyle ilgili nasıl bir değişim gerçekleşir?",
    secenekler: [
      "Yaklaşık 10 kemik eriyerek kıkırdağa dönüşür",
      "Yeni bir kemikleşme olmaz, tüm kemikler doğumda tamamlanmıştır",
      "Yaklaşık 45 yeni kemik ucu veya kıkırdak sertleşerek kemiğe dönüşür",
      "Yalnızca kafatası kemikleri sertleşir, diğer bölgeler değişmez"
    ],
    dogruIndex: 2,
    aciklama: "2-6 yaş arasında yaklaşık 45 yeni kemik ucu veya kıkırdak doku sertleşerek kemiğe dönüşür ve iskeletin çeşitli bölümlerini oluşturur.",
    konu: "kemik"
  },
  {
    id: 4,
    soru: "Çocuğunuz 5-6 yaşlarına geldiğinde el ve ayak bileklerindeki kemik yapısında hangi gelişmeyi beklersiniz?",
    secenekler: [
      "El ve ayak bileklerindeki kemik sayısı azalır",
      "Bileklerdeki kemikler ergenliğe kadar tamamen kıkırdak kalır",
      "El ve ayak bileklerindeki kemiklerde hiçbir değişim görülmez",
      "El ve ayak bileklerindeki kemik sayısı artar"
    ],
    dogruIndex: 3,
    aciklama: "Erken çocukluğun sonuna doğru, özellikle 5-6 yaşlarında el ve ayak bileklerindeki kemikleşme süreci ilerler ve buradaki kemik sayısı artar.",
    konu: "kemik"
  },
  {
    id: 5,
    soru: "Bir ebeveyn olarak çocuğunuzun ilk (süt) dişlerini kaybetmeye ve yerlerine sürekli dişlerin çıkmaya başlamasını genellikle hangi dönemden itibaren beklersiniz?",
    secenekler: [
      "4 yaşın sonlarından itibaren",
      "1 yaşından itibaren",
      "2 yaşın başlarından itibaren",
      "10 yaşından sonra"
    ],
    dogruIndex: 0,
    aciklama: "Çocuklar genellikle 4 yaşın sonlarından itibaren ilk süt dişlerini kaybetmeye başlar ve bunların yerine sürekli dişler çıkar.",
    konu: "dis"
  },
  {
    id: 6,
    soru: "4 yaşın sonlarına yaklaşan çocuğunuzun ön süt dişlerinden birinin sallandığını fark ettiniz. Bu durumla ilgili en doğru ebeveyn değerlendirmesi hangisidir?",
    secenekler: [
      "Süt dişleri 8 yaşından önce kesinlikle düşmemelidir",
      "Bu dönemde süt dişlerinin düşüp yerine sürekli dişlerin çıkması beklenen bir gelişimdir",
      "Düşen süt dişinin yerine yeni bir diş çıkmaz",
      "Süt dişleri yalnızca hastalık durumunda sallanır"
    ],
    dogruIndex: 1,
    aciklama: "4 yaşın sonlarından itibaren süt dişlerinin kaybedilmesi ve yerlerine sürekli dişlerin çıkması erken çocukluktaki olağan bedensel gelişimin bir parçasıdır.",
    konu: "dis"
  },
  {
    id: 7,
    soru: "Çocuğunuzun 2-6 yaş arasındaki vücut oranlarını gözlemlediğinizde, baş ve gövde büyümesi arasındaki ilişkiyi nasıl tanımlarsınız?",
    secenekler: [
      "Baş, gövdeden çok daha hızlı büyür",
      "Baş ve gövde tamamen aynı oranda büyür",
      "Gövde, başa göre daha fazla büyüme ve gelişim gösterir",
      "Gövde büyümesi durur, yalnızca baş büyür"
    ],
    dogruIndex: 2,
    aciklama: "Bebeklikte baş vücuda oranla daha büyükken, erken çocuklukta gövde başa göre daha fazla büyüme ve gelişim gösterir.",
    konu: "oran"
  },
  {
    id: 8,
    soru: "2-6 yaş dönemindeki çocuğunuzda en belirgin fizyolojik gelişimin vücudun hangi bölümlerinde gerçekleştiğini gözlemlersiniz?",
    secenekler: [
      "Yalnızca baş ve yüz bölgesinde",
      "Sadece omuz ve boyun bölgesinde",
      "Parmak uçları ve kulaklarda",
      "Kollarda ve bacaklarda"
    ],
    dogruIndex: 3,
    aciklama: "Erken çocukluk döneminde en belirgin fizyolojik gelişim ve uzama kollarda ve bacaklarda görülür.",
    konu: "oran"
  },
  {
    id: 9,
    soru: "Okul öncesi dönemdeki çocuğunuzun vücut oranlarına baktığınızda, gövde ve bacak uzunluğu hakkında ne söylersiniz?",
    secenekler: [
      "Küçük çocukların bacakları boylarına göre kısadır; gövde bacaklara göre daha uzundur",
      "Çocuğun bacakları gövdesinden çok daha uzundur",
      "Gövde ve bacaklar doğumdan itibaren yetişkin oranındadır",
      "Kız çocuklarının gövdesi erkeklerden iki kat daha uzundur"
    ],
    dogruIndex: 0,
    aciklama: "Küçük çocukların bacakları toplam boylarına göre henüz kısadır; erken çocuklukta gövde bacaklara göre daha uzun bir orana sahiptir.",
    konu: "oran"
  },
  {
    id: 10,
    soru: "Bebeklikten erken çocukluğa geçen çocuğunuzda vücudun ağırlık merkezi nasıl bir değişim gösterir?",
    secenekler: [
      "Vücudun alt kısmından başına doğru yukarı çıkar",
      "Bebeklikte üst kısımda olan ağırlık merkezi, vücudun alt kısmına (gövdeye) doğru kayar",
      "Ağırlık merkezi doğumdan yetişkinliğe kadar hiç değişmez",
      "Ağırlık merkezi yalnızca kollara doğru kayar"
    ],
    dogruIndex: 1,
    aciklama: "Bebeklikte vücudun üst kısmında yer alan ağırlık merkezi, erken çocukluk döneminde vücudun alt kısmına (gövdeye) doğru kayar.",
    konu: "agirlikMerkezi"
  },
  {
    id: 11,
    soru: "Çocuğunuzun büyümesiyle birlikte ağırlık merkezinin vücudun alt kısmına doğru kayması, bedensel denge açısından ne gibi bir sonuç doğurur?",
    secenekler: [
      "Çocuğun dengesini kurmasını zorlaştırır",
      "Denge gelişimi üzerinde hiçbir etkisi yoktur",
      "Kazanılan denge durumunu getirir ve büyük kasları kapsayan yeni becerilerin artmasına zemin hazırlar",
      "Yalnızca oturma pozisyonunda denge sağlar, ayakta durmayı etkilemez"
    ],
    dogruIndex: 2,
    aciklama: "Ağırlık merkezinin aşağıya doğru kayması çocuğa kazanılan denge durumunu getirir; bu da büyük kasları kapsayan yeni becerilerin artmasının zeminini hazırlar.",
    konu: "agirlikMerkezi"
  },
  {
    id: 12,
    soru: "Çocuk doktoru, çocuğunuzun boy ve kilo ölçümlerinin 50. persentilde olduğunu söyledi. Bir ebeveyn olarak bu ifade sizin için ne anlama gelir?",
    secenekler: [
      "Çocuğunuzun boy ve kilosu yaşıtlarının yalnızca %50'si kadar gelişmiştir",
      "Çocuğunuzun yaşıtlarına göre acil kilo alması gerekmektedir",
      "Çocuğunuz yaşıtlarının %90'ından daha kısa ve zayıftır",
      "Çocuğunuz, aynı yaş ve cinsiyetteki çocukların tam ortasında (ortanca değerde) yer almaktadır"
    ],
    dogruIndex: 3,
    aciklama: "50. persentil ortanca değeri ifade eder; çocuğunuzun boy ve kilo açısından aynı yaş ve cinsiyetteki çocukların tam ortasında (yarısından uzun/ağır, yarısından kısa/hafif) olduğunu gösterir.",
    konu: "persentil"
  },
  {
    id: 13,
    soru: "Çocuğunuzun gelişimini takip ederken kullandığınız Neyzi vd. (2008) büyüme eğrilerinin en önemli özelliği nedir?",
    secenekler: [
      "Referans değerlerin Türk çocukları için hazırlanmış olması",
      "Yalnızca 0-1 yaş arası bebekler için kullanılması",
      "Sadece diş çıkarma zamanlarını göstermesi",
      "Kuzey Avrupa çocuklarının ölçümlerine dayanması"
    ],
    dogruIndex: 0,
    aciklama: "Neyzi vd. (2008) tarafından oluşturulan büyüme referans değerleri Türk çocukları için hazırlanmıştır ve değerlendirmelerin kendi toplumumuzun verilerine göre yapılmasını sağlar.",
    konu: "persentil"
  },
  {
    id: 14,
    soru: "Neyzi vd. (2008) verilerine göre, 3 yaşındaki erkek çocuğunuzun boy ve kilosu 50. persentildeyse yaklaşık hangi değerlerde olmasını beklersiniz?",
    secenekler: [
      "Boy yaklaşık 82,0 cm / kilo yaklaşık 10,50 kg",
      "Boy yaklaşık 96,8 cm / kilo yaklaşık 14,83 kg",
      "Boy yaklaşık 115,0 cm / kilo yaklaşık 21,00 kg",
      "Boy yaklaşık 90,0 cm / kilo yaklaşık 12,00 kg"
    ],
    dogruIndex: 1,
    aciklama: "Neyzi vd. (2008) referans değerlerine göre 3 yaş erkek çocuklarda 50. persentil değeri boyda 96,8 cm, kiloda ise 14,83 kg'dır.",
    konu: "persentil"
  },
  {
    id: 15,
    soru: "Neyzi vd. (2008) referans değerlerine göre, 3 yaşındaki kız çocuğunuzun 50. persentil boy ve ağırlık ölçümü yaklaşık kaçtır?",
    secenekler: [
      "Boy 96,8 cm / kilo 14,83 kg",
      "Boy 88,5 cm / kilo 11,40 kg",
      "Boy 95,4 cm / kilo 14,18 kg",
      "Boy 104,2 cm / kilo 17,90 kg"
    ],
    dogruIndex: 2,
    aciklama: "Neyzi vd. (2008) tablolarında 3 yaş kız çocuklar için 50. persentil değeri boyda 95,4 cm, kiloda 14,18 kg olarak verilmiştir.",
    konu: "persentil"
  },
  {
    id: 16,
    soru: "3 yaşındaki kız ve erkek çocukların Neyzi vd. (2008) 50. persentil değerlerini karşılaştırdığınızda nasıl bir durum görürsünüz?",
    secenekler: [
      "Kız çocukların boy ve kilo ortancası erkeklerden 10 cm ve 5 kg daha fazladır",
      "3 yaşında kız ve erkek çocukların referans değerleri birebir aynıdır",
      "Erkek çocukların sadece kilosu kızlardan küçüktür, boyları eşittir",
      "3 yaş erkek çocukların 50. persentil boy ve kilo değerleri (96,8 cm / 14,83 kg), kız çocuklarından (95,4 cm / 14,18 kg) biraz daha yüksektir"
    ],
    dogruIndex: 3,
    aciklama: "Neyzi vd. (2008) verilerine göre 3 yaşında 50. persentilde erkek çocuklar (96,8 cm / 14,83 kg), kız çocuklarına (95,4 cm / 14,18 kg) kıyasla boy ve ağırlıkta hafifçe daha yüksek değerlere sahiptir.",
    konu: "persentil"
  }
];
