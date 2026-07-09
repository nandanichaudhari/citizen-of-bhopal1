/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NewsArticle, VideoReport, Testimonial, ServiceOffer } from './types';

export const NEWS_DATABASE: NewsArticle[] = [
  {
    id: 'art-1',
    slug: 'bhopal-ethanol-tanker-fire-averted',
    title: {
      en: 'Bhopal: Fire in Ethanol Tanker, Major Explosion Averted by Swift Firefighters Action',
      hi: 'भोपाल: एथनॉल टैंकर में आग, दमकल की तत्परता से टला बड़ा हादसा'
    },
    category: 'breaking',
    date: 'July 8, 2026',
    readTime: { en: '3 min read', hi: '3 मिनट पढ़ाई' },
    imageUrl: 'https://images.unsplash.com/photo-1599733589046-9b8308b5b50d?q=80&w=800',
    excerpt: {
      en: 'A major disaster was averted near AISER College on Tuesday morning when a fire broke out in the cabin of an ethanol-loaded tanker.',
      hi: 'भोपाल के आइसर कॉलेज के पास मंगलवार सुबह एथनॉल से भरे टैंकर के केबिन में अचानक भीषण आग लग गई, जिसे दमकल कर्मियों ने समय रहते बुझा लिया।'
    },
    content: {
      en: `A major accident was averted in Bhopal on Tuesday morning when a fire broke out in the driver cabin of a tanker filled with highly flammable ethanol near AISER College.

The incident occurred at approximately 11:15 AM. Within minutes, thick black smoke began rising from the tanker, triggering panic among commuters on the busy route. The driver immediately halted the vehicle and leaped out to safety.

Upon receiving the distress call, the fire department dispatched teams to the spot. One fire brigade vehicle reached the site quickly, and firemen battled the flames aggressively. Thanks to their promptness, the fire was confined to the driver's cabin and extinguished before it could reach the main tank containing thousands of liters of highly volatile ethanol.

Had the fire reached the ethanol chamber, a catastrophic explosion would have taken place, endangering lives and properties in a large radius. Police and fire officials are currently investigating the cause of the fire, with a short-circuit being suspected as the primary trigger. No injuries were reported, and traffic on the road has been restored to normal.`,
      hi: `भोपाल में मंगलवार सुबह एक बड़ा सड़क हादसा होने से टल गया। आइसर कॉलेज (AISER College) के पास एथनॉल से भरे एक टैंकर के केबिन में अचानक भीषण आग लग गई।

यह घटना सुबह करीब 11:15 बजे की बताई जा रही है। आग लगते ही टैंकर से काले धुएं का गुबार उठने लगा, जिससे सड़क पर चल रहे राहगीरों में हड़कंप मच गया। चालक ने सूझबूझ दिखाई और तुरंत गाड़ी रोककर बाहर कूद गया।

दमकल विभाग को घटना की सूचना मिलते ही फायर ब्रिगेड की टीम मौके पर पहुंची। एक दमकल वाहन की मदद से कुछ ही मिनटों में आग पर पूरी तरह काबू पा लिया गया। राहत की सबसे बड़ी बात यह रही कि आग केवल टैंकर के केबिन तक ही सीमित रही और वह मुख्य टैंक तक नहीं पहुंच पाई, जिसमें एथनॉल भरा हुआ था।

यदि आग एथनॉल से भरे मुख्य टैंक तक पहुंच जाती, तो एक भयानक विस्फोट हो सकता था, जिससे बड़ी जनहानि होने की आशंका थी। दमकल विभाग और पुलिस अधिकारियों की तत्परता से यह बड़ा हादसा होने से टल गया। फिलहाल आग लगने के कारणों की जांच की जा रही है, प्राथमिक तौर पर केबिन में शॉर्ट सर्किट होने की आशंका जताई जा रही है।`
    },
    tags: ['BhopalNews', 'AccidentAverted', 'FireBrigade', 'BhopalTraffic'],
    views: 1250,
    author: { en: 'Jatin Saroha', hi: 'जतिन सरोहा' }
  },
  {
    id: 'art-2',
    slug: 'bhopal-school-van-accident-koh-e-fiza',
    title: {
      en: 'Bhopal School Van Accident: Van Collides with Pole, 6 Children Safe due to Locals Prompt Help',
      hi: 'भोपाल में स्कूल वैन हादसा: खंभे से टकराई तेज रफ्तार वैन, राहगीरों ने बचाए 6 बच्चे'
    },
    category: 'crime',
    date: 'July 7, 2026',
    readTime: { en: '4 min read', hi: '4 मिनट पढ़ाई' },
    imageUrl: 'https://images.unsplash.com/photo-1557223562-6c77ef16210f?q=80&w=800',
    excerpt: {
      en: 'A school van carrying children collided with an electric pole on the Koh-e-Fiza flyover in Bhopal. All children are safe, one female staff injured.',
      hi: 'भोपाल के कोहेफिजा थाना क्षेत्र अंतर्गत पंचवटी फ्लाईओवर पर एक स्कूल वैन अनियंत्रित होकर बिजली के खंभे से टकरा गई। वैन में सवार 6 बच्चे सुरक्षित हैं।'
    },
    content: {
      en: `A distressing school van accident occurred in Bhopal on Thursday morning when a yellow school van carrying children lost control and rammed head-on into an electric pole on the Koh-e-Fiza flyover near Panchvati.

The van belonged to Sian International School and was transporting six children from Panchvati to the school premises. According to eyewitnesses, the van was traveling at a high speed when it veered off course, mounted the divider, and crashed into the concrete light pole, smashing its windshield and front bumper.

A major tragedy was averted as passing commuters (rahgirs) acted immediately. They rushed to the damaged van, opened the side sliding doors, and safely pulled out all six traumatized children. Fortunately, none of the children suffered serious physical injuries, though they were highly shaken by the impact.

However, a female school staff member sitting in the front passenger seat sustained head injuries from hitting the windshield. Locals immediately arranged transport to take her to a nearby hospital where she is undergoing treatment. 

Police arrived shortly after being informed, cleared the vehicle to prevent a traffic jam, and sent the children in another vehicle to school. An official investigation has been launched into the driver's negligence and whether the vehicle complied with school safety guidelines.`,
      hi: `भोपाल में गुरुवार सुबह एक बड़ा सड़क हादसा सामने आया है। कोहेफिजा थाना क्षेत्र में पंचवटी से बच्चों को लेकर स्कूल जा रही सियान इंटरनेशनल स्कूल की एक पीले रंग की स्कूल वैन अचानक अनियंत्रित होकर फ्लाईओवर पर लगे बिजली के खंभे से जोरदार तरीके से टकरा गई।

हादसे के समय वैन में कुल 6 बच्चे सवार थे। टक्कर इतनी जबरदस्त थी कि गाड़ी के सामने का कांच चकनाचूर हो गया और अगला हिस्सा पूरी तरह क्षतिग्रस्त हो गया। 

हादसे के तुरंत बाद मौके पर मौजूद राहगीरों ने अद्भुत तत्परता दिखाई। उन्होंने बिना समय गंवाए वैन के दरवाजे खोले और सभी 6 बच्चों को सुरक्षित बाहर निकाल लिया। गनीमत रही कि किसी भी बच्चे को गंभीर चोट नहीं आई, हालांकि वे बेहद डरे हुए थे।

वैन के आगे की सीट पर बैठी स्कूल की एक महिला स्टाफ सदस्य के सिर में गंभीर चोट आई है। उन्हें स्थानीय लोगों की मदद से तुरंत नजदीकी अस्पताल पहुंचाया गया, जहां उनका उपचार जारी है। सूचना मिलते ही पुलिस भी मौके पर पहुंची। बच्चों को दूसरी गाड़ी से सुरक्षित उनके स्कूल भिजवाया गया। पुलिस अब चालक की लापरवाही और वैन के फिटनेस संबंधी कागजात की जांच कर रही है।`
    },
    tags: ['SchoolVanAccident', 'BhopalSafety', 'KohefizaNews', 'EmergencyMP'],
    views: 3100,
    author: { en: 'Citizen Journalist', hi: 'सिटीजन रिपोर्टर' }
  },
  {
    id: 'art-3',
    slug: 'bhopal-erickshaw-route-regularization-drive',
    title: {
      en: 'Bhopal e-Rickshaw Regulation: Administration to Fix Routes for 15,000 Registered Vehicles',
      hi: 'भोपाल में अब ई-रिक्शा व्यवस्था: 15,000 ई-रिक्शों के लिए प्रशासन तय करेगा निश्चित रूट'
    },
    category: 'infrastructure',
    date: 'July 5, 2026',
    readTime: { en: '5 min read', hi: '5 मिनट पढ़ाई' },
    imageUrl: 'https://images.unsplash.com/photo-1561361531-99e224e72365?q=80&w=800',
    excerpt: {
      en: 'To resolve traffic jams and enhance safety, the Bhopal administration is setting up fixed routes for over 15,000 registered e-rickshaws.',
      hi: 'भोपाल शहर में बढ़ते ट्रैफिक और जाम से निजात दिलाने के लिए जिला प्रशासन और पुलिस मिलकर 15 हजार से अधिक ई-रिक्शों के रूट निर्धारित करने जा रहे हैं।'
    },
    content: {
      en: `The Bhopal district administration, in partnership with the traffic police and urban municipal bodies, has announced a comprehensive drive to regulate the operation of e-rickshaws across the city. 

Currently, there are over 15,000 registered e-rickshaws operating in Bhopal. While they provide an eco-friendly and affordable last-mile transit option, their unregulated crowding has led to severe congestion at major intersections and flyovers. Many areas report long tailbacks due to e-rickshaws stopping arbitrarily to pick up passengers.

Following a road safety committee meeting, officials decided to map and assign specific, fixed routes for e-rickshaws. Within the next 15 days, authorities plan to enforce route guidelines, starting with the city's 16 designated "traffic blackspots". 

Key focus areas include 1250 Chouraha, Habibganj station area, 1100 Quarters, Vyapam Chouraha, and the Taran Pushkar area. E-rickshaws will also be restricted from operating on major speed corridors and flyovers where slow-moving vehicles pose high collision risks.

While passengers welcome the structured service, e-rickshaw drivers have raised concerns regarding income drops on less populated routes. The administration has promised a fair distribution of permits to ensure all drivers earn a livelihood while making Bhopal roads safer and congestion-free.`,
      hi: `भोपाल शहर को यातायात जाम से मुक्त कराने और सड़क सुरक्षा को पुख्ता करने के लिए जिला प्रशासन एक बहुत बड़ा कदम उठाने जा रहा है। शहर में फिलहाल 15,000 से अधिक पंजीकृत ई-रिक्शा दौड़ रहे हैं, लेकिन इनके मनमाने ढंग से चलने के कारण प्रमुख चौराहों पर भारी जाम की स्थिति बनी रहती है।

सड़क सुरक्षा समिति (Road Safety Committee) की हालिया बैठक में फैसला लिया गया कि ई-रिक्शों के चलने के लिए अब निश्चित रूट तय किए जाएंगे। अधिकारियों के अनुसार अगले 15 दिनों के भीतर इस योजना को शहर के मुख्य हिस्सों में लागू कर दिया जाएगा।

पहले चरण में शहर के 16 चुनिंदा ब्लैक स्पॉट पर ध्यान केंद्रित किया जाएगा, जिसमें मुख्य रूप से 1250 चौराहा, हबीबगंज स्टेशन के पास, 1100 क्वार्टर चौराहा, व्यापम चौराहा और तरण पुष्कर क्षेत्र शामिल हैं। इन व्यस्त इलाकों में ई-रिक्शों के बेतरतीब खड़े रहने पर पूरी तरह से पाबंदी होगी।

रूट तय होने से यात्रियों को तो सुगम और सुरक्षित साधन मिलेगा ही, साथ ही मुख्य मार्गों से ट्रैफिक का दबाव भी कम होगा। प्रशासन का कहना है कि वे चालकों के हितों का भी ध्यान रखेंगे ताकि उनकी रोजी-रोटी प्रभावित न हो, लेकिन सड़क नियमों का कड़ाई से पालन कराया जाएगा।`
    },
    tags: ['BhopalTraffic', 'ERickshawRules', 'SmartCityBhopal', 'MPGovUpdates'],
    views: 1840,
    author: { en: 'Bhopal Infra Desk', hi: 'भोपाल इंफ्रा डेस्क' }
  },
  {
    id: 'art-4',
    slug: 'cm-rise-school-admission-controversy-raisen',
    title: {
      en: 'Controversy in Raisen: Are Private School Students Being Denied Admission in CM Rise Schools?',
      hi: 'रायसेन में बड़ा सवाल: क्या प्राइवेट स्कूल के बच्चों को नहीं मिलेगा सरकारी CM Rise स्कूलों में एडमिशन?'
    },
    category: 'education',
    date: 'July 3, 2026',
    readTime: { en: '5 min read', hi: '5 मिनट पढ़ाई' },
    imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=800',
    excerpt: {
      en: 'A massive debate has erupted in Raisen district where parents allege that government CM Rise Schools are refusing admissions to students coming from private schools.',
      hi: 'रायसेन जिले से बच्चों के स्कूल प्रवेश को लेकर एक बड़ी खबर सामने आ रही है, जहां सरकारी सीएम राइज स्कूलों में प्राइवेट स्कूल के बच्चों को एडमिशन देने से कथित तौर पर मना किया जा रहा है।'
    },
    content: {
      en: `A controversial issue has emerged in Raisen district of Madhya Pradesh regarding school admissions, casting a shadow over the state government's prestigious CM Rise School project.

Several parents have raised serious allegations against the management of Sandipani School and local CM Rise Schools. They claim that when they approached these state-of-the-art government institutions to enroll their children—who were previously studying in budget private schools—they were flatly denied admission.

According to parents, school authorities told them that CM Rise Schools are primarily meant for students coming from other government schools, and private school students are not eligible. Parents are deeply distressed, arguing that under the Right to Education (RTE) Act, every child has an equal right to choose their education and seek admission to any public school regardless of their past schooling history.

The CM Rise Schools were launched by the MP government with the goal of providing high-quality, English-medium education with modern amenities (like computer labs and smartboards) to matching corporate standards, absolutely free. Due to this, there is high demand among middle-class parents who wish to move their kids out of expensive private schools.

Local education department officials have stated they are looking into the matter. They clarified that there is no official directive restricting private school students from enrolling, and promised swift corrective action if any school is found turning away deserving applicants unlawfully.`,
      hi: `मध्य प्रदेश के रायसेन जिले से एक चौंकाने वाला मामला सामने आ रहा है जिसने प्रदेश सरकार की महत्वाकांक्षी 'सीएम राइज स्कूल' (CM Rise School) योजना पर सवाल खड़े कर दिए हैं।

संदीपनी स्कूल और स्थानीय सीएम राइज स्कूलों में अपने बच्चों का प्रवेश कराने पहुंचे कई अभिभावकों ने प्रबंधन पर गंभीर आरोप लगाए हैं। अभिभावकों का कहना है कि उनके बच्चों को सिर्फ इसलिए दाखिला देने से मना किया जा रहा है क्योंकि वे पहले प्राइवेट स्कूलों में पढ़ रहे थे।

अभिभावकों के अनुसार, उन्हें यह कहकर वापस भेज दिया गया कि सीएम राइज स्कूल केवल सरकारी स्कूलों से आने वाले बच्चों के लिए हैं, न कि प्राइवेट स्कूल के छात्रों के लिए। इस भेदभावपूर्ण रवैये से पालकों में भारी नाराजगी है। उनका कहना है कि शिक्षा के अधिकार (RTE) के तहत देश के हर बच्चे को बेहतर शिक्षा चुनने और किसी भी सरकारी संस्थान में पढ़ने का समान अधिकार है।

ज्ञात हो कि सीएम राइज स्कूल सरकार द्वारा निजी कॉन्वेंट स्कूलों की तर्ज पर शुरू किए गए हैं, जहां आधुनिक लैब, स्मार्ट क्लास और बस सुविधा बिल्कुल मुफ्त दी जाती है। इसी उच्च गुणवत्ता के कारण बड़ी संख्या में मध्यमवर्गीय परिवार अपने बच्चों को महंगे निजी स्कूलों से निकालकर यहां भर्ती कराना चाहते हैं।

शिक्षा विभाग के वरिष्ठ अधिकारियों ने मामले की गंभीरता को देखते हुए जांच के आदेश दिए हैं। उन्होंने स्पष्ट किया कि ऐसी कोई पाबंदी नहीं है और किसी भी बच्चे को प्रवेश से वंचित नहीं किया जा सकता।`
    },
    tags: ['CMRiseSchool', 'RaisenEducation', 'MPGovServices', 'RTEIndia'],
    views: 4200,
    author: { en: 'Education Correspondent', hi: 'शिक्षा ब्यूरो' }
  },
  {
    id: 'art-5',
    slug: 'online-mitra-india-itr-deadline-guide',
    title: {
      en: 'Filing ITR Late? Online Mitra India Cautions About Penalties and Benefits of Timely Action',
      hi: 'ITR फाइलिंग में देरी पड़ सकती है भारी: ऑनलाइन मित्र इंडिया ने बताए समय पर टैक्स भरने के फायदे'
    },
    category: 'promotions',
    date: 'June 30, 2026',
    readTime: { en: '4 min read', hi: '4 मिनट पढ़ाई' },
    imageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800',
    excerpt: {
      en: 'The deadline for Income Tax Return (ITR) filing is August 31, 2026. Online Mitra India explains how timely filing protects you from penalties and aids in loan approvals.',
      hi: 'इनकम टैक्स रिटर्न भरने की अंतिम तिथि 31 अगस्त 2026 नजदीक आ रही है। ऑनलाइन मित्र इंडिया ने बताया कि समय पर आईटीआर भरने से लेट फीस के साथ-साथ कई वित्तीय लाभ भी मिलते हैं।'
    },
    content: {
      en: `The official countdown for filing the Income Tax Return (ITR) for the assessment year has begun, with the final deadline set for August 31, 2026. Experts at "Online Mitra India," Bhopal's trusted financial advisory platform, are cautioning citizens not to wait until the final hour.

Filing your ITR on time is not just a statutory duty; it carries significant benefits and protects you from several severe complications:

1. **Avoid Heavy Late Fees & Penalties**: Filing after August 31 can attract late fees up to ₹5,000 under Section 234F of the Income Tax Act, alongside interest on outstanding taxes.
2. **Easy Loan & Credit Approvals**: Banks and financial institutions mandatorily require ITR records of the last 3 years to process Home, Car, or Business Loans. A gap in your tax history can lead to direct loan rejection.
3. **Smooth Visa Processing**: High Commission and consulate offices of countries like USA, UK, Canada, and Europe mandate ITR submissions to assess financial stability.
4. **Income Proof & Carry Forward of Losses**: ITR acts as a universally accepted legal income proof. It also allows you to carry forward capital losses to subsequent years to offset future tax liabilities.

Online Mitra India, located at Minal Residency, Bhopal, is providing comprehensive, hassle-free assistances for business owners and working professionals to file their returns smoothly. To avoid portal crashes and penalties, citizens are advised to file early. You can reach out to their expert team via phone at 8878882266 or 8878883366, or email onlinemitraindia18@gmail.com.`,
      hi: `वित्तीय वर्ष के लिए इनकम टैक्स रिटर्न (ITR) दाखिल करने की अंतिम तिथि 31 अगस्त 2026 बेहद करीब है। भोपाल की प्रसिद्ध बिजनेस कंसल्टेंसी फर्म "ऑनलाइन मित्र इंडिया" (Online Mitra India) ने करदाताओं को सावधान करते हुए समय पर अपना रिटर्न फाइल करने की सलाह दी है।

ऑनलाइन मित्र इंडिया के विशेषज्ञों के अनुसार, आखिरी समय की हड़बड़ी और तकनीकी दिक्कतों से बचने के लिए समय से पहले आईटीआर भरना अत्यंत आवश्यक है। समय पर टैक्स रिटर्न भरने के कई महत्वपूर्ण लाभ हैं:

1. **जुर्माने और लेट फीस से बचाव**: निर्धारित तिथि 31 अगस्त के बाद आईटीआर भरने पर धारा 234F के तहत 5,000 रुपये तक की लेट फीस और ब्याज भुगतना पड़ सकता है।
2. **लोन और क्रेडिट कार्ड मिलने में आसानी**: गृह ऋण, कार ऋण या व्यावसायिक ऋण के लिए बैंक अनिवार्य रूप से पिछले 3 वर्षों के आईटीआर मांगते हैं। 
3. **विदेश यात्रा के लिए वीजा मंजूरी**: अमेरिका, कनाडा, ब्रिटेन या यूरोपीय देशों के वीजा के लिए वित्तीय स्थिरता दर्शाने हेतु आईटीआर के दस्तावेज बेहद महत्वपूर्ण होते हैं।
4. **घाटे को आगे बढ़ाना (Loss Carry Forward)**: समय पर दाखिल किया गया आईटीआर आपको शेयर बाजार या व्यवसाय में हुए नुकसान को आगे के वर्षों में ले जाने और कर छूट पाने की सुविधा देता है।

मीनाल रेसीडेंसी, भोपाल स्थित "ऑनलाइन मित्र इंडिया" व्यवसायियों और पेशेवरों के लिए बेहद सुगम और सुरक्षित आईटीआर फाइलिंग सेवाएं प्रदान कर रही है। किसी भी सहायता के लिए आप उनके हेल्पलाइन नंबर 8878882266 या 8878883366 पर संपर्क कर सकते हैं, या ईमेल onlinemitraindia18@gmail.com पर लिख सकते हैं।`
    },
    tags: ['ITRFiling', 'OnlineMitraIndia', 'TaxSeason2026', 'BhopalBusiness'],
    views: 5400,
    author: { en: 'Online Mitra India Desk', hi: 'ऑनलाइन मित्र इंडिया डेस्क' }
  },
  {
    id: 'art-6',
    slug: 'madhya-pradesh-top-10-most-beautiful-tourist-places',
    title: {
      en: 'Explore MP: The 10 Most Beautiful Places in Madhya Pradesh You Must Visit this Monsoon',
      hi: 'मध्य प्रदेश की 10 सबसे खूबसूरत जगह: इस मानसून जहां घूमने जरूर जाना चाहिए!'
    },
    category: 'government',
    date: 'June 28, 2026',
    readTime: { en: '6 min read', hi: '6 मिनट पढ़ाई' },
    imageUrl: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=800',
    excerpt: {
      en: 'Discover Madhya Pradesh, the heart of incredible India. From the misty valleys of Pachmarhi to the magnificent ghats of Maheshwar, here are 10 places you must visit.',
      hi: 'मध्य प्रदेश की बेमिसाल वादियों और ऐतिहासिक विरासतों का अद्भुत संगम। पचमढ़ी की धुंध से लेकर महेश्वर के पवित्र घाटों तक, ये हैं 10 सबसे खूबसूरत जगह।'
    },
    content: {
      en: `Madhya Pradesh, often referred to as "The Heart of Incredible India", is a land endowed with breathtaking natural wonders, dense wildlife sanctuaries, and ancient archaeological architectures. With the arrival of the monsoon season, the entire state turns into a lush green paradise.

Here is an expert-curated travel guide to the 10 most beautiful destinations in Madhya Pradesh:

1. **Pachmarhi (Satpura)**: Known as "Satpura ki Rani", it is MP's only hill station. Home to stunning waterfalls like Bee Fall, Apsara Vihar, and high valleys over 3,500 feet.
2. **Mandu (Dhar)**: A historic, romantic town famed for Jahaz Mahal and the legendary love story of Rani Roopmati and Baz Bahadur. Perfect for monsoon road trips.
3. **Bhedaghat (Jabalpur)**: Witness the marble rocks standing tall on the banks of the Narmada River. Features the roaring Dhuandhar Falls and beautiful boat rides at sunset.
4. **Patalpani (Indore)**: A stunning, 300-feet high waterfall surrounded by deep green valleys and the historic Kalakund heritage railway track.
5. **Amarkantak (Anuppur)**: The sacred origin point of the holy Narmada River. Endowed with dense forests, religious temples, and waterfalls like Kapil Dhara.
6. **Bhopal Upper Lake (Bada Talaab)**: The crown of the capital city. A vast, scenic lake offering boating, serene sunset points, and lush surrounding forests.
7. **Orchha (Niwari)**: Set along the pristine Betwa River, this royal town is famous for Orchha Fort, Jehangir Mahal, and the Ram Raja Temple.
8. **Kanha National Park**: One of India's premium tiger reserves. Famous for Royal Bengal Tigers, dense sal forests, and the rare Barasingha (swamp deer).
9. **Tamia (Chhindwara)**: A hidden, misty hill station nestled in the Satpura range, offering majestic viewpoints of deep valleys.
10. **Maheshwar (Khargone)**: Famous for its spectacular Narmada Ghats, the historic Ahilya Fort, and world-renowned Maheshwari Sarees.

Pack your bags and experience the rich culture, deep spirituality, and majestic nature that Madhya Pradesh has to offer!`,
      hi: `मध्य प्रदेश, जिसे "अतुल्य भारत का दिल" कहा जाता है, अपनी प्राचीन सांस्कृतिक विरासतों, घने जंगलों और मनमोहक झरनों के लिए पूरी दुनिया में प्रसिद्ध है। मानसून के आते ही यहाँ की खूबसूरती कई गुना बढ़ जाती है।

आइए जानते हैं मध्य प्रदेश के उन 10 सबसे खूबसूरत पर्यटन स्थलों के बारे में जहां आपको एक बार जरूर जाना चाहिए:

1. **पचमढ़ी (पचमढ़ी, नर्मदापुरम)**: "सतपुड़ा की रानी" के नाम से प्रसिद्ध मध्य प्रदेश का एकमात्र हिल स्टेशन। यह ऊंचे पहाड़ों (3,500 फीट), बी फॉल और अप्सरा विहार झरनों के लिए जाना जाता है।
2. **मांडू (मांडू, धार)**: रानी रूपमती और बाज बहादुर की प्रेम कहानी का साक्षी ऐतिहासिक स्वर्ग। मानसून में जहाज महल और बादलों के बीच की वादियां देखने लायक होती हैं।
3. **भेड़ाघाट (जबलपुर)**: नर्मदा नदी की गोद में संगमरमर की ऊंची चट्टानों के बीच स्थित प्राकृतिक अजूबा। धुआंधार जलप्रपात और बोटिंग का यहाँ का अनुभव अद्वितीय है।
4. **पातालपानी (इंदौर)**: इंदौर के पास स्थित लगभग 300 फीट गहरा खूबसूरत झरना जो गहरी घाटियों और कालाकुंड हेरिटेज रेलवे ट्रैक के पास स्थित है।
5. **अमरकंटक (अनूपपुर)**: माँ नर्मदा की पावन उद्गम स्थली और आध्यात्मिक केंद्र। यहाँ की शांत वादियां, कपिलधारा और प्राचीन मंदिर मन को असीम शांति देते हैं।
6. **भोपाल ऊपरी झील (बड़ा तालाब)**: भोपाल शहर का दिल और शान। चारों ओर घने जंगलों और वीआईपी रोड से घिरा यह तालाब सुबह-शाम बोटिंग और सूर्यास्त के लिए प्रसिद्ध है।
7. **ओरछा (निवाड़ी)**: बेतवा नदी के तट पर बसा ओरछा किला, रामराजा मंदिर और शानदार छतरियों के लिए विश्व विख्यात है।
8. **कान्हा नेशनल पार्क (मंडला/बालाघाट)**: भारत के बेहतरीन टाइगर रिजर्व्स में से एक। बंगाल टाइगर और दुर्लभ बारहसिंगा देखने के लिए यह जंगल सफारी के शौकीनों की पहली पसंद है।
9. **तामिया (छिंदवाड़ा)**: सतपुड़ा की पहाड़ियों में छिपा एक खूबसूरत हिल स्टेशन। यहाँ की गहरी वादियां और शांत वातावरण ट्रेकिंग लवर्स को आकर्षित करता है।
10. **महेश्वर (खरगोन)**: नर्मदा तट की शान, अहिल्याबाई होल्कर का ऐतिहासिक किला, पवित्र घाट और विश्व प्रसिद्ध 'महेश्वरी साड़ियों' की जन्मस्थली।`
    },
    tags: ['ExploreMP', 'MPToursim', 'MonsoonGetaways', 'BeautifulIndia'],
    views: 8900,
    author: { en: 'Bhopal Tourism Cell', hi: 'भोपाल पर्यटन सेल' }
  }
];

