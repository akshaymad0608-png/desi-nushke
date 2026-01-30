import { Article, Category, SEOPageData, ExpansionPlanItem } from './types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Ayurveda Basics', slug: 'ayurveda-basics', description: 'Samajhiye Ayurveda ka philosophy aur basics.', icon: 'book' },
  { id: '2', name: 'Desi Nuskhe', slug: 'desi-nuskhe', description: 'Kitchen ke raaz, wellness ke paas.', icon: 'leaf' },
  { id: '3', name: 'Food Habits', slug: 'food-habits', description: 'Sahi khana, sahi sehat.', icon: 'utensils' },
  { id: '4', name: 'Daily Lifestyle', slug: 'daily-lifestyle', description: 'Dinacharya aur Ritucharya ke tips.', icon: 'sun' },
  { id: '5', name: 'Myth vs Fact', slug: 'myth-vs-fact', description: 'Afwaahon se bachein, sach jaanein.', icon: 'shield' },
];

export const ARTICLES: Article[] = [
  {
    id: '101',
    slug: 'haldi-doodh-benefits',
    category: 'Desi Nuskhe',
    title: 'Haldi Doodh: Parampara aur Modern Lifestyle ka Connection',
    excerpt: 'Janiye kyun Haldi Doodh ko "Golden Milk" kaha jata hai aur iske wellness benefits.',
    author: 'Desi Health Sutra Team',
    date: 'Oct 24, 2023',
    readTime: '4 min read',
    imageUrl: 'https://picsum.photos/800/400?random=1',
    tags: ['immunity', 'turmeric', 'sleep', 'wellness'],
    content: `
      <p class="mb-4">Doston, hum sabne bachpan mein chot lagne par ya sardi hone par Maa ke haath ka <strong>Haldi Doodh</strong> zaroor piya hai. Aaj kal puri duniya ise "Golden Milk" ke naam se jaan rahi hai, lekin hamare liye yeh sadiyon purani parampara hai.</p>

      <h2 class="text-2xl font-bold text-desi-green mb-3">Kyun Khas Hai Haldi? (Why Turmeric is Special)</h2>
      <p class="mb-4">Haldi (Turmeric) sirf ek masala nahi hai. Ayurveda mein ise "Tridosha Nashak" mana gaya hai, matlab yeh Vata, Pitta aur Kapha ko balance karne mein madad karti hai. Ismein <strong>Curcumin</strong> hota hai jo body ko support karta hai.</p>

      <h3 class="text-xl font-semibold text-desi-clay mb-2">Haldi Doodh ke Lifestyle Benefits:</h3>
      <ul class="list-disc pl-5 mb-4 space-y-2">
        <li><strong>Relaxation:</strong> Raat ko sone se pehle gunguna haldi doodh peene se achi neend aane mein madad milti hai.</li>
        <li><strong>Warmth (Garmi):</strong> Sardiyon mein body ko andar se garam rakhta hai.</li>
        <li><strong>Wellness Support:</strong> Daily stress aur thakan (fatigue) ko kam karne mein traditionally use kiya jata hai.</li>
      </ul>

      <h2 class="text-2xl font-bold text-desi-green mb-3">Sahi Tarika Banane Ka</h2>
      <p class="mb-4">Sirf doodh mein haldi milana kaafi nahi hai. Iska absorption badhane ke liye:</p>
      <ol class="list-decimal pl-5 mb-4 space-y-2">
        <li>Ek glass doodh ko garam karein.</li>
        <li>Ek chuthayi (1/4) chammach haldi dalein.</li>
        <li><strong>Pro Tip:</strong> Ek chutki Kali Mirch (Black Pepper) zaroor dalein. Yeh Curcumin absorb karne mein help karti hai.</li>
        <li>Thoda sa Gud (Jaggery) mithas ke liye add kar sakte hain.</li>
      </ol>

      <p class="mb-4">Toh aaj hi wapas shuru karein yeh purani aadat aur apni immunity ko natural support dein.</p>
    `
  },
  {
    id: '102',
    slug: 'subah-garam-paani',
    category: 'Daily Lifestyle',
    title: 'Subah Garam Paani Peene ki Aadat: Kya Kehte Hain Parampara',
    excerpt: 'Morning routine mein warm water add karne ke fayde aur sahi tarika.',
    author: 'Ayurveda Researcher',
    date: 'Oct 26, 2023',
    readTime: '3 min read',
    imageUrl: 'https://picsum.photos/800/400?random=2',
    tags: ['detox', 'morning routine', 'digestion'],
    content: `
      <p class="mb-4">Subah uthte hi sabse pehle aap kya karte hain? Chai ya Coffee? Ayurveda ke hisab se, din ki shuruat <strong>Ushapan</strong> (warm water drinking) se honi chahiye.</p>

      <h2 class="text-2xl font-bold text-desi-green mb-3">Agni aur Digestion</h2>
      <p class="mb-4">Hamare pet mein 'Jatharagni' (Digestive Fire) hoti hai. Subah thanda paani peene se yeh slow ho sakti hai. Halka garam paani peene se:</p>
      <ul class="list-disc pl-5 mb-4 space-y-2">
        <li>Body ka metabolism activate hota hai.</li>
        <li>Purane toxins (Ama) flush out hone mein help milti hai.</li>
        <li>Bowel movement clear hone mein support milta hai.</li>
      </ul>

      <h2 class="text-2xl font-bold text-desi-green mb-3">Kaise Piyein?</h2>
      <p class="mb-4">Gatak gatak karke nahi, balki sip-sip karke (jaise chai peete hain) baith kar paani piyein. Aap ismein nimbu ya shahad bhi daal sakte hain agar aapko suit kare.</p>
    `
  },
  {
    id: '103',
    slug: '5-indian-spices',
    category: 'Food Habits',
    title: 'Indian Kitchen ke 5 Aise Masale jo Lifestyle ko Support Karte Hain',
    excerpt: 'Jeera, Ajwain, aur anya masale jo sirf swaad nahi, sehat bhi badhate hain.',
    author: 'Nutrition Expert',
    date: 'Oct 28, 2023',
    readTime: '5 min read',
    imageUrl: 'https://picsum.photos/800/400?random=3',
    tags: ['spices', 'kitchen', 'digestion'],
    content: `
      <p class="mb-4">Indian cooking sirf taste ke baare mein nahi hai, yeh ek science hai. Hamare masale "Flavor" ke saath "Function" bhi late hain.</p>

      <h3 class="text-xl font-bold text-desi-clay mb-2">1. Jeera (Cumin)</h3>
      <p class="mb-2">Digestion ke liye best friend. Khane ke baad bhari-pan mehsoos ho toh jeera paani try karein.</p>

      <h3 class="text-xl font-bold text-desi-clay mb-2">2. Ajwain (Carom Seeds)</h3>
      <p class="mb-2">Gas aur bloating ki samasya ke liye traditionally use kiya jata hai. Parathe mein ajwain sirf swaad ke liye nahi hoti!</p>

      <h3 class="text-xl font-bold text-desi-clay mb-2">3. Saunf (Fennel)</h3>
      <p class="mb-2">Restaurant mein khane ke baad saunf kyun milti hai? Kyunki yeh mouth freshener ke saath digestion support bhi hai.</p>

      <h3 class="text-xl font-bold text-desi-clay mb-2">4. Dalchini (Cinnamon)</h3>
      <p class="mb-2">Metabolism aur sugar cravings ko manage karne mein help kar sakti hai chai mein thodi si dalchini.</p>

      <h3 class="text-xl font-bold text-desi-clay mb-2">5. Laung (Clove)</h3>
      <p class="mb-2">Daant ke dard ya gale ki kharash ke liye purana nuskha. Iski taseer garam hoti hai.</p>
    `
  },
  {
    id: '104',
    slug: 'ritucharya-seasonal-eating',
    category: 'Ayurveda Basics',
    title: 'Ritu ke Hisab se Khana Kyun Zaroori Hai?',
    excerpt: 'Seasonal eating ka concept aur Ritucharya ki importance.',
    author: 'Desi Health Sutra Team',
    date: 'Nov 01, 2023',
    readTime: '4 min read',
    imageUrl: 'https://picsum.photos/800/400?random=4',
    tags: ['seasons', 'ritucharya', 'diet'],
    content: `
      <p class="mb-4">Kya aapne kabhi socha hai ki garmi mein humein aam aur sardi mein gud-mungfali kyun pasand aati hai? Ayurveda mein ise <strong>Ritucharya</strong> kehte hain (Ritu = Season, Charya = Routine).</p>
      
      <h2 class="text-2xl font-bold text-desi-green mb-3">Nature ke saath Sync hona</h2>
      <p class="mb-4">Jab hum season ke opposite khate hain (jaise sardi mein ice cream), toh body ke doshas imbalance ho jate hain. Seasonal fruits aur vegetables khane se immunity natural tarike se bani rehti hai.</p>

      <p class="mb-4"><strong>Tip:</strong> Jo sabzi market mein sabse zyada aur sasti mil rahi ho, wahi us season ki best sabzi hai!</p>
    `
  },
  {
    id: '105',
    slug: 'ayurveda-lifestyle-science',
    category: 'Ayurveda Basics',
    title: 'Ayurveda ek Lifestyle Science Kyun Mana Jata Hai?',
    excerpt: 'Ayurveda sirf dawa nahi, jeene ki kala hai. Janiye kaise.',
    author: 'Dr. Wellness (BAMS)',
    date: 'Nov 05, 2023',
    readTime: '6 min read',
    imageUrl: 'https://picsum.photos/800/400?random=5',
    tags: ['philosophy', 'basics', 'history'],
    content: `
      <p class="mb-4">Bahut log sochte hain Ayurveda matlab sirf "Jadi-booti" ya "Churan". Lekin sach yeh hai ki Ayurveda do shabdon se bana hai: <strong>Ayu (Life) + Veda (Knowledge)</strong>.</p>

      <h2 class="text-2xl font-bold text-desi-green mb-3">Swasthya ka Arth</h2>
      <p class="mb-4">Ayurveda mein swasthya ka matlab sirf 'bimari na hona' nahi hai. Iska matlab hai physically, mentally, aur spiritually balance hona.</p>

      <h2 class="text-2xl font-bold text-desi-green mb-3">Prevention is Priority</h2>
      <p class="mb-4">Modern medicine aksar bimari hone ke baad ilaaj karti hai, jabki Ayurveda sikhata hai ki Dinacharya (Daily Routine) aisi ho ki bimari pass hi na aaye.</p>
    `
  },
  {
    id: '106',
    slug: 'vata-pitta-kapha-explained',
    category: 'Ayurveda Basics',
    title: 'Vata, Pitta, Kapha: Apna Body Type Kaise Samjhein?',
    excerpt: 'Ayurveda ke 3 stambh - Tridosha ko saral bhasha mein samjhein.',
    author: 'Ayurveda Scholar',
    date: 'Nov 08, 2023',
    readTime: '7 min read',
    imageUrl: 'https://picsum.photos/800/400?random=6',
    tags: ['tridosha', 'body type', 'vata', 'pitta', 'kapha'],
    content: `
      <p class="mb-4">Ayurveda ka pura concept <strong>Tridosha</strong> par tika hai. Yeh teen forces hain jo hamari body aur mind ko chalate hain. Aayiye inhe aasan bhasha mein samajhte hain.</p>

      <h2 class="text-2xl font-bold text-desi-green mb-3">1. Vata (Air + Ether)</h2>
      <p class="mb-4">Vata ka matlab hai 'Gati' (Movement). Yeh hawa ki tarah hai.
      <br/><strong>Lakshan:</strong> Creative log, jaldi seekhne wale, lekin jaldi bhoolne wale. Inki skin dry ho sakti hai aur inhe thand jaldi lagti hai.</p>

      <h2 class="text-2xl font-bold text-desi-green mb-3">2. Pitta (Fire + Water)</h2>
      <p class="mb-4">Pitta ka matlab hai 'Transformation' (Badlav). Yeh aag ki tarah hai.
      <br/><strong>Lakshan:</strong> Tez dimaag, achi bhook aur digestion. Inhe gussa jaldi aa sakta hai aur garmi bardasht nahi hoti.</p>

      <h2 class="text-2xl font-bold text-desi-green mb-3">3. Kapha (Earth + Water)</h2>
      <p class="mb-4">Kapha ka matlab hai 'Stability' (Sthirta). Yeh mitti ki tarah hai.
      <br/><strong>Lakshan:</strong> Shant swabhav, majboot body, achi memory. Inhe subah uthne mein aalas aa sakta hai.</p>

      <p class="mb-4 bg-yellow-50 p-4 border-l-4 border-yellow-400"><strong>Note:</strong> Hum sab mein yeh teeno hote hain, lekin ek ya do dominant hote hain. Apni Prakriti janne ke liye kisi Vaidya se milein.</p>
    `
  },
  {
    id: '107',
    slug: 'digital-detox-desi-tips',
    category: 'Daily Lifestyle',
    title: 'Digital Detox: Aankhon aur Dimag ko Aaram Dene ke Desi Tareeke',
    excerpt: 'Screen time se thaki aankhon aur dimaag ke liye kuch asardar nuskhe.',
    author: 'Wellness Coach',
    date: 'Nov 10, 2023',
    readTime: '5 min read',
    imageUrl: 'https://picsum.photos/800/400?random=7',
    tags: ['eye care', 'mental health', 'stress', 'lifestyle'],
    content: `
      <p class="mb-4">Aaj kal mobile aur laptop ke bina zindagi adhuri lagti hai, lekin iska sabse bura asar hamari aankhon aur mental peace par padta hai. Desi lifestyle mein iska bhi hal hai.</p>

      <h2 class="text-2xl font-bold text-desi-green mb-3">1. Netra Dhauti (Eye Wash)</h2>
      <p class="mb-4">Subah uthkar muh mein paani bharein aur aankhon par thande paani ke chhitte maarein. Isse aankhon ki garmi kam hoti hai aur taazgi milti hai.</p>

      <h2 class="text-2xl font-bold text-desi-green mb-3">2. Haryali (Greenery) Dekhna</h2>
      <p class="mb-4">Ayurveda kehta hai ki hara rang aankhon ko thandak deta hai. Din mein 5-10 minute khidki se bahar kisi ped-paudhe ko dekhein, screen ko nahi.</p>

      <h2 class="text-2xl font-bold text-desi-green mb-3">3. Talvon ki Malish (Foot Massage)</h2>
      <p class="mb-4">Sone se pehle ghee ya sarson ke tel se pairon ke talvon ki malish karein. Ajeeb lag sakta hai, lekin iska seedha connection achi neend aur shaant dimaag se hai.</p>
    `
  },
  {
    id: '108',
    slug: 'karela-juice-diabetes-myth',
    category: 'Myth vs Fact',
    title: 'Kya Karela Juice Diabetes Cure Karta Hai? Myth vs Fact',
    excerpt: 'Sach aur jhooth ke beech ka fark samjhein. Kya kehta hai Ayurveda?',
    author: 'Dietician Anjali',
    date: 'Nov 12, 2023',
    readTime: '4 min read',
    imageUrl: 'https://picsum.photos/800/400?random=8',
    tags: ['diabetes', 'bitter gourd', 'myth buster', 'facts'],
    content: `
      <p class="mb-4">WhatsApp forwards mein aksar aata hai ki "Roz subah karela juice piyo, diabetes gayab". Aayiye iska sach jaante hain.</p>

      <h2 class="text-2xl font-bold text-red-600 mb-3">Myth (Afwah)</h2>
      <p class="mb-4">"Karela diabetes ko jad se khatam (cure) kar dega aur dawai ki zaroorat nahi padegi."</p>

      <h2 class="text-2xl font-bold text-green-600 mb-3">Fact (Sach)</h2>
      <p class="mb-4">Karela mein <strong>Charantin</strong> aur <strong>Polypeptide-p</strong> hota hai jo blood sugar levels ko <em>manage</em> karne mein madad karta hai. Yeh insulin jaisa kaam karta hai.</p>

      <p class="mb-4"><strong>Lekin dhyan dein:</strong>
      <br/>1. Yeh "Cure" nahi hai, "Management" hai.
      <br/>2. Apni doctor ki di hui dawai kabhi band na karein.
      <br/>3. Zyada karela juice peene se pet kharab ho sakta hai.</p>
      
      <p class="mb-4">Ayurveda mein "Tikta Rasa" (Bitter Taste) ko Kapha aur Meda (Fat) kam karne wala mana gaya hai, isliye yeh faydemand zaroor hai, par jaadu nahi.</p>
    `
  },
  {
    id: '109',
    slug: 'clay-pot-cooking-benefits',
    category: 'Food Habits',
    title: 'Mitti ke Bartan (Clay Pots) mein Khana Pakane ke Fayde',
    excerpt: 'Kyun purane zamane mein handi mein daal banti thi? Science aur swaad ka mel.',
    author: 'Traditional Cook',
    date: 'Nov 15, 2023',
    readTime: '5 min read',
    imageUrl: 'https://picsum.photos/800/400?random=9',
    tags: ['clay pot', 'traditional cooking', 'nutrition', 'alkaline'],
    content: `
      <p class="mb-4">Pressure cooker ne hamari life aasan kar di hai, lekin kya humne sehat ke saath samjhauta kiya hai? Aaj kal wapas log Mitti ki Handi (Clay Pot) ki taraf mud rahe hain.</p>

      <h2 class="text-2xl font-bold text-desi-green mb-3">1. Alkaline Nature</h2>
      <p class="mb-4">Mitti alkaline hoti hai aur hamara khana (jaise daal, chawal) aksar acidic hota hai. Mitti ke bartan mein pakane se pH balance rehta hai, jisse acidity aur heartburn ki samasya kam hoti hai.</p>

      <h2 class="text-2xl font-bold text-desi-green mb-3">2. Poshak Tatva (Nutrients) Bache Rehte Hain</h2>
      <p class="mb-4">Mitti ke bartan mein khana dheemi aanch (slow cooking) par pakta hai. Isse moisture bana rehta hai aur nutrients jalte nahi hain. Pressure cooker mein khana 'galta' hai, handi mein 'pakta' hai.</p>

      <h2 class="text-2xl font-bold text-desi-green mb-3">3. Swaad (Taste)</h2>
      <p class="mb-4">Jo swaad mitti ki handi wali daal mein hai, woh kisi steel ke bartan mein nahi aa sakta. Ek baar try karke dekhein!</p>
    `
  },
  {
    id: '110',
    slug: 'tulsi-honey-benefits',
    category: 'Desi Nuskhe',
    title: 'Tulsi aur Shahad: Sardi ke Mausam ka Best Saathi',
    excerpt: 'Seasonal flu aur immunity ke liye ek simple aur asardar gharelu nuskha.',
    author: 'Desi Health Sutra Team',
    date: 'Nov 18, 2023',
    readTime: '3 min read',
    imageUrl: 'https://picsum.photos/800/400?random=10',
    tags: ['tulsi', 'honey', 'cold', 'immunity', 'home remedy'],
    content: `
      <p class="mb-4">Jaise hi mausam badalta hai, gale mein kharash aur naak behna shuru ho jata hai. Aise samay mein antibiotic lene se pehle, apni kitchen mein dekhein.</p>

      <h2 class="text-2xl font-bold text-desi-green mb-3">Tulsi: The Queen of Herbs</h2>
      <p class="mb-4">Tulsi mein anti-bacterial aur anti-viral properties hoti hain. Yeh respiratory system (saans ki nali) ko saaf rakhne mein madad karti hai.</p>

      <h2 class="text-2xl font-bold text-desi-green mb-3">Shahad (Honey): Natural Soother</h2>
      <p class="mb-4">Shahad gale ki sujan ko kam karta hai aur khansi ko rokne mein madad karta hai.</p>

      <h3 class="text-xl font-semibold text-desi-clay mb-2">Kaise Istemal Karein?</h3>
      <ul class="list-disc pl-5 mb-4 space-y-2">
        <li><strong>Tulsi Tea:</strong> 5-7 Tulsi ke patte pani mein ubaalein, chaan kar usmein ek chammach shahad milayein.</li>
        <li><strong>Direct Mix:</strong> Tulsi ke patton ka ras (juice) nikalein aur usmein barabar matra mein shahad milakar din mein do baar lein.</li>
      </ul>
      
      <p class="text-sm text-gray-500 italic mt-4">Disclaimer: Agar bukhar tez ho ya saans lene mein dikkat ho, toh turant doctor ko dikhayein.</p>
    `
  }
];

