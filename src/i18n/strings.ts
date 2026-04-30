export type Locale = 'en' | 'hi';

export interface Strings {
  appName: string;
  tagline: string;
  tabMandi: string;
  tabWeather: string;
  tabSchemes: string;
  tabMarket: string;
  tabCommunity: string;
  greetingMorning: string;
  greetingAfternoon: string;
  greetingEvening: string;
  greetingNight: string;
  searchPlaceholder: string;
  loading: string;
  refreshing: string;
  loadMore: string;
  retry: string;
  noResults: string;
  seeAll: string;
  cancel: string;
  confirm: string;
  save: string;
  submit: string;
  next: string;
  back: string;
  edit: string;
  delete: string;
  share: string;
  call: string;
  getDirections: string;
  setAlert: string;
  currency: string;
  perQuintal: string;
  high: string;
  low: string;
  average: string;
  trend: string;
  aiAssistant: string;
  askAi: string;
  aiPlaceholder: string;
  language: string;
  theme: string;
  lightMode: string;
  darkMode: string;
  systemMode: string;
  logout: string;
  addToCart: string;
  buyNow: string;
  outOfStock: string;
  selectState: string;
  selectCrop: string;
  selectDate: string;
  submitApplication: string;
  trackApplication: string;
  askExpert: string;
  upcomingEvents: string;
  nearbyFarmers: string;
  weatherToday: string;
  hourlyForecast: string;
  cropAdvisory: string;
  pestDiagnosis: string;
  treatment: string;
  nearestShops: string;
  favorites: string;
  settings: string;
  notifications: string;
  orderHistory: string;
  applications: string;
  questions: string;
  meetups: string;
  pending: string;
  approved: string;
  disbursed: string;
  shipped: string;
  delivered: string;
  rating: string;
  reviews: string;
  description: string;
  eligibility: string;
  benefits: string;
  documents: string;
  apply: string;
  preview: string;
  submitted: string;
  mandiPrice: string;
  priceAlert: string;
  targetPrice: string;
  priceTrend: string;
  nearestMandi: string;
  mapMock: string;
  uploadPhoto: string;
  diagnose: string;
  askQuestionCta: string;
  postAnswer: string;
  helpful: string;
  notHelpful: string;
  callingExpert: string;
  endCall: string;
  addedToCart: string;
  removedFromCart: string;
  savedFavorite: string;
  removedFavorite: string;
  alertCreated: string;
  applicationSubmitted: string;
  somethingWrong: string;
}