export const VIDEOS_DATABASE: VideoReport[] = [
  {
    id: 'vid-1',
    title: {
      en: 'Bhopal: Swift Action by Firemen Saves Ethanol Tanker from Mega Blast',
      hi: 'भोपाल: दमकल विभाग की तत्परता से टला एथनॉल टैंकर ब्लास्ट, केबिन की आग पर पाया काबू'
    },
    duration: '0:49',
    views: '143K views',
    date: '1 day ago',
    category: 'breaking',
    thumbnailUrl: 'https://images.unsplash.com/photo-1599733589046-9b8308b5b50d?q=80&w=800',
    description: {
      en: 'A fire broke out in the cabin of an ethanol-loaded tanker near AISER College, Bhopal. Watch the exclusive report showing the fire engines extinguishing the blaze before it reached the storage tank.',
      hi: 'भोपाल के आइसर कॉलेज के पास मंगलवार को एथनॉल टैंकर के केबिन में अचानक भीषण आग लग गई। दमकल की फुर्तीली कार्रवाई ने बड़े हादसे को टाला।'
    }
  },
  {
    id: 'vid-2',
    title: {
      en: 'Bhopal School Van Crash: 6 Sian International Students Safe, Female Staff Hospitalized',
      hi: 'भोपाल स्कूल वैन हादसा: बिजली के खंभे से टकराई तेज रफ्तार वैन, सभी 6 छात्र सुरक्षित'
    },
    duration: '0:47',
    views: '98K views',
    date: '2 days ago',
    category: 'breaking',
    thumbnailUrl: 'https://images.unsplash.com/photo-1557223562-6c77ef16210f?q=80&w=800',
    description: {
      en: 'Dramatic rescue scene after Sian International school van collided with a pole on the Koh-e-Fiza flyover in Bhopal. Pedestrians immediate intervention saved lives.',
      hi: 'कोहेफिजा पंचवटी फ्लाईओवर पर बच्चों से भरी वैन खंभे से टकराई। राहगीरों ने तुरंत खिड़की खोलकर बच्चों को बाहर निकाला। महिला कर्मचारी के सिर में चोट।'
    }
  },
  {
    id: 'vid-3',
    title: {
      en: 'The 10 Most Beautiful Travel Destinations in MP You Must Visit This Year',
      hi: 'मध्य प्रदेश की 10 सबसे खूबसूरत जगहें जहां आपको इस मानसून जरूर जाना चाहिए'
    },
    duration: '1:14',
    views: '250K views',
    date: '1 week ago',
    category: 'viral',
    thumbnailUrl: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=800',
    description: {
      en: 'A scenic journey through Madhya Pradesh, featuring Pachmarhi waterfalls, Bhedaghat marble canyons, historical Mandu, Amarkantak, and Bhopal Upper Lake.',
      hi: 'मध्य प्रदेश के 10 मंत्रमुग्ध कर देने वाले पर्यटन स्थल। प्राकृतिक जलप्रपात, ऐतिहासिक किले और सुरम्य तालाबों का एक विहंगम दृश्य।'
    }
  },
  {
    id: 'vid-4',
    title: {
      en: 'Avoid ITR Penalties: Online Mitra India Direct Filing Guide for Businesses',
      hi: 'ITR फाइलिंग गाइड: ऑनलाइन मित्र इंडिया के साथ समय पर टैक्स भरकर बचाएं ₹5000 लेट फीस'
    },
    duration: '0:49',
    views: '54K views',
    date: '3 days ago',
    category: 'promotions',
    thumbnailUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800',
    description: {
      en: 'Confused about Business ITR filing rules and deadlines? Watch as Online Mitra India experts explain late fee structures, loan benefit values, and step-by-step assistance.',
      hi: 'क्या आपने अभी तक आईटीआर फाइल नहीं किया है? ऑनलाइन मित्र इंडिया के इस वीडियो में समझें समय पर टैक्स रिटर्न दाखिल करने के फायदे और पेनल्टी से बचने के उपाय।'
    }
  },
  {
    id: 'vid-5',
    title: {
      en: 'Raisen CM Rise School Admission Dispute: Parents Cry Discrimination',
      hi: 'रायसेन सीएम राइज स्कूल विवाद: क्या प्राइवेट स्कूल से निकले बच्चों को सरकारी स्कूल में नहीं मिलेगा दाखिला?'
    },
    duration: '1:09',
    views: '84K views',
    date: '5 days ago',
    category: 'government',
    thumbnailUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=800',
    description: {
      en: 'A deep-dive investigation into parents grievances in Raisen district, alleging that premier CM Rise Schools are refusing admissions to private school applicants.',
      hi: 'रायसेन में संदीपनी और सरकारी स्कूलों के बीच फंसा प्रवेश विवाद। पालकों का आरोप, शिक्षा विभाग से की गई लिखित शिकायत। देखें विस्तृत रिपोर्ट।'
    }
  },
  {
    id: 'vid-6',
    title: {
      en: 'Bhopal e-Rickshaw Regulation Drive: 15,000 Vehicles, 16 Traffic Blackspots Addressed',
      hi: 'भोपाल ट्रैफिक बदलाव: 15,000 ई-रिक्शों के लिए तय होंगे मार्ग, 1250 चौराहा और व्यापम पर जाम से मुक्ति'
    },
    duration: '1:13',
    views: '110K views',
    date: '4 days ago',
    category: 'interview',
    thumbnailUrl: 'https://images.unsplash.com/photo-1561361531-99e224e72365?q=80&w=800',
    description: {
      en: 'The district administration of Bhopal prepares a detailed plan to define operating routes for over 15,000 registered e-rickshaws to resolve city-wide jams.',
      hi: 'सड़क सुरक्षा समिति का बड़ा कदम। 15 हजार से अधिक ई-रिक्शों के मनमाने संचालन पर रोक लगाने के लिए प्रशासन अगले 15 दिन में रूट असाइन करेगा।'
    }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    text: {
      en: '"Our brand saw an immediate 40% hike in footfalls within Bhopal after our campaign went live on Citizen of Bhopal. Their local audience is highly responsive and authentic!"',
      hi: '"सिटीजन ऑफ भोपाल पर हमारा विज्ञापन लाइव होने के बाद भोपाल में हमारे ग्राहकों की संख्या में 40% की भारी वृद्धि देखी गई। इनका स्थानीय ऑडियंस बेहद सक्रिय और प्रामाणिक है!"'
    },
    clientName: { en: 'Mr. Anurag Sharma', hi: 'श्री अनुराग शर्मा' },
    businessName: 'Sharma & Sons Jewellers, New Market',
    rating: 5
  },
  {
    id: 'test-2',
    text: {
      en: '"Online Mitra India has been working with COB for local visibility. The event coverage and business promotion reel they created crossed 100K views in just 3 days!"',
      hi: '"ऑनलाइन मित्र इंडिया स्थानीय दृश्यता के लिए सीओबी के साथ काम कर रही है। उनके द्वारा बनाई गई बिजनेस प्रमोशन रील को केवल 3 दिनों में 1 लाख से अधिक व्यूज मिले!"'
    },
    clientName: { en: 'Mrs. Vandana Chaudhari', hi: 'श्रीमती वंदना चौधरी' },
    businessName: 'Online Mitra India Consulting, Minal Residency',
    rating: 5
  },
  {
    id: 'test-3',
    text: {
      en: '"The transparency and creative style they bring to video reviews are amazing. For local businesses looking to tap the real Bhopal public, COB is the only platform that works."',
      hi: '"वीडियो रिव्यू में उनकी रचनात्मक शैली अद्भुत है। भोपाल की वास्तविक जनता तक पहुँचने की इच्छा रखने वाले स्थानीय व्यवसायों के लिए सीओबी एकमात्र विश्वसनीय मंच है।"'
    },
    clientName: { en: 'Chef Deepak Rajput', hi: 'शेफ दीपक राजपूत' },
    businessName: 'The Lakeview Bistro, VIP Road',
    rating: 5
  }
];

