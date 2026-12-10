export type LocalizedText = { mr: string; en: string };

export interface FamilyDetail {
  prefix: LocalizedText;
  name: LocalizedText;
  relation: LocalizedText;
}

export interface Ceremony {
  name: LocalizedText;
  when: LocalizedText;
  place: LocalizedText;
  note: LocalizedText;
  image?: string;
}

export interface GalleryItem {
  src: string;
  caption: LocalizedText;
  subtitle: LocalizedText;
}

export const wedding = {
  ganeshShloka: {
    mr: "वक्रतुंड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
    en: "Vakratunda Mahakaya Suryakoti Samaprabha,\nNirvighnam Kuru Me Deva Sarva-Karyeshu Sarvada.",
  },

  blessings: [
    { mr: "॥ श्री गजानन प्रसन्न ॥", en: "॥ Shree Gajanan Prasanna ॥" },
    { mr: "॥ श्री ज्योतिबा प्रसन्न ॥", en: "॥ Shree Jyotiba Prasanna ॥" },
  ] as LocalizedText[],

  groom: {
    prefix: { mr: "चि.", en: "Chi." },
    name: { mr: "धनाजी", en: "Dhanaji" },
    relation: {
      mr: "श्री मच्छिंद्र कृष्णा जाधव रा. सलगर बुद्रुक, ता. मंगळवेढा, जि. सोलापूर यांचे कनिष्ठ चिरंजीव",
      en: "Younger son of Shri. Machhindra Krishna Jadhav, Res. Salgar Budruk, Tal. Mangalwedha, Dist. Solapur",
    },
  } as FamilyDetail,

  bride: {
    prefix: { mr: "चि. सौ. कां.", en: "Chi. Sau. Kan." },
    name: { mr: "साक्षी", en: "Sakshi" },
    relation: {
      mr: "श्री. उमेश रामचंद्र कदम रा. जत, ता. जत, जि. सांगली यांची ज्येष्ठ सुकन्या",
      en: "Elder daughter of Shri. Umesh Ramchandra Kadam, Res. Jat, Tal. Jat, Dist. Sangli",
    },
  } as FamilyDetail,

  dateISO: "2026-12-14T12:21:00+05:30",
  calendarUrl:
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent("Shubhvivah: Dhanaji weds Sakshi") +
    "&dates=20261214T065100Z/20261214T103000Z&details=" +
    encodeURIComponent(
      "Cordial Wedding Invitation of Chi. Dhanaji & Chi. Sau. Kan. Sakshi. Mehendi: 13 Dec 2026, Sakharpuda & Engagement: 14 Dec 8:00 AM, Haldi: 9:30 AM, Shubhvivah Muhurat: 12:21 PM."
    ) +
    "&location=" +
    encodeURIComponent(
      "Latifbhai Tamboli Mangal Karyalaya, Marwade, Yedrav Road, Tal. Mangalwedha, Dist. Solapur"
    ),

  scratchDateDisplay: {
    mr: "सोमवार • १४ डिसेंबर २०२६",
    en: "Monday • 14 December 2026",
  },
  scratchTimeDisplay: {
    mr: "दुपारी १२ वा. २१ मि.",
    en: "12:21 PM (Abhijit Muhurat)",
  },

  saveTheDate: {
    mr: "सोमवार • १४ डिसेंबर २०२६ • दुपारी १२:२१ वा.",
    en: "Monday • 14 December 2026 • 12:21 PM",
  },

  panchangDate: {
    mr: "मिती मार्गशीर्ष शु. ५ शके १९४८",
    en: "Miti Margashirsha Shuddha 5, Shaka 1948",
  },
  muhuratText: {
    mr: "सोमवार दि. १४/१२/२०२६ रोजी दुपारी १२ वा. २१ मि.",
    en: "Monday, 14 December 2026 at 12:21 PM",
  },
  muhuratNote: {
    mr: "या शुभ मुहूर्तावर करण्याचे योजले आहे. तरी मंगलप्रसंगी सहकुटुंब सहपरिवार उपस्थित रहावे ही नम्र विनंती.",
    en: "With the blessings of elders, the wedding is scheduled at this auspicious muhurat. We humbly request your gracious presence along with your family.",
  },

  hosts: [
    { mr: "सौ. सुनिता मच्छिंद्र जाधव", en: "Sau. Sunita Machhindra Jadhav" },
    { mr: "श्री. मच्छिंद्र कृष्णा जाधव", en: "Shri. Machhindra Krishna Jadhav" },
  ] as LocalizedText[],

  families: [
    {
      title: { mr: "वर पक्ष (जाधव परिवार)", en: "Groom's Family (Jadhav Family)" },
      detail: {
        mr: "रा. सलगर बुद्रुक, ता. मंगळवेढा, जि. सोलापूर",
        en: "Salgar Budruk, Tal. Mangalwedha, Dist. Solapur",
      },
    },
    {
      title: { mr: "वधू पक्ष (कदम परिवार)", en: "Bride's Family (Kadam Family)" },
      detail: {
        mr: "रा. जत, ता. जत, जि. सांगली",
        en: "Jat, Tal. Jat, Dist. Sangli",
      },
    },
  ],

  mehendi: {
    title: { mr: "मेहंदी समारंभ", en: "Mehendi Ceremony" },
    date: { mr: "रविवार दि. १३/१२/२०२६", en: "Sunday, 13 December 2026" },
    subtitle: {
      mr: "धनाजी आणि साक्षीच्या हातावर रंगणारी मंगल मेहंदी आणि स्नेहाच्या नात्यांची सुंदर सुरुवात.",
      en: "Festive henna artistry adorned on Dhanaji & Sakshi amid joyful folk songs.",
    },
    image: "images/mehendi.jpg",
    coupleImage: "images/Mehndi 1.png",
  },

  ringCeremony: {
    title: { mr: "साखरपुडा व अंगठी समारंभ", en: "Engagement & Ring Ceremony" },
    date: {
      mr: "सोमवार दि. १४/१२/२०२६ रोजी सकाळी ८:०० वाजता",
      en: "Monday, 14 December 2026 at 8:00 AM",
    },
    place: {
      mr: "लतिफभाई तांबोळी मंगल कार्यालय, मरवडे",
      en: "Latifbhai Tamboli Mangal Karyalaya, Marwade",
    },
    subtitle: {
      mr: "धनाजी आणि साक्षीच्या अतूट नात्याची गोड साक्ष व सुवर्ण अंगठी अर्पण सोहळा.",
      en: "A sacred promise between Dhanaji & Sakshi sealed with Sakharpuda and golden rings.",
    },
    image: "images/templeate.jpg",
    engagementImage: "images/Engement.avif",
  },

  haldi: {
    title: { mr: "हळदी समारंभ", en: "Haldi Ceremony" },
    date: {
      mr: "सोमवार दि. १४/१२/२०२६ रोजी सकाळी ९:३० वाजता",
      en: "Monday, 14 December 2026 at 9:30 AM",
    },
    place: { mr: "विवाहस्थळी", en: "At the Wedding Venue" },
    subtitle: {
      mr: "पिवळ्या हळदीचा रंग, ढोल-ताशाचा गजर आणि स्नेहपूर्ण शुभाशीर्वाद.",
      en: "Radiant turmeric blessings, dhol beats, and joyful morning celebrations.",
    },
    image: "images/Haldi.jpg",
  },

  baraat: {
    title: { mr: "वरात व नवरदेवाचे स्वागत", en: "Royal Baraat Procession" },
    subtitle: {
      mr: "सनई-चौघडा, ढोल-ताशा आणि आनंदाच्या जल्लोषात धनाजीची दिमाखदार वरात.",
      en: "Dhanaji's celebratory Baraat arrives with dancing, dhol beats, and warm family welcomes.",
    },
    image: "images/Baarat.jpg",
  },

  antarpatMangalashtak: {
    title: { mr: "अंतरपाट व मंगलाष्टके", en: "Antarpat & Mangalashtak" },
    mantra: {
      mr: "॥ तदेव लग्नं सुदिनं तदेव, ताराबलं चंद्रबलं तदेव । शुभमंगल सावधान ॥",
      en: "॥ Tadev Lagnam Sudinam Tadev — Shubhamangal Savadhan ॥",
    },
    subtitle: {
      mr: "अंतरपाट दूर होताच मंगलाष्टकांच्या मंगल स्वरात धनाजी व साक्षीचे शुभमीलन.",
      en: "As the sacred Antarpat parts, auspicious Mangalashtak chants unite Dhanaji & Sakshi.",
    },
    wishesTitle: { mr: "मंगल सदिच्छा व शुभाशीर्वाद", en: "Sacred Wishes & Blessings" },
    wishes: [
      {
        mr: "धनाजी आणि साक्षी यांचे सहजीवन प्रेम, विश्वास आणि आनंदाने बहरो!",
        en: "May Dhanaji & Sakshi's journey together bloom with love, trust, and joy!",
      },
      {
        mr: "सदैव सुख, समृद्धी आणि उत्तम आरोग्य लाभो हीच ईश्वरचरणी प्रार्थना!",
        en: "Wishing the couple lifelong happiness, harmony, and divine blessings!",
      },
      {
        mr: "जाधव व कदम परिवाराकडून वधू-वरांना लक्ष लक्ष शुभाशीर्वाद!",
        en: "Heartfelt blessings from both the Jadhav and Kadam families!",
      },
    ],
    backdrop: "images/Manglasthak.jpg",
    coupleArt: "images/Antarpath.jpg",
  },

  varmala: {
    title: { mr: "शुभ वरमाला व सहजीवन सोहळा", en: "Varmala & Wedding Union" },
    subtitle: {
      mr: "मंगलाष्टकांच्या पवित्र स्वरात धनाजी व साक्षी एकमेकांना शुभ वरमाला अर्पण करतील.",
      en: "Surrounded by elders' blessings, Dhanaji & Sakshi exchange sacred wedding garlands.",
    },
    steps: [
      { mr: "१. अंतरपाट व मंगलाष्टके", en: "1. Antarpat & Sacred Mangalashtak" },
      { mr: "२. शुभ वरमाला अर्पण", en: "2. Floral Varmala Exchange" },
      { mr: "३. अक्षतारोपण व शुभाशीर्वाद", en: "3. Akshata & Elders' Blessings" },
    ],
    image: "images/wedding lenga.jpg",
    coupleImage: "images/wedding.jpg",
  },

  saptapadi: {
    title: { mr: "सप्तपदी — सात पावलांची अखंड साथ", en: "Saptapadi — Seven Sacred Vows" },
    subtitle: {
      mr: "अग्नीला साक्षी मानून धनाजी आणि साक्षी यांनी घेतलेली सात पावलांची पावन वचने.",
      en: "Seven sacred steps around the holy fire binding Dhanaji & Sakshi for eternity.",
    },
    vows: [
      { mr: "१. अन्न व समृद्धी", en: "1. Nourishment & Prosperity" },
      { mr: "२. बळ व आरोग्य", en: "2. Strength & Well-being" },
      { mr: "३. धर्म व सौख्य", en: "3. Righteousness & Harmony" },
      { mr: "४. प्रेम व विश्वास", en: "4. Love, Trust & Respect" },
      { mr: "५. संतती व परिवार", en: "5. Family & Joyful Legacy" },
      { mr: "६. दीर्घायुष्य व शांती", en: "6. Longevity & Peace" },
      { mr: "७. अखंड सख्य व साथ", en: "7. Eternal Friendship & Togetherness" },
    ],
  },

  venue: {
    name: {
      mr: "लतिफभाई तांबोळी मंगल कार्यालय",
      en: "Latifbhai Tamboli Mangal Karyalaya",
    },
    address: {
      mr: "मरवडे, येड्राव रोड, ता. मंगळवेढा, जि. सोलापूर",
      en: "Marwade, Yedrav Road, Tal. Mangalwedha, Dist. Solapur",
    },
    hospitality: {
      mr: "विवाहानंतर स्नेहभोजन व स्वागत सोहळा विवाहस्थळी आयोजित केला आहे.",
      en: "Traditional Wedding Feast (Snehbhojan) & Reception immediately follows at the venue.",
    },
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Latifbhai+Tamboli+Mangal+Karyalaya+Marwade+Mangalwedha+Solapur",

  ceremonies: [
    {
      name: { mr: "मेहंदी समारंभ", en: "Mehendi Ceremony" },
      when: {
        mr: "रविवार दि. १३/१२/२०२६",
        en: "Sunday, 13 December 2026",
      },
      place: { mr: "कौटुंबिक मंगल सोहळा", en: "Pre-Wedding Celebration" },
      note: {
        mr: "मंगल गीते आणि मेहंदीच्या रंगांत रंगलेला आनंदोत्सव.",
        en: "An evening of traditional henna art, music, and festive warmth.",
      },
      image: "images/Mehndi 1.png",
    },
    {
      name: { mr: "साखरपुडा व अंगठी समारंभ", en: "Sakharpuda & Ring Ceremony" },
      when: {
        mr: "सोमवार दि. १४/१२/२०२६ रोजी सकाळी ८:०० वाजता",
        en: "Monday, 14 Dec 2026 at 8:00 AM",
      },
      place: { mr: "विवाहस्थळी", en: "At the Wedding Venue" },
      note: {
        mr: "नातेसंबंधांची गोड सुरुवात, टिळा, अंगठी व साखरपुड्याचा विधी.",
        en: "A sweet beginning with traditional Sakharpuda and ring exchange.",
      },
      image: "images/Engement.avif",
    },
    {
      name: { mr: "हळदी समारंभ", en: "Haldi Ceremony" },
      when: {
        mr: "सोमवार दि. १४/१२/२०२६ रोजी सकाळी ९:३० वाजता",
        en: "Monday, 14 Dec 2026 at 9:30 AM",
      },
      place: { mr: "विवाहस्थळी", en: "At the Wedding Venue" },
      note: {
        mr: "पिवळ्या हळदीचा रंग, मंगल गीते आणि स्नेहपूर्ण शुभाशीर्वाद.",
        en: "Golden turmeric blessings, joyful folk songs, and vibrant colors.",
      },
      image: "images/Haldi.jpg",
    },
    {
      name: { mr: "शुभविवाह व सप्तपदी", en: "Shubhvivah & Saptapadi" },
      when: {
        mr: "सोमवार दि. १४/१२/२०२६ रोजी दुपारी १२ वा. २१ मि.",
        en: "Monday, 14 Dec 2026 at 12:21 PM",
      },
      place: { mr: "विवाहस्थळी • त्यानंतर स्नेहभोजन", en: "At the Wedding Venue • Followed by Lunch" },
      note: {
        mr: "वरात, मंगलाष्टके, वरमाला, अक्षतारोपण आणि सप्तपदीचा पावन विवाह सोहळा.",
        en: "Baraat, Mangalashtak chants, Varmala, Akshata shower, and Saptapadi vows.",
      },
      image: "images/wedding lenga.jpg",
    },
  ] as Ceremony[],

  images: {
    door: "images/door1.jpg",
    headerBanner: "images/Background image.jpg",
    ganpati: "images/ganpati.jpg",
    peacockPortrait: "images/peacock.jpg",
    peacockArch: "images/Peacock1.jpg",
    palaceBg: "images/background.jpg",
    lakePalaceBg: "images/backround 2.jpg",
    lotusBg: "images/Lotus.jpg",
    mehendi: "images/mehendi.jpg",
    mehndiCouple: "images/Mehndi 1.png",
    saptapadiBg: "images/Saftpadi.jpg",
    havanArchBg: "images/Background image2.jpg",
    ringTemplate: "images/templeate.jpg",
    engagementCouple: "images/Engement.avif",
    haldiCouple: "images/Haldi.jpg",
    handsUnion: "images/hands images.png",
    baraat: "images/Baarat.jpg",
    mangalashtakBg: "images/Manglasthak.jpg",
    antarpatCouple: "images/Antarpath.jpg",
    heroCouple: "images/wedding.jpg",
    varmalaCouple: "images/wedding lenga.jpg",
    coupleSide: "images/wedding1.png",
  },

  gallery: [
    {
      src: "images/wedding lenga.jpg",
      caption: { mr: "वधू-वर रूप", en: "Royal Bridal Look" },
      subtitle: { mr: "शाही वधू-वर मंगल सौंदर्य", en: "Regal grace & timeless elegance" },
    },
    {
      src: "images/Engement.avif",
      caption: { mr: "अंगठी समारंभ", en: "Ring Ceremony" },
      subtitle: { mr: "अतूट प्रेमाची सुवर्ण खूण", en: "Sealed with golden rings" },
    },
    {
      src: "images/Antarpath.jpg",
      caption: { mr: "अग्नीसाक्षी सप्तपदी", en: "Sacred Fire Vows" },
      subtitle: { mr: "सात पावलांची अखंड साथ", en: "Walking together forever" },
    },
    {
      src: "images/Mehndi 1.png",
      caption: { mr: "मेहंदी समारंभ", en: "Mehendi Look" },
      subtitle: { mr: "हिरव्या-केशरी रंगांत सजलेले रूप", en: "Festive emerald & saffron hues" },
    },
    {
      src: "images/Haldi.jpg",
      caption: { mr: "हळदी सोहळा", en: "Haldi Celebration" },
      subtitle: { mr: "ढोल-ताशा आणि हळदीचे मंगल रंग", en: "Dhol beats & golden turmeric hues" },
    },
    {
      src: "images/Baarat.jpg",
      caption: { mr: "वरात सोहळा", en: "Baraat Procession" },
      subtitle: { mr: "आनंदाच्या जल्लोषात स्वागत", en: "Joyful dance & warm welcome" },
    },
    {
      src: "images/wedding.jpg",
      caption: { mr: "शुभविवाह", en: "Shubhvivah" },
      subtitle: { mr: "दोन जीवांचे मंगल मीलन", en: "Two hearts, one sacred bond" },
    },
    {
      src: "images/wedding 2.png",
      caption: { mr: "सप्तपदी", en: "Saptapadi" },
      subtitle: { mr: "सात पावलांची साथ", en: "Seven steps together" },
    },
    {
      src: "images/wedding3.jpg",
      caption: { mr: "मंगल सोहळा", en: "Auspicious Union" },
      subtitle: { mr: "परंपरेचा सुंदर संगम", en: "Grace & timeless tradition" },
    },
    {
      src: "images/wedding4.png",
      caption: { mr: "स्नेहबंध", en: "Sacred Bond" },
      subtitle: { mr: "सोनेरी आनंदाचे रंग", en: "Hues of joy & devotion" },
    },
  ] as GalleryItem[],

  thankYou: {
    title: { mr: "मनःपूर्वक धन्यवाद!", en: "Thank You From Our Hearts" },
    body: {
      mr: "आपल्या स्नेहपूर्ण उपस्थितीने, प्रेमाने आणि शुभाशीर्वादाने धनाजी व साक्षीचा विवाह सोहळा अविस्मरणीय होईल. जाधव व कदम परिवारातर्फे आपल्या सर्वांचे मनःपूर्वक आभार!",
      en: "Your gracious presence, warmth, and blessings make Dhanaji & Sakshi's wedding truly unforgettable. With heartfelt gratitude from both the Jadhav and Kadam families!",
    },
  },

  familyCredit: {
    mr: "॥ समस्त जाधव व कदम परिवार ॥",
    en: "॥ All Jadhav & Kadam Families ॥",
  },

  song: "/audio/wedding-song.mp3",
  songTitle: {
    mr: "के तेरा मेरा रंग है (मंगल रंग)",
    en: "Mangal Rang — Ke Tera Mera Rang Hai",
  },
  songYoutubeUrl: "https://www.youtube.com/watch?v=z_e1d5_VVfw",
  company: {
    name: "VISHNU Software Solutions",
    tagline: "Innovating Your Digital Future",
    phones: ["+91 9307829005", "+91 9053149810"],
    email: "vishnusoftwaretech@gmail.com",
  },
};