export const SEO_DATA: SEOPageData = {
  keywords: [
    { keyword: "Ayurveda lifestyle tips in Hindi", difficulty: "Low", volume: "Medium" },
    { keyword: "Desi nuskhe for immunity", difficulty: "Low", volume: "High" },
    { keyword: "Benefits of drinking warm water morning", difficulty: "Very Low", volume: "Medium" },
    { keyword: "Vata Pitta Kapha meaning in Hindi", difficulty: "Medium", volume: "High" },
    { keyword: "Healthy Indian food habits", difficulty: "Low", volume: "Medium" },
    { keyword: "Subah jaldi uthne ke fayde", difficulty: "Low", volume: "Medium" },
    { keyword: "Haldi doodh benefits at night", difficulty: "Low", volume: "High" },
    { keyword: "Indian diet plan for students", difficulty: "Medium", volume: "High" },
    { keyword: "Ayurvedic daily routine chart", difficulty: "Medium", volume: "Medium" },
    { keyword: "Ghar ka khana benefits", difficulty: "Very Low", volume: "Low" },
    { keyword: "Yoga for stress relief in Hindi", difficulty: "High", volume: "High" },
    { keyword: "Digital detox tips for students", difficulty: "Low", volume: "Low" },
    { keyword: "Seasonal eating guide India", difficulty: "Low", volume: "Medium" },
    { keyword: "Ajwain water benefits", difficulty: "Low", volume: "Medium" },
    { keyword: "Copper bottle water benefits hindi", difficulty: "Low", volume: "High" },
    { keyword: "Meditation kaise karein", difficulty: "Medium", volume: "High" },
    { keyword: "Ayurvedic hair care tips home", difficulty: "Medium", volume: "High" },
    { keyword: "Jeera water for digestion", difficulty: "Low", volume: "Medium" },
    { keyword: "Sattvic bhojan kya hai", difficulty: "Low", volume: "Low" },
    { keyword: "Triphala churna uses simple", difficulty: "Medium", volume: "Medium" }
  ],
  homepageTitle: "Desi Health Sutra | Ayurveda, Desi Nuskhe & Healthy Lifestyle Tips",
  homepageDesc: "Explore traditional Indian wellness secrets, Ayurveda basics, daily lifestyle tips, and healthy food habits in simple Hinglish. Parampara se wellness tak.",
  clusters: {
    "Ayurveda Basics": ["Tridosha test online", "History of Ayurveda", "Panchakarma basics", "Ayurvedic body types"],
    "Desi Nuskhe": ["Kitchen remedies for cold", "Natural glowing skin tips", "Home remedies for acidity", "Herbal tea recipes"],
    "Food Habits": ["Sattvic diet plan", "Viruddha Ahar (incompatible foods)", "Spices benefits list", "Vegetarian protein sources India"]
  }
};

export const EXPANSION_PLAN: ExpansionPlanItem[] = [
  { week: "Week 1-4", topics: ["Introduction to Tridoshas", "Morning Routines (Dinacharya)", "Basic Spices Benefits", "Seasonal Fruits Guide"] },
  { week: "Week 5-8", topics: ["Sleep Hygiene (Ratricharya)", "Yoga for Beginners", "Mental Health in Ayurveda", "Healthy Snacking Habits"] },
  { week: "Week 9-12", topics: ["Detox Methods at Home", "Meditation Techniques", "Ayurveda for Skin/Hair", "Myths about Indian Diet"] }
];