export const SERVICE_OFFERS: ServiceOffer[] = [
  {
    id: 'srv-1',
    title: { en: 'Breaking News Alerts', hi: 'ताज़ा तरीन ख़बरें' },
    description: {
      en: 'Real-time local ground reports from all municipal zones and surrounding areas of Bhopal.',
      hi: 'भोपाल के सभी नगर निगम जोनों और ग्रामीण क्षेत्रों से वास्तविक समय में जमीनी स्तर की ताज़ा रिपोर्टिंग।'
    },
    icon: 'Newspaper'
  },
  {
    id: 'srv-2',
    title: { en: 'Brand Promotions', hi: 'ब्रांड प्रचार व विज्ञापन' },
    description: {
      en: 'Paid partnerships, high-impact video/image reviews, and native articles targeting 143K+ active local audience.',
      hi: '1.43 लाख से अधिक सक्रिय स्थानीय पाठकों तक आपके व्यवसाय को पहुंचाने के लिए वीडियो, पोस्ट और विज्ञापन रील।'
    },
    icon: 'Briefcase'
  },
  {
    id: 'srv-3',
    title: { en: 'Video Reports', hi: 'वीडियो समाचार कवरेज' },
    description: {
      en: 'Cinematic and high-quality local ground coverage, interviews, and public grievance journalism.',
      hi: 'उच्च गुणवत्ता वाली वीडियो कवरेज, जनसंवाद, जनसमस्याएं और स्थानीय अधिकारियों के साथ साक्षात्कार।'
    },
    icon: 'Video'
  },
  {
    id: 'srv-4',
    title: { en: 'Government updates', hi: 'शासकीय घोषणाएं व सूचनाएं' },
    description: {
      en: 'Official district announcements, road closures, safety guidelines, and MP police emergency updates.',
      hi: 'जिला प्रशासन की आधिकारिक घोषणाएं, यातायात नियम बदलाव, सड़क मार्ग डायवर्जन और शासकीय योजनाओं की जानकारी।'
    },
    icon: 'Building'
  }
];
