import firstCoffeeImg from '@/src/assets/images/memory_first_coffee_1797080349925.jpg';
import sunsetBeachImg from '@/src/assets/images/memory_sunset_beach_1797080351688.jpg';
import eveningStrollImg from '@/src/assets/images/memory_evening_stroll_1797080350014.jpg';
import picnicParkImg from '@/src/assets/images/memory_picnic_park_1797080350382.jpg';
import roadtripViewImg from '@/src/assets/images/memory_roadtrip_view_1797080350284.jpg';
import anniversaryFlowersImg from '@/src/assets/images/memory_anniversary_flowers_1797080351916.jpg';

export interface QuizQuestion {
  id: string;
  chapter: string;
  dateLabel: string;
  location: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  image?: string;
  imageVariant?: 'arch' | 'story';
  noteImage?: string;
  noteImageLightBg?: boolean;
  videoUrl?: string;
  videoFallbackUrl?: string;
  videoTitle?: string;
  polaroidCaption: string;
  memoryNote: string;
}

export interface AlbumPhoto {
  id: string;
  image: string;
  caption: string;
  dateLabel: string;
  location: string;
  rotation: string;
}

export interface ScoreTier {
  minRatio: number;
  title: string;
  subtitle?: string;
  dialogueLines?: [string, string];
}

/**
 * ============================================================================
 * ΚΕΝΤΡΙΚΕΣ ΡΥΘΜΙΣΕΙΣ ΕΠΕΤΕΙΟΥ
 * Εδώ μπορείτε να αλλάξετε εύκολα τα ονόματα, τις ημερομηνίες, το τραγούδι,
 * τις ερωτήσεις, τις φωτογραφίες και το τελικό γράμμα αγάπης.
 * ============================================================================
 */
export const ANNIVERSARY_CONFIG = {
  brandTitle: 'Εμείς οι Δύο',
  heroHeadline: 'Ένα κουίζ με μερικές από τις αναμνήσεις μας💛',
  startButtonLabel: 'Ξεκίνα το Κουίζ',
  relationshipStartDate: '14 Οκτωβρίου',
  anniversaryLabel: 'Η Επέτειός Μας',
  coupleSignature: 'Με όλη μου την αγάπη,',
  senderName: 'Γιάννης',
  recipientName: 'Αγάπη μου',

  // Μουσική υπόκρουση (σχετική διαδρομή συμβατή με GitHub Pages)
  musicUrl: './assets/aistudio/Taylor_Swift_-_The_Fate_of_Ophelia_Official_Instrumental__iCXpqWrIVlE__audio_only_af5fa28a.mp3',
  musicTitle: 'The Fate of Ophelia (Instrumental)',
  fallbackMelodyTitle: 'Απαλή Μελωδία Επετείου',

  heroPrimaryImage: anniversaryFlowersImg,
  heroSecondaryImage: eveningStrollImg,
  letterImage: anniversaryFlowersImg,
  letterTitle: 'Ένα σημείωμα για εμάς',
  letterBody: [
    'Αγάπη μου, όσα χρόνια κι αν περάσουν, κάθε μικρή ή μεγάλη στιγμή μαζί σου παραμένει η αγαπημένη μου ιστορία. Από το πρώτο μας μήνυμα μέχρι κάθε βραδινή βόλτα και κάθε καλοκαιρινό ηλιοβασίλεμα, είσαι ο λόγος που όλα έχουν μεγαλύτερη αξία.',
    'Σε ευχαριστώ για την υπομονή, τα γέλια, τη ζεστασιά και τον τρόπο που κάνεις ακόμα και τις πιο απλές μέρες να μοιάζουν ξεχωριστές. Χρόνια μας πολλά — ανυπομονώ για όλες τις επόμενες αναμνήσεις που θα ζήσουμε μαζί.',
  ],
};