export const strings: Record<Locale, Strings> = {
  en: {
    appName: 'KisanX Ultra Pro Max',
    tagline: 'Smart farming. Fair prices. Bold future.',
    tabMandi: 'Mandi',
    tabWeather: 'Weather',
    tabSchemes: 'Schemes',
    tabMarket: 'Market',
    tabCommunity: 'Community',
    greetingMorning: 'Good morning, farmer',
    greetingAfternoon: 'Good afternoon, farmer',
    greetingEvening: 'Good evening, farmer',
    greetingNight: 'Good night, farmer',
    searchPlaceholder: 'Search crops, mandis, schemes...',
    loading: 'Loading...',
    refreshing: 'Refreshing...',
    loadMore: 'Load more',
    retry: 'Retry',
    noResults: 'No results found',
    seeAll: 'See all',
    cancel: 'Cancel',
    confirm: 'Confirm',
    save: 'Save',
    submit: 'Submit',
    next: 'Next',
    back: 'Back',
    edit: 'Edit',
    delete: 'Delete',
    share: 'Share',
    call: 'Call',
    getDirections: 'Get directions',
    setAlert: 'Set price alert',
    currency: '₹',
    perQuintal: '/quintal',
    high: 'High',
    low: 'Low',
    average: 'Average',
    trend: 'Trend',
    aiAssistant: 'KisanX Assistant',
    askAi: 'Ask KisanX',
    aiPlaceholder: 'Ask anything about farming...',
    language: 'Language',
    theme: 'Appearance',
    lightMode: 'Light',
    darkMode: 'Dark',
    systemMode: 'System',
    logout: 'Log out',
    addToCart: 'Add to cart',
    buyNow: 'Buy now',
    outOfStock: 'Out of stock',
    selectState: 'Select state',
    selectCrop: 'Select crop',
    selectDate: 'Select date',
    submitApplication: 'Submit application',
    trackApplication: 'Track application',
    askExpert: 'Ask an expert',
    upcomingEvents: 'Upcoming events',
    nearbyFarmers: 'Nearby farmers',
    weatherToday: "Today's weather",
    hourlyForecast: 'Hourly forecast',
    cropAdvisory: 'Crop advisory',
    pestDiagnosis: 'Pest diagnosis',
    treatment: 'Treatment',
    nearestShops: 'Nearby shops',
    favorites: 'Favorites',
    settings: 'Settings',
    notifications: 'Notifications',
    orderHistory: 'Order history',
    applications: 'Applications',
    questions: 'Questions',
    meetups: 'Meetups',
    pending: 'Pending',
    approved: 'Approved',
    disbursed: 'Disbursed',
    shipped: 'Shipped',
    delivered: 'Delivered',
    rating: 'Rating',
    reviews: 'Reviews',
    description: 'Description',
    eligibility: 'Eligibility',
    benefits: 'Benefits',
    documents: 'Documents',
    apply: 'Apply',
    preview: 'Preview',
    submitted: 'Submitted',
    mandiPrice: 'Mandi price',
    priceAlert: 'Price alert',
    targetPrice: 'Target price',
    priceTrend: '7-day trend',
    nearestMandi: 'Nearest mandi',
    mapMock: 'Map preview',
    uploadPhoto: 'Upload photo',
    diagnose: 'Diagnose',
    askQuestionCta: 'Post your question',
    postAnswer: 'Post answer',
    helpful: 'Helpful',
    notHelpful: 'Not helpful',
    callingExpert: 'Calling expert...',
    endCall: 'End call',
    addedToCart: 'Added to cart',
    removedFromCart: 'Removed from cart',
    savedFavorite: 'Saved to favorites',
    removedFavorite: 'Removed from favorites',
    alertCreated: 'Price alert created',
    applicationSubmitted: 'Application submitted',
    somethingWrong: 'Something went wrong, please retry.',
  },
  hi: {
    appName: 'किसानX अल्ट्रा प्रो मैक्स',
    tagline: 'स्मार्ट खेती. उचित दाम. मज़बूत भविष्य.',
    tabMandi: 'मंडी',
    tabWeather: 'मौसम',
    tabSchemes: 'योजनाएँ',
    tabMarket: 'बाज़ार',
    tabCommunity: 'समुदाय',
    greetingMorning: 'सुप्रभात, किसान जी',
    greetingAfternoon: 'नमस्कार, किसान जी',
    greetingEvening: 'शुभ संध्या, किसान जी',
    greetingNight: 'शुभ रात्रि, किसान जी',
    searchPlaceholder: 'फ़सल, मंडी, योजना खोजें...',
    loading: 'लोड हो रहा है...',
    refreshing: 'ताज़ा कर रहे हैं...',
    loadMore: 'और देखें',
    retry: 'पुनः प्रयास',
    noResults: 'कोई परिणाम नहीं',
    seeAll: 'सब देखें',
    cancel: 'रद्द करें',
    confirm: 'पुष्टि करें',
    save: 'सहेजें',
    submit: 'जमा करें',
    next: 'अगला',
    back: 'वापस',
    edit: 'संपादित',
    delete: 'हटाएँ',
    share: 'साझा',
    call: 'कॉल',
    getDirections: 'रास्ता दिखाएँ',
    setAlert: 'मूल्य अलर्ट लगाएँ',
    currency: '₹',
    perQuintal: '/क्विंटल',
    high: 'उच्चतम',
    low: 'न्यूनतम',
    average: 'औसत',
    trend: 'रुझान',
    aiAssistant: 'किसानX सहायक',
    askAi: 'किसानX से पूछें',
    aiPlaceholder: 'खेती से जुड़ा कुछ भी पूछें...',
    language: 'भाषा',
    theme: 'रूप',
    lightMode: 'हल्का',
    darkMode: 'गहरा',
    systemMode: 'सिस्टम',
    logout: 'लॉग आउट',
    addToCart: 'कार्ट में डालें',
    buyNow: 'अभी खरीदें',
    outOfStock: 'स्टॉक नहीं',
    selectState: 'राज्य चुनें',
    selectCrop: 'फ़सल चुनें',
    selectDate: 'दिनांक चुनें',
    submitApplication: 'आवेदन जमा करें',
    trackApplication: 'आवेदन ट्रैक करें',
    askExpert: 'विशेषज्ञ से पूछें',
    upcomingEvents: 'आगामी कार्यक्रम',
    nearbyFarmers: 'नज़दीकी किसान',
    weatherToday: 'आज का मौसम',
    hourlyForecast: 'घंटेवार पूर्वानुमान',
    cropAdvisory: 'फ़सल सलाह',
    pestDiagnosis: 'रोग पहचान',
    treatment: 'उपचार',
    nearestShops: 'नज़दीकी दुकानें',
    favorites: 'पसंदीदा',
    settings: 'सेटिंग्स',
    notifications: 'सूचनाएँ',
    orderHistory: 'ऑर्डर इतिहास',
    applications: 'आवेदन',
    questions: 'प्रश्न',
    meetups: 'मीटअप',
    pending: 'प्रतीक्षित',
    approved: 'स्वीकृत',
    disbursed: 'वितरित',
    shipped: 'भेजा गया',
    delivered: 'प्राप्त',
    rating: 'रेटिंग',
    reviews: 'समीक्षाएँ',
    description: 'विवरण',
    eligibility: 'पात्रता',
    benefits: 'लाभ',
    documents: 'दस्तावेज़',
    apply: 'आवेदन करें',
    preview: 'पूर्वावलोकन',
    submitted: 'जमा',
    mandiPrice: 'मंडी भाव',
    priceAlert: 'मूल्य अलर्ट',
    targetPrice: 'लक्ष्य मूल्य',
    priceTrend: '7-दिन रुझान',
    nearestMandi: 'नज़दीकी मंडी',
    mapMock: 'मानचित्र पूर्वावलोकन',
    uploadPhoto: 'फ़ोटो अपलोड',
    diagnose: 'पहचानें',
    askQuestionCta: 'प्रश्न पूछें',
    postAnswer: 'उत्तर दें',
    helpful: 'मददगार',
    notHelpful: 'मददगार नहीं',
    callingExpert: 'विशेषज्ञ को कॉल हो रहा है...',
    endCall: 'कॉल समाप्त',
    addedToCart: 'कार्ट में जोड़ा गया',
    removedFromCart: 'कार्ट से हटाया गया',
    savedFavorite: 'पसंदीदा में सहेजा',
    removedFavorite: 'पसंदीदा से हटाया',
    alertCreated: 'मूल्य अलर्ट बना',
    applicationSubmitted: 'आवेदन जमा हुआ',
    somethingWrong: 'कुछ गड़बड़ हुई, पुनः प्रयास करें।',
  },
};
