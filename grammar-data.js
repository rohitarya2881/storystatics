// ═══════════════════════════════════════════
//  GRAMMAR-DATA.JS
//  Classical Dance of India — Story Chapters
//  (Drop this file into your site folder)
// ═══════════════════════════════════════════

const GRAMMAR_DATA = [
  {
    id: 'classical-dance',
    label: '🕺 Classical Dance of India',
    color: '#e8c07d',
    type: 'grammar',
    chapters: [

      // ── CHAPTER 1 ──────────────────────────────
      {
        id: 'cd-intro',
        title: 'Introduction — Dance ka Janam',
        subtitle: 'Natya Shastra aur Classical Dance ka Aadhar',
        tag: 'CLASSICAL',
        tagClass: 't1',
        type: 'grammar',
        desc: 'India mein dance ke do bade types hain — Classical aur Folk. Classical dance ke har step, mudra aur expression ek ancient grammar se aate hain jo Bharat Muni ne likhi thi.',
        chips: { words: ['Natya Shastra', 'Sangeet Natak Akademi', 'Nritta', 'Nritya', '5th Veda'], cls: 't1' },
        note: '<b>Exam Tip:</b> Sangeet Natak Akademi ne <b>8 classical dances</b> ko official maana hai. Ministry of Culture ke hisaab se <b>9</b> hain (8 + <b>Chhau</b>). Dono yaad rakho!',
        ruleCard: {
          cls: 'r1',
          html: '<b>Classical vs Folk ka fark:</b> Classical dance mein <b>fixed steps</b> hote hain, mostly <b>temples mein</b> perform hota tha. Folk dance mein koi fixed steps nahi, sirf <b>rituals</b> ke time perform hota hai.'
        },
        paras: [
          {
            n: '📖 Story',
            text: 'Bahut purani baat hai — <span class="h1">Bharat Muni</span> ne ek aisi kitaab likhi jo dance ki duniya ka <span class="h1">Constitution</span> ban gayi. Iska naam tha <span class="h1">Natya Shastra</span>. Itni important thi ye kitaab ki logon ne ise <span class="h2">5th Veda</span> bolna shuru kar diya — Rigveda, Samaveda, Yajurveda, Atharvaveda ke baad. Is kitaab mein sab kuch tha — <span class="h4">Nritta</span> matlab pure dance, aur <span class="h4">Nritya</span> matlab expression ke saath dance. Ek aur important text tha <span class="h3">Abhinaya Darpan</span>, jo <span class="h3">Nandikeshvara</span> ne likha — ismein madras (gestures), movements aur expressions ki puri dictionary thi.'
          },
          {
            n: '🎯 Exam Facts',
            text: 'India ke <span class="h1">8 Classical Dances</span> recognized by Sangeet Natak Akademi yaad karne ka ek achha tarika hai: <span class="h2">B</span>haratnatyam, <span class="h2">K</span>uchipudi, <span class="h2">O</span>dissi, <span class="h2">K</span>athak, <span class="h2">M</span>ohiniyattam, <span class="h2">K</span>athakali, <span class="h2">M</span>anipuri, <span class="h2">S</span>attriya — yaad karo: <b style="color:var(--c2)">"BK OK MK MS"</b>. Ministry of Culture <span class="h3">Chhau</span> ko bhi add karta hai, isliye unke hisaab se <span class="h3">9</span> hain.'
          }
        ],
        recallTest: 'Natya Shastra kisne likha? Sangeet Natak Akademi ke hisaab se kitne classical dances hain?'
      },

      // ── CHAPTER 2 ──────────────────────────────
      {
        id: 'cd-bharatnatyam',
        title: 'Bharatnatyam — Sabse Purana Dance',
        subtitle: 'Tamil Nadu ki Devadasi se Kalakshetra tak ka Safar',
        tag: 'CLASSICAL',
        tagClass: 't1',
        type: 'grammar',
        desc: 'Bharatnatyam India ka sabse purana classical dance hai. Iska naam teen shabdon se bana hai — Bhav, Raag aur Taal. Ek dancer jo akela perform karta hai woh "Ekaharya" kehlata hai.',
        chips: { words: ['Tamil Nadu', 'Ekaharya', 'Devadasi', 'Kalakshetra', 'Katak Mukta Hasta'], cls: 't1' },
        note: '<b>Trick yaad karo:</b> भरत की अलार्म बजी और उसने उठते ही अपनी माता <b>रुक्मिणी देवी</b> के पदम छुए और अपनी सुंदर दोस्त मीनीक्षी और अपने सारे भाइयों को लेकर <b>बालकृष्ण लीला</b> देखने चला गया और <b>धन</b> लाकर सो गया।',
        ruleCard: {
          cls: 'r1',
          html: '<b>Bharatnatyam ke do roop:</b> <b>Tandava</b> (Masculine — Lord Shiva) aur <b>Lasya</b> (Feminine — Parvati). Ye dance <b>Fire</b> ko symbolize karta hai. Main mudra hai <b>Katak Mukta Hasta</b>.'
        },
        paras: [
          {
            n: '📖 Story',
            text: '<span class="h1">Bharatnatyam</span> ki story ek tragedy se shuru hoti hai. Pehle ye dance <span class="h3">Devadasis</span> perform karti thi — temple ki wo mahilayein jo apna poora jeevan dance aur devotion ko deti thi. Lekin <span class="h9">1910 mein Britishers ne is dance ko BAN kar diya</span>. Sochो kitna bura laga hoga! Last surviving Devadasi thi <span class="h3">R. Muthukannammal</span>. Phir aaye rescue karne — <span class="h1">E. Krishna Iyer</span> aur <span class="h2">Rukmini Devi Arundale</span>. Rukmini Devi ne <span class="h2">Kalakshetra Dance School</span> banayi 1936 mein, aur unhone ise "Bharatnatyam" naam diya. Woh <span class="h4">Rajya Sabha mein nominate hone wali pehli mahila</span> bhi bani aur 1956 mein Padma Bhushan mili.'
          },
          {
            n: '📚 Exponents — Trick',
            text: 'Bharatnatyam ke bade exponents: <span class="h1">Alarmel Valli</span> (Odissi bhi), <span class="h1">Rukmini Devi Arundale</span>, <span class="h1">Padma Subramanyam</span>, <span class="h1">Meenakshi Sundaram Pillai</span>, <span class="h2">Mirnalini Sarabhai, Mallika Sarabhai</span>, <span class="h2">Bala Saraswati</span> (Kathakali bhi), <span class="h3">Yamini Krishnamurthi</span> (Kuchipudi bhi — "Asthana Narthaki" title mili Tirumala Tirupathi temple se 2003 mein), <span class="h3">Leela Samson</span>, <span class="h4">Sonal Mansingh</span> (Odissi bhi — Padma Vibhushan ki <b>sabse yuva</b> recipient 2003 mein).'
          },
          {
            n: '🎭 Movements & Styles',
            text: 'Bharatnatyam ke stages hote hain: <span class="h1">Alarippu</span> (flowers offering), <span class="h2">Jatiswaram</span>, <span class="h3">Shabdam</span>, <span class="h4">Varnam</span>, <span class="h5">Padam</span>, <span class="h6">Tillana</span>, <span class="h7">Mangalam</span>. Is dance ka description <span class="h8">Silappathikaram</span> mein milta hai — Kovalan aur Kannagi ki love story hai isme — jo <span class="h8">Ilango Adigal</span> ne 2nd Sangam mein likha. Styles hain: Pandanallur, Vazhuvoor, Kalakshetra, Melattur, Tanjore. <span class="h9">Chidambaram Temple</span> ke Gopuram mein Bharatnatyam depict kiya gaya hai.'
          }
        ],
        recallTest: 'Bharatnatyam ka naam teen shabdon se bana hai — kaun se? Kalakshetra kisne banaya? Sonal Mansingh ka record kya hai?'
      },

      // ── CHAPTER 3 ──────────────────────────────
      {
        id: 'cd-kuchipudi',
        title: 'Kuchipudi — Andhra ka Adbhut Nritya',
        subtitle: 'Brahmin Boys se Brass Plate Dance tak',
        tag: 'CLASSICAL',
        tagClass: 't2',
        type: 'grammar',
        desc: 'Kuchipudi Andhra Pradesh ke Krishna District ka dance hai. Iska naam ek gaon ke naam par pada. Pehle sirf Brahmin ladke perform karte the, aur iska famous Tarangam step mein dancer ek peetal ki thaali ke kinare par naachta hai!',
        chips: { words: ['Andhra Pradesh', 'Krishna District', 'Tarangam', 'Bhama Kalapam', 'Earth'], cls: 't2' },
        note: '<b>Trick:</b> जिसके सरनेम में भी <b>Reddy</b> दिख जाए वो कुचिपुड़ी से Related होगा — Raja Reddy, Radha Reddy, Padmaja Reddy, Bhavana Reddy, Yamini Reddy!',
        ruleCard: {
          cls: 'r2',
          html: '<b>Kuchipudi symbolizes Earth.</b> Music: <b>Carnatic</b>. Modern form: <b>Tirtha Narayanayati</b>, disciple: <b>Siddhendra Yogi</b> (Vaishnavite). Tanjore mein ise <b>Bhagavata Mela Dance</b> bola jaata hai.'
        },
        paras: [
          {
            n: '📖 Story',
            text: '<span class="h2">Kuchipudi</span> ka ek bahut interesting quirk hai — iska most famous element hai <span class="h2">Tarangam</span> jisme dancer <span class="h1">peetal ki thaali ke kinare par naachta hai</span> — yani brass plate ke rim par balance karte hue! Ye concluding part hota hai. Pehle ye dance sirf <span class="h3">Brahmin boys</span> perform karte the. Phir <span class="h3">Siddhendra Yogi</span> ne <span class="h4">Bhama Kalapam</span> create kiya — ye story hai <span class="h4">Satyabhama</span> ki, jo Lord Krishna ki jealous lekin charming wife thi. Ise <span class="h5">Balasaraswati</span> aur <span class="h5">Ragini Devi</span> ne revive kiya. Yakshagana is region mein pehle perform hota tha.'
          },
          {
            n: '📚 Elements & Exponents',
            text: 'Kuchipudi ke elements hain: <span class="h1">Ganesha Vandana</span>, <span class="h2">Jatiswaram</span>, <span class="h3">Shabdam</span>, <span class="h4">Kalapam</span>, <span class="h5">Padam</span>, aur sabse iconic <span class="h6">Tarangam</span>. Exponents (Trick 2): <span class="h7">Vempata Chinna Satyam, Aparna Satisham, Lakshmi Narayan Shastri, Vendantam Satyanarayan</span> (Padma Shri), <span class="h8">Swapna Sundari, Shobha Naidu</span> — jinhein Raja Reddy ne "Kaliyuga Satyabhama" kaha. <span class="h9">Sri Krishna Leela Tarangini</span> — Narayan Teertha ne likha.'
          }
        ],
        recallTest: 'Tarangam kya hai? Bhama Kalapam mein kiska story hai? Kuchipudi kaun se element se conclude hota hai?'
      },

      // ── CHAPTER 4 ──────────────────────────────
      {
        id: 'cd-odissi',
        title: 'Odissi — Odisha ka Water Dance',
        subtitle: 'Gotipua se Kelucharan Mohapatra tak',
        tag: 'CLASSICAL',
        tagClass: 't3',
        type: 'grammar',
        desc: 'Odissi Odisha ka classical dance hai jo Water element ko symbolize karta hai. Iska precursor tha Gotipua — jo pehle Maharis (female temple dancers) perform karti thi, baad mein young boys ne unka style adopt kiya.',
        chips: { words: ['Odisha', 'Water', 'Gotipua', 'Mohapatra/Mohanty', 'Nrityagram'], cls: 't3' },
        note: '<b>Trick:</b> अगर नाम में <b>MOHAPATRA</b> और <b>MOHANTY</b> दिख जाए तो ODISSI से ही Related होंगे! — Kelucharan Mohapatra (Father), Sujata Mohapatra, Leela Mohanty, Niharika Mohanty.',
        ruleCard: {
          cls: 'r3',
          html: '<b>Father of Odissi:</b> Kelucharan Mohapatra (2007: Padma Vibhushan). Modern form: Pankaj Charan Das. <b>Protima Gauri</b> ne Karnataka mein <b>Nrityagram Dance Village</b> banayi aur Odissi ko popularize kiya.'
        },
        paras: [
          {
            n: '📖 Story',
            text: '<span class="h3">Odissi</span> ki kahani <span class="h1">Gotipua</span> se shuru hoti hai — ye ek aisi tradition thi jisme <span class="h3">Maharis</span> yaani female temple dancers Odisha ke temples mein naachti thi. Phir ek unique twist aaya — <span class="h1">young boys</span> ne Maharis ka style adopt kar liya aur woh bhi perform karne lage! Ye Gotipua hi Odissi ka ancestor bana. Dance <span class="h2">Water ko symbolize karta hai</span> — movements smooth aur flowing hoti hain bilkul paani ki tarah. Father of Odissi <span class="h4">Kelucharan Mohapatra</span> ko mana jaata hai — ya phir <span class="h4">Pankaj Charan Das</span> jo modern form ke liye jaane jaate hain.'
          },
          {
            n: '📚 Exponents — Tricks',
            text: 'Trick 2 yaad karo: <b style="color:var(--c3)">भूटान के प्रधान माधवी से मिलने उड़ीसा आए और यह बात विजय ने संजू और साहू को बता दी।</b> Matlab: <span class="h3">Shagun Bhutani, Gangadhar Pradhan, Madhabi Mudgal, Bijayni Satpathy, Sanjukta Panigrahi, Sudhakar Sahu</span>, Sutapa Talukdar. Aur Trick 1: <span class="h1">Alarmel Valli</span> aur <span class="h1">Sonal Mansingh</span> bhi Odissi se related hain. Other exponents: Kiran Sehgal, Mayadhar Raut, Indrani Rehman.'
          }
        ],
        recallTest: 'Gotipua kya hai? Father of Odissi kaun hain? Nrityagram kisne banaya?'
      },

      // ── CHAPTER 5 ──────────────────────────────
      {
        id: 'cd-kathak',
        title: 'Kathak — UP ka Persian-flavoured Dance',
        subtitle: 'Nawab Wajid Ali Shah aur Mughals ki Virasat',
        tag: 'CLASSICAL',
        tagClass: 't5',
        type: 'grammar',
        desc: 'Kathak India ka ek maatra classical dance hai jo Hindustani music mein perform hota hai aur jisme Persian elements hain. "Katha" matlab story — ye dance stories sunata hai ghungroo ki chhanak aur fast spins ke through.',
        chips: { words: ['Uttar Pradesh', 'Hindustani', 'Persian', 'Thumri', 'Gharana'], cls: 't5' },
        note: '<b>Trick:</b> अरे <b>महारज नारायण</b> और <b>देवी</b> में <b>आस्था</b> रखो, उनका <b>प्रसाद</b> खाओ <b>विद्या</b> मिलेगी, <b>लखपति</b> बनोगे और सब <b>मंगल</b> होगा।',
        ruleCard: {
          cls: 'r5',
          html: '<b>3 main Gharanas:</b> Lucknow (Founder: Ishwari Prasad; Nawab: Wajid Ali Shah), Jaipur (Bhanuji), Banaras (Janaki Prasad). 4th: Raigarh (Chhattisgarh). <b>Kathak ek maatra classical dance hai jo standing position mein perform hota hai Hindustani music mein.</b>'
        },
        paras: [
          {
            n: '📖 Story',
            text: '<span class="h5">Kathak</span> ek aisa dance hai jisme <span class="h1">Mughal culture aur Hindu tradition</span> dono milte hain! Iska naam aaya <span class="h5">Katha</span> se — matlab kahani. Ye dance <span class="h3">Persian elements</span> use karta hai — ghungroo, fast spins (chakkar), aur <span class="h3">Urdu ghazals</span>. Lucknow ke <span class="h2">Nawab Wajid Ali Shah</span> — jo Awadh ke last Nawab the — ne is dance ko apna royal patronage diya. <span class="h4">Mughals</span> bhi iske bade fan the. Music: sirf <span class="h6">Hindustani</span> — ye ek maatra classical dance hai jo Hindustani mein hota hai. Baki sab Carnatic mein hote hain.'
          },
          {
            n: '📚 Exponents — Trick',
            text: 'Trick: <b style="color:var(--c5)">अरे महारज नारायण और देवी में आस्था रखो, उनका प्रसाद खाओ विद्या मिलेगी, लखपति बनोगे और सब मंगल होगा।</b> Mapping: <span class="h5">Birju Maharaj, Lacchu Maharaj, Achhan Maharaj</span> (Kalka Bindadin Gharana, Lucknow — Padma Vibhushan 1986) → <span class="h1">Shovna Narayan</span> → <span class="h2">Sitara Devi</span> → <span class="h3">Kamini Asthana, Nalini Asthana</span> → <span class="h4">Narayan Prasad, Kalka Prasad, Ishwari Prasad</span> → <span class="h6">Vidhya Gauri Adkar</span> → <span class="h7">Kumudni Lakhia</span> (KADAMB Centre for Dance 1964) → <span class="h8">Aditi Mangal Das</span>. Elements: Amad, Thaat, Tukra, Paran, Jugalbandhi, Tarana.'
          }
        ],
        recallTest: 'Kathak kaun se maayene mein unique hai? Wajid Ali Shah ka Kathak se kya connection hai? Birju Maharaj ka dance school kahan aur kab bana?'
      },

      // ── CHAPTER 6 ──────────────────────────────
      {
        id: 'cd-mohiniyattam',
        title: 'Mohiniyattam — Kerala ka Graceful Air Dance',
        subtitle: 'Enchantress ka Dance — Lord Vishnu ki Mohini',
        tag: 'CLASSICAL',
        tagClass: 't4',
        type: 'grammar',
        desc: 'Mohiniyattam Kerala ki woh dance form hai jo sirf mahilayein perform karti hain. Iska matlab hai "enchantress ka dance" — Lord Vishnu ke Mohini avatar se inspired. Ye dance Air element ko symbolize karta hai aur isme koi abrupt jerks nahi hote.',
        chips: { words: ['Kerala', 'Solo Female', 'Air', 'Lord Vishnu', '24 Hand Gestures'], cls: 't4' },
        note: '<b>Revival:</b> King Swathi Thirunnal ne Mohiniyattam ko revive kiya aur Carnatic music is dance mein blend kiya. VN Menon ne bhi is form ko revive kiya. Kalyanikutty Amma ne <b>Kerala Kalyanam</b> banaya 1952 mein — Sangeet Natak Akademi Award: 1974.',
        ruleCard: {
          cls: 'r4',
          html: '<b>Ancient text:</b> Vyavaharmala (Mazhamangalam Narayanan Namputiri ne likha). 3 forms: Tevitichyattam, Nangai Natukam, Dasiyattam. Elements: Cholkettu, Jatiswaram, Padavarnam, Padam, Saptam, Tillana, Slokam.'
        },
        paras: [
          {
            n: '📖 Story',
            text: '<span class="h4">Mohiniyattam</span> ka naam hi batata hai sab kuch — <span class="h2">Mohini</span> matlab enchantress. Ye <span class="h1">Lord Vishnu</span> ke Mohini avatar se inspired hai. Ye dance sirf <span class="h3">mahilayein solo</span> perform karti hain — aur isme koi jerky movements nahi hote. Ye bilkul <span class="h4">Air jaisi smooth flow</span> hoti hai! <span class="h4">24 hand gestures</span> use hote hain. <span class="h5">King Swathi Thirunnal</span> ne is dance ko revive kiya aur <span class="h5">Carnatic music</span> ko blend kiya is dance ke saath. Bahut purani dance hai — iska reference ancient text <span class="h6">Vyavaharmala</span> mein milta hai.'
          },
          {
            n: '📚 Exponents — Trick',
            text: 'Trick: <b style="color:var(--c4)">Mohini Gopi K Kan Me Suna Jay Radha Krishna Ki Amma</b>. Matlab: <span class="h4">Mohiniyattam → Gopika Verma → Kanak Rele → Sunanda Nair → Jayaprabha Menon → Radha Dutta → Pallavi Krishnan → Kalyanikutty Amma</span>. Kalyanikutty Amma — Founder of Kerala Kalyanam 1952, Sangeet Natak Akademi Award 1974. VN Menon ne bhi dance revive kiya.'
          }
        ],
        recallTest: 'Mohiniyattam kaun perform karta hai? Ye kaun sa element symbolize karta hai? Kalyanikutty Amma ne kya banaya?'
      },

      // ── CHAPTER 7 ──────────────────────────────
      {
        id: 'cd-kathakali',
        title: 'Kathakali — Kerala ka Dramatic Face Paint Dance',
        subtitle: 'Ramayan aur Mahabharat ki Stories, Green Face ka Raaz',
        tag: 'CLASSICAL',
        tagClass: 't7',
        type: 'grammar',
        desc: 'Kathakali Kerala ka woh dance-drama hai jo sirf purush perform karte hain. Iska naam aaya Katha (story) + Kali (performance) se. Iska sabse iconic feature hai — characters ke chehre ka rang jo unke character ko define karta hai!',
        chips: { words: ['Kerala', 'Male Only', 'Ramayan/Mahabharata', '5 Vesham', '9 Expressions'], cls: 't7' },
        note: '<b>5 Vesham (Makeup Types):</b> Pacha (green — strength), Thaadi (beard), Kari (black — forest dwellers), Kathi (knife — evil/arrogant), Minukku (radiant). <b>9 Expressions</b>. <b>Kalaripayattu</b> ek martial dance bhi hai Kerala mein.',
        ruleCard: {
          cls: 'r7',
          html: '<b>Kathakali Trick:</b> "Bal Milena na mile Kuch Gopi ki Kali mil jaye" → Balkrishna, Milena Salvini, Kunchu Kurup, Gopi Nath, Kottakal Nandakumaran Nair. <b>Vocal: Sanskritised Malayalam</b>. Order of performance: <b>Kalasam</b>.'
        },
        paras: [
          {
            n: '📖 Story',
            text: '<span class="h7">Kathakali</span> dekhna ek alag hi experience hai — <span class="h1">heavy makeup, bright colours, aur dramatic expressions</span>! Sirf <span class="h3">purush</span> perform karte hain. Stories directly <span class="h7">Ramayan aur Mahabharat</span> se li jaati hain — good vs evil ki timeless battles. Sabse pehle <span class="h1">Kelikottu</span> (announcement) hota hai, phir performance. Character ki identity uska <span class="h4">chehra ka rang batata hai</span>: <span class="h4">Green (Pacha)</span> matlab strength aur goodness — hero ka rang. <span class="h9">Kathi</span> matlab knife wala character — villain. <span class="h2">Minukku</span> matlab radiant — female characters. Performance temples mein Sevakali session ke baad hoti hai.'
          },
          {
            n: '📚 Forms & Facts',
            text: 'Kathakali ke 5 forms: <span class="h1">Natyam, Nritham, Nrithyam, Sangeetam, Vadya</span>. Elements: <span class="h2">Kelikottu, Thodayam, Purappadu, Tiranokku, Ilakiyattam, Kalasam</span>. <span class="h3">Aharya</span> matlab costume/makeup. <span class="h4">24 hand gestures</span>. Vocal performance <span class="h5">Sanskritised Malayalam</span> mein hoti hai — Hindi mein nahi! This dance represents <span class="h6">win of good over evil</span>. Exponents: Milena Salvini, P.V. Balkrishna, Kunchu Kurup, <span class="h8">Gopi Nath</span>, Kottakal Nandakumaran Nair, Mrinali Sarabhai.'
          }
        ],
        recallTest: 'Kathakali mein green face kya represent karta hai? Vocal language kaun si hai? 5 Vesham kaun se hain?'
      },

      // ── CHAPTER 8 ──────────────────────────────
      {
        id: 'cd-manipuri',
        title: 'Manipuri — Introvert Raas Leela',
        subtitle: 'Meitei Tribe ka Vaishnavite Dance',
        tag: 'CLASSICAL',
        tagClass: 't6',
        type: 'grammar',
        desc: 'Manipuri dance Manipur ki Meitei tribe ka dance hai. Ye introvert type ka dance hai — matlab expressions subtle hoti hain, eyes nechi rahti hain. Isme Radha-Krishna ki Raas Leela celebrated hoti hai aur Pung drum use hota hai.',
        chips: { words: ['Manipur', 'Meitei Tribe', 'Vaishnavism', 'Pung Drum', 'Raas Leela'], cls: 't6' },
        note: '<b>Forms:</b> Jagoi (feminine aspect), Cholom (masculine aspect). Raas Leela (Radha-Krishna), Sankritana (Jagoi + Cholom), Thang-Ta (Martial Dance). <b>Propounder:</b> Rajarshi Bhagya Chandra (Manipur King). Gita Govinda ke Ashtapadis sung in Manipuri.',
        ruleCard: {
          cls: 'r6',
          html: '<b>Trick for exponents:</b> Surname mein "Devi" dikhne par Manipuri dance se related samjho. Jhaveri sisters, Bimbavati Devi, Nirmala Mehta, Guru Bipin Singh (title: Hanjaba — by Manipur King), Kalavati Devi, Gambhini Devi.'
        },
        paras: [
          {
            n: '📖 Story',
            text: '<span class="h6">Manipuri</span> ek aisa dance hai jo <span class="h1">introvert</span> hai — iska matlab ye nahi ki ye boring hai, balki isme expressions bahut <span class="h1">subtle aur inward hoti hain</span>. Eyes nechi, movements graceful. Ye dance <span class="h2">Vaishnavism</span> par based hai — <span class="h2">Radha aur Krishna</span> ki love story central theme hai. <span class="h4">Meitei tribe</span> Manipur ki perform karti hai ise. Famous drum <span class="h3">Pung</span> use hota hai. <span class="h5">Rajarshi Bhagya Chandra</span> — Manipur ke king — ne ise propogate kiya. Jayadeva ki <span class="h6">Gita Govinda ke Ashtapadis</span> Manipuri mein gaaye jaate hain — kitna beautiful connection hai Sanskrit aur Manipur ka!'
          },
          {
            n: '📚 Components & Exponents',
            text: 'Manipuri ke 3 main forms: <span class="h1">Raas Leela</span> (Radha-Krishna), <span class="h2">Sankritana</span> (Jagoi + Cholom combined), <span class="h3">Thang-Ta</span> (Martial Dance). Exponents: <span class="h4">Jhaveri sisters, Bimbavati Devi, Nirmala Mehta</span>, <span class="h5">Guru Bipin Singh</span> (jinhein Manipur King ne "Hanjaba" title diya), Charu Mathur, Devyani Chalia, Aluna Kabuini, Rajkumar Singhajit Singh, Nileshwar Mukherjee, <span class="h6">Kalavati Devi, Gambhini Devi</span>.'
          }
        ],
        recallTest: 'Manipuri dance kaun si tribe perform karti hai? Pung kya hai? Thang-Ta kya hai?'
      },

      // ── CHAPTER 9 ──────────────────────────────
      {
        id: 'cd-sattriya',
        title: 'Sattriya — Assam ka Latest Classical Dance',
        subtitle: 'Srimanta Shankaradeva ki Bhakti Parampara',
        tag: 'CLASSICAL',
        tagClass: 't8',
        type: 'grammar',
        desc: 'Sattriya India ka newest recognized classical dance hai — 2000 mein Sangeet Natak Akademi ne ise recognize kiya. Assam se hai, Vaishnavite tradition se aata hai, aur Father hain Srimanta Shankaradeva.',
        chips: { words: ['Assam', 'Year 2000', 'Vaishnavite', 'Srimanta Shankaradeva', 'Borgeet'], cls: 't8' },
        note: '<b>Important:</b> Sattriya ko 2000 mein add kiya gaya tha — isliye ye 8th aur latest classical dance hai. <b>Ankiya Naat</b> ka presentation = <b>Bhaona</b>. Sattriya Bhaona ka modified version hai. Assam ka music: <b>Borgeet</b>.',
        ruleCard: {
          cls: 'r8',
          html: '<b>Dance Numbers:</b> Chali, Jhumura, Nadu Bhangi. <b>Exponents:</b> Jatin Goswami, Bhupen Hazarika (Bharat Ratna 2019), Guru Ghanakanta Bora, Indira Bora, Monogram Dutta, Krishnakshi Kashyap, Meenakshi Medhi, Sharodi Saikia.'
        },
        paras: [
          {
            n: '📖 Story',
            text: '<span class="h8">Sattriya</span> ki story ek saint-scholar se shuru hoti hai — <span class="h1">Srimanta Shankaradeva</span>. Woh Assam ke mahaan Vaishnavite saint the. Unhone <span class="h4">Ankiya Naat</span> — ek theatrical tradition — create ki. Isi ka modified version bana <span class="h8">Bhaona</span>, aur usi se nikla <span class="h8">Sattriya</span>. Ye <span class="h3">Sattras</span> yaani Vaishnavite monasteries mein perform hota tha. Themes: <span class="h2">Lord Krishna</span> se related. Assam ki music <span class="h5">Borgeet</span> isme banti hai. 2000 mein jab Sangeet Natak Akademi ne ise recognize kiya, tab ye officially <span class="h6">8th classical dance</span> ban gaya India ka.'
          },
          {
            n: '🏛️ Important Organisations',
            text: 'Dance ke important institutions yaad karo: <span class="h1">Sangeet Natak Akademi/National School of Dance</span> — Delhi. <span class="h2">Kalakshetra</span> — Rukmini Devi Arundale (Bharatnatyam). <span class="h3">National Institute of Kathak</span> — 1964, New Delhi. <span class="h4">Nehru Manipuri Dance Academy</span> — Imphal, 1954. <span class="h5">Darpana Academy</span> — Mrinalini Sarabhai + Vikram Sarabhai, 1949, Ahmedabad. <span class="h6">Kalasharam Kathak School</span> — Birju Maharaj, New Delhi. <span class="h7">KADAMB/Kadam</span> — Kumudini Lakhia, 1964/1967.'
          }
        ],
        recallTest: 'Sattriya kab recognize hua? Father kaun hain? Bhaona kya hai? Darpana Academy kisne banaya?'
      }

    ] // end chapters
  }
]; // end GRAMMAR_DATA
