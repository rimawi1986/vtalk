export interface Translation {
  // Header
  search: string;
  // Auth
  joinVibeConnect: string;
  connectThroughVideo: string;
  getStarted: string;
  chooseAvatar: string;
  fullName: string;
  email: string;
  country: string;
  language: string;
  bio: string;
  tellUsAbout: string;
  createAccount: string;
  // Posts
  shareThoughts: string;
  wordsLimit: string;
  tooManyWords: string;
  video: string;
  audio: string;
  recording: string;
  recorded: string;
  record: string;
  share: string;
  // Feed
  noPostsMatch: string;
  tryAdjusting: string;
  justNow: string;
  hoursAgo: string;
  daysAgo: string;
  clickToPlay: string;
  playing: string;
  videoContent: string;
  audioContent: string;
  likes: string;
  comments: string;
  // Comments
  addSymbols: string;
  comment: string;
  // Profile
  profile: string;
  posts: string;
  friends: string;
  noBioAvailable: string;
  cancel: string;
  saveChanges: string;
  // Messaging
  messages: string;
  searchConversations: string;
  selectConversation: string;
  online: string;
  message: string;
  readyToSend: string;
  send: string;
  // Sidebar
  languageFilter: string;
  allLanguages: string;
  countryFilter: string;
  allCountries: string;
  trendingNow: string;
  suggestedFriends: string;
  // Interface Language
  interfaceLanguage: string;
}

export const translations: Record<string, Translation> = {
  en: {
    // Header
    search: "Search posts, people...",
    // Auth
    joinVibeConnect: "Join VibeConnect",
    connectThroughVideo: "Connect through video and audio",
    getStarted: "Get Started",
    chooseAvatar: "Choose Avatar",
    fullName: "Full Name",
    email: "Email",
    country: "Country",
    language: "Language",
    bio: "Bio",
    tellUsAbout: "Tell us about yourself...",
    createAccount: "Create Account",
    // Posts
    shareThoughts: "Share your thoughts in 3 words or less...",
    wordsLimit: "words",
    tooManyWords: "Too many words!",
    video: "Video",
    audio: "Audio",
    recording: "Recording",
    recorded: "recorded ✓",
    record: "Record",
    share: "Share",
    // Feed
    noPostsMatch: "No posts match your current filters.",
    tryAdjusting: "Try adjusting the language or country filters.",
    justNow: "Just now",
    hoursAgo: "h ago",
    daysAgo: "d ago",
    clickToPlay: "Click to play",
    playing: "Playing...",
    videoContent: "Video content",
    audioContent: "Audio content",
    likes: "likes",
    comments: "comments",
    // Comments
    addSymbols: "Add symbols or emojis... 🎉",
    comment: "Comment",
    // Profile
    profile: "Profile",
    posts: "Posts",
    friends: "Friends",
    noBioAvailable: "No bio available.",
    cancel: "Cancel",
    saveChanges: "Save Changes",
    // Messaging
    messages: "Messages",
    searchConversations: "Search conversations...",
    selectConversation: "Select a conversation to start messaging",
    online: "Online",
    message: "message",
    readyToSend: "Ready to Send",
    send: "Send",
    // Sidebar
    languageFilter: "Language Filter",
    allLanguages: "All Languages",
    countryFilter: "Country Filter",
    allCountries: "All Countries",
    trendingNow: "Trending Now",
    suggestedFriends: "Suggested Friends",
    // Interface Language
    interfaceLanguage: "Interface Language"
  },
  ar: {
    // Header
    search: "البحث في المنشورات والأشخاص...",
    // Auth
    joinVibeConnect: "انضم إلى فايب كونكت",
    connectThroughVideo: "تواصل من خلال الفيديو والصوت",
    getStarted: "ابدأ الآن",
    chooseAvatar: "اختر الصورة الرمزية",
    fullName: "الاسم الكامل",
    email: "البريد الإلكتروني",
    country: "البلد",
    language: "اللغة",
    bio: "النبذة الشخصية",
    tellUsAbout: "أخبرنا عن نفسك...",
    createAccount: "إنشاء حساب",
    // Posts
    shareThoughts: "شارك أفكارك في 3 كلمات أو أقل...",
    wordsLimit: "كلمات",
    tooManyWords: "كلمات كثيرة جداً!",
    video: "فيديو",
    audio: "صوت",
    recording: "جاري التسجيل",
    recorded: "تم التسجيل ✓",
    record: "تسجيل",
    share: "مشاركة",
    // Feed
    noPostsMatch: "لا توجد منشورات تطابق المرشحات الحالية.",
    tryAdjusting: "جرب تعديل مرشحات اللغة أو البلد.",
    justNow: "الآن",
    hoursAgo: "س مضت",
    daysAgo: "ي مضت",
    clickToPlay: "انقر للتشغيل",
    playing: "جاري التشغيل...",
    videoContent: "محتوى فيديو",
    audioContent: "محتوى صوتي",
    likes: "إعجابات",
    comments: "تعليقات",
    // Comments
    addSymbols: "أضف رموز أو إيموجي... 🎉",
    comment: "تعليق",
    // Profile
    profile: "الملف الشخصي",
    posts: "المنشورات",
    friends: "الأصدقاء",
    noBioAvailable: "لا توجد نبذة شخصية متاحة.",
    cancel: "إلغاء",
    saveChanges: "حفظ التغييرات",
    // Messaging
    messages: "الرسائل",
    searchConversations: "البحث في المحادثات...",
    selectConversation: "اختر محادثة لبدء المراسلة",
    online: "متصل",
    message: "رسالة",
    readyToSend: "جاهز للإرسال",
    send: "إرسال",
    // Sidebar
    languageFilter: "مرشح اللغة",
    allLanguages: "جميع اللغات",
    countryFilter: "مرشح البلد",
    allCountries: "جميع البلدان",
    trendingNow: "الأكثر رواجاً الآن",
    suggestedFriends: "أصدقاء مقترحون",
    // Interface Language
    interfaceLanguage: "لغة الواجهة"
  }
};