export const SCORE_TIERS: ScoreTier[] = [
  {
    minRatio: 0,
    title: '— How long have you been together? — 183 years, it’s not enough.',
    dialogueLines: [
      '— How long have you been together?',
      '— 183 years, it’s not enough.',
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    chapter: 'Κεφάλαιο 01',
    dateLabel: 'Το πρώτο μήνυμα',
    location: 'Η αρχή',
    question: 'Ποιο ήταν το πρώτο μήνυμα που μου έστειλες;',
    options: [
      'Γιαννηη λέω να κάνω κάτι για τα γενέθλιά μου στις 7 του μήνα αν θες να έρθεις',
      'Γιαννηη μπορείς να μου στείλεις σημειώσεις από το μάθημα σήμερα;',
      'Γιαννηη θα πάμε σήμερα για επιτραπέζια αν θες να έρθεις',
      'Γιαννηη τι ώρα θα πάμε σήμερα με τον Δημήτρη;',
    ],
    // Αλλάξτε το 0 σε 1, 2 ή 3 αν η σωστή απάντηση είναι άλλη επιλογή
    correctIndex: 0,
    polaroidCaption: 'Από εκείνο το μήνυμα ξεκίνησαν όλα',
    memoryNote:
      'Παρότι ήξερα ότι μου είπες επειδή είχες πάρει τηλέφωνο τον Αχιλλέα και ήμουν και εγώ μπροστά...😡',
  },
  {
    id: 'q2',
    chapter: 'Κεφάλαιο 02',
    dateLabel: 'Επαφές στο κινητό',
    location: 'Παλιές αποθηκευμένες επαφές',
    question: 'Πώς είχαμε ο ένας τον άλλον περασμένους στο κινητό;',
    options: [
      'λαουρα σχολη - ΜΠΟΥΛΟΥΚΟΣ',
      'ΠΛΑΟΥΡΑ - ΜΠΟΥΛΟΥΚΟΣ',
      'λαουρα - ΜΠΟΥΛΟΥΚΟΣ',
      'λα - ΜΠΟΥΛΟΥΚΟΣ',
    ],
    correctIndex: 1,
    polaroidCaption: 'ΠΛΑΟΥΡΑ & ΜΠΟΥΛΟΥΚΟΣ',
    memoryNote:
      'ΠΛΑΟΥΡΑ και ΜΠΟΥΛΟΥΚΟΣ — τα πιο ωραία ονόματα επαφών που είχαμε ποτέ!',
  },
  {
    id: 'q3',
    chapter: 'Κεφάλαιο 03',
    dateLabel: 'Η πρώτη γνωριμία',
    location: 'Μοναστηράκι',
    question: 'Πού γνωριστήκαμε για πρώτη φορά;',
    options: [
      'Σε ένα σουβλατζίδικο στο Μοναστηράκι',
      'Στο μαγαζί με τα επιτραπέζια στη Δάφνη',
      'Στο μαγαζί με τα επιτραπέζια στην Πανόρμου',
      'Στο πάρτι μου',
    ],
    correctIndex: 0,
    polaroidCaption: 'Η πρώτη μας γνωριμία',
    memoryNote:
      'Παρότι πρώτη φορά βρεθήκαμε στο πάρτι μου, δεν ανταλλάξαμε κουβέντα (πέρα από το ότι είχες κλέψει το κινητό μου!)',
  },
  {
    id: 'q4',
    chapter: 'Κεφάλαιο 04',
    dateLabel: '14 Οκτωβρίου 2025',
    location: 'Story',
    question: 'Ποια ήταν η απάντησή σου σε αυτό το story μου;',
    options: [
      'Πόσο κοπικάτ είσαι ρε φίλε',
      'Φασαίος στο Ντιρί;',
      'Πού έχεις πάει ρε',
      'Σταμάτα να με αντιγράφεις',
    ],
    // Αλλάξτε το 0 σε 1, 2 ή 3 αν η σωστή απάντηση είναι άλλη επιλογή
    correctIndex: 0,
    image: './assets/aistudio/image0_7c14b1ff.png',
    imageVariant: 'story',
    polaroidCaption: '14 Οκτωβρίου 2025',
    memoryNote: 'Δεν ήταν όμως το πρώτο story που μου είχες απαντήσει!',
  },
  {
    id: 'q5',
    chapter: 'Κεφάλαιο 05',
    dateLabel: 'Το πρώτο μας βίντεο',
    location: 'Στο αμάξι',
    question: 'Ποιο ήταν το πρώτο βίντεο που βγάλαμε;',
    options: [
      'Δοκιμάζοντας αν θα με καλύψουν οι φίλοι μας',
      'Βίντεο στο σούσι',
      'Βίντεο στο Πεδίον του Άρεως',
      'Εσύ να προσπαθείς να λύσεις το χειρόφρενο',
    ],
    correctIndex: 3,
    videoUrl: './assets/aistudio/IMG_3564_9946e75a.mp4',
    videoTitle: 'Εσύ να προσπαθείς να λύσεις το χειρόφρενο',
    polaroidCaption: 'Το πρώτο μας βίντεο',
    memoryNote: '',
  },
  {
    id: 'q6',
    chapter: 'Κεφάλαιο 06',
    dateLabel: 'Σινεμά',
    location: 'Μόνοι μας',
    question: 'Ποια ταινία είδαμε δεύτερη στο σινεμά μόνοι μας;',
    options: [
      'Primate',
      'Housemaid',
      'Enhypen - Walk The Line',
      'Ανεμοδαρμένα Ύψη',
    ],
    correctIndex: 1,
    polaroidCaption: 'Δεύτερη ταινία στο σινεμά',
    memoryNote: 'Ξέρω ότι το Primate ήταν όμως η αγαπημένη σου!',
  },
  {
    id: 'q7',
    chapter: 'Κεφάλαιο 07',
    dateLabel: 'Παραμονή Πρωτοχρονιάς',
    location: 'Πριν αλλάξει ο χρόνος',
    question: 'Ποιο ήταν από τα τελευταία μηνύματα που μου έστειλες πριν αλλάξει ο χρόνος;',
    options: [
      'Πάω να ετοιμαστώ τα λέμε μετααα',
      'Τι θα κάνετε τελικά απόψε;',
      'Θες να βρεθούμε μετά το τραπέζι;',
      'Γιάννη θα σου κάψω το σπίτι και θα περάσω πρωτοχρονιά αυτόφωρο. Δε το θέλεις αυτό',
    ],
    correctIndex: 3,
    noteImage: './assets/aistudio/IMG_8322_00274280.jpg',
    polaroidCaption: 'Πρωτοχρονιάτικο μήνυμα',
    memoryNote: '',
  },
  {
    id: 'q8',
    chapter: 'Κεφάλαιο 08',
    dateLabel: 'Labourite',
    location: 'Η μουσική μας',
    question: 'Ποιο είναι το πρώτο τραγούδι που βάλαμε στο Labourite;',
    options: [
      'One of the girls',
      'Fate of Ophelia',
      'luther',
      'Love me harder',
    ],
    correctIndex: 0,
    polaroidCaption: 'Labourite',
    memoryNote: 'Το τραγούδι της σχέσης μας όμως παίζει στο background 🥰',
  },
  {
    id: 'q9',
    chapter: 'Κεφάλαιο 09',
    dateLabel: 'Στο tablet',
    location: 'Ζωγραφική',
    question: 'Τι ζώο ζωγράφισες πρώτο στο tablet μου;',
    options: [
      'Έναν σκύλο',
      'Μια γάτα',
      'Ένα panda',
      'Έναν ελέφαντα',
    ],
    correctIndex: 2,
    noteImage:
      './assets/aistudio/Screenshot_2026-12-16-19-43-42-778_ai.note.notepad.memo.journal.freenote_755047a7.png',
    noteImageLightBg: true,
    polaroidCaption: 'Το panda στο tablet',
    memoryNote: 'Είναι το πιο όμορφο πράγμα που έχω δει 😍',
  },
];

export const ALBUM_PHOTOS: AlbumPhoto[] = [
  {
    id: 'a1',
    image: firstCoffeeImg,
    caption: 'Εκεί που ξεκίνησαν όλα',
    dateLabel: 'Πρώτο Ραντεβού',
    location: 'Κέντρο',
    rotation: '-rotate-2',
  },
  {
    id: 'a2',
    image: sunsetBeachImg,
    caption: 'Μαζί στο ηλιοβασίλεμα',
    dateLabel: 'Καλοκαίρι',
    location: 'Αιγαίο',
    rotation: 'rotate-2',
  },
  {
    id: 'a3',
    image: eveningStrollImg,
    caption: 'Βραδινές βόλτες στα σοκάκια',
    dateLabel: 'Φθινόπωρο',
    location: 'Παλιά Πόλη',
    rotation: '-rotate-1',
  },
  {
    id: 'a4',
    image: picnicParkImg,
    caption: 'Αυθόρμητο πικνίκ',
    dateLabel: 'Άνοιξη',
    location: 'Εξοχή',
    rotation: 'rotate-1',
  },
  {
    id: 'a5',
    image: roadtripViewImg,
    caption: 'Χιλιόμετρα με μουσική',
    dateLabel: 'Road Trip',
    location: 'Ακτή',
    rotation: '-rotate-2',
  },
  {
    id: 'a6',
    image: anniversaryFlowersImg,
    caption: 'Υπό το φως των κεριών',
    dateLabel: 'Απόψε',
    location: 'Για εμάς',
    rotation: 'rotate-1',
  },
];
