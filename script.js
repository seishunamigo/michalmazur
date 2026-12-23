const header = document.querySelector("[data-header]");
const year = document.querySelector("[data-year]");
const languageButtons = document.querySelectorAll("[data-lang]");
const translatable = document.querySelectorAll("[data-i18n]");
const languagePanels = document.querySelectorAll("[data-lang-panel]");
const personNameNodes = document.querySelectorAll("[data-person-name]");
const personHeadlineNodes = document.querySelectorAll("[data-person-name-headline]");
const personHomeLinks = document.querySelectorAll("[data-person-home]");
const supportedLanguages = new Set(["en", "pl", "ja"]);

// Stable language URLs also apply to links rendered by interactive components.
const portfolioHref = (href, lang = document.documentElement.lang) => {
  const url = new URL(href, window.location.origin + "/");
  if (url.origin !== window.location.origin) return href;
  const file = url.pathname.replace(/^\/(?:pl\/|ja\/)?/, "") || "index.html";
  const files = new Set(["index.html", "workshops.html", "research.html", "writing.html", "case-studies.html", "achievements.html", "updates.html", "essay-games-culture-intercultural-learning.html", "apu-pre-fd.html", "tokyo-game-show-reporting.html"]);
  if (!files.has(file)) return url.pathname + url.search + url.hash;
  const prefix = lang === "en" ? "/" : `/${lang}/`;
  return prefix + (file === "index.html" ? "" : file) + url.search + url.hash.replace(/-(en|pl|ja)$/, `-${lang}`);
};

const languageFromUrl = () => {
  const requested = new URLSearchParams(window.location.search).get("lang");
  return supportedLanguages.has(requested) ? requested : null;
};

// Old shared ?lang= links lead to the equivalent static language document.
const legacyLanguage = languageFromUrl();
if (legacyLanguage && document.documentElement.dataset.pageLanguage) {
  const target = new URL(portfolioHref(window.location.pathname + window.location.search + window.location.hash, legacyLanguage), window.location.origin);
  target.searchParams.delete("lang");
  window.location.replace(target.href);
}

const syncLanguageMetadata = (lang, updateAddress = false) => {
  if (updateAddress) {
    if (document.documentElement.dataset.pageLanguage) {
      window.location.assign(portfolioHref(window.location.pathname + window.location.search + window.location.hash, lang));
      return;
    }
    const nextUrl = new URL(window.location.href);
    if (lang === "en") {
      nextUrl.searchParams.delete("lang");
    } else {
      nextUrl.searchParams.set("lang", lang);
    }
    window.history.replaceState({}, "", nextUrl);
  }

};

// Keep visitors inside the portfolio while sending genuinely external sources
// to a separate browser tab. The explicit target is also applied to any link
// inserted by a later interactive component.
document.querySelectorAll("a[href]").forEach((link) => {
  try {
    const url = new URL(link.href, window.location.href);
    if (/^https?:$/.test(url.protocol) && url.origin !== window.location.origin) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  } catch {
    // Leave malformed or non-web links unchanged.
  }
});

const personNames = {
  en: "Michal Maciej Mazur",
  pl: "Michal Maciej Mazur",
  ja: "マズル　ミハウ　マチェイ",
};

const translations = {
  en: {
    navWork: "Practice",
    navWorkshops: "Workshops",
    navTeaching: "Teaching",
    navCases: "Case studies",
    navWriting: "Writing",
    navBio: "About",
    footerUpdates: "What’s new",
    navResearch: "Research",
    navAchievements: "Public Record",
    navContact: "Contact",
    achievementsEyebrow: "Public record",
    achievementsTitle: "Selected achievements and public appearances.",
    achievementsDeck: "Academic appointments, invited talks, teaching projects, community activities, interviews, and institutional profiles.",
    achievementsChapterLabel: "Explore this public record",
    achievementsChapterAcademic: "Academic work",
    achievementsChapterInvitations: "Invitations",
    achievementsChapterCommunity: "Community work",
    achievementsChapterVoice: "Interviews",
    researchEyebrow: "Research",
    researchPageTitle: "When does meeting difference become learning?",
    researchPageDeck:
      "Putting people together across languages and cultures does not automatically produce understanding. My research looks at what turns contact into learning, in situations I have worked in myself: multilingual classrooms, language-learning systems, tourism encounters and an interdisciplinary space programme.",
    researchChapterLabel: "On this page",
    researchChapterQuestion: "Research map",
    researchChapterProjects: "Projects",
    researchChapterPublications: "Publications",
    researchChapterMethod: "Co-MIX lesson",
    researchMapEyebrow: "Research map",
    researchMapTitle: "One question, four research contexts.",
    researchMapDeck: "The contexts change, but the puzzle stays the same: being in the same place is not yet learning from each other.",
    researchMapOneTitle: "Multilingual classrooms",
    researchMapOneBody: "When a critical incident becomes reflection rather than awkwardness.",
    researchMapOneEvidenceTitle: "weeks of classroom evidence",
    researchMapOneEvidenceBody: "Critical incidents, reflective tasks, and a peer-reviewed article published in 2023.",
    researchMapTwoTitle: "Language-learning systems",
    researchMapTwoBody: "When an unfamiliar word, met inside a familiar story, starts to make sense.",
    researchMapTwoEvidenceTitle: "participants preferred Co-MIX",
    researchMapTwoEvidenceBody: "Code-switching, graded readers, and user evaluation across publications from 2016–18.",
    researchMapThreeTitle: "Tourism encounters",
    researchMapThreeBody: "Which everyday moments turn visitors and residents into real contact.",
    researchMapThreeEvidenceTitle: "surveys and interviews",
    researchMapThreeEvidenceBody: "Five activity-based contact points studied in Kashan, Iran.",
    researchMapFourTitle: "Interdisciplinary programmes",
    researchMapFourBody: "When a mixed team stops coordinating and starts understanding each other.",
    researchMapFourEvidenceTitle: "annual cohorts",
    researchMapFourEvidenceBody: "Facilitation, observation, and a collaborative conference presentation in 2025–26.",
    homeFactsLabel: "Selected results",
    homeFactAwardValue: "2026",
    homeFactAward: "APU teaching award",
    homeFactWorkshopsValue: "30+",
    homeFactWorkshops: "workshops for faculty and graduate students",
    homeFactFeedbackValue: "12 of 13",
    homeFactFeedback: "participants rated my 2024 presentation workshop positively",
    homeFactCourseValue: "4.58/5",
    homeFactCourse: "student rating of my course Understanding Video Games",
    routeAlt: "Map of the route from Kraków in Poland to Sapporo and then Beppu in Japan. Both countries are drawn to the same scale.",
    routeNote: "Poland and Japan at the same scale. The distance between them is shortened.",
    routeKrakow: "Kraków",
    routeKrakowYears: "until 2009",
    routeSapporo: "Sapporo",
    routeSapporoYears: "2009–2025",
    routeBeppu: "Beppu",
    routeBeppuYears: "since 2025",
    routeKrakowBody: "I was already writing about games as Mazzi.",
    routeKrakowLink: "See my writing",
    routeSapporoBody: "My doctoral research was Co-MIX, a language-learning system. For two years I taught at <a href='/case-studies.html#case-nitobe-en'>Nitobe College</a>, where graduate students from all fields learn to solve problems together. Later I led workshops for faculty.",
    routeSapporoLink: "See my Hokkaido research",
    routeSapporoPhd: "Read what my PhD was about",
    routeBeppuBody: "At APU I teach, work with faculty, and study how students learn from people unlike themselves.",
    routeBeppuLink: "Read my APU profile",
    heroKicker: "University educator and researcher in Japan · Writer as Mazzi",
    heroLede:
      "I have lived and worked in Japan since 2009. At Ritsumeikan Asia Pacific University, I teach courses, lead faculty workshops, and work on intercultural and multilingual learning.",
    japanYearsLabel: "years living and working in Japan",
    japanSinceLabel: "since 28 March 2009",
    japanDaysLabel: "days of everyday life in Japan",
    japanDaysNote: "a small chronicle of one long chapter",
    visualTeaching: "Teaching and facilitating across cultures",
    visualPublic: "A recorded conversation about games and Japan",
    visualJapan: "Everyday life in Japan",
    apuBandEyebrow: "My academic home now",
    apuBandTitle: "Intercultural education and faculty development at APU.",
    apuBandBody: "Based in Beppu, I work on intercultural education, faculty development, and public communication at APU.",
    videoEyebrow: "Interviews and recordings",
    videoTitle: "Selected videos and recorded conversations.",
    videoDeck: "Course introductions, interviews, and public conversations about education, Japan, games, and intercultural communication.",
    videoConversationLabel: "Video conversation · 2024",
    videoCourseLabel: "Course portrait · Hokkaido University",
    videoInterviewLabel: "Interview · Polish Sushi · 2021",
    videoWatchLink: "Watch on YouTube",
    artifactEyebrow: "From the archive",
    artifactTitle: "Original posters and programme materials.",
    artifactDeck: "Materials from APU, Hokkaido University, the University of Tokyo, and Ritsumeikan programmes.",
    artifactOneMeta: "Dialogue session · APU · 2025",
    artifactOneTitle: "Starting Over: Leaving, Losing, and Finding Yourself Again",
    artifactTwoMeta: "Workshop series · APU · 2026",
    artifactTwoTitle: "Foundations of Teaching & Learning",
    artifactThreeMeta: "Invited workshops · University of Tokyo · 2019",
    artifactThreeTitle: "Three guest workshops in two days",
    artifactFourMeta: "Programme material · APU / Ritsumeikan · 2025",
    artifactFourTitle: "International Project Management Program",
    artifactOpen: "Open original poster",
    artifactOpenMaterial: "Open original material",
    galleryEyebrow: "Inside the room",
    galleryTitle: "This is what the work feels like when the room comes alive.",
    galleryDeck: "Photographs from classes, workshops, and facilitated sessions.",
    galleryCaptionOne: "Making space for people to think together",
    galleryCaptionTwo: "Teaching in English: making space for questions",
    galleryCaptionThree: "Preparation, technology, and presence",
    galleryCaptionFour: "A classroom made of many perspectives",
    heroPrimary: "See my teaching",
    heroSecondary: "Read case studies",
    identityStrip:
      "For centres for teaching and learning · international programmes · graduate schools · multilingual teaching teams",
    startHereEyebrow: "What I do",
    startHereNavLabel: "Teaching, research, and writing",
    startHereTitle: "Teaching, research, and writing.",
    startHereTeachingTitle: "Teaching and faculty development",
    startHereTeachingBody: "Courses and workshops for multilingual, intercultural classrooms.",
    startHereTeachingLink: "See courses and workshops →",
    startHereResearchTitle: "Research",
    startHereResearchBody: "Studies of intercultural learning, language technology, and university teaching.",
    startHereResearchLink: "See projects and publications →",
    startHereWritingTitle: "Japan and games",
    startHereWritingBody: "Articles, interviews, and books. I have written as Mazzi for almost thirty years.",
    startHereWritingLink: "Read the articles →",
    trajectoryEyebrow: "About me",
    trajectoryTitle: "From Kraków to Beppu, by way of Hokkaido.",
    trajectoryBodyOne: "I came to Japan in 2009 on a MEXT scholarship and completed a PhD in information science at Hokkaido University, specialising in natural language processing.",
    trajectoryBodyTwo: "Today I teach at Ritsumeikan Asia Pacific University and help other teachers plan their classes. I also write about games and Japan as Mazzi for Polish readers.",
    studyOneName: "Pedagogical University of Kraków (now UKEN)",
    studyOneField: "Language and pedagogy",
    studyOneYears: "MA, 2005",
    studyTwoName: "Otaru University of Commerce",
    studyTwoField: "Cognitive psychology",
    studyTwoYears: "MEXT research student, 2009–2011",
    studyThreeName: "Hokkaido University",
    studyThreeField: "Information science",
    studyThreeYears: "PhD, 2016",
    bioEyebrow: "How I work",
    bioTitle: "I work where language, culture, and learning meet.",
    bioBodyOne:
      "I am an Assistant Professor at Ritsumeikan Asia Pacific University (APU) in Japan. My work focuses on intercultural communication, global learning, faculty development, and teaching in multilingual higher education. I design courses and professional-development programmes that help educators and students interpret difference, participate more fully, and turn reflection into practical action.",
    bioBodyTwo:
      "My academic path connects language and pedagogy, Japanese studies, information science, and natural language processing. Before joining APU, I worked and taught at Hokkaido University, developing courses and faculty-development activities around English-medium instruction, intercultural communication, curriculum design, and the changing role of generative AI in higher education.",
    bioBodyThree:
      "Alongside university work, I write as Mazzi about Japan, video games, media culture, and everyday life. That public writing brings cultural interpretation and accessible explanation to a wider audience, connecting my academic interests with journalism, games, and contemporary Japanese culture.",
    academicEyebrow: "What I Do",
    academicTitle: "I help people learn across cultures, media, and institutions.",
    featureOneTitle: "Design Learning",
    featureOneBody:
      "I design classes, activities, and faculty development workshops that move from ideas to usable teaching practice.",
    featureTwoTitle: "Translate Culture",
    featureTwoBody:
      "My research and teaching focus on intercultural communication, meaning-making, and learning across languages and institutions.",
    featureThreeTitle: "Communicate Publicly",
    featureThreeBody:
      "Through writing as Mazzi, I connect Japan, games, media culture, and everyday interpretation for audiences outside the university.",
    caseEyebrow: "Selected Practice",
    caseTitle: "What this work looks like when it reaches a classroom.",
    caseOneTitle: "Pre-FD for future university educators",
    caseOneBody:
      "At APU, graduate students move from subject expertise to a one-page class outline and an activity they can actually facilitate, test with peers, and revise.",
    caseTwoTitle: "Intercultural learning in multilingual classrooms",
    caseTwoBody:
      "A 15-week classroom study used critical incidents and reflection to make empathy, interpretation, and cultural self-awareness visible; the work became a peer-reviewed article in 2023.",
    caseThreeTitle: "Games and media as serious cultural material",
    caseThreeBody:
      "In Understanding Video Games, students wrote real reviews and pitched game concepts. Selected work reached PSX Extreme, and the course received a 4.58/5 student-survey score.",
    caseFourTitle: "Responsible AI for teaching design",
    caseFourBody:
      "From Hokkaido University workshops to a 2024 invited lecture at Kitami Institute of Technology, I frame AI as a tool for design and inquiry that still requires verification and academic judgment.",
    casePageLink: "Read case studies",
    caseChapterLabel: "On this page",
    caseChapterPrefd: "Pre-FD",
    caseChapterIntercultural: "Intercultural communication",
    caseChapterGames: "Understanding Video Games",
    caseChapterSpace: "Space programme",
    caseChapterNitobe: "Nitobe College",
    essayChapterLabel: "In this essay",
    essayChapterTutorial: "The tutorial ends quickly",
    essayChapterJapan: "Japan is not a bonus map",
    essayChapterMagazine: "Magazine and university",
    essayChapterTogether: "Reading worlds together",
    caseStudiesEyebrow: "Case studies",
    caseStudiesTitle: "Five teaching projects and what came of them.",
    caseStudiesDeck: "A case study is a close look at one real project from start to finish. Each one here answers three questions: what was the problem, what did I do, and what came of it?",
    caseStudiesWhere: "For an overview of everything I teach, with formats and materials, see <a href=\"/workshops.html#teaching-portfolio\">Teaching</a>. Come here to see how one project worked in practice.",
    caseStudiesCtaTitle: "Would you like a session like this at your institution?",
    teachingEyebrow: "Teaching Practice",
    teachingTitle: "Selected teaching and facilitation practice.",
    teachingOneTitle: "Intercultural communication in everyday situations",
    teachingOneBody:
      "My intercultural communication classes use reflection, critical incidents, student experience, and diverse voices to help learners move beyond language accuracy toward cultural understanding.",
    teachingTwoTitle: "Video games as cultural systems",
    teachingTwoBody:
      "In courses on video games and society, students analyze games critically, examine their social roles, and practice industry-like tasks such as game journalism and concept pitching.",
    teachingThreeTitle: "Faculty development through design",
    teachingThreeBody:
      "My faculty development work focuses on inclusive teaching, EMI, curriculum design, feedback, and learning environments that make participation more meaningful.",
    workshopEyebrow: "Workshop Offer",
    workshopTitle: "Commissionable sessions for faculty, graduate students, and teaching teams.",
    workshopModelEyebrow: "Design Principle",
    workshopModelTitle: "People should leave with something they can use on Monday.",
    workshopModelBody:
      "I keep the theory concise, then give people time to work on a real class, difficult conversation, or programme decision. Templates, peer feedback, rehearsal, and reflection turn the session into a usable artifact and a next step that fits their institution.",
    workshopOutputOne: "One-page class outlines",
    workshopOutputTwo: "Aligned learning activities",
    workshopOutputThree: "Clear facilitation instructions",
    workshopOutputFour: "Exit-ticket evidence for improvement",
    workshopPageLink: "See workshop formats",
    proofEyebrow: "Verified Experience",
    proofTitle: "Four selected teaching and faculty-development projects.",
    proofOneLabel: "2023 · Hokkaido University",
    proofOneTitle: "Faculty development across four practical problems",
    proofOneBody:
      "Recent sessions covered teaching in English, intercultural communication, syllabus design, and preparing for ChatGPT in the classroom.",
    proofTwoLabel: "2024 recognition · 2023 course evaluation",
    proofTwoTitle: "Excellent Teacher selection for Understanding Video Games",
    proofTwoBody:
      "The course received a 4.58/5 overall student-survey score in Hokkaido University's 2023 Excellent Teacher selection.",
    proofThreeLabel: "2022 · AGH University of Science and Technology",
    proofThreeTitle: "Invited international teaching reflection",
    proofThreeBody:
      "A webinar comparing teaching across Poland, Japan, and Italy, with intercultural context at the centre of the discussion.",
    proofFourLabel: "2025–26 · Ritsumeikan Space Management Program",
    proofFourTitle: "Facilitator for interdisciplinary space-sector education",
    proofFourBody:
      "For two years, I have helped facilitate learning across intercultural communication, leadership, presentation skills, feedback, and international project collaboration for mixed student cohorts.",
    portfolioOneTitle: "Pre-FD for Graduate Students",
    portfolioOneBody:
      "Foundations of university teaching: learning outcomes, class design, active learning, facilitation, peer exchange, and reflection for future educators.",
    portfolioTwoTitle: "Intercultural Learning Design",
    portfolioTwoBody:
      "Workshops and classes that help participants work with cultural difference, dialogue, critical incidents, inclusive participation, and meaning-making.",
    portfolioThreeTitle: "AI, Criticality & Higher Education",
    portfolioThreeBody:
      "Faculty development around generative AI as a teaching, design, synthesis, and reflection partner, with attention to critical thinking and responsibility.",
    portfolioFourTitle: "Teaching Excellence & SoTL",
    portfolioFourBody:
      "Support for educators who want to turn teaching questions into evidence-informed inquiry, stronger feedback, and shareable learning design.",
    samplerEyebrow: "Work Sampler",
    samplerTitle: "What I can build for a university, classroom, or public audience.",
    samplerOneLabel: "Workshop format",
    samplerOneTitle: "From expertise to intentional class design",
    samplerOneBody:
      "I can design short, practical programmes where participants move from a teaching idea to a class outline, then to an activity plan they can actually facilitate.",
    samplerTwoLabel: "Teaching method",
    samplerTwoTitle: "Intercultural communication as reflection",
    samplerTwoBody:
      "I use lived experience, structured dialogue, and reflective tasks to help learners notice assumptions, interpret context, and communicate across difference.",
    samplerThreeLabel: "Media pedagogy",
    samplerThreeTitle: "Games as cultural and social systems",
    samplerThreeBody:
      "I build learning around games as spaces where people practice language, identity, design thinking, interpretation, and public cultural analysis.",
    samplerFourLabel: "Faculty development",
    samplerFourTitle: "AI with responsibility and criticality",
    samplerFourBody:
      "I can help educators use AI for brainstorming, synthesis, prototyping, feedback, and course design without giving up judgment, ethics, or disciplinary purpose.",
    bridgeEyebrow: "Academic and public work",
    bridgeTitle:
      "University teaching and nearly three decades of writing about games.",
    bridgeBodyOne:
      "As Mazzi, I have reported from Japan, interviewed game creators, covered Tokyo Game Show, and written long-form articles for Polish readers.",
    bridgeBodyTwo:
      "At university, I teach and conduct work in intercultural communication, global learning, faculty development, and multilingual higher education.",
    writingPageLink: "Browse the writing portfolio",
    bridgeQuote: "Two longstanding parts of my work: higher education and public writing about Japan, games, and media.",
    editorialEvidenceNagoshi: "Interview · Toshihiro Nagoshi",
    editorialEvidenceValkyrie: "Interview visit · Valkyrie Profile creators",
    identityAcademicTerm: "Academic work",
    identityAcademicDesc: "Assistant Professor, higher education researcher, faculty developer.",
    identityPublicTerm: "Writing",
    identityPublicDesc: "Japan-based writer on games, media, popular culture, and everyday interpretation.",
    identityAxisTerm: "Selected topics",
    identityAxisDesc: "Communication, learning, culture, and meaning across borders.",
    essayEyebrow: "Position Essay",
    essayTitle: "Worlds without instruction manuals.",
    essayBody:
      "An essay about games as cultural systems, everyday life in Japan, public writing, and intercultural education.",
    essayLink: "Read the essay",
    writingPageEyebrow: "Writing Portfolio",
    writingPageTitle: "Writing on Japan, games, and media culture.",
    writingPageDeck:
      "Polish readers know me by my pen name, Mazzi. I’ve been writing about games for nearly thirty years. These days I live in Beppu, where I teach at Ritsumeikan Asia Pacific University. For PSX Extreme, I write about Japan, review Japanese games and interview developers at industry events.",
    writingChapterLabel: "On this page",
    writingChapterMagazine: "The magazine",
    writingChapterGame: "Tokyo Game Show story",
    writingChapterInterviews: "Interviews",
    writingChapterBooks: "Books",
    writingChapterArticles: "Articles",
    writingNote: "Two selected excerpts from each manuscript are included as writing samples. The full articles remain with PSX Extreme.",
    writingCtaEyebrow: "Contact",
    writingCtaTitle: "Would you like an article, an interview or a comment?",
    writingCtaBody:
      "Contact me about interviews, guest lectures, cultural commentary, editorial collaborations, or public-facing academic projects.",
    writingCtaLink: "Discuss a writing project",
    mapEyebrow: "Profile Map",
    mapTitle: "Main areas of work.",
    mapOneTitle: "Academic home",
    mapOneBody:
      "APU, intercultural communication, global learning, EMI, curriculum design, and faculty development.",
    mapTwoTitle: "Public voice",
    mapTwoBody:
      "Writing as Mazzi for PSX Extreme about Japan, games, and media culture.",
    mapThreeTitle: "Research and teaching",
    mapThreeBody:
      "Research on intercultural learning, language, classroom participation, and faculty development.",
    mapFourTitle: "Talks and collaboration",
    mapFourBody:
      "Invited talks, workshops, essays, and collaborative projects.",
    archiveEyebrow: "Credentials & Publications",
    archiveTitle: "Institutional records and public work for readers who want the evidence.",
    archiveAcademic: "Academic",
    archiveInstitutional: "Institutional Writing",
    archivePublic: "Public Communication",
    statementEyebrow: "Profile Statement",
    statementTitle:
      "Assistant Professor at Ritsumeikan Asia Pacific University, working across intercultural communication, global learning, faculty development, and Japanese media culture.",
    statementBody:
      "My work connects higher education research with public communication, drawing on long-term experience as an educator, researcher, and Japan-based writer for Polish gaming media.",
    contactEyebrow: "Contact",
    contactTitle: "Let’s build a workshop, course, or collaboration around a real problem.",
    contactBody:
      "I am especially interested in work with centers for teaching and learning, international programmes, graduate schools, and academic teams developing multilingual or intercultural learning.",
    contactSignature: "For teaching, research, editorial, and public conversations, you can write in English, Polish, or Japanese.",
    contactAddressLabel: "To",
    contactAddressName: "Michal Maciej Mazur",
    contactAddressPlace: "Beppu, Ōita, Japan",
    contactMailboxTagline: "Open to good questions",
    contactStampCaption: "mazur.jp · air mail",
    contactWorkshop: "See teaching formats",
    contactEmail: "Start a conversation",
    contactLinkedIn: "Connect on LinkedIn",
    cvLink: "Academic CV (PDF)",
    inviteLink: "For organisers: bios, photos and formats",
    downloadBrief: "Download workshop brief (PDF)",
    contactPrepareEyebrow: "Before you write",
    fromJapanEveryday: "Everyday Japan",
    fromJapanOnsen: "Beppu · Hot springs",
    fromJapanTgs: "Tokyo Game Show",
    fromJapanTalk: "Talking games and Japan",
    contactProfilesEyebrow: "Useful addresses",
    contactProfilesTitle: "Formal profiles, research records, and public work.",
    contactInstagramEyebrow: "From Japan, Mostly",
    contactInstagramTitle: "The smaller things that do not need a CV heading.",
    contactInstagramBody: "Posts about Japan, games, travel, books, and everyday observations.",
    contactInstagram: "Follow @mazzipl",
    contactInstitution: "APU faculty profile",
    contactInstitutionDetail: "Institutional record and current faculty information.",
    contactResearch: "Researchmap",
    contactResearchDetail: "Publications, projects, and research activity.",
    contactProfessional: "LinkedIn",
    contactProfessionalDetail: "Professional profile and current network.",
    contactPublic: "Torii interview",
    contactPublicDetail: "A long-form conversation about living and working in Japan.",
    serviceEyebrow: "Teaching Portfolio",
    serviceTitle: "Teaching built around real learning problems",
    serviceDeck:
      "I teach credit-bearing courses, lead practical workshops, and give seminars for university communities. Topics include intercultural communication, EMI, course design, assessment, active learning, and responsible use of AI.",
    teachingChapterLabel: "Explore this teaching portfolio",
    teachingChapterOverview: "Overview",
    teachingChapterClasses: "Classes & materials",
    teachingChapterWorkshops: "Workshops & seminars",
    teachingChapterMaterials: "Materials & evidence",
    teachingChapterTryMethod: "Try the method",
    workshopHeroContact: "Enquire about a workshop",
    workshopHeroBrief: "Workshop brief (PDF)",
    workshopStartEmail: "Start a workshop conversation",
    serviceCtaEyebrow: "Collaboration",
    serviceCtaTitle: "Commission a workshop for your institution.",
    serviceCtaBody:
      "I can adapt the topic, examples, timing, and participant outputs to your programme, teaching context, and audience.",
    teachingMaterialsEyebrow: "Teaching materials in practice",
    teachingMaterialsTitle: "Four slides from my courses and workshops.",
    teachingMaterialsDeck:
      "Selected pages from original presentations used in sessions on presentation skills, activity design, feedback, and intercultural communication.",
    teachingMaterialOneTitle: "Giving a presentation a clear story",
    teachingMaterialOneBody:
      "A four-part structure turns presentation advice into a memorable planning tool that participants can use immediately.",
    teachingMaterialTwoTitle: "Designing activities people can actually do",
    teachingMaterialTwoBody:
      "Purpose, task, time, grouping, and product give participants a practical test for whether an activity will be clear and workable.",
    teachingMaterialThreeTitle: "How to practise attentive listening",
    teachingMaterialThreeBody:
      "An intercultural principle becomes language people can practise: attend openly, then paraphrase with cultural sensitivity.",
    teachingMaterialFourTitle: "Deciding when AI is safe to use",
    teachingMaterialFourBody:
      "A decision flow replaces blanket rules with verification, responsibility, and attention to the stakes of the task.",
    essayBack: "Back to homepage",
    essayPageEyebrow: "Position Essay",
    essayPageTitle: "Worlds without instruction manuals",
    essayPageDeck:
      "An essay about games as cultural systems, everyday life in Japan, public writing, and intercultural education.",
    backTop: "Back to top",
    designStudioEyebrow: "Try the method",
    designStudioTitle: "Turn a teaching problem into a small activity.",
    designStudioDeck: "This is a short version of the framework I use in class-design and Pre-FD workshops. Choose a problem, then set the purpose, task, time, grouping, and result.",
    designStudioChallengeTitle: "Choose the pressure point",
    designStudioChallengeDeck: "Start with something recognisable. Good teaching design begins with a situation, not a fashionable technique.",
    designStudioResearchEyebrow: "Research anchor",
    designStudioResearchBody: "The five prompts make the link between an intended outcome, an activity, and visible evidence explicit. That logic draws on constructive alignment and active-learning research; the studio is my practical teaching-design scaffold, not an automatic lesson plan.",
    designStudioBuildTitle: "Make five deliberate choices",
    designStudioBuildDeck: "Each choice is small. Together, they make the activity legible to you and to the people taking part.",
    designStudioOutputEyebrow: "Working activity",
    designStudioOutputNote: "A short rehearsal, peer response, or exit note turns this from an idea into evidence you can use.",
    designStudioCopy: "Copy this activity outline",
    designStudioRemix: "Surprise me",
    interactiveLabEyebrow: "Interactive portfolio",
    interactiveLabTitle: "Try three interactive activities from the portfolio.",
    interactiveLabDeck: "Three short, replayable experiences turn language learning, teaching design, and field reporting into choices you can make yourself.",
    interactiveLabComixMeta: "Language learning · 4–6 min",
    interactiveLabComixTitle: "Co-MIX vocabulary lab",
    interactiveLabComixBody: "Move from noticing a mixed-language clue to recalling and reusing a new word.",
    interactiveLabPlay: "Play the experience →",
    interactiveLabStudioMeta: "Teaching design · 3–5 min",
    interactiveLabStudioTitle: "Teaching Design Studio",
    interactiveLabStudioBody: "Turn a real classroom pressure point into a small, workable activity.",
    interactiveLabBuild: "Build an activity →",
    interactiveLabGameMeta: "Branching story · 5–8 min",
    interactiveLabGameTitle: "Tokyo Game Show: Press Pass",
    interactiveLabGameBody: "Choose a reporting route, manage your energy, gather details, and write a possible opening line.",
    interactiveLabEnter: "Enter the gamebook →",
  },
  pl: {
    navWork: "Praktyka",
    navWorkshops: "Warsztaty",
    navTeaching: "Dydaktyka",
    navCases: "Studia przypadków",
    navWriting: "Teksty",
    navBio: "O mnie",
    footerUpdates: "Co nowego",
    navResearch: "Badania",
    navAchievements: "Dorobek",
    navContact: "Kontakt",
    achievementsEyebrow: "Dorobek",
    achievementsTitle: "Wybrane osiągnięcia i wystąpienia publiczne.",
    achievementsDeck: "Stanowiska akademickie, zaproszone wykłady, projekty dydaktyczne, działania społeczne, wywiady i profile instytucjonalne.",
    achievementsChapterLabel: "Przejdź przez dorobek",
    achievementsChapterAcademic: "Praca na uczelni",
    achievementsChapterInvitations: "Zaproszenia",
    achievementsChapterCommunity: "Działania społeczne",
    achievementsChapterVoice: "Wywiady i nagrania",
    researchEyebrow: "Badania",
    researchPageTitle: "Kiedy spotkanie z odmiennością staje się uczeniem się?",
    researchPageDeck:
      "Samo zetknięcie ludzi różnych języków i kultur nie daje jeszcze porozumienia. Badam, co sprawia, że kontakt zamienia się w uczenie się, w sytuacjach, które znam z własnej pracy: w wielojęzycznych grupach, systemach do nauki języków, spotkaniach w turystyce i interdyscyplinarnym programie kosmicznym.",
    researchChapterLabel: "Na tej stronie",
    researchChapterQuestion: "Mapa badań",
    researchChapterProjects: "Projekty",
    researchChapterPublications: "Publikacje",
    researchChapterMethod: "Lekcja Co-MIX",
    researchMapEyebrow: "Mapa badań",
    researchMapTitle: "Jedno pytanie, cztery konteksty badawcze.",
    researchMapDeck: "Konteksty się zmieniają, ale zagadka pozostaje ta sama: przebywanie w jednym miejscu to jeszcze nie uczenie się od siebie nawzajem.",
    researchMapOneTitle: "Wielojęzyczne klasy",
    researchMapOneBody: "Kiedy trudna sytuacja na zajęciach staje się refleksją, a nie tylko niezręcznością.",
    researchMapOneEvidenceTitle: "tygodni badania na zajęciach",
    researchMapOneEvidenceBody: "Sytuacje krytyczne, zadania refleksyjne i recenzowany artykuł opublikowany w 2023 roku.",
    researchMapTwoTitle: "Systemy wspierające naukę języków",
    researchMapTwoBody: "Kiedy nieznane słowo, spotkane w znajomej historii, staje się zrozumiałe.",
    researchMapTwoEvidenceTitle: "uczestników wybrało Co-MIX",
    researchMapTwoEvidenceBody: "Przełączanie kodów językowych, teksty dostosowane do poziomu i ewaluacja użytkowników w publikacjach z lat 2016–2018.",
    researchMapThreeTitle: "Kontakty w turystyce",
    researchMapThreeBody: "Które codzienne sytuacje sprawiają, że turyści i mieszkańcy naprawdę się spotykają.",
    researchMapThreeEvidenceTitle: "ankiet i wywiadów",
    researchMapThreeEvidenceBody: "Pięć punktów kontaktu opartych na działaniach, zbadanych w Kaszanie w Iranie.",
    researchMapFourTitle: "Programy interdyscyplinarne",
    researchMapFourBody: "Kiedy zróżnicowany zespół przestaje się tylko koordynować i zaczyna się rozumieć.",
    researchMapFourEvidenceTitle: "coroczne edycje",
    researchMapFourEvidenceBody: "Facylitacja, obserwacja i wspólne wystąpienie konferencyjne w latach 2025–26.",
    homeFactsLabel: "Wybrane efekty pracy",
    homeFactAwardValue: "2026",
    homeFactAward: "Nagroda dydaktyczna APU",
    homeFactWorkshopsValue: "30+",
    homeFactWorkshops: "warsztatów dla kadry i doktorantów",
    homeFactFeedbackValue: "12 z 13",
    homeFactFeedback: "uczestników dobrze oceniło mój warsztat o prezentacjach z 2024 roku",
    homeFactCourseValue: "4,58/5",
    homeFactCourse: "ocena studentów dla kursu Understanding Video Games",
    routeAlt: "Mapa trasy z Krakowa do Sapporo, a potem do Beppu. Oba kraje są w tej samej skali.",
    routeNote: "Polska i Japonia w tej samej skali. Odległość między nimi jest skrócona.",
    routeKrakow: "Kraków",
    routeKrakowYears: "do 2009",
    routeSapporo: "Sapporo",
    routeSapporoYears: "2009–2025",
    routeBeppu: "Beppu",
    routeBeppuYears: "od 2025",
    routeKrakowBody: "Już wtedy pisałem o grach jako Mazzi.",
    routeKrakowLink: "Zobacz teksty",
    routeSapporoBody: "W doktoracie zbudowałem i badałem Co-MIX, system do nauki języków. Przez dwa lata uczyłem w <a href='/pl/case-studies.html#case-nitobe-pl'>Nitobe College</a>, gdzie magistranci ze wszystkich kierunków uczą się razem rozwiązywać problemy. Później prowadziłem warsztaty dla kadry.",
    routeSapporoLink: "Zobacz badania z Hokkaido",
    routeSapporoPhd: "Przeczytaj, o czym był mój doktorat",
    routeBeppuBody: "Na APU uczę, wspieram wykładowców i badam, jak studenci uczą się od ludzi innych niż oni sami.",
    routeBeppuLink: "Przeczytaj profil APU",
    heroKicker: "Wykładowca i badacz w Japonii · Autor piszący jako Mazzi",
    heroLede:
      "Mieszkam i pracuję w Japonii od 2009 roku. Na Ritsumeikan Asia Pacific University prowadzę zajęcia i warsztaty dla kadry oraz pracuję nad uczeniem międzykulturowym i wielojęzycznym.",
    japanYearsLabel: "lat życia i pracy w Japonii",
    japanSinceLabel: "od 28 marca 2009 roku",
    japanDaysLabel: "dni zwyczajnego życia w Japonii",
    japanDaysNote: "mała kronika długiego rozdziału",
    visualTeaching: "Nauczanie i facylitacja międzykulturowa",
    visualPublic: "Nagranie rozmowy o grach i Japonii",
    visualJapan: "Codzienne życie w Japonii",
    apuBandEyebrow: "Mój obecny dom akademicki",
    apuBandTitle: "Edukacja międzykulturowa i rozwój dydaktyczny kadry na APU.",
    apuBandBody: "Mieszkam w Beppu i pracuję na APU nad edukacją międzykulturową, rozwojem dydaktycznym kadry i komunikacją publiczną.",
    videoEyebrow: "Wywiady i nagrania",
    videoTitle: "Wybrane nagrania i rozmowy.",
    videoDeck: "Prezentacje kursów, wywiady oraz rozmowy o edukacji, Japonii, grach i komunikacji międzykulturowej.",
    videoConversationLabel: "Rozmowa wideo · 2024",
    videoCourseLabel: "Portret kursu · Hokkaido University",
    videoInterviewLabel: "Wywiad · Polish Sushi · 2021",
    videoWatchLink: "Obejrzyj na YouTube",
    artifactEyebrow: "Z archiwum",
    artifactTitle: "Oryginalne plakaty i materiały programowe.",
    artifactDeck: "Materiały z APU, Hokkaido University, University of Tokyo i programów Ritsumeikan.",
    artifactOneMeta: "Spotkanie dialogowe · APU · 2025",
    artifactOneTitle: "Starting Over: Leaving, Losing, and Finding Yourself Again",
    artifactTwoMeta: "Cykl warsztatów · APU · 2026",
    artifactTwoTitle: "Podstawy nauczania i uczenia się",
    artifactThreeMeta: "Zaproszone warsztaty · University of Tokyo · 2019",
    artifactThreeTitle: "Trzy warsztaty gościnne w ciągu dwóch dni",
    artifactFourMeta: "Materiał programu · APU / Ritsumeikan · 2025",
    artifactFourTitle: "International Project Management Program",
    artifactOpen: "Otwórz oryginalny plakat",
    artifactOpenMaterial: "Otwórz oryginalny materiał",
    galleryEyebrow: "Od środka sali",
    galleryTitle: "Tak wygląda ta praca, kiedy sala naprawdę zaczyna żyć.",
    galleryDeck: "Fotografie z zajęć, warsztatów i facylitowanych spotkań.",
    galleryCaptionOne: "Przestrzeń, w której można myśleć razem",
    galleryCaptionTwo: "Nauczanie po angielsku: miejsce na pytania",
    galleryCaptionThree: "Przygotowanie, technologia i obecność",
    galleryCaptionFour: "Sala zbudowana z wielu perspektyw",
    heroPrimary: "Zobacz, jak uczę",
    heroSecondary: "Zobacz studia przypadków",
    identityStrip:
      "Dla centrów dydaktyki · programów międzynarodowych · szkół doktorskich · wielojęzycznych zespołów dydaktycznych",
    startHereEyebrow: "Czym się zajmuję",
    startHereNavLabel: "Dydaktyka, badania i teksty",
    startHereTitle: "Uczę, prowadzę badania i piszę.",
    startHereTeachingTitle: "Dydaktyka i szkolenia dla kadry",
    startHereTeachingBody: "Kursy i warsztaty dla grup wielojęzycznych i międzykulturowych.",
    startHereTeachingLink: "Zobacz kursy i warsztaty →",
    startHereResearchTitle: "Badania",
    startHereResearchBody: "Uczenie się między kulturami, technologie językowe i dydaktyka akademicka.",
    startHereResearchLink: "Zobacz projekty i publikacje →",
    startHereWritingTitle: "Japonia i gry",
    startHereWritingBody: "Artykuły, wywiady i książki. Jako Mazzi piszę od prawie trzydziestu lat.",
    startHereWritingLink: "Przejdź do tekstów →",
    trajectoryEyebrow: "O mnie",
    trajectoryTitle: "Z Krakowa do Beppu przez Hokkaido.",
    trajectoryBodyOne: "Do Japonii przyjechałem w 2009 roku na stypendium MEXT. Na Hokkaido University obroniłem doktorat z informatyki, ze specjalizacją w przetwarzaniu języka naturalnego.",
    trajectoryBodyTwo: "Dziś uczę na Ritsumeikan Asia Pacific University i pomagam innym wykładowcom planować zajęcia. Jako Mazzi piszę też dla polskich czytelników o grach i Japonii.",
    studyOneName: "Akademia Pedagogiczna w Krakowie (dziś UKEN)",
    studyOneField: "Język i pedagogika",
    studyOneYears: "Magisterium, 2005",
    studyTwoName: "Otaru University of Commerce",
    studyTwoField: "Psychologia poznawcza",
    studyTwoYears: "Stypendysta MEXT, 2009–2011",
    studyThreeName: "Hokkaido University",
    studyThreeField: "Informatyka",
    studyThreeYears: "Doktorat, 2016",
    bioEyebrow: "Jak pracuję",
    bioTitle: "Pracuję na styku języka, kultury i uczenia się.",
    bioBodyOne:
      "Jestem adiunktem na Ritsumeikan Asia Pacific University w Japonii. Zajmuję się komunikacją międzykulturową, edukacją globalną, rozwojem dydaktycznym kadry oraz nauczaniem w wielojęzycznym szkolnictwie wyższym. Projektuję kursy i programy rozwoju dydaktycznego, które pomagają edukatorom i studentom odczytywać różnice, pełniej uczestniczyć w uczeniu się oraz przekładać refleksję na działanie.",
    bioBodyTwo:
      "Moja droga akademicka łączy język i pedagogikę, japonistykę, informatykę oraz przetwarzanie języka naturalnego. Przed rozpoczęciem pracy na APU pracowałem i prowadziłem zajęcia na Hokkaido University, rozwijając kursy oraz działania wspierające dydaktykę kadry: nauczanie po angielsku, komunikację międzykulturową, projektowanie programów i krytyczne wykorzystanie generatywnej AI w szkolnictwie wyższym.",
    bioBodyThree:
      "Równolegle z pracą uniwersytecką piszę jako Mazzi o Japonii, grach wideo, kulturze mediów i codziennym życiu. W tej publicystyce ujmuję interpretacje kulturowe i złożone konteksty w przystępny sposób, łącząc zainteresowania akademickie z dziennikarstwem, grami i współczesną kulturą Japonii.",
    academicEyebrow: "Co robię",
    academicTitle: "Pomagam ludziom uczyć się mimo różnic kulturowych, medialnych i instytucjonalnych.",
    featureOneTitle: "Projektuję proces uczenia się",
    featureOneBody:
      "Projektuję zajęcia, zadania i warsztaty dla kadry, które przekładają idee na użyteczną praktykę dydaktyczną.",
    featureTwoTitle: "Tłumaczę kulturę",
    featureTwoBody:
      "Moje badania i nauczanie dotyczą komunikacji międzykulturowej, tworzenia znaczeń oraz uczenia się mimo różnic językowych i instytucjonalnych.",
    featureThreeTitle: "Komunikuję publicznie",
    featureThreeBody:
      "Pisząc jako Mazzi, łączę Japonię, gry, kulturę mediów i codzienną interpretację dla odbiorców spoza uniwersytetu.",
    caseEyebrow: "Wybrana praktyka",
    caseTitle: "Jak ta praca wygląda, kiedy trafia do rzeczywistej sali zajęciowej.",
    caseOneTitle: "Pre-FD dla przyszłych edukatorów akademickich",
    caseOneBody:
      "Na APU doktoranci przechodzą od wiedzy eksperckiej do jednostronicowego szkicu zajęć i aktywności, którą mogą naprawdę poprowadzić, sprawdzić z grupą i poprawić.",
    caseTwoTitle: "Uczenie międzykulturowe w wielojęzycznych klasach",
    caseTwoBody:
      "Piętnastotygodniowe badanie klasowe wykorzystało sytuacje krytyczne i refleksję, aby uwidocznić empatię, interpretację i samoświadomość kulturową; w 2023 roku praca ukazała się jako recenzowany artykuł.",
    caseThreeTitle: "Gry i media jako poważny materiał kulturowy",
    caseThreeBody:
      "Na kursie Understanding Video Games studenci pisali recenzje przeznaczone do publikacji i prezentowali koncepcje gier. Wybrane prace trafiły do PSX Extreme, a kurs otrzymał średnią ocenę 4,58/5.",
    caseFourTitle: "Odpowiedzialna AI w projektowaniu dydaktyki",
    caseFourBody:
      "Od warsztatów na Hokkaido University po zaproszony wykład w Kitami Institute of Technology w 2024 roku pokazuję AI jako narzędzie projektowania i dociekania, które nadal wymaga weryfikacji i akademickiego osądu.",
    casePageLink: "Przeczytaj studia przypadków",
    caseChapterLabel: "Na tej stronie",
    caseChapterPrefd: "Pre-FD",
    caseChapterIntercultural: "Komunikacja międzykulturowa",
    caseChapterGames: "Understanding Video Games",
    caseChapterSpace: "Program kosmiczny",
    caseChapterNitobe: "Nitobe College",
    essayChapterLabel: "W tym eseju",
    essayChapterTutorial: "Tutorial szybko się kończy",
    essayChapterJapan: "Japonia nie jest mapą bonusową",
    essayChapterMagazine: "Magazyn i uniwersytet",
    essayChapterTogether: "Czytanie światów razem",
    caseStudiesEyebrow: "Studia przypadków",
    caseStudiesTitle: "Pięć projektów dydaktycznych i ich efekty.",
    caseStudiesDeck: "Studium przypadku to dokładny opis jednego prawdziwego projektu, od początku do końca. Każde odpowiada tu na trzy pytania: jaki był problem, co zrobiłem i co z tego wyszło?",
    caseStudiesWhere: "Przegląd wszystkiego, czego uczę, razem z formatami i materiałami, znajdziesz w dziale <a href=\"/pl/workshops.html#teaching-portfolio\">Dydaktyka</a>. Tutaj zobaczysz, jak pojedynczy projekt wyglądał w praktyce.",
    caseStudiesCtaTitle: "Chcesz podobne zajęcia u siebie?",
    teachingEyebrow: "Praktyka dydaktyczna",
    teachingTitle: "Wybrane przykłady dydaktyki i facylitacji.",
    teachingOneTitle: "Komunikacja międzykulturowa w codziennych sytuacjach",
    teachingOneBody:
      "Na zajęciach z komunikacji międzykulturowej wykorzystuję refleksję, sytuacje krytyczne, doświadczenia studentów i różnorodne głosy, aby pomóc uczącym się wyjść poza samą poprawność językową ku rozumieniu kultury.",
    teachingTwoTitle: "Gry wideo jako systemy kulturowe",
    teachingTwoBody:
      "Na zajęciach o grach wideo i społeczeństwie studenci analizują gry krytycznie, badają ich role społeczne i wykonują zadania zbliżone do pracy branżowej: piszą o grach i prezentują własne koncepcje.",
    teachingThreeTitle: "Rozwój dydaktyczny kadry przez projektowanie",
    teachingThreeBody:
      "W pracy nad rozwojem dydaktycznym kadry koncentruję się na nauczaniu inkluzywnym, EMI, projektowaniu programów, informacji zwrotnej i środowiskach uczenia się, które nadają uczestnictwu sens.",
    workshopEyebrow: "Oferta warsztatów",
    workshopTitle: "Warsztaty dla kadry, doktorantów i zespołów dydaktycznych, które można dopasować do potrzeb instytucji.",
    workshopModelEyebrow: "Zasada projektowa",
    workshopModelTitle: "Uczestnicy powinni wyjść z czymś, czego użyją już w poniedziałek.",
    workshopModelBody:
      "Teorię podaję zwięźle, a większość czasu przeznaczam na pracę nad realnymi zajęciami, trudną rozmową albo decyzją programową. Szablony, informacja zwrotna, próba i refleksja prowadzą do użytecznego materiału oraz następnego kroku dopasowanego do instytucji.",
    workshopOutputOne: "Jednostronicowe szkice zajęć",
    workshopOutputTwo: "Spójne aktywności dydaktyczne",
    workshopOutputThree: "Jasne instrukcje facylitacji",
    workshopOutputFour: "Krótkie podsumowania końcowe, które pomagają ulepszać projekt",
    workshopPageLink: "Zobacz formaty warsztatów",
    proofEyebrow: "Udokumentowane doświadczenie",
    proofTitle: "Cztery wybrane projekty dydaktyczne i rozwojowe.",
    proofOneLabel: "2023 · Hokkaido University",
    proofOneTitle: "Rozwój dydaktyczny kadry wokół czterech praktycznych problemów",
    proofOneBody:
      "Sesje dotyczyły nauczania po angielsku, komunikacji międzykulturowej, projektowania sylabusa i przygotowania do korzystania z ChatGPT na zajęciach.",
    proofTwoLabel: "Wyróżnienie 2024 · Ewaluacja kursu 2023",
    proofTwoTitle: "Wyróżnienie Excellent Teacher za Understanding Video Games",
    proofTwoBody:
      "Kurs otrzymał średnią ocenę 4,58/5 w ankiecie studenckiej wykorzystanej w procesie przyznawania wyróżnienia Excellent Teacher na Hokkaido University w 2023 roku.",
    proofThreeLabel: "2022 · AGH University of Science and Technology",
    proofThreeTitle: "Zaproszona refleksja o nauczaniu międzynarodowym",
    proofThreeBody:
      "Webinar porównujący nauczanie w Polsce, Japonii i we Włoszech, z komunikacją międzykulturową w centrum rozmowy.",
    proofFourLabel: "2025–26 · Ritsumeikan Space Management Program",
    proofFourTitle: "Facylitator interdyscyplinarnej edukacji dla sektora kosmicznego",
    proofFourBody:
      "Od dwóch lat współprowadzę proces uczenia obejmujący komunikację międzykulturową, przywództwo, umiejętności prezentacyjne, informację zwrotną i międzynarodową współpracę projektową w mieszanych grupach studentów.",
    portfolioOneTitle: "Pre-FD dla doktorantów",
    portfolioOneBody:
      "Podstawy nauczania akademickiego: efekty uczenia się, projektowanie zajęć, aktywne uczenie się, facylitacja, wymiana doświadczeń i refleksja dla przyszłych edukatorów.",
    portfolioTwoTitle: "Projektowanie uczenia międzykulturowego",
    portfolioTwoBody:
      "Warsztaty i zajęcia pomagające pracować z różnicą kulturową, dialogiem, sytuacjami krytycznymi, inkluzywnym uczestnictwem i budowaniem znaczenia.",
    portfolioThreeTitle: "AI, krytyczność i szkolnictwo wyższe",
    portfolioThreeBody:
      "Rozwój dydaktyczny kadry wokół generatywnej AI jako partnera w nauczaniu, projektowaniu, syntezie i refleksji — z naciskiem na krytyczne myślenie i odpowiedzialność.",
    portfolioFourTitle: "Doskonalenie dydaktyki i SoTL",
    portfolioFourBody:
      "Wsparcie dla edukatorów, którzy chcą przełożyć pytania dydaktyczne na pracę opartą na danych, lepszą informację zwrotną i projekty uczenia się, którymi można się dzielić.",
    samplerEyebrow: "Przegląd możliwości",
    samplerTitle: "Co mogę przygotować dla uniwersytetu, klasy albo szerszej publiczności.",
    samplerOneLabel: "Format warsztatu",
    samplerOneTitle: "Od ekspertyzy do świadomego projektu zajęć",
    samplerOneBody:
      "Mogę projektować krótkie, praktyczne programy, w których uczestnicy przechodzą od pomysłu na zajęcia do szkicu lekcji, a potem do aktywności, którą naprawdę potrafią poprowadzić.",
    samplerTwoLabel: "Metoda dydaktyczna",
    samplerTwoTitle: "Komunikacja międzykulturowa jako refleksja",
    samplerTwoBody:
      "Wykorzystuję osobiste doświadczenia, uporządkowany dialog i zadania refleksyjne, aby pomagać osobom uczącym się zauważać założenia, odczytywać kontekst i komunikować się mimo różnic.",
    samplerThreeLabel: "Pedagogika mediów",
    samplerThreeTitle: "Gry jako systemy kulturowe i społeczne",
    samplerThreeBody:
      "Projektuję proces uczenia się oparty na grach jako przestrzeniach, w których ludzie ćwiczą język, pracują z tożsamością, rozwijają myślenie projektowe, interpretują i publicznie analizują kulturę.",
    samplerFourLabel: "Rozwój dydaktyczny kadry",
    samplerFourTitle: "AI z odpowiedzialnością i krytycznością",
    samplerFourBody:
      "Mogę pomagać edukatorom używać AI do burzy mózgów, syntezy, prototypowania, informacji zwrotnej i projektowania kursów — bez rezygnacji z osądu, etyki i celu danej dyscypliny.",
    bridgeEyebrow: "Praca akademicka i publicystyczna",
    bridgeTitle:
      "Praca uniwersytecka i blisko trzy dekady pisania o grach.",
    bridgeBodyOne:
      "Jako Mazzi relacjonowałem wydarzenia z Japonii, przeprowadzałem wywiady z twórcami gier, opisywałem Tokyo Game Show i pisałem dłuższe teksty dla polskich czytelników.",
    bridgeBodyTwo:
      "Na uniwersytecie zajmuję się komunikacją międzykulturową, edukacją globalną, rozwojem dydaktycznym kadry i wielojęzycznym szkolnictwem wyższym.",
    writingPageLink: "Zobacz portfolio pisarskie",
    bridgeQuote: "Dwie długoletnie części mojej pracy: szkolnictwo wyższe oraz publicystyka o Japonii, grach i mediach.",
    editorialEvidenceNagoshi: "Wywiad · Toshihiro Nagoshi",
    editorialEvidenceValkyrie: "Wywiad · twórcy Valkyrie Profile",
    identityAcademicTerm: "Praca na uczelni",
    identityAcademicDesc: "Adiunkt, badacz szkolnictwa wyższego, projektant rozwoju dydaktycznego kadry.",
    identityPublicTerm: "Pisanie",
    identityPublicDesc: "Autor piszący z Japonii o grach, mediach, popkulturze i codziennej interpretacji kultury.",
    identityAxisTerm: "Wybrane tematy",
    identityAxisDesc: "Komunikacja, uczenie się, kultura i tworzenie znaczeń mimo różnic.",
    essayEyebrow: "Esej programowy",
    essayTitle: "Światy bez instrukcji obsługi",
    essayBody:
      "Na Tokyo Game Show zatrzymałem się przy grze Space Smoking, w której cała sztuka polega na tym, żeby nie zgasł papieros. Parę dni później jej twórca napisał do mnie po japońsku i po polsku.",
    essayLink: "Przeczytaj esej",
    writingPageEyebrow: "Dziennikarstwo",
    writingPageTitle: "Teksty o Japonii, grach i kulturze mediów.",
    writingPageDeck:
      "Czytelnicy polskiej prasy o grach znają mnie jako Mazziego. O grach piszę od blisko trzech dekad. Dziś mieszkam w Beppu, gdzie wykładam na Ritsumeikan Asia Pacific University. Dla „PSX Extreme” piszę o Japonii, recenzuję japońskie gry wideo i odwiedzam imprezy branżowe, gdzie rozmawiam z twórcami gier.",
    writingChapterLabel: "Na tej stronie",
    writingChapterMagazine: "Magazyn",
    writingChapterGame: "Gra: Tokyo Game Show",
    writingChapterInterviews: "Wywiady",
    writingChapterBooks: "Książki",
    writingChapterArticles: "Artykuły",
    writingCtaEyebrow: "Kontakt",
    writingCtaTitle: "Potrzebujesz tekstu, wywiadu albo komentarza?",
    writingCtaBody:
      "Zapraszam do kontaktu w sprawie wywiadów, wykładów gościnnych, komentarzy kulturowych, współpracy redakcyjnej i projektów akademickich dla szerszej publiczności.",
    writingCtaLink: "Porozmawiajmy o projekcie pisarskim",
    mapEyebrow: "Mapa profilu",
    mapTitle: "Główne obszary pracy.",
    mapOneTitle: "Dom akademicki",
    mapOneBody:
      "APU, komunikacja międzykulturowa, edukacja globalna, EMI, projektowanie programów i rozwój dydaktyczny kadry.",
    mapTwoTitle: "Głos publiczny",
    mapTwoBody:
      "Teksty o Japonii, grach i kulturze mediów publikowane jako Mazzi w PSX Extreme.",
    mapThreeTitle: "Badania i dydaktyka",
    mapThreeBody:
      "Badania nad uczeniem międzykulturowym, językiem, uczestnictwem w zajęciach i rozwojem dydaktycznym kadry.",
    mapFourTitle: "Wystąpienia i współpraca",
    mapFourBody:
      "Zaproszone wystąpienia, warsztaty, eseje i projekty realizowane wspólnie z partnerami.",
    archiveEyebrow: "Dorobek i publikacje",
    archiveTitle: "Profile instytucjonalne i działalność publiczna dla osób, które chcą zobaczyć dowody.",
    archiveAcademic: "Akademia",
    archiveInstitutional: "Teksty instytucjonalne",
    archivePublic: "Komunikacja publiczna",
    statementEyebrow: "Krótko o profilu",
    statementTitle:
      "Adiunkt na Ritsumeikan Asia Pacific University, pracujący na styku komunikacji międzykulturowej, edukacji globalnej, rozwoju dydaktycznego kadry i japońskiej kultury medialnej.",
    statementBody:
      "Moja praca łączy badania nad szkolnictwem wyższym z komunikacją publiczną, korzystając z doświadczenia edukatora, badacza i autora piszącego z Japonii dla polskich mediów growych.",
    contactEyebrow: "Kontakt",
    contactTitle: "Zbudujmy warsztat, kurs albo współpracę wokół prawdziwego problemu.",
    contactBody:
      "Szczególnie interesuje mnie współpraca z centrami dydaktyki akademickiej, programami międzynarodowymi, szkołami doktorskimi oraz zespołami rozwijającymi wielojęzyczne i międzykulturowe środowiska uczenia się.",
    contactSignature: "W sprawach dydaktyki, badań, pracy redakcyjnej i rozmów publicznych możesz napisać po angielsku, polsku lub japońsku.",
    contactAddressLabel: "Do",
    contactAddressName: "Michal Maciej Mazur",
    contactAddressPlace: "Beppu, prefektura Ōita, Japonia",
    contactMailboxTagline: "Dobre pytania są mile widziane",
    contactStampCaption: "mazur.jp · poczta lotnicza",
    contactWorkshop: "Zobacz formaty dydaktyczne",
    contactEmail: "Zacznijmy rozmowę",
    contactLinkedIn: "Połącz się przez LinkedIn",
    cvLink: "CV naukowe (PDF, EN)",
    inviteLink: "Dla organizatorów: biogramy, zdjęcia i formaty",
    downloadBrief: "Pobierz opis warsztatów (PDF, EN)",
    contactPrepareEyebrow: "Zanim napiszesz",
    fromJapanEveryday: "Japońska codzienność",
    fromJapanOnsen: "Beppu · Gorące źródła",
    fromJapanTgs: "Tokyo Game Show",
    fromJapanTalk: "Rozmowy o grach i Japonii",
    contactProfilesEyebrow: "Przydatne adresy",
    contactProfilesTitle: "Profile formalne, dorobek badawczy i praca publiczna.",
    contactInstagramEyebrow: "Głównie z Japonii",
    contactInstagramTitle: "Mniejsze rzeczy, które nie potrzebują osobnego miejsca w CV.",
    contactInstagramBody: "Wpisy o Japonii, grach, podróżach, książkach i codziennych obserwacjach.",
    contactInstagram: "Obserwuj @mazzipl",
    contactInstitution: "Profil pracownika APU",
    contactInstitutionDetail: "Rekord instytucjonalny i aktualne informacje o pracy na uczelni.",
    contactResearch: "Researchmap",
    contactResearchDetail: "Publikacje, projekty i aktywność badawcza.",
    contactProfessional: "LinkedIn",
    contactProfessionalDetail: "Profil zawodowy i bieżąca sieć kontaktów.",
    contactPublic: "Wywiad dla Torii",
    contactPublicDetail: "Długa rozmowa o życiu i pracy w Japonii.",
    serviceEyebrow: "Portfolio dydaktyczne",
    serviceTitle: "Dydaktyka oparta na prawdziwych problemach uczenia się",
    serviceDeck:
      "Prowadzę kursy akademickie, praktyczne warsztaty i seminaria dla społeczności uniwersyteckich. Tematy obejmują komunikację międzykulturową, EMI, projektowanie kursów, ocenianie, aktywne uczenie się i odpowiedzialne korzystanie z AI.",
    teachingChapterLabel: "Przeglądaj portfolio dydaktyczne",
    teachingChapterOverview: "Przegląd",
    teachingChapterClasses: "Kursy i materiały",
    teachingChapterWorkshops: "Warsztaty i seminaria",
    teachingChapterMaterials: "Materiały i dowody",
    teachingChapterTryMethod: "Wypróbuj metodę",
    workshopHeroContact: "Zapytaj o warsztat",
    workshopHeroBrief: "Opis warsztatów (PDF, EN)",
    workshopStartEmail: "Zapytaj o warsztat",
    serviceCtaEyebrow: "Współpraca",
    serviceCtaTitle: "Zamów warsztat dla swojej instytucji.",
    serviceCtaBody:
      "Mogę dopasować temat, przykłady, czas i rezultaty uczestników do programu, kontekstu dydaktycznego oraz odbiorców.",
    teachingMaterialsEyebrow: "Materiały dydaktyczne w praktyce",
    teachingMaterialsTitle: "Cztery slajdy z moich kursów i warsztatów.",
    teachingMaterialsDeck:
      "Wybrane strony z oryginalnych prezentacji wykorzystywanych podczas sesji o wystąpieniach, projektowaniu aktywności, informacji zwrotnej i komunikacji międzykulturowej.",
    teachingMaterialOneTitle: "Nadać prezentacji wyraźną historię",
    teachingMaterialOneBody:
      "Czteroczęściowa struktura zamienia wskazówki dotyczące prezentacji w zapamiętywalne narzędzie planowania, z którego uczestnicy mogą od razu skorzystać.",
    teachingMaterialTwoTitle: "Projektowanie aktywności, które da się naprawdę poprowadzić",
    teachingMaterialTwoBody:
      "Cel, zadanie, czas, sposób pracy i rezultat pozwalają uczestnikom sprawdzić, czy aktywność będzie jasna i wykonalna.",
    teachingMaterialThreeTitle: "Jak ćwiczyć uważne słuchanie",
    teachingMaterialThreeBody:
      "Zasada międzykulturowa staje się językiem, który można ćwiczyć: słuchaj otwarcie, a potem parafrazuj z wrażliwością kulturową.",
    teachingMaterialFourTitle: "Jak zdecydować, kiedy można bezpiecznie użyć AI",
    teachingMaterialFourBody:
      "Schemat decyzji zastępuje ogólne zakazy weryfikacją, odpowiedzialnością i uwagą na stawkę danego zadania.",
    essayBack: "Wróć na stronę główną",
    essayPageEyebrow: "Esej programowy",
    essayPageTitle: "Światy bez instrukcji obsługi",
    essayPageDeck:
      "Tutorial w grze szybko się kończy. Potem trzeba samemu rozgryźć, na jakich zasadach działa świat. Piszę o tym, co ten odruch ma wspólnego z życiem w Japonii, pracą nad tekstem i prowadzeniem zajęć w międzynarodowej grupie.",
    backTop: "Do góry",
    designStudioEyebrow: "Wypróbuj metodę",
    designStudioTitle: "Zamień problem dydaktyczny w małą aktywność.",
    designStudioDeck: "To skrócona wersja modelu, którego używam na warsztatach projektowania zajęć i Pre-FD. Wybierz problem, a potem ustal cel, zadanie, czas, sposób pracy i rezultat.",
    designStudioChallengeTitle: "Wybierz problem",
    designStudioChallengeDeck: "Zacznij od sytuacji, którą da się rozpoznać. Dobre projektowanie dydaktyczne zaczyna się od problemu, nie od modnej techniki.",
    designStudioResearchEyebrow: "Oparcie w badaniach",
    designStudioResearchBody: "Pięć pytań pomaga jasno połączyć zamierzony efekt uczenia się, zadanie i widoczny dowód. Ta logika czerpie z konstruktywnego dopasowania i badań nad aktywnym uczeniem się; studio jest praktycznym narzędziem wspierającym projektowanie, a nie automatycznym planem zajęć.",
    designStudioBuildTitle: "Podejmij pięć świadomych decyzji",
    designStudioBuildDeck: "Każda decyzja jest niewielka. Razem sprawiają, że aktywność jest czytelna dla Ciebie i dla osób, które w niej uczestniczą.",
    designStudioOutputEyebrow: "Szkic aktywności",
    designStudioOutputNote: "Krótka próba, informacja zwrotna od innych albo bilet wyjścia pozwalają przekształcić pomysł w materiał, który można dalej doskonalić.",
    designStudioCopy: "Skopiuj konspekt aktywności",
    designStudioRemix: "Zaskocz mnie",
    interactiveLabEyebrow: "Interaktywne portfolio",
    interactiveLabTitle: "Wypróbuj trzy interaktywne aktywności z portfolio.",
    interactiveLabDeck: "Trzy krótkie doświadczenia, do których można wracać, zamieniają naukę języka, projektowanie zajęć i reportaż w decyzje podejmowane samodzielnie.",
    interactiveLabComixMeta: "Nauka języka · 4–6 min",
    interactiveLabComixTitle: "Laboratorium słownictwa Co-MIX",
    interactiveLabComixBody: "Przejdź od rozpoznania wielojęzycznej wskazówki do przywołania z pamięci i ponownego użycia nowego słowa.",
    interactiveLabPlay: "Rozpocznij ćwiczenie →",
    interactiveLabStudioMeta: "Projektowanie zajęć · 3–5 min",
    interactiveLabStudioTitle: "Studio projektowania zajęć",
    interactiveLabStudioBody: "Zamień rzeczywisty problem z sali zajęciowej w niewielką aktywność, którą da się przeprowadzić.",
    interactiveLabBuild: "Zbuduj aktywność →",
    interactiveLabGameMeta: "Opowieść z wyborami · 5–8 min",
    interactiveLabGameTitle: "Tokyo Game Show: Press Pass",
    interactiveLabGameBody: "Wybierz trasę reportażową, zarządzaj energią, zbieraj szczegóły i stwórz możliwy lead.",
    interactiveLabEnter: "Rozpocznij grę paragrafową →",
  },
};

translations.ja = {
  ...translations.en,
  achievementsEyebrow: "活動記録と登壇",
  achievementsTitle: "主な実績とパブリックな活動。",
  achievementsDeck: "大学での職歴、招待講演、教育プロジェクト、地域活動、インタビュー、所属機関による紹介を掲載しています。",
  achievementsChapterLabel: "活動記録を見る",
  achievementsChapterAcademic: "学術活動",
  achievementsChapterInvitations: "招待・研修",
  achievementsChapterCommunity: "地域活動",
  achievementsChapterVoice: "インタビュー",
  researchEyebrow: "研究",
  researchPageTitle: "違いとの出会いは、いつ学びになるのか。",
  researchPageDeck: "異なる言語や文化を持つ人が同じ場にいるだけで、理解が生まれるわけではありません。多言語の教室、語学学習システム、観光の場での出会い、学際的な宇宙プログラムなど、自分が関わってきた場を手がかりに、接触を学びへと変えるものは何かを研究しています。",
  researchChapterLabel: "このページの目次",
  researchChapterQuestion: "研究の地図",
  researchChapterProjects: "プロジェクト",
  researchChapterPublications: "論文",
  researchChapterMethod: "Co-MIXレッスン",
  researchMapEyebrow: "研究の地図",
  researchMapTitle: "一つの問い、四つの研究コンテクスト。",
  researchMapDeck: "場は変わっても、問いは同じです。同じ場所にいることは、まだ互いから学ぶことではありません。",
  researchMapOneTitle: "多言語の教室",
  researchMapOneBody: "クリティカル・インシデントが、気まずさではなく振り返りになるのはいつか。",
  researchMapOneEvidenceTitle: "週間の授業研究",
  researchMapOneEvidenceBody: "クリティカル・インシデント、振り返り課題、2023年の査読論文。",
  researchMapTwoTitle: "語学学習システム",
  researchMapTwoBody: "なじみのある物語の中で出会った知らない語が、理解できる語になるのはいつか。",
  researchMapTwoEvidenceTitle: "名がCo-MIXを選好",
  researchMapTwoEvidenceBody: "コードスイッチング、段階別リーダー、2016〜18年のユーザー評価研究。",
  researchMapThreeTitle: "観光における出会い",
  researchMapThreeBody: "どんな日常の場面が、旅行者と住民の本当の接触を生むのか。",
  researchMapThreeEvidenceTitle: "件の質問紙とインタビュー",
  researchMapThreeEvidenceBody: "イラン・カーシャーンで、活動に基づく五つの接触地点を調査しました。",
  researchMapFourTitle: "学際的プログラム",
  researchMapFourBody: "多様なチームが、調整するだけでなく互いを理解し始めるのはいつか。",
  researchMapFourEvidenceTitle: "年間の実施",
  researchMapFourEvidenceBody: "2025〜26年のファシリテーション、観察、共同学会発表。",
  videoEyebrow: "インタビューと収録",
  videoTitle: "主な動画と収録インタビュー。",
  videoDeck: "教育、日本、ゲーム、異文化コミュニケーションに関する授業紹介、インタビュー、公開対話です。",
  videoConversationLabel: "動画対談・2024年",
  videoCourseLabel: "授業紹介・北海道大学",
  videoInterviewLabel: "インタビュー・Polish Sushi・2021年",
  videoWatchLink: "YouTubeで見る",
  artifactEyebrow: "アーカイブから",
  artifactTitle: "オリジナルのポスターとプログラム資料。",
  artifactDeck: "APU、北海道大学、東京大学、立命館のプログラムで使用した資料です。",
  artifactOneMeta: "対話セッション・APU・2025",
  artifactOneTitle: "Starting Over: Leaving, Losing, and Finding Yourself Again",
  artifactTwoMeta: "ワークショップ・シリーズ・APU・2026",
  artifactTwoTitle: "教育と学習の基礎",
  artifactThreeMeta: "招待ワークショップ・東京大学・2019",
  artifactThreeTitle: "2日間で行った三つの招待ワークショップ",
  artifactFourMeta: "プログラム資料・APU／立命館・2025",
  artifactFourTitle: "International Project Management Program",
  artifactOpen: "オリジナルのポスターを開く",
  artifactOpenMaterial: "オリジナル資料を開く",
  galleryEyebrow: "教室の内側から",
  galleryTitle: "教室が本当に動き出すと、この仕事はこんな風に見えます。",
  galleryDeck: "授業、ワークショップ、ファシリテーションの記録写真です。",
  galleryCaptionOne: "一緒に考えるための空間",
  galleryCaptionTwo: "英語で教えること：質問のための余白",
  galleryCaptionThree: "準備、テクノロジー、そして存在感",
  galleryCaptionFour: "多様な視点でできた教室",
  caseChapterLabel: "このページの目次",
  caseChapterPrefd: "Pre-FD",
  caseChapterIntercultural: "異文化コミュニケーション",
  caseChapterGames: "Understanding Video Games",
  caseChapterSpace: "宇宙プログラム",
  caseChapterNitobe: "新渡戸カレッジ",
  essayChapterLabel: "このエッセイの流れ",
  essayChapterTutorial: "チュートリアルはすぐに終わる",
  essayChapterJapan: "日本はボーナスマップではない",
  essayChapterMagazine: "ゲーム雑誌と大学",
  essayChapterTogether: "世界を一緒に読む",
  caseStudiesEyebrow: "ケーススタディ",
  caseStudiesTitle: "五つの教育プロジェクトと、その成果。",
  caseStudiesDeck: "ケーススタディとは、実際のプロジェクトを一つ取り上げ、始まりから成果までを詳しく紹介するものです。どの事例も、「何が課題だったか」「何をしたか」「どんな成果があったか」の三つの問いに答えます。",
  caseStudiesWhere: "担当している授業や研修の全体像、形式、教材は<a href=\"/ja/workshops.html#teaching-portfolio\">教育</a>のページにまとめています。このページでは、一つひとつのプロジェクトが実際にどう進んだかを紹介します。",
  caseStudiesCtaTitle: "あなたの学校でも、こんな授業を開いてみませんか？",
  teachingEyebrow: "教育実践",
  teachingTitle: "教育とファシリテーションの事例。",
  teachingOneTitle: "日常の中の異文化コミュニケーション",
  teachingOneBody: "異文化コミュニケーションの授業では、振り返り、critical incidents、学生自身の経験、多様な声を用いて、単なる言語の正確さを超えた文化理解へ向かいます。",
  teachingTwoTitle: "文化的システムとしてのビデオゲーム",
  teachingTwoBody: "ゲームと社会の授業では、学生がゲームを批判的に読み、その社会的役割を考え、ゲームについて書き、自分の企画を発表するという業界に近い課題に取り組みます。",
  teachingThreeTitle: "設計を通したファカルティ・ディベロップメント",
  teachingThreeBody: "教育開発の仕事では、包摂的な教育、EMI、カリキュラム設計、フィードバック、参加に意味を与える学習環境に焦点を当てています。",
  portfolioOneTitle: "大学院生のためのPre-FD",
  portfolioOneBody: "学習成果、授業設計、アクティブ・ラーニング、ファシリテーション、相互の学び、振り返りを扱う、将来の大学教員のための基礎プログラムです。",
  portfolioTwoTitle: "異文化学習のデザイン",
  portfolioTwoBody: "文化的差異、対話、critical incidents、包摂的な参加、意味づくりに取り組む授業とワークショップです。",
  portfolioThreeTitle: "AI、批判性、高等教育",
  portfolioThreeBody: "生成AIを教育、設計、要約、振り返りのパートナーとして考えるファカルティ・ディベロップメントです。批判的思考と責任を中心に置きます。",
  portfolioFourTitle: "教育改善とSoTL",
  portfolioFourBody: "教育上の問いを、根拠に基づく実践、よりよいフィードバック、共有できる学習デザインへ変えたい教育者を支えます。",
  samplerEyebrow: "できること",
  samplerTitle: "大学、教室、より広い社会のために用意できること。",
  samplerOneLabel: "ワークショップ形式",
  samplerOneTitle: "専門性を意図的な授業設計へ",
  samplerOneBody: "授業のアイデアから授業案へ、さらに実際に実施できる活動へ進む、短く実践的なプログラムを設計できます。",
  samplerTwoLabel: "教育の方法",
  samplerTwoTitle: "振り返りとしての異文化コミュニケーション",
  samplerTwoBody: "生活経験、構造化された対話、振り返り課題を用い、前提に気づき、文脈を読み、違いを越えて話すことを支えます。",
  samplerThreeLabel: "メディア教育",
  samplerThreeTitle: "文化的・社会的システムとしてのゲーム",
  samplerThreeBody: "ゲームを、言語、アイデンティティ、デザイン思考、解釈、文化についてのパブリックな分析を練習する場として用います。",
  samplerFourLabel: "ファカルティ・ディベロップメント",
  samplerFourTitle: "批判性と責任を伴うAI",
  samplerFourBody: "判断、倫理、専門分野の目的を手放さず、教育者がAIを発想、要約、試作、フィードバック、授業設計に使えるよう支援します。",
  editorialEvidenceNagoshi: "インタビュー・名越稔洋",
  editorialEvidenceValkyrie: "インタビュー・ヴァルキリープロファイルの開発者たち",
  writingPageEyebrow: "執筆ポートフォリオ",
  writingPageTitle: "日本とゲーム、メディア文化をめぐる記事",
  writingPageDeck: "ポーランドのゲーム誌では、Mazziというペンネームで書いています。ゲームについて書き始めて、もうすぐ30年になります。今は別府に暮らし、立命館アジア太平洋大学で教えています。『PSX Extreme』には、日本での暮らしを題材にした記事や日本のゲームのレビューを寄稿しています。ゲームショウの取材では、会場で開発者に直接話を聞いています。",
  writingChapterLabel: "このページの目次",
    writingChapterMagazine: "雑誌",
    writingChapterGame: "東京ゲームショウの物語",
    writingChapterInterviews: "インタビュー",
    writingChapterBooks: "書籍",
    writingChapterArticles: "記事",
  writingNote: "各原稿から二つの抜粋を、文体の見本として選びました。全文の権利はPSX Extremeに帰属します。",
  writingCtaEyebrow: "お問い合わせ",
  writingCtaTitle: "記事、取材、コメントのご相談。",
  writingCtaBody: "インタビュー、ゲスト講演、文化解説、編集協働、一般向けの学術プロジェクトについてご相談ください。",
  writingCtaLink: "執筆プロジェクトについて話す",
  mapEyebrow: "プロフィールの地図",
  mapTitle: "主な活動分野。",
  mapOneTitle: "アカデミックな拠点",
  mapOneBody: "APU、異文化コミュニケーション、グローバル・ラーニング、EMI、カリキュラム設計、ファカルティ・ディベロップメント。",
  mapTwoTitle: "パブリックな声",
  mapTwoBody: "Mazzi名義でPSX Extremeに執筆する、日本、ゲーム、メディア文化の記事。",
  mapThreeTitle: "研究と教育",
  mapThreeBody: "異文化学習、言語、授業参加、ファカルティ・ディベロップメントに関する研究。",
  mapFourTitle: "講演と協働",
  mapFourBody: "招待講演、ワークショップ、エッセイ、共同プロジェクト。",
  statementEyebrow: "プロフィールをひとことで",
  statementTitle: "立命館アジア太平洋大学の助教。異文化コミュニケーション、グローバル・ラーニング、ファカルティ・ディベロップメント、日本のメディア文化の交点で活動しています。",
  statementBody: "高等教育の研究とパブリック・コミュニケーションを結び、教育者、研究者、日本からポーランドのゲームメディアへ書くライターとしての経験を生かしています。",
  essayPageEyebrow: "ポジション・エッセイ",
  essayPageTitle: "説明書のない世界を読む",
  essayPageDeck: "ゲーム、日本の日常、公共的な文章、異文化教育についてのエッセイです。",
  navWork: "実践",
  navWorkshops: "ワークショップ",
  navTeaching: "教育",
  navCases: "ケーススタディ",
  navWriting: "執筆",
  navBio: "プロフィール",
  footerUpdates: "新着情報",
  navResearch: "研究",
  navAchievements: "活動記録",
  navContact: "お問い合わせ",
    homeFactsLabel: "主な成果",
    homeFactAwardValue: "2026年",
    homeFactAward: "APUの教育賞を受賞",
    homeFactWorkshopsValue: "30回以上",
    homeFactWorkshops: "教員・大学院生向けワークショップ",
    homeFactFeedbackValue: "13人中12人",
    homeFactFeedback: "2024年のプレゼンテーション研修を肯定的に評価",
    homeFactCourseValue: "4.58/5",
    homeFactCourse: "授業「Understanding Video Games」の学生評価",
    routeAlt: "ポーランドのクラクフから札幌、そして別府への道のりを示す地図。両国は同じ縮尺で描かれています。",
    routeNote: "ポーランドと日本は同じ縮尺です。両国間の距離は短縮しています。",
    routeKrakow: "クラクフ",
    routeKrakowYears: "2009年まで",
    routeSapporo: "札幌",
    routeSapporoYears: "2009〜2025年",
    routeBeppu: "別府",
    routeBeppuYears: "2025年から",
    routeKrakowBody: "当時からMazziの名でゲームについて書いていました。",
    routeKrakowLink: "記事を見る",
    routeSapporoBody: "博士研究では、語学学習システムCo-MIXを開発しました。その後2年間、あらゆる分野の大学院生がともに課題解決を学ぶ<a href='/ja/case-studies.html#case-nitobe-ja'>新渡戸カレッジ</a>で教え、のちに教員向けワークショップを担当しました。",
    routeSapporoLink: "北海道での研究を見る",
    routeSapporoPhd: "博士研究をやさしく読む",
    routeBeppuBody: "APUで授業と教員支援を担当し、学生が自分と異なる人から何を学ぶのかを研究しています。",
    routeBeppuLink: "APUのプロフィールを読む",
  heroKicker: "日本の大学教員・異文化教育者・Mazziとして執筆",
  heroLede: "2009年から日本で暮らし、働いています。立命館アジア太平洋大学では、授業、教職員向けワークショップ、異文化・多言語学習に取り組んでいます。",
  japanYearsLabel: "日本で暮らし、働いてきた時間",
  japanSinceLabel: "2009年3月28日から",
  japanDaysLabel: "日本で過ごした日々",
  japanDaysNote: "長い一章をたどる小さな記録",
  visualTeaching: "文化を越えて教え、場をつくる",
  visualPublic: "ゲームと日本から生まれたパブリックな声",
  visualJapan: "日常の細部から見る日本",
  apuBandEyebrow: "現在のアカデミック・ホーム",
  apuBandTitle: "APUでの異文化教育とファカルティ・ディベロップメント。",
  apuBandBody: "別府を拠点に、APUで異文化教育、ファカルティ・ディベロップメント、パブリック・コミュニケーションに取り組んでいます。",
  heroPrimary: "教育実践を見る",
  heroSecondary: "ケーススタディを見る",
  identityStrip: "教育開発センター・国際プログラム・大学院・多言語で教えるチームのために",
  startHereEyebrow: "活動分野",
  startHereNavLabel: "教育・研究・執筆",
  startHereTitle: "教育、研究、執筆。",
  startHereTeachingTitle: "教育と教員研修",
  startHereTeachingBody: "多言語・異文化の教室のための授業とワークショップ。",
  startHereTeachingLink: "授業とワークショップを見る →",
  startHereResearchTitle: "研究",
  startHereResearchBody: "異文化間の学び、言語テクノロジー、大学教育の研究。",
  startHereResearchLink: "プロジェクトと論文を見る →",
  startHereWritingTitle: "日本とゲーム",
  startHereWritingBody: "記事、インタビュー、書籍。Mazziの名で約30年書き続けています。",
  startHereWritingLink: "記事を読む →",
  trajectoryEyebrow: "プロフィール",
  trajectoryTitle: "クラクフから北海道、そして別府へ。",
  trajectoryBodyOne: "2009年に文部科学省の国費留学生として来日し、北海道大学で情報科学の博士号を取得しました。専門は自然言語処理です。",
  trajectoryBodyTwo: "現在は立命館アジア太平洋大学で教え、教員の授業づくりを支援しています。また、Mazziの名で、ポーランドの読者に向けてゲームと日本について書いています。",
  studyOneName: "クラクフ教育大学（現UKEN）",
  studyOneField: "言語と教育学",
  studyOneYears: "修士号、2005年",
  studyTwoName: "小樽商科大学",
  studyTwoField: "認知心理学",
  studyTwoYears: "文部科学省国費留学生（研究生）、2009〜2011年",
  studyThreeName: "北海道大学",
  studyThreeField: "情報科学",
  studyThreeYears: "博士号、2016年",
  bioEyebrow: "仕事の進め方",
  bioTitle: "言語、文化、学びが交わる場所で働いています。",
  bioBodyOne: "私は、立命館アジア太平洋大学の助教です。異文化コミュニケーション、グローバル・ラーニング、ファカルティ・ディベロップメント、多言語高等教育における教育に取り組んでいます。教育者と学生が違いを解釈し、より深く参加し、振り返りを実践へ移せるよう、授業と専門能力開発プログラムを設計しています。",
  bioBodyTwo: "私のアカデミックな経歴は、言語と教育学、日本研究、情報科学、自然言語処理を横断しています。APU着任前は北海道大学で教育・研究に携わり、英語による専門教育（EMI）、異文化コミュニケーション、カリキュラム設計、高等教育における生成AIの変化に関する授業とファカルティ・ディベロップメントを展開しました。",
  bioBodyThree: "大学での仕事と並行して、Mazziの筆名で日本、ビデオゲーム、メディア文化、日常について執筆しています。この執筆では文化を読み解く視点と分かりやすい説明をより広い読者へ届け、研究関心をジャーナリズム、ゲーム、現代日本文化と結びつけています。",
  academicEyebrow: "取り組んでいること",
  academicTitle: "文化、メディア、制度を越えて学ぶ人を支えます。",
  featureOneTitle: "学びをデザインする",
  featureOneBody: "アイデアをすぐ使える教育実践へ変える授業、活動、ファカルティ・ディベロップメントを設計します。",
  featureTwoTitle: "文化を読み解く",
  featureTwoBody: "研究と教育では、異文化コミュニケーション、意味の生成、言語と制度を越えた学びに取り組んでいます。",
  featureThreeTitle: "社会に伝える",
  featureThreeBody: "Mazziとしての執筆を通じ、大学の外の読者へ日本、ゲーム、メディア文化、日常の解釈を届けています。",
  caseEyebrow: "実践の例",
  caseTitle: "この仕事が教室に届くと、どのような形になるのか。",
  caseOneTitle: "大学教員を目指す大学院生のためのPre-FD",
  caseOneBody: "APUでは、大学院生が専門知識から出発し、1枚の授業設計図と、実際に実施・試行・改善できる活動へと進みます。",
  caseTwoTitle: "多言語クラスルームにおける異文化学習",
  caseTwoBody: "15週間の授業研究では、critical incidentsと振り返りを用い、共感、解釈、文化的自己認識を可視化しました。その成果は2023年に査読論文として発表されました。",
  caseThreeTitle: "文化を真剣に考える教材としてのゲームとメディア",
  caseThreeBody: "Understanding Video Gamesでは、学生が実際のレビューを書き、ゲーム企画をピッチしました。選ばれた作品はPSX Extremeに掲載され、授業は学生アンケートで4.58/5を得ました。",
  caseFourTitle: "教育デザインのための責任あるAI",
  caseFourBody: "北海道大学でのワークショップから2024年の北見工業大学での招待講演まで、AIを設計と探究の道具として扱いながら、検証と学術的判断を欠かさない姿勢を伝えています。",
  casePageLink: "事例を読む",
  workshopEyebrow: "ワークショップのご案内",
  workshopTitle: "教職員、大学院生、教育チームのための依頼型セッション。",
  workshopModelEyebrow: "設計の原則",
  workshopModelTitle: "次の授業ですぐ使えるものを持ち帰れるように。",
  workshopModelBody: "理論は簡潔にし、実際の授業、難しい対話、プログラム上の判断に取り組む時間を十分に取ります。テンプレート、仲間からのフィードバック、リハーサル、振り返りによって、所属機関に合った実用的な成果物と次の一歩をつくります。",
  workshopOutputOne: "1枚の授業設計図",
  workshopOutputTwo: "整合性のある学習活動",
  workshopOutputThree: "明確なファシリテーション指示",
  workshopOutputFour: "改善のための出口チケット",
  workshopPageLink: "ワークショップ形式を見る",
  proofEyebrow: "実績",
  proofTitle: "教育とファカルティ・ディベロップメントの4つの事例。",
  proofOneLabel: "2023年・北海道大学",
  proofOneTitle: "4つの実践的課題を扱うファカルティ・ディベロップメント",
  proofOneBody: "英語で教えること、異文化コミュニケーション、シラバス設計、教室におけるChatGPTへの備えを扱いました。",
  proofTwoLabel: "2024年表彰・2023年授業評価",
  proofTwoTitle: "Understanding Video Games におけるExcellent Teacher選出",
  proofTwoBody: "北海道大学の2023年度Excellent Teacher選考において、授業は学生アンケート総合4.58/5を得ました。",
  proofThreeLabel: "2022年・AGH科学技術大学",
  proofThreeTitle: "国際的な教育についての招待講演",
  proofThreeBody: "ポーランド、日本、イタリアにおける教育を比較し、異文化的な文脈を議論の中心に置いたウェビナーです。",
  proofFourLabel: "2025–26年・立命館宇宙マネジメントプログラム",
  proofFourTitle: "学際的な宇宙分野教育のファシリテーター",
  proofFourBody: "2年間にわたり、異文化コミュニケーション、リーダーシップ、プレゼンテーション、フィードバック、国際プロジェクト協働を、多様な学生コホートとともに支えてきました。",
  bridgeEyebrow: "大学とメディアでの仕事",
  bridgeTitle: "大学での仕事と、約30年にわたるゲームについての執筆。",
  bridgeBodyOne: "Mazziとして、日本からのレポート、ゲーム制作者へのインタビュー、東京ゲームショウの取材、ポーランドの読者向けの長文記事を手がけてきました。",
  bridgeBodyTwo: "大学では、異文化コミュニケーション、グローバル・ラーニング、ファカルティ・ディベロップメント、多言語高等教育に取り組んでいます。",
  writingPageLink: "執筆ポートフォリオを見る",
  bridgeQuote: "高等教育と、日本・ゲーム・メディアについての執筆。どちらも長年続けてきた仕事です。",
  identityAcademicTerm: "学術活動",
  identityAcademicDesc: "助教、高等教育研究者、ファカルティ・ディベロッパー。",
  identityPublicTerm: "執筆",
  identityPublicDesc: "日本を拠点に、ゲーム、メディア、ポップカルチャー、日常の解釈について書くライター。",
  identityAxisTerm: "主なテーマ",
  identityAxisDesc: "国境を越えるコミュニケーション、学び、文化、意味。",
  essayEyebrow: "ポジション・エッセイ",
  essayTitle: "説明書のない世界を読む。",
  essayBody: "ゲーム、日本の日常、公共的な文章、異文化教育についてのエッセイです。",
  essayLink: "エッセイを読む",
  archiveEyebrow: "経歴と出版物",
  archiveTitle: "根拠を確かめたい方のための、機関の記録とパブリックな仕事。",
  archiveAcademic: "研究・教育",
  archiveInstitutional: "機関での執筆",
  archivePublic: "パブリック・コミュニケーション",
  contactEyebrow: "お問い合わせ",
  contactTitle: "現実の課題を起点に、ワークショップ、授業、協働をつくりましょう。",
  contactBody: "教育開発センター、国際プログラム、大学院、そして多言語・異文化間学習を育てる教育チームとの協働に特に関心があります。",
  contactSignature: "教育、研究、執筆、パブリックな対話については、英語・ポーランド語・日本語でご連絡いただけます。",
  contactAddressLabel: "宛先",
  contactAddressName: "マズル　ミハウ　マチェイ",
  contactAddressPlace: "別府市・大分県・日本",
  contactMailboxTagline: "よい問い、歓迎します",
  contactStampCaption: "mazur.jp · 航空便",
  contactWorkshop: "教育の形式を見る",
  contactEmail: "まずは相談する",
  contactLinkedIn: "LinkedInでつながる",
  cvLink: "英文CV（PDF）",
  inviteLink: "主催者の方へ：プロフィール・写真・形式",
  downloadBrief: "ワークショップ概要をダウンロード（英語PDF）",
  contactPrepareEyebrow: "ご連絡の前に",
    fromJapanEveryday: "日本の日常",
    fromJapanOnsen: "別府・温泉",
    fromJapanTgs: "東京ゲームショウ",
    fromJapanTalk: "ゲームと日本を語る",
    contactProfilesEyebrow: "関連リンク",
  contactProfilesTitle: "所属、研究、発信を確認できる公式リンク。",
  contactInstagramEyebrow: "主に日本から",
  contactInstagramTitle: "CVの見出しには入らない、小さな日々の記録。",
  contactInstagramBody: "日本、ゲーム、旅、本、日々の観察についての投稿です。",
  contactInstagram: "@mazzipl を見る",
  contactInstitution: "APU 教員プロフィール",
  contactInstitutionDetail: "所属機関での記録と現在の教員情報。",
  contactResearch: "researchmap",
  contactResearchDetail: "論文、プロジェクト、研究活動。",
  contactProfessional: "LinkedIn",
  contactProfessionalDetail: "職歴と現在のネットワーク。",
  contactPublic: "Torii インタビュー",
  contactPublicDetail: "日本での生活と仕事についてのロングインタビュー。",
  serviceEyebrow: "教育ポートフォリオ",
  serviceTitle: "現実の学びの課題からつくる授業と研修",
  serviceDeck: "正課授業、実践的なワークショップ、大学コミュニティ向けのセミナーを担当しています。異文化コミュニケーション、EMI、授業設計、評価、アクティブ・ラーニング、責任あるAI利用を扱います。",
  teachingChapterLabel: "教育ポートフォリオを探す",
  teachingChapterOverview: "概要",
  teachingChapterClasses: "授業と教材",
  teachingChapterWorkshops: "ワークショップ・セミナー",
  teachingChapterMaterials: "教材・エビデンス",
  teachingChapterTryMethod: "方法を試す",
  workshopHeroContact: "ワークショップについて問い合わせる",
  workshopHeroBrief: "ワークショップ概要（英語PDF）",
  workshopStartEmail: "ワークショップについて相談する",
  serviceCtaEyebrow: "協働のご相談",
  serviceCtaTitle: "貴機関のためのワークショップをご依頼ください。",
  serviceCtaBody: "テーマ、事例、時間、参加者が持ち帰る成果物は、プログラム、教育の文脈、対象者に合わせて調整できます。",
  teachingMaterialsEyebrow: "教材デザインの実例",
  teachingMaterialsTitle: "授業とワークショップで使ったスライド4枚。",
  teachingMaterialsDeck: "プレゼンテーション、活動設計、フィードバック、異文化コミュニケーションのセッションで使用したオリジナル資料から選びました。",
  teachingMaterialOneTitle: "プレゼンテーションに明確な物語を与える",
  teachingMaterialOneBody: "4部構成によって、プレゼンテーションの助言を、参加者がすぐ使える記憶に残る計画ツールへ変えます。",
  teachingMaterialTwoTitle: "実際に行える活動を設計する",
  teachingMaterialTwoBody: "目的、課題、時間、グループ編成、成果物は、活動が明確で実行可能かを確かめる実践的な基準になります。",
  teachingMaterialThreeTitle: "相手の話にじっくり耳を傾ける練習",
  teachingMaterialThreeBody: "異文化的な原則を、実際に練習できる言葉へ変えます。開かれた姿勢で聴き、文化的な配慮をもって言い換えます。",
  teachingMaterialFourTitle: "AIを安全に使える場面を判断する",
  teachingMaterialFourBody: "判断の流れは、一律のルールの代わりに、検証、責任、課題の重要性への注意を促します。",
  essayBack: "トップページへ戻る",
  backTop: "ページ上部へ",
  designStudioEyebrow: "方法を試す",
  designStudioTitle: "授業の課題を、小さな活動に変える。",
  designStudioDeck: "授業設計とPre-FDのワークショップで使っている枠組みの短縮版です。課題を選び、目的・課題・時間・グループ編成・成果を決めます。",
  designStudioChallengeTitle: "課題を一つ選ぶ",
  designStudioChallengeDeck: "まずは身近な状況から始めます。よい授業設計は、流行の手法ではなく、具体的な状況から始まります。",
  designStudioResearchEyebrow: "研究との接点",
  designStudioResearchBody: "5つの問いは、意図した学習成果、活動、見える根拠のつながりを明確にします。この考え方は、構成的アラインメントとアクティブ・ラーニングの研究に基づいています。このスタジオは自動の授業案ではなく、私が実践で使う授業設計の足場です。",
  designStudioBuildTitle: "5つの選択を行う",
  designStudioBuildDeck: "一つひとつは小さな選択です。組み合わせることで、活動が自分にも参加者にも分かりやすくなります。",
  designStudioOutputEyebrow: "活動のたたき台",
  designStudioOutputNote: "短いリハーサル、仲間からの応答、または退出時のメモが、アイデアを使える根拠へ変えます。",
  designStudioCopy: "この活動案をコピーする",
  designStudioRemix: "おまかせで組み合わせる",
  interactiveLabEyebrow: "インタラクティブ・ポートフォリオ",
  interactiveLabTitle: "ポートフォリオの三つのインタラクティブ活動を試せます。",
  interactiveLabDeck: "言語学習、授業設計、現場取材を、自分で選択できる3つの短い体験にしました。何度でも別のルートを試せます。",
  interactiveLabComixMeta: "言語学習・4〜6分",
  interactiveLabComixTitle: "Co-MIX語彙ラボ",
  interactiveLabComixBody: "混合言語の手がかりに気づき、新しい語を思い出し、別の文脈で使うところまで進みます。",
  interactiveLabPlay: "体験を始める →",
  interactiveLabStudioMeta: "授業設計・3〜5分",
  interactiveLabStudioTitle: "授業設計スタジオ",
  interactiveLabStudioBody: "教室の具体的な課題を、小さく実行可能な活動へ変えます。",
  interactiveLabBuild: "活動を設計する →",
  interactiveLabGameMeta: "分岐型ストーリー・5〜8分",
  interactiveLabGameTitle: "東京ゲームショウ：プレスパス",
  interactiveLabGameBody: "取材ルートを選び、体力を管理し、細部を集めて、記事の書き出しを作ります。",
  interactiveLabEnter: "ゲームブックへ →",
};

if (year) {
  year.textContent = Math.max(2027, new Date().getFullYear());
}

document.querySelectorAll("[data-japan-years]").forEach((node) => {
  node.textContent = new Date().getFullYear() - 2009;
});

const updateJapanDayCounter = () => {
  const arrival = Date.UTC(2009, 2, 28);
  const dateParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date()).reduce((parts, part) => {
    if (part.type !== "literal") parts[part.type] = part.value;
    return parts;
  }, {});
  const today = Date.UTC(
    Number(dateParts.year),
    Number(dateParts.month) - 1,
    Number(dateParts.day),
  );
  const days = Math.max(0, Math.floor((today - arrival) / 86400000));

  document.querySelectorAll("[data-japan-days]").forEach((node) => {
    node.textContent = new Intl.NumberFormat("en-US").format(days);
  });
};

updateJapanDayCounter();
setInterval(updateJapanDayCounter, 60000);

const formatOrdinal = (number) => {
  const remainder = number % 100;
  if (remainder >= 11 && remainder <= 13) return `${number}th`;
  switch (number % 10) {
    case 1:
      return `${number}st`;
    case 2:
      return `${number}nd`;
    case 3:
      return `${number}rd`;
    default:
      return `${number}th`;
  }
};

const updatePsxExtremeStats = () => {
  const now = new Date();
  // The first issue came out in September 1997, so each new year in print starts in September.
  const currentPrintYear = now.getFullYear() - 1997 + (now.getMonth() >= 8 ? 1 : 0);

  const baseIssue = 346;
  const baseIssueIndex = (2026 * 12) + 6 + 1; // Issue 346 is current from July 10, 2026.
  const currentIssueIndex = (now.getFullYear() * 12) + now.getMonth() + (now.getDate() >= 10 ? 1 : 0);
  const currentIssue = Math.max(baseIssue, baseIssue + currentIssueIndex - baseIssueIndex);

  document.querySelectorAll("[data-psx-year]").forEach((node) => {
    node.textContent = node.dataset.psxYearFormat === "ordinal"
      ? formatOrdinal(currentPrintYear)
      : String(currentPrintYear);
  });

  document.querySelectorAll("[data-psx-issue]").forEach((node) => {
    node.textContent = String(currentIssue);
  });
};

updatePsxExtremeStats();

const syncHeader = () => {
  const usesPaperHeader = header?.classList.contains("essay-header");
  header?.classList.toggle("is-scrolled", usesPaperHeader || window.scrollY > 24);
  // The floating Passport button appears once the visitor has scrolled past the opening screen.
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  document.documentElement.classList.toggle("passport-ready", window.scrollY > Math.min(window.innerHeight * 0.6, maxScroll - 40));
};

const syncHeaderHeight = () => {
  const height = Math.ceil(header?.getBoundingClientRect().height || 74);
  document.documentElement.style.setProperty("--site-header-height", `${height}px`);
};

const setLanguage = (lang, { updateAddress = false } = {}) => {
  const dictionary = translations[lang] || translations.en;
  const personName = personNames[lang] || personNames.en;
  document.documentElement.lang = lang;
  translatable.forEach((node) => {
    const key = node.dataset.i18n;
    if (dictionary[key] && node.hasAttribute("data-i18n-html")) {
      node.innerHTML = dictionary[key];
    } else if (dictionary[key]) {
      node.textContent = dictionary[key];
    }
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((node) => {
    const key = node.dataset.i18nAriaLabel;
    if (dictionary[key]) {
      node.setAttribute("aria-label", dictionary[key]);
    }
  });
  languageButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === lang);
  });
  const hasRequestedPanels = [...languagePanels].some((panel) => panel.dataset.langPanel === lang);
  languagePanels.forEach((panel) => {
    const usesEnglishFallback = lang === "ja" && !hasRequestedPanels && panel.dataset.langPanel === "en";
    panel.hidden = panel.dataset.langPanel !== lang && !usesEnglishFallback;
  });
  personNameNodes.forEach((node) => {
    node.textContent = personName;
  });
  personHeadlineNodes.forEach((node) => {
    node.replaceChildren();
    if (lang === "ja") {
      node.append("マズル　ミハウ", document.createElement("br"), "マチェイ");
      return;
    }
    node.textContent = personName;
  });
  personHomeLinks.forEach((link) => {
    link.setAttribute("aria-label", `${personName}: ${{ en: "home", pl: "strona główna", ja: "ホーム" }[lang] || "home"}`);
  });
  syncLanguageMetadata(lang, updateAddress);
  updateJapanDayCounter();
  document.dispatchEvent(new CustomEvent("identity:languagechange", { detail: { lang } }));
  window.requestAnimationFrame(syncHeaderHeight);
  try { localStorage.setItem("identity-language", lang); } catch { /* Reading does not require storage. */ }
};

languageButtons.forEach((button) => {
  if (button.tagName === "A") {
    const target = new URL(button.href);
    target.search = window.location.search;
    target.searchParams.delete("lang");
    target.hash = window.location.hash.replace(/-(en|pl|ja)$/, `-${button.dataset.lang}`);
    button.href = target.href;
    return;
  }
  button.addEventListener("click", () => setLanguage(button.dataset.lang, { updateAddress: true }));
});

// The compact header becomes two rows on a phone. Native anchor scrolling does
// not account for a fixed header, so it can hide a section title underneath it.
// Keep all in-page navigation aligned just below the header's measured height.
const scrollToHeaderAnchor = (target, behavior = "smooth") => {
  if (!target) return;
  const headerHeight = header?.getBoundingClientRect().height || 0;
  const breathingRoom = window.matchMedia("(max-width: 720px)").matches ? 20 : 28;
  const sectionMenu = document.querySelector(".portfolio-chapter-nav");
  const sectionMenuHeight = sectionMenu && sectionMenu.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING ? sectionMenu.getBoundingClientRect().height : 0;
  const top = window.scrollY + target.getBoundingClientRect().top - headerHeight - sectionMenuHeight - breathingRoom;
  window.scrollTo({ top: Math.max(0, top), behavior });
};

document.querySelectorAll(".site-header a[href^='#']").forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href")?.slice(1);
    const target = targetId ? document.getElementById(targetId) : null;
    if (!target) return;

    event.preventDefault();
    window.history.pushState(null, "", `#${targetId}`);
    scrollToHeaderAnchor(target);
  });
});

const correctInitialHeaderAnchor = () => {
  const targetId = window.location.hash.slice(1);
  const target = targetId ? document.getElementById(targetId) : null;
  if (target) scrollToHeaderAnchor(target, "auto");
};

window.addEventListener("hashchange", () => correctInitialHeaderAnchor());
window.addEventListener("load", () => requestAnimationFrame(correctInitialHeaderAnchor), { once: true });

document.querySelectorAll("[data-workshop-carousel]").forEach((carousel) => {
  const slides = [...carousel.querySelectorAll("[data-carousel-slide]")];
  const previous = carousel.querySelector("[data-carousel-prev]");
  const next = carousel.querySelector("[data-carousel-next]");
  const status = carousel.querySelector("[data-carousel-status]");
  let activeIndex = 0;

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.hidden = !isActive;
      slide.classList.toggle("is-active", isActive);
    });
    if (status) status.textContent = `${activeIndex + 1} / ${slides.length}`;
  };

  previous?.addEventListener("click", () => showSlide(activeIndex - 1));
  next?.addEventListener("click", () => showSlide(activeIndex + 1));
});

document.querySelectorAll("[data-record-player]").forEach((player) => {
  const slides = [...player.querySelectorAll("[data-record-slide]")];
  const channels = [...player.querySelectorAll("[data-record-index]")];
  const filters = [...player.querySelectorAll("[data-record-filter]")];
  const previous = player.querySelector("[data-record-prev]");
  const next = player.querySelector("[data-record-next]");
  const screen = player.querySelector("[data-record-screen]");
  const status = player.querySelector("[data-record-status]");
  let activeIndex = 0;
  let activeFilter = "all";
  let startX = null;

  const visibleIndexes = () => slides
    .map((slide, index) => ({ slide, index }))
    .filter(({ slide }) => activeFilter === "all" || slide.dataset.recordCategory.split(" ").includes(activeFilter))
    .map(({ index }) => index);

  const showSlide = (index) => {
    const visible = visibleIndexes();
    if (!visible.length) return;
    activeIndex = visible.includes(index) ? index : visible[0];
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.hidden = !isActive;
      slide.classList.toggle("is-active", isActive);
    });
    channels.forEach((channel, channelIndex) => {
      const isVisible = visible.includes(channelIndex);
      const isActive = channelIndex === activeIndex;
      channel.hidden = !isVisible;
      channel.classList.toggle("is-active", isActive);
      channel.setAttribute("aria-pressed", String(isActive));
    });
    const visiblePosition = visible.indexOf(activeIndex) + 1;
    if (status) status.textContent = `${visiblePosition} / ${visible.length}`;
  };

  const moveSlide = (direction) => {
    const visible = visibleIndexes();
    const position = visible.indexOf(activeIndex);
    showSlide(visible[(position + direction + visible.length) % visible.length]);
  };

  previous?.addEventListener("click", () => moveSlide(-1));
  next?.addEventListener("click", () => moveSlide(1));
  channels.forEach((channel) => {
    channel.addEventListener("click", () => showSlide(Number(channel.dataset.recordIndex)));
  });
  filters.forEach((filter) => {
    filter.addEventListener("click", () => {
      activeFilter = filter.dataset.recordFilter;
      filters.forEach((item) => {
        const isActive = item === filter;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
      showSlide(visibleIndexes()[0]);
    });
  });

  screen?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveSlide(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      moveSlide(1);
    }
  });

  screen?.addEventListener("pointerdown", (event) => {
    startX = event.clientX;
  });
  screen?.addEventListener("pointerup", (event) => {
    if (startX === null) return;
    const distance = event.clientX - startX;
    if (Math.abs(distance) > 44) moveSlide(distance < 0 ? 1 : -1);
    startX = null;
  });
  screen?.addEventListener("pointercancel", () => {
    startX = null;
  });

  showSlide(0);
});

const coMixWord = (word, meaning, reading, romaji, example, translation, why) => ({
  word, meaning, reading, romaji, example, translation, why,
});

const coMixExamples = {
  "en-ja": {
    language: "en",
    scenes: {
      arrival: {
        light: [
          "Before her first seminar, Aiko checks the campus ",
          coMixWord("地図", "map", "ちず", "chizu", "地図で教室を見つけます。", "I find the classroom with a map.", "The need to arrive gives the word a clear job before its meaning is revealed."),
          " and looks for the right ",
          coMixWord("教室", "classroom", "きょうしつ", "kyōshitsu / kyoushitsu", "この教室で日本語を勉強します。", "I study Japanese in this classroom.", "A familiar university situation makes the place word easy to infer."),
          ".",
        ],
        rich: [
          "Before her first ",
          coMixWord("授業", "class", "じゅぎょう", "jugyō", "授業は九時に始まります。", "The class starts at nine.", "The time and first-day setting make this event word predictable."),
          ", Aiko enters the ",
          coMixWord("入り口", "entrance", "いりぐち", "iriguchi", "入り口はあちらです。", "The entrance is over there.", "The route through a building supplies a concrete physical context."),
          ", checks the campus ",
          coMixWord("地図", "map", "ちず", "chizu", "地図で教室を見つけます。", "I find the classroom with a map.", "The same useful object is encountered inside a richer scene."),
          ", and finds the right ",
          coMixWord("教室", "classroom", "きょうしつ", "kyōshitsu / kyoushitsu", "この教室で日本語を勉強します。", "I study Japanese in this classroom.", "The destination completes the small practical problem."),
          ".",
        ],
        answer: ["教室", "きょうしつ", "kyoushitsu", "kyōshitsu"],
        focus: "教室",
        reuse: {
          question: "The map helps Aiko find the ___. Choose the word that fits.",
          options: ["教室", "課題", "手伝う"],
          answer: "教室",
        },
      },
      task: {
        light: [
          "In the ",
          coMixWord("教室", "classroom", "きょうしつ", "kyōshitsu / kyoushitsu", "この教室で日本語を勉強します。", "I study Japanese in this classroom.", "A word from the first scene returns when the story moves from finding the room to learning in it."),
          ", the teacher explains a short ",
          coMixWord("課題", "assignment / task", "かだい", "kadai", "この課題は金曜日までです。", "This assignment is due on Friday.", "The explanation and deadline show that this is something learners need to do."),
          ".",
        ],
        rich: [
          "In the ",
          coMixWord("教室", "classroom", "きょうしつ", "kyōshitsu / kyoushitsu", "この教室で日本語を勉強します。", "I study Japanese in this classroom.", "The word returns in a fresh event rather than in an isolated list."),
          ", the teacher gives a short ",
          coMixWord("課題", "assignment / task", "かだい", "kadai", "この課題は金曜日までです。", "This assignment is due on Friday.", "A task with a deadline has a clear purpose in the scene."),
          ". Aiko works with a small ",
          coMixWord("グループ", "group", "ぐるーぷ", "gurūpu", "グループで意見を話します。", "We discuss our ideas in a group.", "The social arrangement is meaningful because the story shows what the people do together."),
          " and shares one ",
          coMixWord("意見", "opinion / idea", "いけん", "iken", "意見を聞かせてください。", "Please tell me your opinion.", "The word is introduced through a communicative act, not a definition."),
          ".",
        ],
        answer: ["課題", "かだい", "kadai"],
        focus: "課題",
        reuse: {
          question: "Aiko reads the instructions before starting the ___. Choose the word that fits.",
          options: ["課題", "地図", "教室"],
          answer: "課題",
        },
      },
      support: {
        light: [
          "After the activity, Aiko has one ",
          coMixWord("質問", "question", "しつもん", "shitsumon", "質問があります。", "I have a question.", "A genuine need to ask for clarification gives the noun an immediate communicative purpose."),
          " about the ",
          coMixWord("課題", "assignment / task", "かだい", "kadai", "この課題は金曜日までです。", "This assignment is due on Friday.", "A word from the previous scene returns as part of a new, cooperative action."),
          ".",
        ],
        rich: [
          "After the ",
          coMixWord("授業", "class", "じゅぎょう", "jugyō", "授業は九時に始まります。", "The class starts at nine.", "The word now closes the learning event introduced at the beginning."),
          ", Aiko has one ",
          coMixWord("質問", "question", "しつもん", "shitsumon", "質問があります。", "I have a question.", "A question is introduced as a genuine communicative need."),
          " about the ",
          coMixWord("課題", "assignment / task", "かだい", "kadai", "この課題は金曜日までです。", "This assignment is due on Friday.", "The task appears again when the learner has to act on it."),
          ". A classmate explains the ",
          coMixWord("答え", "answer", "こたえ", "kotae", "答えを一緒に考えます。", "We think about the answer together.", "The response completes the communicative pair: a question creates the need for an answer."),
          ".",
        ],
        answer: ["質問", "しつもん", "shitsumon"],
        focus: "質問",
        reuse: {
          question: "Aiko raises her hand because she has a ___. Choose the word that fits.",
          options: ["質問", "教室", "地図"],
          answer: "質問",
        },
      },
    },
  },
  "jp-en": {
    language: "ja",
    scenes: {
      arrival: {
        light: [
          "初めてのゼミの前に、アイコはキャンパスの ",
          coMixWord("map", "地図", "ちず", "chizu", "地図で教室を見つけます。", "I find the classroom with a map.", "The need to arrive gives the word a clear job before its meaning is revealed."),
          " を見て、正しい ",
          coMixWord("classroom", "教室", "きょうしつ", "kyōshitsu / kyoushitsu", "この教室で日本語を勉強します。", "I study Japanese in this classroom.", "A familiar university situation makes the place word easy to infer."),
          " を探します。",
        ],
        rich: [
          "最初の ",
          coMixWord("class", "授業", "じゅぎょう", "jugyō", "授業は九時に始まります。", "The class starts at nine.", "The time and first-day setting make this event word predictable."),
          " の前に、アイコは ",
          coMixWord("entrance", "入り口", "いりぐち", "iriguchi", "入り口はあちらです。", "The entrance is over there.", "The route through a building supplies a concrete physical context."),
          " から入り、キャンパスの ",
          coMixWord("map", "地図", "ちず", "chizu", "地図で教室を見つけます。", "I find the classroom with a map.", "The same useful object is encountered inside a richer scene."),
          " を見て、正しい ",
          coMixWord("classroom", "教室", "きょうしつ", "kyōshitsu / kyoushitsu", "この教室で日本語を勉強します。", "I study Japanese in this classroom.", "The destination completes the small practical problem."),
          " を見つけます。",
        ],
        answer: ["classroom"],
        focus: "classroom",
        reuse: {
          question: "The map helps Aiko find the ___. 正しい英単語を選んでください。",
          options: ["classroom", "assignment", "help"],
          answer: "classroom",
        },
      },
      task: {
        light: [
          "アイコは ",
          coMixWord("classroom", "教室", "きょうしつ", "kyōshitsu / kyoushitsu", "この教室で日本語を勉強します。", "I study Japanese in this classroom.", "A word from the first scene returns when the story moves from finding the room to learning in it."),
          " で、先生が説明する短い ",
          coMixWord("assignment", "課題", "かだい", "kadai", "この課題は金曜日までです。", "This assignment is due on Friday.", "The explanation and deadline show that this is something learners need to do."),
          " を聞きます。",
        ],
        rich: [
          "アイコは ",
          coMixWord("classroom", "教室", "きょうしつ", "kyōshitsu / kyoushitsu", "この教室で日本語を勉強します。", "I study Japanese in this classroom.", "The word returns in a fresh event rather than in an isolated list."),
          " で短い ",
          coMixWord("assignment", "課題", "かだい", "kadai", "この課題は金曜日までです。", "This assignment is due on Friday.", "A task with a deadline has a clear purpose in the scene."),
          " を受け取ります。小さな ",
          coMixWord("group", "グループ", "ぐるーぷ", "gurūpu", "グループで意見を話します。", "We discuss our ideas in a group.", "The social arrangement is meaningful because the story shows what the people do together."),
          " で一つの ",
          coMixWord("opinion", "意見", "いけん", "iken", "意見を聞かせてください。", "Please tell me your opinion.", "The word is introduced through a communicative act, not a definition."),
          " を話します。",
        ],
        answer: ["assignment", "task"],
        focus: "assignment",
        reuse: {
          question: "Aiko reads the instructions before starting the ___. 正しい英単語を選んでください。",
          options: ["assignment", "map", "classroom"],
          answer: "assignment",
        },
      },
      support: {
        light: [
          "活動の後、アイコは ",
          coMixWord("question", "質問", "しつもん", "shitsumon", "質問があります。", "I have a question.", "A genuine need to ask for clarification gives the noun an immediate communicative purpose."),
          " があります。それは ",
          coMixWord("assignment", "課題", "かだい", "kadai", "この課題は金曜日までです。", "This assignment is due on Friday.", "A word from the previous scene returns as part of a new, cooperative action."),
          " についてです。",
        ],
        rich: [
          "",
          coMixWord("class", "授業", "じゅぎょう", "jugyō", "授業は九時に始まります。", "The class starts at nine.", "The word now closes the learning event introduced at the beginning."),
          " の後、アイコは ",
          coMixWord("question", "質問", "しつもん", "shitsumon", "質問があります。", "I have a question.", "A question is introduced as a genuine communicative need."),
          " を一つ持っています。 ",
          coMixWord("assignment", "課題", "かだい", "kadai", "この課題は金曜日までです。", "This assignment is due on Friday.", "The task appears again when the learner has to act on it."),
          " についてです。クラスメートと一緒に ",
          coMixWord("answer", "答え", "こたえ", "kotae", "答えを一緒に考えます。", "We think about the answer together.", "The response completes the communicative pair: a question creates the need for an answer."),
          " を考えます。",
        ],
        answer: ["question"],
        focus: "question",
        reuse: {
          question: "Aiko raises her hand because she has a ___. 正しい英単語を選んでください。",
          options: ["question", "classroom", "map"],
          answer: "question",
        },
      },
    },
  },
};

const coMixCopy = {
  en: {
    questions: {
      "en-ja": {
        arrival: "What is the Japanese target for “classroom”?",
        task: "What is the Japanese target for “assignment / task”?",
        support: "What is the Japanese target for “question”?",
      },
      "jp-en": {
        arrival: "What is the English target for “教室”?",
        task: "What is the English target for “課題”?",
        support: "What is the English target for “質問”?",
      },
    },
    summaries: {
      "en-ja": "{count} reviewed Japanese targets sit inside an otherwise English university scene.",
      "jp-en": "{count} reviewed English targets sit inside an otherwise Japanese university scene.",
    },
    answerNotes: { "en-ja": "Japanese answers may be typed in kanji, kana, or romaji.", "jp-en": "Type the English target word." },
    startReady: "Your guided lesson is ready. Begin with the highlighted words in the reading panel.",
    meaningLabel: "Meaning",
    exampleLabel: "Example",
    whyLabel: "Why the context helps",
    whyGeneric: "The surrounding action gives this word a practical role before you see a definition.",
    choicesShow: "I prefer choices",
    choicesHide: "Hide choices",
    hintButton: "Give me a clue",
    hintNext: "One more clue",
    hintFinal: "Show the answer",
    hints: {
      context: "Context clue: {clue}",
      reading: "Sound clue: the target can be read as {reading}.",
      letters: "Word clue: the English answer begins with {letter} and has {count} letters.",
      answer: "Full support: the answer is {answer}. Type it or choose it below.",
    },
    missions: {
      arrival: { kicker: "Mission 1 of 3", title: "Find the room", body: "Use the map and destination to work out the highlighted place word.", clue: "Aiko is looking for the place where her seminar will happen." },
      task: { kicker: "Mission 2 of 3", title: "Understand the task", body: "Follow what the teacher gives the group and identify the work they must do.", clue: "The teacher explains something the students need to complete." },
      support: { kicker: "Mission 3 of 3", title: "Ask for help", body: "Notice what Aiko needs when part of the task is still unclear.", clue: "Aiko raises her hand because she wants clarification." },
    },
    correct: "Correct. Now use the word once more in a fresh part of the story.",
    incorrect: "Not quite. Co-MIX now gives you a staged clue: the reading, meaning, and an example sentence. Try the answer again when you are ready.",
    empty: "Type an answer first.",
    reuseCorrect: "Exactly. You have met the word in a second context — that is the learning move Co-MIX is designed to support.",
    reuseIncorrect: "Try again. Use the situation, not a guess: what does Aiko need at this point in the story?",
    progress: "Learning path · {count} of 4",
    session: "Story · {count} of 3 scenes complete",
    completeTitle: "You completed one Co-MIX learning loop.",
    completeBody: "You inferred the target from context, recalled it{attempts}, and recognised it in a new situation. No answer was stored.",
    attemptOnce: " on the first attempt",
    attemptMany: " after {count} attempts and staged support",
    nextScene: "Continue to the next scene",
    restart: "Run the story again",
    sessionStars: "Stars · {count} of 9",
    sceneStars: "Stars for this scene: {stars}",
    starRule: "3 stars: right first time, no clues. 2 stars: one clue or a second try.",
    collection: "Word collection · {count} of {total}",
    collectionHint: "Click highlighted words in the story to collect them. Try Stretch to meet more words.",
    recapButton: "Try the one-week-later challenge",
    recapKicker: "Bonus round",
    recapTitle: "One week later: do you still remember?",
    recapIntro: "Quick questions from Aiko's whole day, using the words you met. Choose the meaning.",
    recapQuestion: "{number} of {total} · What does {word} mean?",
    recapCorrect: "Yes.",
    recapIncorrect: "Not this time: {word} means {meaning}.",
    recapScore: "You remembered {score} of {total}.",
    recapResults: [
      "This is normal: one meeting is rarely enough. Run the story again and watch the words come back.",
      "Good start. The words you missed are a reason for a second reading.",
      "Strong recall. Meeting the words in context helped them stay.",
      "Perfect recall. Every word came back after a week of imaginary time.",
    ],
  },
  pl: {
    questions: {
      "en-ja": {
        arrival: "Jak brzmi japońskie słowo docelowe dla „classroom”?",
        task: "Jak brzmi japońskie słowo docelowe dla „assignment / task”?",
        support: "Jak brzmi japońskie słowo docelowe dla „question”?",
      },
      "jp-en": {
        arrival: "Jak brzmi angielskie słowo docelowe dla „教室”?",
        task: "Jak brzmi angielskie słowo docelowe dla „課題”?",
        support: "Jak brzmi angielskie słowo docelowe dla „質問”?",
      },
    },
    summaries: {
      "en-ja": "{count} sprawdzonych japońskich słów docelowych pojawia się w angielskiej scenie z życia uczelni.",
      "jp-en": "{count} sprawdzonych angielskich słów docelowych pojawia się w japońskiej scenie z życia uczelni.",
    },
    answerNotes: { "en-ja": "Japońskie odpowiedzi możesz wpisać kanji, kana albo rōmaji.", "jp-en": "Podaj angielskie słowo docelowe." },
    startReady: "Prowadzona lekcja jest gotowa. Zacznij od wyróżnionych słów w panelu z tekstem.",
    meaningLabel: "Znaczenie",
    exampleLabel: "Przykład",
    whyLabel: "Jak pomaga kontekst",
    whyGeneric: "Otaczająca słowo czynność nadaje mu konkretną rolę, zanim pojawi się definicja.",
    choicesShow: "Wolę wybrać odpowiedź",
    choicesHide: "Ukryj odpowiedzi",
    hintButton: "Daj mi podpowiedź",
    hintNext: "Jeszcze jedna podpowiedź",
    hintFinal: "Pokaż odpowiedź",
    hints: {
      context: "Podpowiedź z kontekstu: {clue}",
      reading: "Podpowiedź dźwiękowa: słowo można przeczytać jako {reading}.",
      letters: "Podpowiedź dotycząca słowa: angielska odpowiedź zaczyna się od {letter} i ma {count} liter.",
      answer: "Pełna pomoc: odpowiedź to {answer}. Wpisz ją lub wybierz poniżej.",
    },
    missions: {
      arrival: { kicker: "Misja 1 z 3", title: "Znajdź salę", body: "Skorzystaj z mapy i celu podróży, aby rozpoznać wyróżnione słowo oznaczające miejsce.", clue: "Aiko szuka miejsca, w którym odbędzie się jej seminarium." },
      task: { kicker: "Misja 2 z 3", title: "Zrozum zadanie", body: "Sprawdź, co nauczyciel przekazuje grupie, i rozpoznaj pracę, którą trzeba wykonać.", clue: "Nauczyciel wyjaśnia coś, co studenci mają wykonać." },
      support: { kicker: "Misja 3 z 3", title: "Poproś o pomoc", body: "Zauważ, czego potrzebuje Aiko, gdy część zadania pozostaje niejasna.", clue: "Aiko podnosi rękę, ponieważ chce coś wyjaśnić." },
    },
    correct: "Dobrze. Teraz użyj słowa jeszcze raz w nowym fragmencie historii.",
    incorrect: "Jeszcze nie. Co-MIX uruchamia teraz etapową podpowiedź: zapis, znaczenie i zdanie przykładowe. Gdy będziesz gotowy, spróbuj ponownie.",
    empty: "Najpierw wpisz odpowiedź.",
    reuseCorrect: "Dokładnie. Spotykasz słowo w drugim kontekście — właśnie taki ruch uczenia wspiera Co-MIX.",
    reuseIncorrect: "Spróbuj jeszcze raz. Oprzyj się na sytuacji, nie na zgadywaniu: czego Aiko potrzebuje w tym momencie historii?",
    progress: "Etapy nauki · {count} z 4",
    session: "Historia · ukończono {count} z 3 scen",
    completeTitle: "Właśnie ukończyłeś jedną pętlę uczenia się z Co-MIX.",
    completeBody: "Odczytałeś znaczenie z kontekstu, przypomniałeś sobie słowo{attempts} i rozpoznałeś je w nowej sytuacji. Żadna odpowiedź nie została zapisana.",
    attemptOnce: " za pierwszym razem",
    attemptMany: " po {count} próbach i etapowej podpowiedzi",
    nextScene: "Przejdź do kolejnej sceny",
    restart: "Przejdź historię jeszcze raz",
    sessionStars: "Gwiazdki · {count} z 9",
    sceneStars: "Gwiazdki za tę scenę: {stars}",
    starRule: "3 gwiazdki: dobrze za pierwszym razem i bez podpowiedzi. 2 gwiazdki: jedna podpowiedź albo druga próba.",
    collection: "Kolekcja słów · {count} z {total}",
    collectionHint: "Klikaj wyróżnione słowa w historii, żeby je zebrać. Wybierz tryb „Wyzwanie”, żeby spotkać więcej słów.",
    recapButton: "Sprawdź się tydzień później",
    recapKicker: "Runda bonusowa",
    recapTitle: "Tydzień później: czy nadal pamiętasz?",
    recapIntro: "Kilka szybkich pytań z całego dnia Aiko, ze słowami, które już znasz. Wybierz znaczenie.",
    recapQuestion: "{number} z {total} · Co znaczy {word}?",
    recapCorrect: "Tak.",
    recapIncorrect: "Tym razem nie: {word} znaczy {meaning}.",
    recapScore: "Pamiętasz {score} z {total}.",
    recapResults: [
      "To normalne: jedno spotkanie ze słowem rzadko wystarcza. Przejdź historię jeszcze raz i zobacz, jak słowa wracają.",
      "Dobry początek. Słowa, które umknęły, to dobry powód, żeby przeczytać historię jeszcze raz.",
      "Bardzo dobrze. Spotkanie słów w kontekście pomogło je zapamiętać.",
      "Wszystko pamiętasz. Każde słowo wróciło po tygodniu wyobrażonego czasu.",
    ],
  },
  ja: {
    colon: "：",
    questions: {
      "en-ja": {
        arrival: "「classroom」にあたる日本語は？",
        task: "「assignment / task」にあたる日本語は？",
        support: "「question」にあたる日本語は？",
      },
      "jp-en": {
        arrival: "「教室」にあたる英語は？",
        task: "「課題」にあたる英語は？",
        support: "「質問」にあたる英語は？",
      },
    },
    summaries: {
      "en-ja": "英語の大学の場面に、確認済みの日本語の目標語が{count}語入っています。",
      "jp-en": "日本語の大学の場面に、確認済みの英語の目標語が{count}語入っています。",
    },
    answerNotes: { "en-ja": "日本語の答えは、漢字・かな・ローマ字のどれで入力しても構いません。", "jp-en": "英単語を入力してください。" },
    startReady: "ガイド付きレッスンの準備ができました。読む欄の色の付いた語から始めましょう。",
    meaningLabel: "意味",
    exampleLabel: "例文",
    whyLabel: "文脈が助けになる理由",
    whyGeneric: "定義を見る前に、まわりの行動がこの語に実際の役割を与えています。",
    choicesShow: "選択肢から選ぶ",
    choicesHide: "選択肢を隠す",
    hintButton: "ヒントを見る",
    hintNext: "もうひとつヒント",
    hintFinal: "答えを見る",
    hints: {
      context: "文脈のヒント：{clue}",
      reading: "音のヒント：この語は {reading} と読みます。",
      letters: "語のヒント：英語の答えは {letter} で始まる{count}文字の単語です。",
      answer: "全面サポート：答えは {answer} です。入力するか、下から選んでください。",
    },
    missions: {
      arrival: { kicker: "ミッション 1／3", title: "教室を見つける", body: "地図と行き先を手がかりに、色の付いた場所の語を考えます。", clue: "アイコは、ゼミが行われる場所を探しています。" },
      task: { kicker: "ミッション 2／3", title: "課題を理解する", body: "先生がグループに何を渡しているかを追い、取り組むべきことを見つけます。", clue: "先生は、学生が仕上げなければならないものを説明しています。" },
      support: { kicker: "ミッション 3／3", title: "助けを求める", body: "課題の一部がまだわからないとき、アイコに何が必要かに気づきます。", clue: "アイコは確認したいことがあって手を挙げます。" },
    },
    correct: "正解です。次は、物語の新しい場面でもう一度この語を使ってみましょう。",
    incorrect: "惜しい。Co-MIXが段階的なヒントとして、読み方、意味、例文を示します。準備ができたら、もう一度答えてください。",
    empty: "まず答えを入力してください。",
    reuseCorrect: "そのとおり。二つ目の文脈でこの語に出会いました。これがCo-MIXの支えようとしている学びの一歩です。",
    reuseIncorrect: "もう一度。あてずっぽうではなく状況から考えてみましょう。物語のこの時点で、アイコに必要なものは何でしょう。",
    progress: "学びの流れ・4段階中{count}",
    session: "物語・3場面中{count}場面完了",
    completeTitle: "Co-MIXの学びのループをひとつ終えました。",
    completeBody: "文脈から目標語を推測し、{attempts}思い出し、新しい場面で見分けることができました。答えは保存されていません。",
    attemptOnce: "一回目で",
    attemptMany: "{count}回の挑戦と段階的なヒントを経て",
    nextScene: "次の場面へ進む",
    restart: "物語をもう一度",
    sessionStars: "星・9個中{count}個",
    sceneStars: "この場面の星：{stars}",
    starRule: "星3つ：ヒントなしで一回目に正解。星2つ：ヒント一つか、二回目で正解。",
    collection: "単語コレクション・{total}語中{count}語",
    collectionHint: "物語の中の色の付いた語をクリックすると集められます。「チャレンジ」にすると、出会える語が増えます。",
    recapButton: "一週間後チャレンジに挑戦",
    recapKicker: "ボーナスラウンド",
    recapTitle: "一週間後、まだ覚えていますか？",
    recapIntro: "アイコの一日から、出会った語についての短い問題です。意味を選んでください。",
    recapQuestion: "{total}問中{number}問目・{word} の意味は？",
    recapCorrect: "正解。",
    recapIncorrect: "今回は違いました。{word} の意味は「{meaning}」です。",
    recapScore: "{total}問中{score}問、覚えていました。",
    recapResults: [
      "これは普通のことです。一度出会っただけで覚えられることはまれです。もう一度物語を読んで、語が戻ってくるのを見てみましょう。",
      "よいスタートです。思い出せなかった語は、もう一度読む理由になります。",
      "よく覚えています。文脈の中で出会ったことが、記憶を助けました。",
      "全問正解。想像上の一週間がたっても、すべての語が戻ってきました。",
    ],
  },
};

document.querySelectorAll("[data-comix-demo]").forEach((demo) => {
  const ui = coMixCopy[demo.dataset.comixUi] || coMixCopy.en;
  const modeButtons = [...demo.querySelectorAll("[data-comix-mode]")];
  const sceneButtons = [...demo.querySelectorAll("[data-comix-scene]")];
  const densityButtons = [...demo.querySelectorAll("[data-comix-density]")];
  const passage = demo.querySelector("[data-comix-passage]");
  const methodNote = demo.querySelector("[data-comix-method-note]");
  const targetList = demo.querySelector("[data-comix-target-list]");
  const question = demo.querySelector("[data-comix-question]");
  const answerNote = demo.querySelector("[data-comix-answer-note]");
  const answer = demo.querySelector("[data-comix-answer]");
  const check = demo.querySelector("[data-comix-check]");
  const feedback = demo.querySelector("[data-comix-feedback]");
  const reveal = demo.querySelector("[data-comix-reveal]");
  const wordCard = demo.querySelector("[data-comix-word-card]");
  const wordTitle = demo.querySelector("[data-comix-word-title]");
  const wordMeaning = demo.querySelector("[data-comix-word-meaning]");
  const wordExample = demo.querySelector("[data-comix-word-example]");
  const wordWhy = demo.querySelector("[data-comix-word-why]");
  const reuse = demo.querySelector("[data-comix-reuse]");
  const reuseQuestion = demo.querySelector("[data-comix-reuse-question]");
  const reuseOptions = demo.querySelector("[data-comix-reuse-options]");
  const reuseFeedback = demo.querySelector("[data-comix-reuse-feedback]");
  const progressLabel = demo.querySelector("[data-comix-progress-label]");
  const sessionLabel = demo.querySelector("[data-comix-session-label]");
  const steps = [...demo.querySelectorAll("[data-comix-step]")];
  const completePanel = demo.querySelector("[data-comix-complete]");
  const completeTitle = demo.querySelector("[data-comix-complete-title]");
  const completeBody = demo.querySelector("[data-comix-complete-body]");
  const nextButton = demo.querySelector("[data-comix-next]");
  const startButton = demo.querySelector("[data-comix-start]");
  const startStatus = demo.querySelector("[data-comix-start-status]");
  const missionKicker = demo.querySelector("[data-comix-mission-kicker]");
  const missionTitle = demo.querySelector("[data-comix-mission-title]");
  const missionBody = demo.querySelector("[data-comix-mission-body]");
  const hintButton = demo.querySelector("[data-comix-hint]");
  const hintText = demo.querySelector("[data-comix-hint-text]");
  const choiceToggle = demo.querySelector("[data-comix-choice-toggle]");
  const answerChoices = demo.querySelector("[data-comix-answer-choices]");
  const startMode = demo.dataset.comixUi === "ja" ? "jp-en" : "en-ja";
  let mode = startMode;
  let scene = "arrival";
  let density = "light";
  let meaningsVisible = false;
  let attempts = 0;
  let hintLevel = 0;
  let choicesVisible = false;
  const completedScenes = new Set();
  const sceneStars = {};
  const collected = { "en-ja": new Set(), "jp-en": new Set() };
  let learning = { read: true, notice: false, recall: false, reuse: false };
  const sceneOrder = ["arrival", "task", "support"];

  const currentMode = () => coMixExamples[mode];
  const currentExample = () => currentMode().scenes[scene];
  const currentTarget = () => currentExample()[density]
    .find((part) => typeof part !== "string" && part.word === currentExample().focus)
    || currentExample().light.find((part) => typeof part !== "string" && part.word === currentExample().focus);
  const normaliseAnswer = (candidate) => candidate
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s\-_'’·.]+/g, "")
    .trim();

  const updateProgress = () => {
    const complete = Object.values(learning).filter(Boolean).length;
    steps.forEach((step) => {
      const completeStep = learning[step.dataset.comixStep];
      step.classList.toggle("is-complete", completeStep);
      step.classList.toggle("is-active", !completeStep && ["notice", "recall", "reuse"].find((name) => !learning[name]) === step.dataset.comixStep);
    });
    if (progressLabel) progressLabel.textContent = ui.progress.replace("{count}", String(complete));
    if (sessionLabel) sessionLabel.textContent = ui.session.replace("{count}", String(completedScenes.size));
  };

  const starText = (count) => `${"★".repeat(count)}${"☆".repeat(3 - count)}`;
  const totalStars = () => Object.values(sceneStars).reduce((sum, value) => sum + value, 0);
  const allTargets = () => {
    const words = new Map();
    sceneOrder.forEach((sceneName) => {
      const example = currentMode().scenes[sceneName];
      [...example.light, ...example.rich].forEach((part) => {
        if (typeof part !== "string" && !words.has(part.word)) words.set(part.word, part);
      });
    });
    return [...words.values()];
  };
  const progressPanel = demo.querySelector("[data-comix-progress]");
  const collectionPanel = document.createElement("div");
  collectionPanel.className = "comix-collection";
  collectionPanel.setAttribute("aria-live", "polite");
  progressPanel?.after(collectionPanel);
  const renderCollection = () => {
    const targets = allTargets();
    const have = collected[mode];
    collectionPanel.replaceChildren();
    const head = document.createElement("div");
    head.className = "comix-collection-head";
    const label = document.createElement("strong");
    label.textContent = ui.collection.replace("{count}", String(targets.filter((t) => have.has(t.word)).length)).replace("{total}", String(targets.length));
    const stars = document.createElement("span");
    stars.textContent = ui.sessionStars.replace("{count}", String(totalStars()));
    head.append(label, stars);
    const list = document.createElement("ul");
    targets.forEach((target) => {
      const item = document.createElement("li");
      const found = have.has(target.word);
      item.className = found ? "is-found" : "";
      item.lang = currentMode().language === "en" ? "ja" : "en";
      item.textContent = found ? target.word : "?";
      if (found) item.title = target.meaning;
      list.append(item);
    });
    const hint = document.createElement("p");
    hint.textContent = targets.every((t) => have.has(t.word)) ? ui.starRule : ui.collectionHint;
    collectionPanel.append(head, list, hint);
  };
  const collect = (word) => {
    if (!word || collected[mode].has(word)) return;
    collected[mode].add(word);
    renderCollection();
    collectionPanel.querySelectorAll("li.is-found").forEach((item) => {
      if (item.textContent === word) item.classList.add("is-new");
    });
  };

  const startRecap = () => {
    if (!completePanel) return;
    const everyone = allTargets();
    const seen = everyone.filter((target) => collected[mode].has(target.word));
    const pool = seen.length >= 3 ? seen : everyone;
    const questions = [...pool].sort(() => Math.random() - 0.5).slice(0, 5);
    let index = 0;
    let score = 0;
    const box = document.createElement("div");
    box.className = "comix-recap";
    completePanel.replaceChildren(box);
    const ask = () => {
      box.replaceChildren();
      const kicker = document.createElement("span");
      kicker.textContent = ui.recapKicker;
      const title = document.createElement("strong");
      title.textContent = ui.recapTitle;
      box.append(kicker, title);
      if (index >= questions.length) {
        const result = document.createElement("p");
        result.className = "comix-recap-score";
        result.textContent = ui.recapScore.replace("{score}", String(score)).replace("{total}", String(questions.length));
        const comment = document.createElement("p");
        comment.textContent = ui.recapResults[score === questions.length ? 3 : score >= 3 ? 2 : score >= 2 ? 1 : 0];
        const again = document.createElement("button");
        again.type = "button";
        again.textContent = ui.restart;
        again.addEventListener("click", () => {
          completedScenes.clear();
          Object.keys(sceneStars).forEach((key) => delete sceneStars[key]);
          scene = sceneOrder[0];
          restoreCompletePanel();
          resetLearning();
          updateButtons();
          render();
          passage?.focus({ preventScroll: true });
        });
        box.append(result, comment, again);
        if (score === questions.length) {
          demo.classList.add("is-celebrating");
          window.setTimeout(() => demo.classList.remove("is-celebrating"), 900);
        }
        return;
      }
      const target = questions[index];
      const intro = document.createElement("p");
      intro.textContent = index === 0 ? ui.recapIntro : "";
      const prompt = document.createElement("p");
      prompt.className = "comix-recap-question";
      prompt.textContent = ui.recapQuestion.replace("{number}", String(index + 1)).replace("{total}", String(questions.length)).replace("{word}", target.word);
      const options = [target, ...everyone.filter((t) => t.meaning !== target.meaning).sort(() => Math.random() - 0.5).slice(0, 2)]
        .sort(() => Math.random() - 0.5);
      const row = document.createElement("div");
      row.className = "comix-demo-reuse-options";
      const note = document.createElement("p");
      note.className = "comix-demo-reuse-feedback";
      note.setAttribute("aria-live", "polite");
      options.forEach((option) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = option.meaning;
        button.addEventListener("click", () => {
          const correct = option === target;
          if (correct) score += 1;
          row.querySelectorAll("button").forEach((item) => { item.disabled = true; });
          button.classList.add(correct ? "is-correct" : "is-incorrect");
          note.textContent = correct ? ui.recapCorrect : ui.recapIncorrect.replace("{word}", target.word).replace("{meaning}", target.meaning);
          note.classList.toggle("is-incorrect", !correct);
          collect(target.word);
          index += 1;
          window.setTimeout(ask, correct ? 700 : 1500);
        });
        row.append(button);
      });
      if (intro.textContent) box.append(intro);
      box.append(prompt, row, note);
      row.querySelector("button")?.focus({ preventScroll: true });
    };
    ask();
  };
  const completeTemplate = completePanel ? [...completePanel.childNodes] : [];
  const restoreCompletePanel = () => {
    if (completePanel && !completePanel.contains(completeTitle)) completePanel.replaceChildren(...completeTemplate);
  };

  const setFeedback = (message = "", isIncorrect = false) => {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.classList.toggle("is-incorrect", isIncorrect);
    feedback.classList.toggle("is-correct", Boolean(message) && !isIncorrect);
  };

  const showWordCard = (target) => {
    if (!wordCard) return;
    wordCard.hidden = false;
    if (wordTitle) wordTitle.textContent = [target.word, target.reading && `· ${target.reading}`, target.romaji && `(${target.romaji})`].filter(Boolean).join(" ");
    if (wordMeaning) wordMeaning.textContent = `${ui.meaningLabel}${ui.colon || ": "}${target.meaning}`;
    if (wordExample) wordExample.textContent = target.example ? `${ui.exampleLabel}${ui.colon || ": "}${target.example} — ${target.translation}` : "";
    if (wordWhy) wordWhy.textContent = `${ui.whyLabel}${ui.colon || ": "}${demo.dataset.comixUi !== "en" ? ui.whyGeneric : (target.why || ui.whyGeneric)}`;
    learning.notice = true;
    collect(target.word);
    updateProgress();
  };

  const renderTargets = (targets) => {
    if (!targetList) return;
    targetList.replaceChildren();
    targetList.hidden = !meaningsVisible;
    targets.forEach((target) => {
      const item = document.createElement("span");
      item.textContent = `${target.word} · ${target.meaning}`;
      targetList.append(item);
    });
  };

  const answerChoiceValues = () => {
    const values = sceneOrder.map((sceneName) => {
      const example = currentMode().scenes[sceneName];
      const target = example.light.find((part) => typeof part !== "string" && part.word === example.focus);
      return target?.word;
    }).filter(Boolean);
    const offset = sceneOrder.indexOf(scene);
    return [...values.slice(offset), ...values.slice(0, offset)];
  };

  const renderAnswerChoices = () => {
    if (!answerChoices || !choiceToggle) return;
    answerChoices.replaceChildren();
    answerChoices.hidden = !choicesVisible;
    choiceToggle.textContent = choicesVisible ? ui.choicesHide : ui.choicesShow;
    choiceToggle.setAttribute("aria-expanded", String(choicesVisible));
    if (!choicesVisible) return;
    answerChoiceValues().forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = option;
      button.addEventListener("click", () => {
        answer.value = option;
        checkAnswer();
        const correct = normaliseAnswer(option) === normaliseAnswer(currentTarget()?.word || "");
        button.classList.toggle("is-incorrect", !correct);
        if (correct) {
          answerChoices.querySelectorAll("button").forEach((item) => {
            item.disabled = true;
            item.classList.toggle("is-correct", item === button);
          });
        }
      });
      answerChoices.append(button);
    });
  };

  const renderReuse = () => {
    const example = currentExample();
    if (!reuse || !reuseQuestion || !reuseOptions) return;
    reuse.hidden = !learning.recall;
    reuseQuestion.textContent = example.reuse.question;
    reuseOptions.replaceChildren();
    if (reuseFeedback) reuseFeedback.textContent = "";
    example.reuse.options.forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = option;
      button.addEventListener("click", () => {
        const correct = option === example.reuse.answer;
        if (reuseFeedback) {
          reuseFeedback.textContent = correct ? ui.reuseCorrect : ui.reuseIncorrect;
          reuseFeedback.classList.toggle("is-incorrect", !correct);
        }
        if (correct) {
          learning.reuse = true;
          completedScenes.add(scene);
          document.dispatchEvent(new CustomEvent("identity:stamp", { detail: { id: "code-mixing" } }));
          demo.classList.add("is-celebrating");
          window.setTimeout(() => demo.classList.remove("is-celebrating"), 900);
          updateButtons();
          reuseOptions.querySelectorAll("button").forEach((item) => { item.disabled = true; });
          if (completePanel) completePanel.hidden = false;
          if (completeTitle) completeTitle.textContent = ui.completeTitle;
          const stars = attempts <= 1 && hintLevel === 0 && !meaningsVisible ? 3 : attempts <= 2 && hintLevel <= 1 ? 2 : 1;
          sceneStars[scene] = Math.max(sceneStars[scene] || 0, stars);
          if (completeBody) {
            const attemptText = attempts === 1
              ? ui.attemptOnce
              : ui.attemptMany.replace("{count}", String(attempts));
            completeBody.textContent = `${ui.completeBody.replace("{attempts}", attemptText)} ${ui.sceneStars.replace("{stars}", starText(stars))}`;
          }
          if (nextButton) nextButton.textContent = completedScenes.size === sceneOrder.length ? ui.restart : ui.nextScene;
          completePanel?.querySelector(".comix-recap-start")?.remove();
          if (completedScenes.size === sceneOrder.length && completePanel) {
            const recapButton = document.createElement("button");
            recapButton.type = "button";
            recapButton.className = "comix-recap-start";
            recapButton.textContent = ui.recapButton;
            recapButton.addEventListener("click", startRecap);
            nextButton?.before(recapButton);
          }
          renderCollection();
          updateButtons();
          updateProgress();
        }
      });
      reuseOptions.append(button);
    });
  };

  const render = () => {
    const example = currentExample();
    const parts = example[density];
    const targets = parts.filter((part) => typeof part !== "string");
    if (!passage || !question || !answer) return;
    passage.replaceChildren();
    passage.lang = currentMode().language;
    parts.forEach((part) => {
      if (typeof part === "string") {
        passage.append(document.createTextNode(part));
        return;
      }
      const word = document.createElement("button");
      word.type = "button";
      word.className = "comix-target-word";
      word.textContent = part.word;
      word.setAttribute("aria-label", `${part.word}: ${part.meaning}`);
      word.addEventListener("click", () => {
        word.classList.add("is-revealed");
        word.textContent = `${part.word} · ${part.meaning}`;
        showWordCard(part);
      });
      passage.append(word);
    });
    question.textContent = ui.questions[mode][scene];
    const mission = ui.missions[scene];
    if (missionKicker) missionKicker.textContent = mission.kicker;
    if (missionTitle) missionTitle.textContent = mission.title;
    if (missionBody) missionBody.textContent = mission.body;
    if (answerNote) answerNote.textContent = ui.answerNotes[mode];
    if (methodNote) methodNote.textContent = ui.summaries[mode].replace("{count}", String(targets.length));
    answer.value = "";
    attempts = 0;
    setFeedback();
    if (wordCard) wordCard.hidden = true;
    if (completePanel) completePanel.hidden = true;
    if (hintText) {
      hintText.hidden = true;
      hintText.textContent = "";
    }
    if (hintButton) hintButton.textContent = ui.hintButton;
    restoreCompletePanel();
    completePanel?.querySelector(".comix-recap-start")?.remove();
    renderTargets(targets);
    renderAnswerChoices();
    renderReuse();
    renderCollection();
    updateProgress();
  };

  const resetLearning = (resetSession = false) => {
    meaningsVisible = false;
    attempts = 0;
    hintLevel = 0;
    choicesVisible = false;
    if (hintButton) hintButton.disabled = false;
    learning = { read: true, notice: false, recall: false, reuse: false };
    if (resetSession) {
      completedScenes.clear();
      Object.keys(sceneStars).forEach((key) => delete sceneStars[key]);
    }
  };

  const updateButtons = () => {
    modeButtons.forEach((button) => {
      const active = button.dataset.comixMode === mode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    sceneButtons.forEach((button) => {
      const active = button.dataset.comixScene === scene;
      button.classList.toggle("is-active", active);
      button.classList.toggle("is-complete", completedScenes.has(button.dataset.comixScene));
      button.setAttribute("aria-pressed", String(active));
      let badge = button.querySelector(".comix-scene-stars");
      const earned = sceneStars[button.dataset.comixScene];
      if (earned && !badge) {
        badge = document.createElement("span");
        badge.className = "comix-scene-stars";
        badge.setAttribute("aria-hidden", "true");
        button.append(badge);
      }
      if (badge) {
        if (earned) badge.textContent = ` ${starText(earned)}`;
        else badge.remove();
      }
    });
    densityButtons.forEach((button) => {
      const active = button.dataset.comixDensity === density;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  };

  const checkAnswer = () => {
    const value = normaliseAnswer(answer?.value || "");
    if (!value) return setFeedback(ui.empty, true);
    attempts += 1;
    const correct = currentExample().answer.some((accepted) => normaliseAnswer(accepted) === value);
    setFeedback(correct ? ui.correct : ui.incorrect, !correct);
    if (correct) {
      learning.notice = true;
      learning.recall = true;
      collect(currentTarget()?.word);
      renderReuse();
      updateProgress();
    } else {
      const target = currentExample()[density].find((part) => typeof part !== "string" && part.word === currentExample().focus);
      if (target) showWordCard(target);
    }
  };

  modeButtons.forEach((button) => button.addEventListener("click", () => {
    mode = button.dataset.comixMode;
    resetLearning(true);
    updateButtons();
    render();
  }));
  sceneButtons.forEach((button) => button.addEventListener("click", () => {
    scene = button.dataset.comixScene;
    resetLearning();
    updateButtons();
    render();
  }));
  densityButtons.forEach((button) => button.addEventListener("click", () => {
    density = button.dataset.comixDensity;
    resetLearning(true);
    updateButtons();
    render();
  }));
  reveal?.addEventListener("click", () => {
    meaningsVisible = true;
    const target = currentExample()[density].find((part) => typeof part !== "string" && part.word === currentExample().focus);
    if (target) showWordCard(target);
    renderTargets(currentExample()[density].filter((part) => typeof part !== "string"));
  });
  startButton?.addEventListener("click", () => {
    mode = startMode;
    scene = "arrival";
    density = "light";
    resetLearning(true);
    updateButtons();
    render();
    if (startStatus) startStatus.textContent = ui.startReady;
    passage?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => passage?.focus({ preventScroll: true }), 350);
  });
  choiceToggle?.addEventListener("click", () => {
    choicesVisible = !choicesVisible;
    renderAnswerChoices();
  });
  hintButton?.addEventListener("click", () => {
    const target = currentTarget();
    if (!target || !hintText) return;
    hintLevel = Math.min(3, hintLevel + 1);
    hintText.hidden = false;
    learning.notice = true;
    if (hintLevel === 1) {
      hintText.textContent = ui.hints.context.replace("{clue}", ui.missions[scene].clue);
      hintButton.textContent = ui.hintNext;
    } else if (hintLevel === 2) {
      hintText.textContent = mode === "en-ja"
        ? ui.hints.reading.replace("{reading}", [target.reading, target.romaji && `(${target.romaji})`].filter(Boolean).join(" "))
        : ui.hints.letters.replace("{letter}", target.word.charAt(0).toUpperCase()).replace("{count}", String(target.word.length));
      hintButton.textContent = ui.hintFinal;
    } else {
      hintText.textContent = ui.hints.answer.replace("{answer}", target.word);
      choicesVisible = true;
      renderAnswerChoices();
      hintButton.disabled = true;
      showWordCard(target);
    }
    updateProgress();
  });
  check?.addEventListener("click", checkAnswer);
  answer?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") checkAnswer();
  });
  nextButton?.addEventListener("click", () => {
    if (completedScenes.size === sceneOrder.length) {
      completedScenes.clear();
      Object.keys(sceneStars).forEach((key) => delete sceneStars[key]);
      scene = sceneOrder[0];
    } else {
      const nextIncomplete = sceneOrder.find((item) => !completedScenes.has(item));
      scene = nextIncomplete || sceneOrder[0];
    }
    resetLearning();
    updateButtons();
    render();
    passage?.focus({ preventScroll: true });
  });
  updateButtons();
  render();
});

const teachingDesignStudioCopy = {
  en: {
    studioName: "Teaching Design Studio",
    challengeAria: "Teaching problem",
    duration: "15-minute activity",
    copySuccess: "Activity outline copied. Adapt it to your own context.",
    copyFallback: "Copying is not available in this browser. Select the outline and copy it manually.",
    remixStatus: "A fresh combination is ready. Keep it, or change any choice.",
    levers: {
      purpose: { label: "Purpose", choices: ["Notice a pattern", "Compare two interpretations", "Make a justified choice"] },
      task: { label: "Task", choices: ["Annotate a short example", "Sort two possible responses", "Draft a two-sentence explanation"] },
      time: { label: "Time", choices: ["4 min think + 6 min share", "7 min group work + 3 min debrief", "10 min draft + 5 min revision"] },
      grouping: { label: "Grouping", choices: ["Alone → pairs", "Pairs → whole room", "Groups of three"] },
      product: { label: "Product", choices: ["One named observation", "A two-sentence claim", "One revised instruction"] },
    },
    challenges: [
      {
        id: "quiet",
        title: "The room is quiet",
        deck: "Students know the content, but few voices enter the discussion.",
        outputTitle: "From silent thinking to a shared observation",
        summary: "Give everyone a private first move, then a low-stakes bridge into dialogue.",
        defaults: [2, 0, 0, 0, 0],
      },
      {
        id: "lecture",
        title: "The explanation is too long",
        deck: "You want to interrupt a lecture without losing the thread.",
        outputTitle: "Pause the explanation; make the idea visible",
        summary: "Replace one stretch of explanation with a short act of interpretation.",
        defaults: [0, 1, 1, 2, 1],
      },
      {
        id: "emi",
        title: "Teaching through English",
        deck: "Students are handling disciplinary content and an additional language at the same time.",
        outputTitle: "Make understanding visible before moving on",
        summary: "Give participants time to phrase the concept, compare it, and revise it together.",
        defaults: [1, 2, 2, 0, 2],
      },
    ],
  },
  pl: {
    studioName: "Studio projektowania zajęć",
    challengeAria: "Problem dydaktyczny",
    duration: "Aktywność na 15 minut",
    copySuccess: "Konspekt aktywności został skopiowany. Dostosuj go do własnego kontekstu.",
    copyFallback: "Ta przeglądarka nie pozwala na kopiowanie. Zaznacz konspekt i skopiuj go ręcznie.",
    remixStatus: "Nowe połączenie jest gotowe. Zachowaj je albo zmień dowolną decyzję.",
    levers: {
      purpose: { label: "Cel", choices: ["Zauważenie wzorca", "Porównanie dwóch interpretacji", "Podjęcie uzasadnionej decyzji"] },
      task: { label: "Zadanie", choices: ["Oznaczenie krótkiego przykładu", "Uporządkowanie dwóch możliwych odpowiedzi", "Napisanie dwuzdaniowego wyjaśnienia"] },
      time: { label: "Czas", choices: ["4 minuty samodzielnie + 6 minut w parach", "7 minut w grupie + 3 minuty omówienia", "10 minut szkicu + 5 minut poprawy"] },
      grouping: { label: "Sposób pracy", choices: ["Samodzielnie → w parach", "W parach → na forum", "W grupach trzyosobowych"] },
      product: { label: "Rezultat", choices: ["Jedna jasno nazwana obserwacja", "Dwuzdaniowa teza", "Jedna poprawiona instrukcja"] },
    },
    challenges: [
      {
        id: "quiet",
        title: "W sali jest cicho",
        deck: "Studenci znają treść, ale niewiele osób włącza się do rozmowy.",
        outputTitle: "Od cichego namysłu do wspólnej obserwacji",
        summary: "Najpierw daj każdej osobie chwilę na samodzielne zastanowienie, a potem stwórz bezpieczne przejście do rozmowy.",
        defaults: [2, 0, 0, 0, 0],
      },
      {
        id: "lecture",
        title: "Wyjaśnienie trwa za długo",
        deck: "Chcesz przerwać wykład, nie gubiąc jednak głównego wątku.",
        outputTitle: "Zatrzymaj wyjaśnienie i pokaż, że idea została zrozumiana",
        summary: "Zastąp jeden fragment wykładu krótkim zadaniem wymagającym interpretacji.",
        defaults: [0, 1, 1, 2, 1],
      },
      {
        id: "emi",
        title: "Nauczanie przedmiotowe po angielsku",
        deck: "Studenci jednocześnie pracują z treścią dyscypliny i dodatkowym językiem.",
        outputTitle: "Uczyń rozumienie widocznym, zanim pójdziesz dalej",
        summary: "Daj uczestnikom czas na sformułowanie pojęcia, porównanie go i wspólne dopracowanie.",
        defaults: [1, 2, 2, 0, 2],
      },
    ],
  },
  ja: {
    studioName: "授業設計スタジオ",
    challengeAria: "授業の課題",
    duration: "15分の活動",
    copySuccess: "活動案をコピーしました。自分の文脈に合わせて調整してください。",
    copyFallback: "このブラウザではコピーできません。活動案を選択して手動でコピーしてください。",
    remixStatus: "新しい組み合わせを作りました。このまま使うことも、一つずつ変更することもできます。",
    levers: {
      purpose: { label: "目的", choices: ["一つのパターンに気づく", "二つの解釈を比べる", "根拠のある判断を行う"] },
      task: { label: "課題", choices: ["短い例に注釈を付ける", "二つの応答を整理する", "二文で説明を書く"] },
      time: { label: "時間", choices: ["個人で4分 + 共有6分", "グループで7分 + 振り返り3分", "下書き10分 + 修正5分"] },
      grouping: { label: "グループ編成", choices: ["個人 → ペア", "ペア → 全体", "3人グループ"] },
      product: { label: "成果物", choices: ["名前を付けた一つの観察", "二文の主張", "改善した一つの指示文"] },
    },
    challenges: [
      {
        id: "quiet",
        title: "教室が静かすぎる",
        deck: "内容は分かっているのに、話し合いに入る人が少ない状況です。",
        outputTitle: "静かな思考から、共有できる観察へ",
        summary: "まず個人で考える入口をつくり、その後に負担の小さい対話の橋をかけます。",
        defaults: [2, 0, 0, 0, 0],
      },
      {
        id: "lecture",
        title: "説明が長くなりすぎる",
        deck: "話の流れを失わずに、講義を途中で切り替えたい状況です。",
        outputTitle: "説明を一度止め、理解を見える形にする",
        summary: "説明の一部を、短い解釈の行為に置き換えます。",
        defaults: [0, 1, 1, 2, 1],
      },
      {
        id: "emi",
        title: "英語で専門科目を教える",
        deck: "学生は専門内容と追加言語を同時に扱っています。",
        outputTitle: "先に理解を見える形にしてから進む",
        summary: "概念を言葉にし、比べ、共同で修正する時間をつくります。",
        defaults: [1, 2, 2, 0, 2],
      },
    ],
  },
};

document.querySelectorAll("[data-design-studio]").forEach((studio) => {
  const challengeList = studio.querySelector("[data-design-challenges]");
  const leverList = studio.querySelector("[data-design-levers]");
  const outputDuration = studio.querySelector("[data-design-output-duration]");
  const outputTitle = studio.querySelector("[data-design-output-title]");
  const outputSummary = studio.querySelector("[data-design-output-summary]");
  const outputParts = studio.querySelector("[data-design-output-parts]");
  const copyButton = studio.querySelector("[data-design-copy]");
  const remixButton = studio.querySelector("[data-design-remix]");
  const copyStatus = studio.querySelector("[data-design-copy-status]");
  const requestedChallenge = new URLSearchParams(window.location.search).get("design");
  let selectedChallengeId = ["quiet", "lecture", "emi"].includes(requestedChallenge) ? requestedChallenge : "quiet";
  let selections = [...(teachingDesignStudioCopy.en.challenges.find((challenge) => challenge.id === selectedChallengeId)?.defaults || [2, 0, 0, 0, 0])];

  const currentLanguage = () => ["pl", "ja"].includes(document.documentElement.lang)
    ? document.documentElement.lang
    : "en";
  const currentData = () => teachingDesignStudioCopy[currentLanguage()];
  const selectedChallenge = () => currentData().challenges
    .find((challenge) => challenge.id === selectedChallengeId) || currentData().challenges[0];

  const outlineText = () => {
    const data = currentData();
    const challenge = selectedChallenge();
    const leverEntries = Object.entries(data.levers);
    return [
      data.studioName,
      "",
      challenge.outputTitle,
      challenge.summary,
      "",
      ...leverEntries.map(([, lever], index) => `${lever.label}: ${lever.choices[selections[index]]}`),
    ].join("\n");
  };

  const render = () => {
    const data = currentData();
    const challenge = selectedChallenge();
    const leverEntries = Object.entries(data.levers);
    if (!challengeList || !leverList || !outputParts) return;

    challengeList.setAttribute("aria-label", data.challengeAria);
    challengeList.replaceChildren();
    data.challenges.forEach((item) => {
      const button = document.createElement("button");
      const title = document.createElement("strong");
      const deck = document.createElement("span");
      const isSelected = item.id === challenge.id;
      button.type = "button";
      button.className = "design-studio-challenge";
      button.setAttribute("role", "radio");
      button.setAttribute("aria-checked", String(isSelected));
      button.classList.toggle("is-selected", isSelected);
      title.textContent = item.title;
      deck.textContent = item.deck;
      button.append(title, deck);
      button.addEventListener("click", () => {
        selectedChallengeId = item.id;
        selections = [...item.defaults];
        if (copyStatus) copyStatus.textContent = "";
        render();
      });
      challengeList.append(button);
    });

    leverList.replaceChildren();
    leverEntries.forEach(([, lever], leverIndex) => {
      const group = document.createElement("section");
      const heading = document.createElement("h4");
      const options = document.createElement("div");
      group.className = "design-studio-lever";
      heading.textContent = lever.label;
      options.className = "design-studio-options";
      lever.choices.forEach((choice, choiceIndex) => {
        const option = document.createElement("button");
        const isSelected = selections[leverIndex] === choiceIndex;
        option.type = "button";
        option.className = "design-studio-choice";
        option.textContent = choice;
        option.setAttribute("aria-pressed", String(isSelected));
        option.classList.toggle("is-selected", isSelected);
        option.addEventListener("click", () => {
          selections[leverIndex] = choiceIndex;
          if (copyStatus) copyStatus.textContent = "";
          render();
        });
        options.append(option);
      });
      group.append(heading, options);
      leverList.append(group);
    });

    if (outputDuration) outputDuration.textContent = data.duration;
    if (outputTitle) outputTitle.textContent = challenge.outputTitle;
    if (outputSummary) outputSummary.textContent = challenge.summary;
    outputParts.replaceChildren();
    leverEntries.forEach(([, lever], index) => {
      const pair = document.createElement("div");
      const term = document.createElement("dt");
      const definition = document.createElement("dd");
      term.textContent = lever.label;
      definition.textContent = lever.choices[selections[index]];
      pair.append(term, definition);
      outputParts.append(pair);
    });
  };

  copyButton?.addEventListener("click", async () => {
    document.dispatchEvent(new CustomEvent("identity:stamp", { detail: { id: "classroom-architect" } }));
    try {
      await navigator.clipboard.writeText(outlineText());
      if (copyStatus) copyStatus.textContent = currentData().copySuccess;
    } catch {
      if (copyStatus) copyStatus.textContent = currentData().copyFallback;
    }
  });

  remixButton?.addEventListener("click", () => {
    const challenges = currentData().challenges;
    const nextChallenge = challenges[Math.floor(Math.random() * challenges.length)];
    selectedChallengeId = nextChallenge.id;
    selections = Object.values(currentData().levers).map((lever) => Math.floor(Math.random() * lever.choices.length));
    render();
    if (copyStatus) copyStatus.textContent = currentData().remixStatus;
  });

  document.addEventListener("identity:languagechange", render);
  render();
});

const writingGamebookCopy = {
  en: {
    scene: "Scene {step}",
    notebook: "Notebook",
    energy: "Field energy",
    energyLow: "last reserves",
    pressPass: "Press pass",
    notebookEmpty: "No observations yet — which is already an observation.",
    possibleLead: "A possible opening line",
    editorialMove: "What the route taught you",
    restart: "Start with a clean notebook",
    replay: "Try a different final choice",
    back: "Undo last choice",
    route: "Route so far",
    discoveries: "Endings found",
    scorecard: "Reporter scorecard",
    copyLead: "Copy opening line",
    copiedLead: "Opening line copied",
    copyLeadFallback: "Select the line and copy it manually.",
    scoreLabels: ["Observation", "Access", "Human detail", "Stamina"],
    notes: {
      crowd: "the moving crowd",
      queue: "the queue as ritual",
      missingInvite: "the vanished invitation",
      quietBooth: "the quiet booth",
      water: "very shiny water",
      student: "a young developer",
      redWire: "the red wire",
      merch: "the merchandise queue",
      train: "the train past Chiba",
      player: "what players actually do",
    },
    start: {
      title: "Makuhari Messe. One press pass; too many stories.",
      body: "You arrive with a notebook, a badge, four hours, and the unreasonable belief that you can be everywhere. The public entrance resembles a moving wall of people. Somewhere inside, a scheduled invitation may or may not still exist. At the far edge of the hall, a small booth looks almost calm.",
      choices: [
        { label: "Read the crowd before fighting it", detail: "Treat the entrance as the first scene, not an obstacle on the way to one.", next: "crowd", note: "crowd", energy: -1 },
        { label: "Chase the invitation that may have vanished", detail: "Your name is on an old email. That is not the same as having a meeting.", next: "invite", note: "missingInvite", energy: -1 },
        { label: "Walk toward the quiet end of the hall", detail: "Ignore the loudest thing for now and look for the person with time to talk.", next: "sideHall", note: "quietBooth", energy: 0 },
      ],
    },
    crowd: {
      title: "The crowd has a logic. It is just not your logic.",
      body: "The line moves three metres, stops for eleven minutes, and then reveals that half of it is waiting for a limited tote bag. A staff member points in three directions at once. You can now either document the absurdity, attempt to enter like a professional, or accept that your real story may be happening at the door.",
      choices: [
        { label: "Ask how the line actually works", detail: "There is a difference between a queue and a social experiment with lanyards.", next: "queueLogic", note: "queue", energy: -1 },
        { label: "Use the press entrance and listen as you go", detail: "You may get inside. You may also learn why the entrance is the whole story.", next: "showFloor", note: "player", energy: -1 },
        { label: "Leave the battle for a smaller story", detail: "The show is large enough that walking away can be a reporting decision.", next: "sideHall", note: "quietBooth", energy: 0 },
      ],
    },
    queueLogic: {
      title: "The queue is not failing. It is doing exactly what a spectacle needs it to do.",
      body: "People compare wait times, trade tips, and take photos of the sign that warns them that the wait will be long. You write down a line that might become a lead. Then a new wave of visitors arrives, and the entrance becomes its own boss fight.",
      choices: [
        { label: "Enter before the next wave closes the gap", detail: "You have one clean opening. It will not remain clean.", next: "showFloor", note: "crowd", energy: -1 },
        { label: "Stay outside and write the crowd story", detail: "Sometimes the honest ending is that the event was too large to enter properly.", next: "crowdEnd", note: "queue", energy: -1 },
        { label: "Remember the missing invitation", detail: "A named contact sounds suddenly more useful than a perfectly observed queue.", next: "invite", note: "missingInvite", energy: -1 },
      ],
    },
    invite: {
      title: "The invitation exists. The person who sent it has disappeared into the global PR cloud.",
      body: "Your inbox contains an old confirmation, a venue name, and no useful reply. At the desk, nobody can quite decide whether this makes you an honoured guest or a man with an unusually optimistic phone. You could negotiate, stop refreshing, or retreat to the part of the show where no one has a schedule.",
      choices: [
        { label: "Show the email and politely improvise", detail: "A press badge, a careful smile, and the phrase ‘perhaps there has been a misunderstanding’. ", next: "showFloor", note: "missingInvite", energy: -1 },
        { label: "Stop refreshing and find an indie booth", detail: "The small stories do not usually require a calendar invitation.", next: "sideHall", note: "quietBooth", energy: 0 },
        { label: "Refresh one more time", detail: "It is never just one more time. It is a whole afternoon of refreshes.", next: "inboxEnd", note: "missingInvite", energy: -2 },
      ],
    },
    sideHall: {
      title: "At the edge of the hall, the volume drops — and the details get louder.",
      body: "A student team is explaining a handmade game to three people. Nearby, a booth sells a shirt that has somehow acquired a two-hour queue. Farther on, a giant display promises a demo so spectacular that even the queue has a queue. Your notebook is finally useful; your feet are less convinced.",
      choices: [
        { label: "Ask the student team how they made the game", detail: "Start with the maker rather than the marketing copy.", next: "studentProject", note: "student", energy: 0 },
        { label: "Investigate the merchandise queue", detail: "A physical object can explain a fandom, or consume the rest of your day.", next: "merchLine", note: "merch", energy: -1 },
        { label: "Return to the enormous demo", detail: "You have avoided it long enough. The spectacle has noticed.", next: "showFloor", note: "crowd", energy: -1 },
      ],
    },
    showFloor: {
      title: "Inside, every screen is trying to become your whole article.",
      body: "A closed demonstration offers new hardware, a major game promises a legendary fifteen-minute slot, and a student project on a folding table has a suspicious-looking box with one red wire. You do not have time for all of them. That is the point.",
      choices: [
        { label: "Enter the closed demo about ‘very shiny water’", detail: "Technical progress is real; so is the question of how to describe it without sounding like a brochure.", next: "waterDemo", note: "water", energy: -1 },
        { label: "Sit down at the red-wire student project", detail: "There may be a bomb. There is definitely a cardboard controller.", next: "studentProject", note: "redWire", energy: 0 },
        { label: "Join the legendary game queue", detail: "Twenty minutes of play may cost you several hours and your remaining personality.", next: "monsterLine", note: "queue", energy: -2 },
      ],
    },
    waterDemo: {
      title: "The water is, undeniably, very shiny.",
      body: "A host explains light, droplets, reflections, and the future. Someone repeats that the water is ‘very shiny now’. You could ask for specifications, make a small joke about fishing in it, or watch the room instead of the screen. Each option gives you a different article — and a different degree of social risk.",
      choices: [
        { label: "Ask what changed technically", detail: "Useful information, though the answer may sound like a press release in a lab coat.", next: "detail", note: "water", energy: -1 },
        { label: "Ask whether you can fish in the water now", detail: "An unnecessary question can still reveal whether a room is capable of laughing.", next: "humanMoment", note: "water", energy: 0 },
        { label: "Watch the people, not the pixels", detail: "A collective lean forward is sometimes better evidence than a spec sheet.", next: "humanMoment", note: "player", energy: 0 },
      ],
    },
    studentProject: {
      title: "The student project has a red wire. Naturally, you are invited to choose.",
      body: "The team explains that the wrong decision will trigger a theatrical consequence. The right decision will probably do the same, but with less steam. Their enthusiasm is immediate, slightly chaotic, and much more memorable than the huge booth behind them.",
      choices: [
        { label: "Cut the red wire", detail: "It is the obvious choice. That is why it is almost certainly the wrong one.", next: "redWireEnd", note: "redWire", energy: 0 },
        { label: "Ask how they built the controller", detail: "Follow the labour, the uncertainty, and the reasons someone makes a game at all.", next: "detail", note: "student", energy: 0 },
        { label: "Hand the tool back and observe players", detail: "Watch what happens when strangers become a temporary audience.", next: "humanMoment", note: "player", energy: 0 },
      ],
    },
    monsterLine: {
      title: "The demo is fifteen minutes. The waiting time is an entire minor novel.",
      body: "You have progressed far enough to see the screen and not far enough to remember why you began. Around you, strangers debate combat systems, compare snacks, and calculate whether the game is worth the loss of an afternoon. This is excellent material. It is also your last useful hour.",
      choices: [
        { label: "Stay and write from inside the queue", detail: "The wait becomes the feature: anticipation, devotion, and logistics in one air-conditioned corridor.", next: "detail", note: "queue", energy: -1 },
        { label: "Escape toward the train before your body protests", detail: "The report can survive. Your connection at Chiba may not.", next: "trainEnd", note: "train", energy: -1 },
        { label: "Leave and buy the ridiculous shirt instead", detail: "There are worse editorial decisions, although they are difficult to name right now.", next: "merchLine", note: "merch", energy: -1 },
      ],
    },
    merchLine: {
      title: "The shirt is limited. Your time is more limited.",
      body: "The line contains collectors, tired journalists, and at least one person who has clearly done this before. You begin to understand that objects are not souvenirs here: they are proof that someone was present. Your notebook catches the thought just as your energy starts to leave the building.",
      choices: [
        { label: "Write about the object and walk away", detail: "A small purchase can be a portable history of a much larger event.", next: "detail", note: "merch", energy: -1 },
        { label: "Stay until the last train becomes a rumour", detail: "You know exactly how this story ends: sleeping past your station.", next: "trainEnd", note: "train", energy: -2 },
      ],
    },
    humanMoment: {
      title: "The room laughs. That is more useful than the perfect quotation.",
      body: "For a moment, the event becomes a room full of people rather than a machine for releasing products. You write down the response — the pause, the grin, the person translating a joke for a friend. This is the material that makes context feel lived rather than announced.",
      choices: [
        { label: "Keep the small detail and turn it into a lead", detail: "Trust the scene. Explain the industry later.", next: "detail", note: "player", energy: 0 },
        { label: "Chase one more major story", detail: "The desire to be everywhere is the final boss of field reporting.", next: "trainEnd", note: "train", energy: -2 },
      ],
    },
    detail: {
      kind: "Your field note became a feature",
      title: "You stop looking for the definitive story and find the usable one.",
      body: "The notebook now contains fragments instead of a grand theory: a queue, an awkward invitation, a young maker, an absurd wire, a line about water. Back at the desk, that is enough. The work is to arrange these details until the reader can enter the place and see why it mattered.",
      lesson: "Editorial move: strong reporting is not collecting everything. It is choosing the details that allow a larger world to appear.",
      lead: "The Tokyo Game Show did not begin with a trailer. It began with",
    },
    crowdEnd: {
      kind: "Your field note became a crowd story",
      title: "You never really get inside. The story gets inside anyway.",
      body: "The doors remain somewhere beyond a human weather system of bags, signs, and patient determination. Rather than pretending the obstacle did not exist, you write from it. The scale of the event becomes visible precisely because it refuses to be convenient.",
      lesson: "Editorial move: a limitation can be a truthful angle when you describe what it reveals rather than what it prevents.",
      lead: "Before the first screen could be seen, Tokyo Game Show had already become",
    },
    inboxEnd: {
      kind: "Your field note became a comic failure",
      title: "The inbox wins. It never writes back.",
      body: "By the time you admit that the invitation is not coming, you have acquired a new professional skill: recognising when an email thread has become a small tragicomedy. You leave with no exclusive demonstration, but with a precise memory of how international events occasionally run on optimism and expired contact details.",
      lesson: "Editorial move: keep the administrative absurdity when it says something honest about the work around an event.",
      lead: "The most exclusive room at Tokyo Game Show was not behind a velvet rope. It was behind",
    },
    redWireEnd: {
      kind: "Your field note became a small explosion",
      title: "You cut the red wire. Steam, noise, applause.",
      body: "No actual danger occurs, except perhaps to your dignity. The team laughs, the cardboard device performs exactly as promised, and the giant booths around you suddenly look less alive. You have not found the biggest game at the show. You have found a reason people make games in the first place.",
      lesson: "Editorial move: let a playful failure reveal the labour, risk, and generosity behind a creative project.",
      lead: "At Tokyo Game Show, the loudest explosion I heard came from",
    },
    trainEnd: {
      kind: "Your field note became a journey home",
      title: "You wake up one stop past where you meant to be. Then several more.",
      body: "The train has carried you beyond Chiba while your notebook slips off your knee. It is not a glamorous ending, but it is the correct one: field reporting has a body, a timetable, and limits. Tomorrow, the notes will still contain a story. Tonight, they contain a map back.",
      lesson: "Editorial move: allow the logistics of a day to remain in the frame; they are part of how a place is actually experienced.",
      lead: "By the time the Tokyo Game Show day ended, the most ambitious piece of navigation involved",
    },
    exhaustionEnd: {
      kind: "Your field note became an honest limit",
      title: "The hall keeps moving. You do not.",
      body: "The last reserve disappears somewhere between a queue, a glowing screen, and the next promised story. You sit down, drink water, and read the notebook you already have. It contains enough. The decisive reporting move is no longer chasing another scene; it is recognising the point at which attention has stopped being useful.",
      lesson: "Editorial move: stamina is part of the method. A smaller, observed story is stronger than a larger one collected after attention has gone.",
      lead: "Tokyo Game Show finally became legible when I stopped moving and reread",
    },
  },
  pl: {
    scene: "Scena {step}",
    notebook: "Notatnik",
    energy: "Energia w terenie",
    energyLow: "ostatnie rezerwy",
    pressPass: "Akredytacja prasowa",
    notebookEmpty: "Notatnik jest jeszcze pusty — co samo w sobie może być pierwszą obserwacją.",
    possibleLead: "Możliwy lead tekstu",
    editorialMove: "Czego uczy ta trasa",
    restart: "Zacznij z czystym notatnikiem",
    replay: "Zmień ostatnią decyzję",
    back: "Cofnij ostatni wybór",
    route: "Dotychczasowa trasa",
    discoveries: "Odkryte zakończenia",
    scorecard: "Karta reportera",
    copyLead: "Skopiuj lead",
    copiedLead: "Lead został skopiowany",
    copyLeadFallback: "Zaznacz lead i skopiuj go ręcznie.",
    scoreLabels: ["Obserwacja", "Dostęp", "Ludzki szczegół", "Wytrzymałość"],
    notes: {
      crowd: "ruchomy tłum",
      queue: "kolejka jako rytuał",
      missingInvite: "zaginione zaproszenie",
      quietBooth: "ciche stoisko",
      water: "bardzo błyszcząca woda",
      student: "młody twórca",
      redWire: "czerwony kabel",
      merch: "kolejka po gadżety",
      train: "pociąg za Chibą",
      player: "to, co naprawdę robią gracze",
    },
    leadNotesGenitive: {
      crowd: "ruchomego tłumu",
      queue: "kolejki jako rytuału",
      missingInvite: "zaginionego zaproszenia",
      quietBooth: "cichego stoiska",
      water: "bardzo błyszczącej wody",
      student: "młodego twórcy",
      redWire: "czerwonego kabla",
      merch: "kolejki po gadżety",
      train: "pociągu za Chibą",
      player: "tego, co naprawdę robią gracze",
    },
    start: {
      title: "Makuhari Messe. Jedna akredytacja, za dużo historii.",
      body: "Przyjeżdżasz z notatnikiem, identyfikatorem, czterema godzinami i nieracjonalnym przekonaniem, że da się być wszędzie. Wejście dla publiczności przypomina ruchomy mur ludzi. Gdzieś w środku istnieje — albo już nie istnieje — spotkanie z zaproszenia. Na skraju hali niewielkie stoisko wygląda niemal spokojnie.",
      choices: [
        { label: "Najpierw przeczytaj tłum, zamiast z nim walczyć", detail: "Potraktuj wejście jak pierwszą scenę reportażu, a nie przeszkodę w drodze do niej.", next: "crowd", note: "crowd", energy: -1 },
        { label: "Ścigaj zaproszenie, które mogło zniknąć", detail: "Twoje nazwisko jest w starym mailu. To nie to samo co umówione spotkanie.", next: "invite", note: "missingInvite", energy: -1 },
        { label: "Idź w stronę cichego końca hali", detail: "Na razie zignoruj najgłośniejsze rzeczy i znajdź kogoś, kto ma czas porozmawiać.", next: "sideHall", note: "quietBooth", energy: 0 },
      ],
    },
    crowd: {
      title: "Tłum ma swoją logikę. Po prostu nie jest to twoja logika.",
      body: "Kolejka przesuwa się o trzy metry, zatrzymuje na jedenaście minut, a potem okazuje się, że połowa czeka na limitowaną torbę. Pracownik jednocześnie wskazuje trzy kierunki. Możesz opisać absurd, spróbować wejść jak profesjonalista albo przyjąć, że prawdziwa historia dzieje się już przy drzwiach.",
      choices: [
        { label: "Zapytaj, jak właściwie działa ta kolejka", detail: "Jest różnica między kolejką a eksperymentem społecznym z identyfikatorami.", next: "queueLogic", note: "queue", energy: -1 },
        { label: "Wejdź wejściem prasowym i słuchaj po drodze", detail: "Może uda się wejść. Może dowiesz się też, dlaczego samo wejście jest całą historią.", next: "showFloor", note: "player", energy: -1 },
        { label: "Porzuć bitwę na rzecz mniejszej historii", detail: "Targi są na tyle wielkie, że odejście od nich może być decyzją reporterską.", next: "sideHall", note: "quietBooth", energy: 0 },
      ],
    },
    queueLogic: {
      title: "Kolejka nie zawodzi. Robi dokładnie to, czego potrzebuje widowisko.",
      body: "Ludzie porównują czasy oczekiwania, wymieniają się wskazówkami i fotografują znak ostrzegający, że czekanie będzie długie. Zapisujesz zdanie, z którego może powstać lead. Wtedy nadchodzi kolejna fala odwiedzających i wejście zmienia się w bossa, którego nie da się ominąć.",
      choices: [
        { label: "Wejdź, zanim kolejna fala zamknie przejście", detail: "Masz jedno czyste okno. Nie pozostanie czyste długo.", next: "showFloor", note: "crowd", energy: -1 },
        { label: "Zostań na zewnątrz i napisz historię tłumu", detail: "Czasem uczciwe zakończenie brzmi: wydarzenie było za wielkie, by naprawdę do niego wejść.", next: "crowdEnd", note: "queue", energy: -1 },
        { label: "Przypomnij sobie o zaginionym zaproszeniu", detail: "Nagle kontakt z imienia i nazwiska brzmi użyteczniej niż perfekcyjnie zaobserwowana kolejka.", next: "invite", note: "missingInvite", energy: -1 },
      ],
    },
    invite: {
      title: "Zaproszenie istnieje. Osoba, która je wysłała, zniknęła w globalnej chmurze PR-u.",
      body: "W skrzynce masz stare potwierdzenie, nazwę miejsca i brak odpowiedzi. Przy stanowisku nikt nie potrafi zdecydować, czy to czyni cię honorowym gościem, czy człowiekiem z wyjątkowo optymistycznym telefonem. Możesz negocjować, przestać odświeżać pocztę albo uciec tam, gdzie nikt nie pilnuje harmonogramu.",
      choices: [
        { label: "Pokaż mail i uprzejmie improwizuj", detail: "Identyfikator prasowy, ostrożny uśmiech i fraza: „być może doszło do nieporozumienia”.", next: "showFloor", note: "missingInvite", energy: -1 },
        { label: "Przestań odświeżać i znajdź stoisko indie", detail: "Mniejsze historie zwykle nie wymagają wpisu w kalendarzu.", next: "sideHall", note: "quietBooth", energy: 0 },
        { label: "Odśwież pocztę jeszcze raz", detail: "To nigdy nie jest tylko raz. To całe popołudnie odświeżeń.", next: "inboxEnd", note: "missingInvite", energy: -2 },
      ],
    },
    sideHall: {
      title: "Na skraju hali głośność spada — a szczegóły robią się wyraźniejsze.",
      body: "Zespół studencki tłumaczy trzem osobom działanie własnej gry. Obok stoisko sprzedaje koszulkę, która w tajemniczy sposób dorobiła się dwugodzinnej kolejki. Dalej gigantyczny ekran obiecuje demo tak spektakularne, że nawet kolejka ma kolejkę. Notatnik wreszcie się przydaje. Stopy są mniej zachwycone.",
      choices: [
        { label: "Zapytaj studentów, jak zrobili swoją grę", detail: "Zacznij od twórcy, a nie od tekstu marketingowego.", next: "studentProject", note: "student", energy: 0 },
        { label: "Zbadaj kolejkę po gadżety", detail: "Fizyczny przedmiot może objaśnić fandom — albo pożreć resztę dnia.", next: "merchLine", note: "merch", energy: -1 },
        { label: "Wróć do wielkiego dema", detail: "Wystarczająco długo go unikałeś. Widowisko cię zauważyło.", next: "showFloor", note: "crowd", energy: -1 },
      ],
    },
    showFloor: {
      title: "W środku każdy ekran próbuje zostać całym twoim artykułem.",
      body: "Zamknięte demo pokazuje nowy sprzęt, wielka gra obiecuje legendarny piętnastominutowy slot, a projekt studencki na składanym stoliku ma podejrzanie wyglądające pudełko z jednym czerwonym kablem. Nie masz czasu na wszystko. I właśnie o to chodzi.",
      choices: [
        { label: "Wejdź na zamknięte demo o „bardzo błyszczącej wodzie”", detail: "Postęp techniczny jest realny, ale pozostaje pytanie, jak opisać go bez brzmienia jak folder reklamowy.", next: "waterDemo", note: "water", energy: -1 },
        { label: "Usiądź przy studenckim projekcie z czerwonym kablem", detail: "Może to bomba. Na pewno kartonowy kontroler.", next: "studentProject", note: "redWire", energy: 0 },
        { label: "Stań w kolejce do legendarnej gry", detail: "Dwadzieścia minut gry może kosztować kilka godzin i resztkę osobowości.", next: "monsterLine", note: "queue", energy: -2 },
      ],
    },
    waterDemo: {
      title: "Woda jest, bez dwóch zdań, bardzo błyszcząca.",
      body: "Prowadzący opowiada o świetle, kroplach, odbiciach i przyszłości. Ktoś powtarza, że „teraz woda naprawdę mocno błyszczy”. Możesz zapytać o specyfikację, zażartować, że może dałoby się w niej łowić ryby, albo patrzeć na salę zamiast na ekran. Każda opcja daje inny tekst — i inny poziom ryzyka towarzyskiego.",
      choices: [
        { label: "Zapytaj, co technicznie się zmieniło", detail: "Pożyteczna informacja, choć odpowiedź może brzmieć jak informacja prasowa w fartuchu laboratoryjnym.", next: "detail", note: "water", energy: -1 },
        { label: "Zapytaj, czy można już łowić ryby w tej wodzie", detail: "Niekonieczne pytanie też może pokazać, czy sala umie się śmiać.", next: "humanMoment", note: "water", energy: 0 },
        { label: "Patrz na ludzi, nie na piksele", detail: "Wspólne pochylenie się do przodu bywa lepszym dowodem niż tabelka ze specyfikacją.", next: "humanMoment", note: "player", energy: 0 },
      ],
    },
    studentProject: {
      title: "Projekt studencki ma czerwony kabel. Oczywiście możesz go wybrać.",
      body: "Zespół tłumaczy, że zła decyzja wywoła teatralną konsekwencję. Dobra decyzja prawdopodobnie też, tylko z mniejszą ilością pary. Ich entuzjazm jest natychmiastowy, lekko chaotyczny i znacznie bardziej zapamiętywalny niż wielkie stoisko za ich plecami.",
      choices: [
        { label: "Przetnij czerwony kabel", detail: "To oczywisty wybór. Właśnie dlatego prawie na pewno zły.", next: "redWireEnd", note: "redWire", energy: 0 },
        { label: "Zapytaj, jak zbudowali kontroler", detail: "Pójdź za pracą, niepewnością i powodami, dla których ktoś w ogóle tworzy grę.", next: "detail", note: "student", energy: 0 },
        { label: "Oddaj narzędzie i obserwuj graczy", detail: "Zobacz, co dzieje się, gdy obcy ludzie na chwilę stają się publicznością.", next: "humanMoment", note: "player", energy: 0 },
      ],
    },
    monsterLine: {
      title: "Demo trwa piętnaście minut. Czekanie to cała mała powieść.",
      body: "Doszedłeś do miejsca, z którego widać ekran, ale nie tak daleko, by pamiętać, po co tu stanąłeś. Wokół obcy ludzie dyskutują o systemie walki, porównują przekąski i wyliczają, czy gra jest warta straconego popołudnia. To znakomity materiał. To także twoja ostatnia użyteczna godzina.",
      choices: [
        { label: "Zostań i napisz tekst z wnętrza kolejki", detail: "Czekanie staje się reportażem: oczekiwanie, oddanie i logistyka w jednym klimatyzowanym korytarzu.", next: "detail", note: "queue", energy: -1 },
        { label: "Uciekaj do pociągu, zanim ciało zaprotestuje", detail: "Reportaż przetrwa. Przesiadka w Chibie może nie.", next: "trainEnd", note: "train", energy: -1 },
        { label: "Wyjdź i kup absurdalną koszulkę", detail: "Są gorsze decyzje redakcyjne, choć teraz trudno je wymienić.", next: "merchLine", note: "merch", energy: -1 },
      ],
    },
    merchLine: {
      title: "Koszulka jest limitowana. Twój czas jeszcze bardziej.",
      body: "W kolejce stoją kolekcjonerzy, zmęczeni dziennikarze i przynajmniej jedna osoba, która robiła to już wcześniej. Zaczynasz rozumieć, że przedmioty nie są tu pamiątkami: są dowodem obecności. Notatnik łapie tę myśl dokładnie wtedy, gdy energia opuszcza budynek.",
      choices: [
        { label: "Napisz o przedmiocie i idź dalej", detail: "Mały zakup może być przenośną historią znacznie większego wydarzenia.", next: "detail", note: "merch", energy: -1 },
        { label: "Zostań, aż ostatni pociąg stanie się plotką", detail: "Doskonale wiesz, jak kończy się ta opowieść: snem za własną stacją.", next: "trainEnd", note: "train", energy: -2 },
      ],
    },
    humanMoment: {
      title: "Sala się śmieje. To jest użyteczniejsze niż idealny cytat.",
      body: "Przez chwilę wydarzenie przestaje być maszyną do wypuszczania produktów, a staje się przestrzenią pełną ludzi. Zapisujesz reakcję — pauzę, uśmiech, osobę tłumaczącą żart przyjacielowi. To materiał, który pozwala pokazać kontekst jako przeżyte doświadczenie, a nie tylko komunikat.",
      choices: [
        { label: "Zachowaj mały szczegół i zrób z niego lead", detail: "Zaufaj scenie. Branżę wyjaśnisz później.", next: "detail", note: "player", energy: 0 },
        { label: "Ścigaj jeszcze jedną wielką historię", detail: "Chęć bycia wszędzie jest ostatnim bossem reportażu w terenie.", next: "trainEnd", note: "train", energy: -2 },
      ],
    },
    detail: {
      kind: "Twoja notatka zamieniła się w reportaż",
      title: "Przestajesz szukać definitywnej historii i znajdujesz tę, którą da się opowiedzieć.",
      body: "Notatnik zawiera teraz fragmenty zamiast wielkiej teorii: kolejkę, niezręczne zaproszenie, młodego twórcę, absurdalny kabel, zdanie o wodzie. Przy biurku to wystarczy. Praca polega na takim ułożeniu szczegółów, by czytelnik mógł wejść w to miejsce i zrozumieć, dlaczego było ważne.",
      lesson: "Ruch redakcyjny: dobre reporterstwo nie polega na zebraniu wszystkiego. Polega na wybraniu detali, dzięki którym pojawia się większy świat.",
      lead: "Tokyo Game Show nie zaczął się od zwiastuna. Zaczął się od {detailGenitive}",
    },
    crowdEnd: {
      kind: "Twoja notatka zamieniła się w historię tłumu",
      title: "Właściwie nie wchodzisz do środka. Historia i tak wchodzi do ciebie.",
      body: "Drzwi pozostają gdzieś za ludzkim systemem pogodowym z toreb, znaków i cierpliwej determinacji. Zamiast udawać, że przeszkoda nie istnieje, piszesz właśnie z niej. Skala wydarzenia staje się widoczna dlatego, że odmawia bycia wygodna.",
      lesson: "Ruch redakcyjny: ograniczenie może stać się uczciwą perspektywą, jeśli opisujesz to, co odsłania, a nie tylko to, co uniemożliwia.",
      lead: "Zanim udało się zobaczyć pierwszy ekran, Tokyo Game Show miał już swój główny motyw: „{detail}”",
    },
    inboxEnd: {
      kind: "Twoja notatka zamieniła się w komedię porażki",
      title: "Skrzynka odbiorcza wygrywa. I nigdy nie odpisuje.",
      body: "Gdy przyznajesz w końcu, że zaproszenie nie nadejdzie, zdobywasz nową umiejętność zawodową: rozpoznawanie chwili, w której wątek mailowy staje się małą tragikomedią. Nie masz ekskluzywnego dema, ale zostaje precyzyjne wspomnienie o tym, że międzynarodowe wydarzenia czasami działają na optymizmie i wygasłych kontaktach.",
      lesson: "Ruch redakcyjny: zachowaj administracyjny absurd, jeśli mówi coś prawdziwego o pracy wokół wydarzenia.",
      lead: "Najbardziej ekskluzywny pokój na Tokyo Game Show nie był za aksamitną liną. W notatniku zastąpił go szczegół: „{detail}”",
    },
    redWireEnd: {
      kind: "Twoja notatka zamieniła się w małą eksplozję",
      title: "Przecinasz czerwony kabel. Para, hałas, brawa.",
      body: "Nie dzieje się nic niebezpiecznego, może poza drobnym uszczerbkiem dla godności. Kartonowe urządzenie działa dokładnie zgodnie z obietnicą, zespół się śmieje, a wielkie stoiska wokół nagle wydają się mniej żywe. Nie znalazłeś największej gry na targach. Znalazłeś powód, dla którego ludzie w ogóle robią gry.",
      lesson: "Ruch redakcyjny: pozwól, by zabawna porażka odsłoniła pracę, ryzyko i hojność stojące za twórczym projektem.",
      lead: "Najgłośniejsza eksplozja, jaką usłyszałem na Tokyo Game Show, zaczęła się od notatki: „{detail}”",
    },
    trainEnd: {
      kind: "Twoja notatka zamieniła się w podróż do domu",
      title: "Budzisz się jedną stację za daleko. Potem jeszcze kilka.",
      body: "Pociąg zabrał cię za Chibę, a notatnik zsuwa się z kolan. To nie jest efektowne zakończenie, ale właściwe: reportaż w terenie ma ciało, rozkład jazdy i granice. Jutro w notatkach nadal będzie historia. Dzisiaj jest w nich mapa drogi powrotnej.",
      lesson: "Ruch redakcyjny: nie wycinaj z kadru logistyki dnia; ona też jest częścią realnego doświadczenia miejsca.",
      lead: "Pod koniec dnia na Tokyo Game Show najważniejszą wskazówką nawigacyjną okazała się notatka: „{detail}”",
    },
    exhaustionEnd: {
      kind: "Twoja notatka stała się uczciwą granicą",
      title: "Hala wciąż się porusza. Ty już nie.",
      body: "Ostatnia rezerwa znika gdzieś między kolejką, świecącym ekranem i obietnicą następnej historii. Siadasz, pijesz wodę i czytasz notatnik, który już masz. Jest w nim wystarczająco dużo. Najważniejszą decyzją reporterską nie jest pogoń za kolejną sceną, lecz rozpoznanie chwili, w której uwaga przestaje działać.",
      lesson: "Ruch redakcyjny: wytrzymałość jest częścią metody. Mniejsza, dobrze zaobserwowana historia jest mocniejsza niż większa, zbierana bez uwagi.",
      lead: "Tokyo Game Show stało się czytelne dopiero wtedy, gdy przestałem biec i ponownie przeczytałem notatkę: „{detail}”",
    },
  },
};

// Extra content for the Tokyo Game Show story: the clock, chance encounters, pocket items,
// the secret ending and the magazine cover shown at every ending.
const writingGamebookExtras = {
  en: {
    clock: "Clock",
    timeLeft: "{left} left",
    hallClosed: "hall closing",
    pocket: "Pocket",
    pocketEmpty: "Empty, apart from a pen.",
    locked: "Needs: {item}",
    surprise: "Surprise",
    added: "Added to your pocket: {item}",
    endings: "Endings",
    secretEnding: "Secret ending",
    notFound: "Not found yet",
    coverHeading: "Your cover",
    coverMasthead: "PRESS PASS",
    coverIssue: "Tokyo Game Show special · fictional cover",
    editorGrade: "Editor's grade",
    editorSays: "Editor's note",
    saveCover: "Save the cover (PNG)",
    shareCover: "Share the cover",
    coverSaved: "Cover saved",
    coverFootnote: "mazur.jp · a fictional cover from an interactive story",
    gradeComments: {
      "A+": "Hold the front page. Nobody else got that moment.",
      A: "Clear, vivid and on time. I would run it as it is.",
      B: "Good material. Cut the first paragraph and open with your best detail.",
      C: "There is a story in here. Next time: more notes, fewer queues.",
    },
    itemNames: {
      businessCard: "the student team's business card",
      demoCode: "a demo code card",
      tip: "a colleague's tip",
    },
    extraNotes: {
      cosplay: "a stranger's sword",
      mascot: "a mascot in the corridor",
      legend: "the legend at the side stage",
    },
    coverLines: {
      crowd: "Inside the human weather system",
      queue: "The queue as a ritual",
      missingInvite: "The invitation that vanished",
      quietBooth: "Quiet booths, loud ideas",
      water: "Yes, the water is very shiny",
      student: "The makers at the folding tables",
      redWire: "We cut the red wire",
      merch: "Why fans queue for a T-shirt",
      train: "One stop past Chiba",
      player: "What players actually do",
      cosplay: "Holding a stranger's sword",
      mascot: "Cornered by a mascot",
      legend: "A legend at the side stage",
    },
    encounters: {
      cosplay: { text: "A cosplayer in full armour asks you to hold their sword while they fix a strap. Now you know exactly how heavy fandom is.", note: "cosplay", time: 10 },
      vending: { text: "A vending machine offers cold green tea at exactly the right moment. One bar of energy comes back.", energy: 1, time: 5 },
      pr: { text: "A PR person mistakes you for someone important and presses a demo code card into your hand.", item: "demoCode", time: 5 },
      colleague: { text: "An old colleague from another magazine leans over: a legendary producer may drop by the side stage this afternoon.", item: "tip", time: 5 },
      lanyard: { text: "Your lanyard snaps. Fifteen minutes and a borrowed strip of tape later, you are official again.", time: 15 },
      mascot: { text: "A giant mascot blocks the corridor and will not move until you take a photo together.", note: "mascot", time: 10 },
    },
    arrivals: {
      invite: "While you wait, the desk clerk mentions that a legendary producer may visit the side stage later.",
      studentProject: "Before you sit down, the team lead hands you a business card with a hand-drawn controller on it.",
      waterDemo: "On the way out, the host gives everyone a demo code card for the big game.",
    },
    newChoices: {
      sideHall: [{ label: "Follow the tip to the side stage", detail: "If the rumour is true, the quiet end of the hall is about to get loud.", next: "sideStage", requires: "tip", note: "legend", energy: -1, time: 20 }],
      studentProject: [{ label: "Take the team's card to the side stage", detail: "If the rumour is true, someone there should see this cardboard controller.", next: "sideStage", requires: "tip", note: "legend", energy: -1, time: 20 }],
      showFloor: [{ label: "Use the demo code at the legendary game", detail: "The card says ‘priority’. Time to find out what that means here.", next: "fastDemo", requires: "demoCode", note: "player", energy: 0, time: 30 }],
      monsterLine: [{ label: "Remember the demo code in your pocket", detail: "Somewhere there is a shorter queue for people with cards like yours.", next: "fastDemo", requires: "demoCode", note: "player", energy: 0, time: 15 }],
      humanMoment: [{ label: "Follow the tip to the side stage", detail: "The room is warm. The rumour says the next one will be warmer.", next: "sideStage", requires: "tip", note: "legend", energy: -1, time: 20 }],
    },
    scenes: {
      fastDemo: {
        title: "Priority, it turns out, means a different queue. A shorter one.",
        body: "Fifteen minutes later you are holding the controller. The game is loud, generous and exactly as polished as promised. The person beside you wears a staff badge and quietly watches players’ hands rather than the screen.",
        choices: [
          { label: "Write about what your hands remember", detail: "Weight, rhythm, the moment the controller stopped feeling new.", next: "detail", note: "player", energy: -1, time: 20 },
          { label: "Ask the developer what they watch for", detail: "People who make games often look at players, not pixels.", next: "humanMoment", note: "player", energy: 0, time: 20 },
          { label: "Mention the side-stage rumour", detail: "The developer smiles in a way that sounds like confirmation.", next: "sideStage", requires: "tip", note: "legend", energy: -1, time: 20 },
        ],
      },
      sideStage: {
        title: "The side stage is half empty. Then it isn’t.",
        body: "A legendary producer steps up for an unannounced ten-minute chat. Thirty people become three hundred. You are close enough to ask one question, if you are quick and polite.",
        choices: [
          { label: "Ask the question every magazine asks", detail: "Safe, quotable and almost identical to every other report.", next: "detail", note: "legend", energy: -1, time: 20 },
          { label: "Introduce the student team and their cardboard controller", detail: "A small booth, a big name and a hand-drawn business card.", next: "perfectDay", requires: "businessCard", note: "student", energy: -1, time: 30 },
          { label: "Watch the faces in the crowd instead", detail: "Three hundred people leaning forward is also a quotation.", next: "humanMoment", note: "player", energy: 0, time: 15 },
        ],
      },
      closingEnd: {
        kind: "Your field note became a race against the clock",
        title: "The announcement says the hall is closing. Your notebook disagrees.",
        body: "Staff begin folding the signs while you are still writing. You did not see everything; nobody ever does. What you have is a day measured in queues, doors and small decisions, and a reader can follow that.",
        lesson: "Editorial move: when time runs out, let the clock become the structure of the piece.",
        lead: "Tokyo Game Show ended for me at exactly two o’clock, somewhere near",
      },
      perfectDay: {
        kind: "Secret ending · The perfect day",
        title: "A legend, a student team and a cardboard controller in the same photo.",
        body: "You walk the producer twelve metres to a folding table. The students go silent, then all start talking at once. He presses the cardboard button, laughs at the steam and asks how they wired it. You no longer need your question. You only need to write down what happens next.",
        lesson: "Editorial move: sometimes the best thing a reporter can do is connect people, then step out of the frame.",
        lead: "The best interview at Tokyo Game Show was one I did not conduct. It happened beside",
      },
    },
    headlines: {
      detail: "The Show in Five Small Details",
      crowdEnd: "We Never Got In. Here Is What We Saw.",
      inboxEnd: "The Email That Never Came",
      redWireEnd: "We Cut the Red Wire",
      trainEnd: "One Stop Past Chiba",
      exhaustionEnd: "Out of Energy, Full of Notes",
      closingEnd: "Four Hours, One Badge",
      perfectDay: "The Legend Pressed the Cardboard Button",
    },
    hints: {
      detail: "Collect a few good details and stop at the right moment.",
      crowdEnd: "Stay with the queue.",
      inboxEnd: "Trust your inbox a little too much.",
      redWireEnd: "Every student project needs a brave volunteer.",
      trainEnd: "Chase one more story than your body allows.",
      exhaustionEnd: "Spend your energy faster than your time.",
      closingEnd: "Use all four hours.",
      perfectDay: "Some people at the show should meet. Keep their card and listen to rumours.",
    },
  },
  pl: {
    clock: "Zegar",
    timeLeft: "zostało {left}",
    hallClosed: "hala się zamyka",
    pocket: "Kieszeń",
    pocketEmpty: "Pusto, nie licząc długopisu.",
    locked: "Potrzebne: {item}",
    surprise: "Niespodzianka",
    added: "Do kieszeni trafia: {item}",
    endings: "Zakończenia",
    secretEnding: "Ukryte zakończenie",
    notFound: "Jeszcze nieodkryte",
    coverHeading: "Twoja okładka",
    coverMasthead: "PRESS PASS",
    coverIssue: "Wydanie specjalne z Tokyo Game Show · okładka fikcyjna",
    editorGrade: "Ocena redaktora",
    editorSays: "Uwaga redaktora",
    saveCover: "Zapisz okładkę (PNG)",
    shareCover: "Udostępnij okładkę",
    coverSaved: "Okładka zapisana",
    coverFootnote: "mazur.jp · fikcyjna okładka z interaktywnej opowieści",
    gradeComments: {
      "A+": "Zatrzymać druk! Nikt inny nie ma tej sceny.",
      A: "Jasno, plastycznie i na czas. Puszczam bez poprawek.",
      B: "Dobry materiał. Wytnij pierwszy akapit i zacznij od najlepszego szczegółu.",
      C: "Gdzieś tu jest tekst. Następnym razem: więcej notatek, mniej kolejek.",
    },
    itemNames: {
      businessCard: "wizytówka studenckiego zespołu",
      demoCode: "karta z kodem do dema",
      tip: "cynk od kolegi po fachu",
    },
    extraNotes: {
      cosplay: "miecz nieznajomej osoby",
      mascot: "maskotka na korytarzu",
      legend: "legenda na bocznej scenie",
    },
    extraNotesGenitive: {
      cosplay: "miecza nieznajomej osoby",
      mascot: "maskotki na korytarzu",
      legend: "legendy na bocznej scenie",
    },
    coverLines: {
      crowd: "W środku ludzkiego frontu atmosferycznego",
      queue: "Kolejka jako rytuał",
      missingInvite: "Zaproszenie, które zniknęło",
      quietBooth: "Ciche stoiska, głośne pomysły",
      water: "Tak, woda naprawdę błyszczy",
      student: "Twórcy przy składanych stolikach",
      redWire: "Przecięliśmy czerwony kabel",
      merch: "Dlaczego fani stoją w kolejce po koszulkę",
      train: "Jedna stacja za Chibą",
      player: "Co naprawdę robią gracze",
      cosplay: "Z cudzym mieczem w ręku",
      mascot: "Osaczeni przez maskotkę",
      legend: "Legenda na bocznej scenie",
    },
    encounters: {
      cosplay: { text: "Osoba w pełnej zbroi cosplayowej prosi, żebyś potrzymał jej miecz, kiedy poprawia pasek. Teraz już wiesz, ile waży fandom.", note: "cosplay", time: 10 },
      vending: { text: "Automat oferuje zimną zieloną herbatę dokładnie w odpowiedniej chwili. Wraca jedna kreska energii.", energy: 1, time: 5 },
      pr: { text: "Ktoś z działu PR bierze cię za ważną osobę i wciska ci kartę z kodem do dema.", item: "demoCode", time: 5 },
      colleague: { text: "Dawny kolega z innej redakcji pochyla się i szepcze: po południu na bocznej scenie może pojawić się legendarny producent.", item: "tip", time: 5 },
      lanyard: { text: "Pęka smycz od identyfikatora. Piętnaście minut i pożyczony kawałek taśmy później znów jesteś oficjalnie akredytowany.", time: 15 },
      mascot: { text: "Wielka maskotka blokuje korytarz i nie ruszy się, dopóki nie zrobicie sobie wspólnego zdjęcia.", note: "mascot", time: 10 },
    },
    arrivals: {
      invite: "Kiedy czekasz, osoba przy stanowisku wspomina, że później na bocznej scenie może pojawić się legendarny producent.",
      studentProject: "Zanim zdążysz usiąść, lider zespołu wręcza ci wizytówkę z ręcznie narysowanym kontrolerem.",
      waterDemo: "Przy wyjściu prowadzący rozdaje wszystkim karty z kodem do dema wielkiej gry.",
    },
    newChoices: {
      sideHall: [{ label: "Idź za cynkiem na boczną scenę", detail: "Jeśli plotka jest prawdziwa, cichy koniec hali zaraz zrobi się głośny.", next: "sideStage", requires: "tip", note: "legend", energy: -1, time: 20 }],
      studentProject: [{ label: "Zabierz wizytówkę zespołu na boczną scenę", detail: "Jeśli plotka się potwierdzi, ktoś tam powinien zobaczyć ten kartonowy kontroler.", next: "sideStage", requires: "tip", note: "legend", energy: -1, time: 20 }],
      showFloor: [{ label: "Użyj kodu przy legendarnej grze", detail: "Na karcie jest napisane „priorytet”. Czas sprawdzić, co to tu znaczy.", next: "fastDemo", requires: "demoCode", note: "player", energy: 0, time: 30 }],
      monsterLine: [{ label: "Przypomnij sobie o kodzie w kieszeni", detail: "Gdzieś jest krótsza kolejka dla ludzi z takimi kartami.", next: "fastDemo", requires: "demoCode", note: "player", energy: 0, time: 15 }],
      humanMoment: [{ label: "Idź za cynkiem na boczną scenę", detail: "W tej sali jest ciepło. Plotka mówi, że w następnej będzie goręcej.", next: "sideStage", requires: "tip", note: "legend", energy: -1, time: 20 }],
    },
    scenes: {
      fastDemo: {
        title: "Okazuje się, że „priorytet” to inna kolejka. Krótsza.",
        body: "Piętnaście minut później trzymasz kontroler. Gra jest głośna, hojna i dokładnie tak dopracowana, jak obiecywano. Osoba obok ma identyfikator zespołu i po cichu patrzy na dłonie graczy, a nie na ekran.",
        choices: [
          { label: "Opisz, co zapamiętały twoje dłonie", detail: "Ciężar, rytm i moment, w którym kontroler przestał być nowy.", next: "detail", note: "player", energy: -1, time: 20 },
          { label: "Zapytaj twórcę, na co patrzy", detail: "Ludzie, którzy robią gry, często obserwują graczy, a nie piksele.", next: "humanMoment", note: "player", energy: 0, time: 20 },
          { label: "Wspomnij o plotce z bocznej sceny", detail: "Uśmiech twórcy brzmi jak potwierdzenie.", next: "sideStage", requires: "tip", note: "legend", energy: -1, time: 20 },
        ],
      },
      sideStage: {
        title: "Boczna scena jest w połowie pusta. A potem już nie.",
        body: "Legendarny producent wchodzi na scenę na niezapowiedzianą, dziesięciominutową rozmowę. Trzydzieści osób zamienia się w trzysta. Stoisz na tyle blisko, żeby zadać jedno pytanie, jeśli zrobisz to szybko i grzecznie.",
        choices: [
          { label: "Zadaj pytanie, które zadaje każda redakcja", detail: "Bezpieczne, łatwe do zacytowania i niemal identyczne jak w innych relacjach.", next: "detail", note: "legend", energy: -1, time: 20 },
          { label: "Przedstaw mu studencki zespół i ich kartonowy kontroler", detail: "Małe stoisko, wielkie nazwisko i ręcznie rysowana wizytówka.", next: "perfectDay", requires: "businessCard", note: "student", energy: -1, time: 30 },
          { label: "Zamiast tego patrz na twarze w tłumie", detail: "Trzysta osób pochylonych do przodu to też cytat.", next: "humanMoment", note: "player", energy: 0, time: 15 },
        ],
      },
      closingEnd: {
        kind: "Twoja notatka stała się wyścigiem z czasem",
        title: "Komunikat mówi, że hala się zamyka. Twój notatnik się z tym nie zgadza.",
        body: "Obsługa składa tablice, a ty wciąż piszesz. Nie zobaczyłeś wszystkiego, nikt nigdy nie widzi. Masz za to dzień zmierzony kolejkami, drzwiami i drobnymi decyzjami, a za czymś takim czytelnik potrafi pójść.",
        lesson: "Ruch redakcyjny: kiedy kończy się czas, niech zegar stanie się konstrukcją tekstu.",
        lead: "Tokyo Game Show skończyło się dla mnie punktualnie o czternastej, gdzieś w pobliżu {detailGenitive}",
      },
      perfectDay: {
        kind: "Ukryte zakończenie · Idealny dzień",
        title: "Legenda, studencki zespół i kartonowy kontroler na jednym zdjęciu.",
        body: "Prowadzisz producenta dwanaście metrów do składanego stolika. Studenci najpierw milkną, a potem zaczynają mówić wszyscy naraz. On naciska kartonowy przycisk, śmieje się z pary i pyta, jak to podłączyli. Twoje pytanie nie jest już potrzebne. Wystarczy zapisać, co dzieje się dalej.",
        lesson: "Ruch redakcyjny: czasem najlepsze, co może zrobić reporter, to połączyć ludzi i wyjść z kadru.",
        lead: "Najlepszy wywiad na Tokyo Game Show przeprowadził ktoś inny. Wydarzył się w pobliżu {detailGenitive}",
      },
    },
    headlines: {
      detail: "Targi w pięciu drobnych szczegółach",
      crowdEnd: "Nie weszliśmy. Oto, co zobaczyliśmy",
      inboxEnd: "Mail, który nigdy nie przyszedł",
      redWireEnd: "Przecięliśmy czerwony kabel",
      trainEnd: "Jedna stacja za Chibą",
      exhaustionEnd: "Bez energii, z pełnym notatnikiem",
      closingEnd: "Cztery godziny, jedna akredytacja",
      perfectDay: "Legenda nacisnęła kartonowy przycisk",
    },
    hints: {
      detail: "Zbierz kilka dobrych szczegółów i zatrzymaj się w porę.",
      crowdEnd: "Zostań przy kolejce.",
      inboxEnd: "Zaufaj skrzynce odbiorczej odrobinę za bardzo.",
      redWireEnd: "Każdy studencki projekt potrzebuje odważnego ochotnika.",
      trainEnd: "Goń o jedną historię więcej, niż pozwala ci ciało.",
      exhaustionEnd: "Wydawaj energię szybciej niż czas.",
      closingEnd: "Wykorzystaj wszystkie cztery godziny.",
      perfectDay: "Niektórzy ludzie na targach powinni się poznać. Zachowaj wizytówkę i słuchaj plotek.",
    },
  },
};

// Japanese text for the Tokyo Game Show story.
writingGamebookCopy.ja = {
  scene: "シーン{step}",
  notebook: "取材ノート",
  energy: "体力",
  energyLow: "残りわずか",
  pressPass: "プレスパス",
  notebookEmpty: "まだメモはない。それ自体が、ひとつの観察だ。",
  possibleLead: "記事の書き出し案",
  editorialMove: "このルートが教えてくれたこと",
  restart: "新しいノートで最初から",
  replay: "最後の選択をやり直す",
  back: "ひとつ前に戻る",
  route: "ここまでのルート",
  discoveries: "見つけたエンディング",
  scorecard: "記者スコア",
  copyLead: "書き出しをコピー",
  copiedLead: "書き出しをコピーしました",
  copyLeadFallback: "文章を選択して、手動でコピーしてください。",
  scoreLabels: ["観察", "取材力", "人間味", "スタミナ"],
  notes: {
    crowd: "動き続ける人波",
    queue: "儀式としての行列",
    missingInvite: "消えた招待状",
    quietBooth: "静かなブース",
    water: "とてもキラキラした水",
    student: "若い開発者",
    redWire: "赤いコード",
    merch: "グッズの行列",
    train: "千葉を過ぎた電車",
    player: "プレイヤーの本当の姿",
  },
  start: {
    title: "幕張メッセ。プレスパスは一枚、記事のネタは山ほど。",
    body: "手元にあるのは取材ノートとプレスパス、四時間、そして「全部見て回れる」という根拠のない自信。一般入場口は、動く人の壁のようだ。会場のどこかには、まだ有効かどうかわからない取材の約束がある。ホールの奥の端には、なぜか落ち着いて見える小さなブースがある。",
    choices: [
      { label: "人の波と戦う前に、まず読み解く", detail: "入口を障害物ではなく、最初のシーンとして見る。", next: "crowd", note: "crowd", energy: -1 },
      { label: "消えたかもしれない招待を追う", detail: "古いメールには自分の名前がある。だが、それはアポがあるという意味ではない。", next: "invite", note: "missingInvite", energy: -1 },
      { label: "ホールの静かな端へ歩く", detail: "いちばん騒がしいものは後回しにして、話す時間のある人を探す。", next: "sideHall", note: "quietBooth", energy: 0 },
    ],
  },
  crowd: {
    title: "人の流れには理屈がある。ただし、こちらの理屈ではない。",
    body: "列は3メートル進んで11分止まり、そのうち半分が限定トートバッグ待ちだったと判明する。スタッフは同時に三つの方向を指さしている。この不条理を記録するか、プロらしく中へ入るか。それとも、本当の記事は入口そのものにあると認めるか。",
    choices: [
      { label: "この列の仕組みを聞いてみる", detail: "行列と、ストラップを首から下げた社会実験は別物だ。", next: "queueLogic", note: "queue", energy: -1 },
      { label: "プレス入口を使い、耳を澄ませながら進む", detail: "中に入れるかもしれない。入口こそが記事の本体だと気づくかもしれない。", next: "showFloor", note: "player", energy: -1 },
      { label: "この戦いはあきらめ、小さな話を探す", detail: "これだけ大きな会場では、立ち去ることも取材上の判断になる。", next: "sideHall", note: "quietBooth", energy: 0 },
    ],
  },
  queueLogic: {
    title: "行列は失敗していない。見世物に必要なことを、きっちりやっている。",
    body: "人々は待ち時間を比べ、情報を交換し、「長時間お待ちいただきます」という看板を写真に撮る。書き出しになりそうな一文をメモする。そこへ新しい来場者の波が押し寄せ、入口はひとつのボス戦になる。",
    choices: [
      { label: "次の波が来る前に中へ入る", detail: "隙間はひとつだけ。長くは開いていない。", next: "showFloor", note: "crowd", energy: -1 },
      { label: "外に残り、人波の記事を書く", detail: "イベントが大きすぎてまともに入れなかった。それが正直な結末のこともある。", next: "crowdEnd", note: "queue", energy: -1 },
      { label: "消えた招待のことを思い出す", detail: "完璧に観察した行列より、名前のわかる担当者のほうが急に役立ちそうに思える。", next: "invite", note: "missingInvite", energy: -1 },
    ],
  },
  invite: {
    title: "招待は存在する。送った担当者が、世界規模の広報の雲に消えただけだ。",
    body: "受信箱には古い確認メールと会場名があるが、役に立つ返信はない。受付では、あなたが大切な招待客なのか、やけに楽観的なスマホを持った男なのか、誰も判断できずにいる。交渉するか、更新ボタンを押すのをやめるか、それとも誰にも予定のないエリアへ退くか。",
    choices: [
      { label: "メールを見せて、丁寧にアドリブする", detail: "プレスパスと慎重な笑顔、そして「何か行き違いがあったようでして」の一言。", next: "showFloor", note: "missingInvite", energy: -1 },
      { label: "更新をやめて、インディーのブースを探す", detail: "小さな話には、たいていカレンダーの招待はいらない。", next: "sideHall", note: "quietBooth", energy: 0 },
      { label: "もう一回だけ更新する", detail: "もう一回で済んだ試しはない。午後がまるごと更新で消える。", next: "inboxEnd", note: "missingInvite", energy: -2 },
    ],
  },
  sideHall: {
    title: "ホールの端では音が小さくなり、そのぶん細部の声が大きくなる。",
    body: "学生チームが、手作りのゲームを三人に説明している。近くのブースでは、なぜか2時間待ちになったTシャツが売られている。さらに奥では、列にまで列ができるほど派手なデモを巨大スクリーンが約束している。ノートはようやく役に立ち始めたが、足のほうは納得していない。",
    choices: [
      { label: "学生チームに作り方を聞く", detail: "宣伝文句ではなく、作った人から始める。", next: "studentProject", note: "student", energy: 0 },
      { label: "グッズの行列を調べる", detail: "モノひとつがファンダムを説明することもあれば、残りの一日を飲み込むこともある。", next: "merchLine", note: "merch", energy: -1 },
      { label: "巨大なデモへ戻る", detail: "もう十分に避けてきた。見世物のほうも、こちらに気づいている。", next: "showFloor", note: "crowd", energy: -1 },
    ],
  },
  showFloor: {
    title: "会場の中では、どの画面も記事のすべてになろうとしている。",
    body: "クローズドのデモは新しいハードを披露し、大作ゲームは伝説の15分枠を約束し、折りたたみテーブルの学生作品には赤いコードが一本出た怪しい箱がある。全部を見る時間はない。それこそが要点だ。",
    choices: [
      { label: "「とてもキラキラした水」のクローズドデモに入る", detail: "技術の進歩は本物だ。問題は、パンフレットのようにならずにそれをどう書くかだ。", next: "waterDemo", note: "water", energy: -1 },
      { label: "赤いコードの学生作品の前に座る", detail: "爆弾かもしれない。段ボールのコントローラーなのは間違いない。", next: "studentProject", note: "redWire", energy: 0 },
      { label: "伝説のゲームの列に並ぶ", detail: "20分のプレイのために、数時間と残りの人間性を失うかもしれない。", next: "monsterLine", note: "queue", energy: -2 },
    ],
  },
  waterDemo: {
    title: "水は、否定しようもなく、とてもキラキラしている。",
    body: "司会者が光、しずく、反射、そして未来について説明する。誰かが「水がすごくキラキラになりました」と繰り返す。仕様を質問するか、この水で釣りができるのかと小さく冗談を言うか、画面ではなく部屋の様子を見るか。どれを選んでも違う記事になり、社会的なリスクの度合いも変わる。",
    choices: [
      { label: "技術的に何が変わったのかを聞く", detail: "役に立つ情報だ。ただ答えは、白衣を着たプレスリリースのように聞こえるかもしれない。", next: "detail", note: "water", energy: -1 },
      { label: "この水で釣りはできるのかと聞く", detail: "余計な質問でも、その部屋が笑える場所かどうかはわかる。", next: "humanMoment", note: "water", energy: 0 },
      { label: "ピクセルではなく、人を見る", detail: "全員が思わず身を乗り出す瞬間は、仕様書より確かな証拠になることがある。", next: "humanMoment", note: "player", energy: 0 },
    ],
  },
  studentProject: {
    title: "学生作品には赤いコードがある。当然、選ぶのはあなただ。",
    body: "チームの説明によれば、間違った選択をすると派手な演出が起きる。正しい選択でもたぶん同じことが起きるが、蒸気が少なめだという。彼らの熱意はまっすぐで、少しカオスで、背後の巨大ブースよりずっと記憶に残る。",
    choices: [
      { label: "赤いコードを切る", detail: "いちばんわかりやすい選択だ。だからこそ、ほぼ確実に間違いだ。", next: "redWireEnd", note: "redWire", energy: 0 },
      { label: "コントローラーの作り方を聞く", detail: "手間、不確かさ、そして人がそもそもゲームを作る理由をたどる。", next: "detail", note: "student", energy: 0 },
      { label: "道具を返して、プレイヤーを観察する", detail: "見知らぬ人たちが、つかの間の観客になる瞬間を見る。", next: "humanMoment", note: "player", energy: 0 },
    ],
  },
  monsterLine: {
    title: "デモは15分。待ち時間は、ちょっとした長編小説一冊分。",
    body: "画面が見えるところまでは進んだが、なぜ並び始めたのかは思い出せない。周りでは見知らぬ人たちが戦闘システムを論じ、お菓子を比べ、このゲームに午後を捧げる価値があるかを計算している。最高の素材だ。そして、使える時間は残り一時間しかない。",
    choices: [
      { label: "列の中に残り、そこから書く", detail: "待つこと自体が記事になる。期待、献身、段取りが、冷房の効いた一本の通路に詰まっている。", next: "detail", note: "queue", energy: -1 },
      { label: "体が悲鳴を上げる前に駅へ逃げる", detail: "記事は生き残れる。千葉での乗り換えは怪しい。", next: "trainEnd", note: "train", energy: -1 },
      { label: "列を離れて、あのおかしなTシャツを買う", detail: "もっとひどい編集判断もある。今すぐには思いつかないが。", next: "merchLine", note: "merch", energy: -1 },
    ],
  },
  merchLine: {
    title: "Tシャツは数量限定。こちらの時間は、もっと限定されている。",
    body: "列にはコレクター、疲れた記者、そして明らかにこれが初めてではない人が少なくとも一人いる。ここではモノはお土産ではなく、その場にいたことの証明なのだと気づき始める。その考えをノートに書き留めたちょうどそのとき、体力が会場から出ていこうとする。",
    choices: [
      { label: "モノについて書き、列を離れる", detail: "小さな買い物が、はるかに大きなイベントの持ち運べる歴史になることがある。", next: "detail", note: "merch", energy: -1 },
      { label: "終電がうわさになるまで並び続ける", detail: "この話の結末はよく知っている。降りる駅を寝過ごすのだ。", next: "trainEnd", note: "train", energy: -2 },
    ],
  },
  humanMoment: {
    title: "部屋が笑う。それは完璧なコメントより役に立つ。",
    body: "一瞬、イベントは製品を発表する機械ではなく、人でいっぱいの部屋になる。その反応をノートに書く。間、笑顔、友人にジョークを訳してあげる人。こういう素材があると、文脈は「説明されたもの」ではなく「生きられたもの」に感じられる。",
    choices: [
      { label: "小さな細部をとっておき、書き出しにする", detail: "場面を信じる。業界の説明は後でいい。", next: "detail", note: "player", energy: 0 },
      { label: "もうひとつ大きなネタを追う", detail: "どこにでもいたいという欲望こそ、現場取材のラスボスだ。", next: "trainEnd", note: "train", energy: -2 },
    ],
  },
  detail: {
    kind: "取材メモは特集記事になった",
    title: "決定版の記事を探すのをやめたとき、使える記事が見つかる。",
    body: "ノートに残ったのは大きな理論ではなく、断片だ。行列、気まずい招待、若い作り手、ばかげたコード、水についての一行。デスクに戻れば、それで十分だ。仕事は、読者がその場所に入り、なぜそれが大事だったのかを見られるように、細部を並べることだ。",
    lesson: "編集の一手：強い取材とは、すべてを集めることではない。より大きな世界が見えてくる細部を選ぶことだ。",
    lead: "東京ゲームショウは予告編から始まったのではない。始まりは{detail}だった",
  },
  crowdEnd: {
    kind: "取材メモは人波のルポになった",
    title: "結局、中にはほとんど入れない。それでも記事は中に入っていく。",
    body: "入口は、バッグと看板と辛抱強い決意でできた人間の気象システムの向こうにある。障害がなかったふりをするのではなく、そこから書く。イベントの規模は、それが不便であることを通してこそ見えてくる。",
    lesson: "編集の一手：制約も、それが妨げたものではなく、明らかにしたものを書けば、誠実な切り口になる。",
    lead: "最初の画面を目にする前から、東京ゲームショウはすでに{detail}になっていた",
  },
  inboxEnd: {
    kind: "取材メモは喜劇的な失敗談になった",
    title: "受信箱の勝ち。返信は永遠に来ない。",
    body: "招待が来ないと認めるころには、新しい職業的スキルが身についている。メールのやり取りが小さな悲喜劇になった瞬間を見抜く力だ。独占デモはないが、国際イベントがときに楽観と期限切れの連絡先で回っていることを、正確に覚えて帰る。",
    lesson: "編集の一手：事務的なばかばかしさも、イベントを支える仕事について正直に何かを語るなら、記事に残す。",
    lead: "東京ゲームショウでいちばん入りにくい部屋は、ベルベットのロープの向こうではなく、{detail}の向こうにあった",
  },
  redWireEnd: {
    kind: "取材メモは小さな爆発になった",
    title: "赤いコードを切る。蒸気、音、拍手。",
    body: "実際の危険は何もない。あるとすれば、こちらの威厳くらいだ。チームは笑い、段ボールの装置は約束どおりに作動し、周りの巨大ブースが急に生気を失って見える。会場で一番大きなゲームは見つからなかった。代わりに、人がそもそもゲームを作る理由を見つけた。",
    lesson: "編集の一手：遊び心のある失敗を通して、創作の裏にある手間、リスク、そして気前のよさを見せる。",
    lead: "東京ゲームショウで聞いたいちばん大きな爆発音は、{detail}から生まれた",
  },
  trainEnd: {
    kind: "取材メモは帰り道の記録になった",
    title: "目が覚めると、降りるはずの駅をひとつ過ぎていた。そして、さらにいくつか。",
    body: "膝の上からノートが滑り落ちるあいだに、電車は千葉の先まで来ていた。華やかな結末ではないが、正しい結末だ。現場取材には体があり、時刻表があり、限界がある。明日になっても、ノートには記事がある。今夜のノートにあるのは、帰り道の地図だ。",
    lesson: "編集の一手：一日の段取りも画面の中に残す。それも、その場所が実際にどう経験されたかの一部だ。",
    lead: "東京ゲームショウの一日が終わるころ、いちばん野心的なナビゲーションは{detail}にまつわるものだった",
  },
  exhaustionEnd: {
    kind: "取材メモは正直な限界になった",
    title: "会場は動き続ける。こちらは、もう動けない。",
    body: "最後の体力は、行列と光る画面と次のネタのあいだのどこかで消えた。座って水を飲み、すでにあるノートを読み返す。十分なことが書いてある。決定的な取材の一手は、もう次の場面を追うことではない。注意力が働かなくなった瞬間に気づくことだ。",
    lesson: "編集の一手：スタミナも方法の一部だ。注意力が尽きたあとに集めた大きな話より、観察できた小さな話のほうが強い。",
    lead: "東京ゲームショウがようやく読めるようになったのは、足を止めて{detail}を読み返したときだった",
  },
};

writingGamebookExtras.ja = {
  clock: "時刻",
  timeLeft: "残り{left}",
  hallClosed: "閉場",
  pocket: "ポケット",
  pocketEmpty: "ペン以外は何もない。",
  locked: "必要なもの：{item}",
  surprise: "ハプニング",
  added: "ポケットに追加：{item}",
  endings: "エンディング",
  secretEnding: "隠しエンディング",
  notFound: "まだ見つかっていない",
  coverHeading: "あなたの表紙",
  coverMasthead: "PRESS PASS",
  coverIssue: "東京ゲームショウ特集号・架空の表紙",
  editorGrade: "編集長の評価",
  editorSays: "編集長のひとこと",
  saveCover: "表紙を保存（PNG）",
  shareCover: "表紙をシェア",
  coverSaved: "表紙を保存しました",
  coverFootnote: "mazur.jp・インタラクティブ・ストーリーの架空の表紙",
  gradeComments: {
    "A+": "輪転機を止めろ。この場面を取れたのは君だけだ。",
    A: "明快で、生き生きしていて、締め切りどおり。このまま載せよう。",
    B: "素材はいい。最初の段落を削って、いちばんいい細部から始めよう。",
    C: "どこかに記事はある。次はメモを増やして、行列を減らそう。",
  },
  itemNames: {
    businessCard: "学生チームの名刺",
    demoCode: "デモのコードカード",
    tip: "同業者からの耳打ち",
  },
  extraNotes: {
    cosplay: "知らない人の剣",
    mascot: "通路のマスコット",
    legend: "サイドステージの伝説",
  },
  coverLines: {
    crowd: "人間の気象システムの中へ",
    queue: "儀式としての行列",
    missingInvite: "消えた招待状",
    quietBooth: "静かなブース、大きなアイデア",
    water: "水は確かにキラキラしていた",
    student: "折りたたみテーブルの作り手たち",
    redWire: "赤いコードを切ってみた",
    merch: "ファンがTシャツに並ぶ理由",
    train: "千葉の先、ひと駅",
    player: "プレイヤーの本当の姿",
    cosplay: "知らない人の剣を預かって",
    mascot: "マスコットに捕まって",
    legend: "サイドステージに伝説が現れた",
  },
  encounters: {
    cosplay: { text: "全身甲冑のコスプレイヤーに、ベルトを直すあいだ剣を持っていてほしいと頼まれる。ファンダムの重さを、文字どおり知る。", note: "cosplay", time: 10 },
    vending: { text: "自販機が、ちょうどいいタイミングで冷たい緑茶を差し出す。体力がひとつ戻る。", energy: 1, time: 5 },
    pr: { text: "広報担当者があなたを重要人物と勘違いし、デモのコードカードを手に握らせる。", item: "demoCode", time: 5 },
    colleague: { text: "別の雑誌の昔の同僚が身を寄せてささやく。今日の午後、伝説のプロデューサーがサイドステージに来るかもしれない。", item: "tip", time: 5 },
    lanyard: { text: "ネックストラップが切れる。15分と借りたテープのおかげで、ふたたび正式な取材者に戻る。", time: 15 },
    mascot: { text: "巨大なマスコットが通路をふさぎ、一緒に写真を撮るまで動こうとしない。", note: "mascot", time: 10 },
  },
  arrivals: {
    invite: "待っているあいだに、受付の人が、後でサイドステージに伝説のプロデューサーが来るかもしれないと教えてくれる。",
    studentProject: "座る前に、チームのリーダーが、手描きのコントローラーが入った名刺を渡してくれる。",
    waterDemo: "出口で、司会者が全員に大作ゲームのデモのコードカードを配っている。",
  },
  newChoices: {
    sideHall: [{ label: "耳打ちを頼りにサイドステージへ", detail: "うわさが本当なら、静かなホールの端がもうすぐ騒がしくなる。", next: "sideStage", requires: "tip", note: "legend", energy: -1, time: 20 }],
    studentProject: [{ label: "チームの名刺を持ってサイドステージへ", detail: "うわさが本当なら、あそこにいる誰かにこの段ボールのコントローラーを見せたい。", next: "sideStage", requires: "tip", note: "legend", energy: -1, time: 20 }],
    showFloor: [{ label: "伝説のゲームでデモのコードを使う", detail: "カードには「優先」とある。ここでそれが何を意味するのか確かめる。", next: "fastDemo", requires: "demoCode", note: "player", energy: 0, time: 30 }],
    monsterLine: [{ label: "ポケットのデモのコードを思い出す", detail: "どこかに、このカードを持つ人のための短い列があるはずだ。", next: "fastDemo", requires: "demoCode", note: "player", energy: 0, time: 15 }],
    humanMoment: [{ label: "耳打ちを頼りにサイドステージへ", detail: "この部屋は温かい。うわさによれば、次の部屋はもっと熱い。", next: "sideStage", requires: "tip", note: "legend", energy: -1, time: 20 }],
  },
  scenes: {
    fastDemo: {
      title: "「優先」とは、別の列のことだった。短い列の。",
      body: "15分後、コントローラーを握っている。ゲームはにぎやかで、気前がよく、約束どおりの仕上がりだ。隣の人はスタッフ証を下げていて、画面ではなくプレイヤーの手元を静かに見ている。",
      choices: [
        { label: "手が覚えていることを書く", detail: "重さ、リズム、そしてコントローラーが新しく感じられなくなった瞬間。", next: "detail", note: "player", energy: -1, time: 20 },
        { label: "開発者に、何を見ているのか聞く", detail: "ゲームを作る人は、ピクセルではなくプレイヤーを見ていることが多い。", next: "humanMoment", note: "player", energy: 0, time: 20 },
        { label: "サイドステージのうわさを口にする", detail: "開発者の笑みは、確認のように聞こえる。", next: "sideStage", requires: "tip", note: "legend", energy: -1, time: 20 },
      ],
    },
    sideStage: {
      title: "サイドステージは半分空いている。と思ったら、もう満員だ。",
      body: "伝説のプロデューサーが、予告なしの10分間トークのために登壇する。30人が300人になる。素早く、礼儀正しくなら、質問をひとつできる距離にいる。",
      choices: [
        { label: "どの雑誌も聞く質問をする", detail: "安全で、引用しやすく、ほかのレポートとほぼ同じになる。", next: "detail", note: "legend", energy: -1, time: 20 },
        { label: "学生チームと段ボールのコントローラーを紹介する", detail: "小さなブース、大きな名前、そして手描きの名刺。", next: "perfectDay", requires: "businessCard", note: "student", energy: -1, time: 30 },
        { label: "代わりに観客の顔を見る", detail: "身を乗り出す300人も、ひとつのコメントだ。", next: "humanMoment", note: "player", energy: 0, time: 15 },
      ],
    },
    closingEnd: {
      kind: "取材メモは時間との競争になった",
      title: "閉場のアナウンスが流れる。ノートはまだ納得していない。",
      body: "スタッフが看板を畳み始めても、まだ書いている。すべては見られなかった。誰にも見られない。手元にあるのは、行列と扉と小さな判断で測られた一日だ。読者はそれをたどることができる。",
      lesson: "編集の一手：時間が尽きたら、時計そのものを記事の構成にする。",
      lead: "私の東京ゲームショウは、ちょうど午後2時、{detail}のそばで終わった",
    },
    perfectDay: {
      kind: "隠しエンディング・完璧な一日",
      title: "伝説と学生チームと段ボールのコントローラーが、一枚の写真に収まる。",
      body: "プロデューサーを12メートル先の折りたたみテーブルまで案内する。学生たちは一瞬黙り、それから全員が一斉に話し始める。彼は段ボールのボタンを押し、吹き出す蒸気に笑い、どう配線したのかと尋ねる。もう自分の質問はいらない。この先に起きることを書き留めるだけでいい。",
      lesson: "編集の一手：記者にできる最善のことが、人と人をつなぎ、自分はフレームの外に出ることである場合もある。",
      lead: "東京ゲームショウでいちばんのインタビューは、私がしたものではなかった。それは{detail}のそばで起きた",
    },
  },
  headlines: {
    detail: "五つの小さな細部で読む東京ゲームショウ",
    crowdEnd: "中には入れなかった。それでも見えたもの",
    inboxEnd: "届かなかったメール",
    redWireEnd: "赤いコードを切ってみた",
    trainEnd: "千葉の先、ひと駅",
    exhaustionEnd: "体力ゼロ、ノートは満タン",
    closingEnd: "四時間、プレスパス一枚",
    perfectDay: "伝説が押した段ボールのボタン",
  },
  hints: {
    detail: "いい細部をいくつか集め、適切なところで止まる。",
    crowdEnd: "行列のそばにとどまる。",
    inboxEnd: "受信箱をちょっと信じすぎる。",
    redWireEnd: "学生作品には、勇気ある志願者が必要だ。",
    trainEnd: "体が許すより、ひとつ多くネタを追う。",
    exhaustionEnd: "時間より先に体力を使い切る。",
    closingEnd: "四時間を使い切る。",
    perfectDay: "会場には、出会うべき人たちがいる。名刺を持ち、うわさに耳を傾けよう。",
  },
};

// How long each existing choice takes, in minutes (scene: [first, second, third choice]). Anything else takes 30.
const writingGamebookChoiceMinutes = {
  start: [30, 30, 20],
  crowd: [30, 30, 20],
  queueLogic: [20, 40, 20],
  invite: [30, 20, 90],
  sideHall: [30, 60, 20],
  showFloor: [40, 30, 90],
  waterDemo: [20, 15, 20],
  studentProject: [10, 30, 20],
  monsterLine: [40, 30, 60],
  merchLine: [40, 90],
  humanMoment: [20, 60],
};

document.querySelectorAll("[data-writing-gamebook]").forEach((gamebook) => {
  const language = ["pl", "ja"].includes(gamebook.dataset.gameLanguage) ? gamebook.dataset.gameLanguage : "en";
  const extras = writingGamebookExtras[language];
  const stop = language === "ja" ? "。" : ".";
  const colon = language === "ja" ? "：" : ": ";
  const quote = (text) => (language === "ja" ? `「${text}」` : `“${text}”`);
  const copy = { ...writingGamebookCopy[language], ...extras.scenes };
  copy.notes = { ...copy.notes, ...extras.extraNotes };
  if (copy.leadNotesGenitive) copy.leadNotesGenitive = { ...copy.leadNotesGenitive, ...extras.extraNotesGenitive };

  // Give every choice a duration, add the choices that need an item, and mark scenes that hand you something.
  Object.entries(writingGamebookCopy[language]).forEach(([id, scene]) => {
    if (!scene?.choices) return;
    const minutes = writingGamebookChoiceMinutes[id] || [];
    copy[id] = {
      ...scene,
      choices: [
        ...scene.choices.map((choice, index) => ({ time: minutes[index] ?? 30, ...choice })),
        ...(extras.newChoices[id] || []),
      ],
    };
  });
  const sceneItems = { invite: "tip", studentProject: "businessCard", waterDemo: "demoCode" };
  Object.entries(sceneItems).forEach(([id, item]) => {
    if (copy[id]) copy[id] = { ...copy[id], gives: item, arrival: extras.arrivals[id] };
  });

  const stage = gamebook.querySelector("[data-writing-game-stage]");
  const endingIds = ["detail", "crowdEnd", "inboxEnd", "redWireEnd", "trainEnd", "exhaustionEnd", "closingEnd", "perfectDay"];
  const secretEndings = ["perfectDay"];
  const dayLength = 240;
  const storageKey = `mazur-writing-gamebook-endings-${language}`;
  let currentId = "start";
  let step = 1;
  let energy = 4;
  let minutes = 0;
  let notes = [];
  let items = [];
  let usedEncounters = [];
  let encounter = null;
  let arrivalItem = null;
  let visited = ["start"];
  let history = [];
  let discoveredEndings = new Set();

  try {
    const storedEndings = JSON.parse(window.localStorage.getItem(storageKey) || "[]");
    discoveredEndings = new Set(storedEndings.filter((id) => endingIds.includes(id)));
  } catch {
    discoveredEndings = new Set();
  }

  const saveDiscoveries = () => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify([...discoveredEndings]));
    } catch {
      // The game remains fully playable when local storage is unavailable.
    }
  };

  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const snapshot = () => ({
    currentId, step, energy, minutes, encounter, arrivalItem,
    notes: [...notes], items: [...items], usedEncounters: [...usedEncounters], visited: [...visited],
  });

  const restore = (state) => {
    if (!state) return;
    ({ currentId, step, energy, minutes, encounter, arrivalItem } = state);
    notes = [...state.notes];
    items = [...state.items];
    usedEncounters = [...state.usedEncounters];
    visited = [...state.visited];
    render();
  };

  const clockText = (elapsed) => {
    const total = 10 * 60 + Math.min(elapsed, dayLength);
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
  };

  const durationText = (value) => {
    const hours = Math.floor(value / 60);
    const rest = value % 60;
    if (language === "pl") return hours ? `${hours} godz.${rest ? ` ${rest} min` : ""}` : `${rest} min`;
    if (language === "ja") return hours ? `${hours}時間${rest ? `${rest}分` : ""}` : `${rest}分`;
    return hours ? `${hours} h${rest ? ` ${rest} min` : ""}` : `${rest} min`;
  };

  const createStatus = () => {
    const status = element("div", "writing-gamebook-status");
    const left = Math.max(0, dayLength - minutes);
    const clock = element("span", "writing-gamebook-clock",
      `${extras.clock}${colon}${clockText(minutes)} · ${left ? extras.timeLeft.replace("{left}", durationText(left)) : extras.hallClosed}`);
    if (left <= 60) clock.classList.add("is-low");
    const fieldEnergy = element("span", "", `${copy.energy}${colon}${"●".repeat(energy)}${"○".repeat(4 - energy)}`);
    if (energy <= 1) fieldEnergy.classList.add("is-low");
    status.append(
      element("span", "", copy.scene.replace("{step}", String(step))),
      clock,
      fieldEnergy,
      element("span", "", `${copy.discoveries}${colon}${discoveredEndings.size}/${endingIds.length}`),
    );
    return status;
  };

  const createRoute = (allowUndo = false) => {
    const route = element("div", "writing-gamebook-route");
    const trail = document.createElement("ol");
    visited.forEach((id, index) => {
      const item = element("li", index === visited.length - 1 ? "is-current" : "", String(index + 1).padStart(2, "0"));
      const title = copy[id]?.title || id;
      item.title = title;
      item.setAttribute("aria-label", title);
      trail.append(item);
    });
    route.append(element("strong", "", copy.route), trail);
    if (allowUndo && history.length) {
      const undo = element("button", "writing-gamebook-undo", `↶ ${copy.back}`);
      undo.type = "button";
      undo.addEventListener("click", () => restore(history.pop()));
      route.append(undo);
    }
    return route;
  };

  const createNotebook = () => {
    const wrap = element("div", "writing-gamebook-kit");
    const notebook = element("div", "writing-gamebook-notebook");
    const noteList = document.createElement("div");
    if (notes.length === 0) noteList.textContent = copy.notebookEmpty;
    notes.forEach((note) => noteList.append(element("span", "", copy.notes[note])));
    notebook.append(element("strong", "", `${copy.notebook} · ${notes.length}`), noteList);
    const pocket = element("div", "writing-gamebook-notebook writing-gamebook-pocket");
    const itemList = document.createElement("div");
    if (items.length === 0) itemList.textContent = extras.pocketEmpty;
    items.forEach((item) => itemList.append(element("span", item === arrivalItem || item === encounter?.item ? "is-new" : "", extras.itemNames[item])));
    pocket.append(element("strong", "", extras.pocket), itemList);
    wrap.append(notebook, pocket);
    return wrap;
  };

  const buildLead = (scene) => {
    const preferredNotes = ["legend", "water", "student", "redWire", "queue", "crowd", "merch", "cosplay", "mascot", "train", "missingInvite", "player", "quietBooth"];
    const firstNote = preferredNotes.find((note) => notes.includes(note));
    const detail = firstNote ? copy.notes[firstNote] : copy.pressPass.toLowerCase();
    const detailGenitive = firstNote ? copy.leadNotesGenitive?.[firstNote] : copy.pressPass.toLowerCase();
    if (scene.lead.includes("{detailGenitive}")) return `${scene.lead.replace("{detailGenitive}", detailGenitive || detail)}${stop}`;
    if (scene.lead.includes("{detail}")) return `${scene.lead.replace("{detail}", detail)}${stop}`;
    return `${scene.lead} ${detail}${stop}`;
  };

  const restart = () => {
    currentId = "start";
    step = 1;
    energy = 4;
    minutes = 0;
    notes = [];
    items = [];
    usedEncounters = [];
    encounter = null;
    arrivalItem = null;
    visited = ["start"];
    history = [];
    render();
  };

  const scores = () => {
    const humanNotes = ["student", "redWire", "player", "crowd", "cosplay", "mascot"];
    const accessNotes = ["missingInvite", "quietBooth", "student", "legend"];
    return [
      Math.max(1, Math.min(4, notes.length)),
      Math.max(1, Math.min(4, 1 + notes.filter((note) => accessNotes.includes(note)).length + items.length)),
      Math.max(1, Math.min(4, 1 + notes.filter((note) => humanNotes.includes(note)).length)),
      Math.max(1, energy),
    ];
  };

  const gradeFor = (id) => {
    if (id === "perfectDay") return "A+";
    const total = scores().reduce((sum, value) => sum + value, 0);
    if (total >= 13) return "A";
    if (total >= 10) return "B";
    return "C";
  };

  const createScorecard = () => {
    const scorecard = element("section", "writing-gamebook-scorecard");
    const grid = element("div", "writing-gamebook-scores");
    scores().forEach((score, index) => {
      const item = document.createElement("div");
      item.append(element("span", "", copy.scoreLabels[index]), element("i", "", `${"■".repeat(score)}${"□".repeat(4 - score)}`));
      grid.append(item);
    });
    scorecard.append(element("strong", "", copy.scorecard), grid);
    return scorecard;
  };

  const coverLines = () => {
    const order = ["legend", "student", "redWire", "water", "cosplay", "mascot", "merch", "queue", "crowd", "train", "missingInvite", "player", "quietBooth"];
    return order.filter((note) => notes.includes(note)).slice(0, 3).map((note) => extras.coverLines[note]);
  };

  // A canvas copy of the cover, so people can keep or share it.
  const drawCover = (headline, lines, grade) => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const context = canvas.getContext("2d");
    const photo = gamebook.querySelector(".writing-gamebook-visual img");
    context.fillStyle = "#0b2a2e";
    context.fillRect(0, 0, 1080, 1350);
    try {
      if (photo?.complete && photo.naturalWidth) {
        const scale = Math.max(1080 / photo.naturalWidth, 1350 / photo.naturalHeight);
        const width = photo.naturalWidth * scale;
        const height = photo.naturalHeight * scale;
        context.globalAlpha = 0.42;
        context.drawImage(photo, (1080 - width) / 2, (1350 - height) / 2, width, height);
        context.globalAlpha = 1;
      }
    } catch {
      context.globalAlpha = 1;
    }
    const shade = context.createLinearGradient(0, 0, 0, 1350);
    shade.addColorStop(0, "rgba(6, 26, 29, 0.55)");
    shade.addColorStop(0.55, "rgba(6, 26, 29, 0.2)");
    shade.addColorStop(1, "rgba(6, 26, 29, 0.92)");
    context.fillStyle = shade;
    context.fillRect(0, 0, 1080, 1350);
    const serif = '"Source Serif 4", Georgia, serif';
    const sans = 'Inter, "Helvetica Neue", Arial, sans-serif';
    context.fillStyle = "#e7b756";
    context.font = `900 150px ${sans}`;
    context.textBaseline = "top";
    context.fillText(extras.coverMasthead, 64, 56, 952);
    context.fillStyle = "#ffffff";
    context.font = `700 30px ${sans}`;
    context.fillText(extras.coverIssue.toUpperCase(), 68, 222, 944);
    const wrap = (text, font, maxWidth) => {
      context.font = font;
      const words = language === "ja" ? [...text] : text.split(" ");
      const joiner = language === "ja" ? "" : " ";
      const rows = [];
      let row = "";
      words.forEach((word) => {
        const test = row ? `${row}${joiner}${word}` : word;
        if (context.measureText(test).width > maxWidth && row) {
          rows.push(row);
          row = word;
        } else {
          row = test;
        }
      });
      if (row) rows.push(row);
      return rows;
    };
    const headlineRows = wrap(headline, `700 92px ${serif}`, 940);
    let y = 1350 - 120 - lines.length * 52 - headlineRows.length * 100;
    context.fillStyle = "#ffffff";
    context.font = `700 92px ${serif}`;
    headlineRows.forEach((row) => {
      context.fillText(row, 64, y);
      y += 100;
    });
    y += 18;
    context.font = `600 36px ${sans}`;
    lines.forEach((line) => {
      context.fillStyle = "#e7b756";
      context.fillRect(66, y + 14, 18, 18);
      context.fillStyle = "#f4efe4";
      context.fillText(line, 104, y, 900);
      y += 52;
    });
    context.save();
    context.translate(880, 410);
    context.rotate(-0.16);
    context.strokeStyle = "#e7b756";
    context.lineWidth = 8;
    context.beginPath();
    context.arc(0, 0, 112, 0, Math.PI * 2);
    context.stroke();
    context.fillStyle = "#e7b756";
    context.textAlign = "center";
    context.font = `800 21px ${sans}`;
    context.fillText(extras.editorGrade.toUpperCase(), 0, -62, 160);
    context.font = `900 96px ${serif}`;
    context.fillText(grade, 0, -28);
    context.restore();
    context.fillStyle = "rgba(255, 255, 255, 0.72)";
    context.font = `500 26px ${sans}`;
    context.fillText(extras.coverFootnote, 64, 1290, 952);
    return canvas;
  };

  const createCover = (id, scene, grade) => {
    const headline = extras.headlines[id] || scene.title;
    const lines = coverLines();
    const cover = element("figure", "writing-gamebook-cover");
    cover.setAttribute("aria-label", `${extras.coverHeading}${colon}${headline}`);
    const masthead = element("div", "writing-gamebook-cover-masthead");
    masthead.append(element("b", "", extras.coverMasthead), element("small", "", extras.coverIssue));
    const title = element("p", "writing-gamebook-cover-headline", headline);
    const list = element("ul", "writing-gamebook-cover-lines");
    lines.forEach((line) => list.append(element("li", "", line)));
    const stamp = element("div", "writing-gamebook-cover-grade");
    stamp.append(element("small", "", extras.editorGrade), element("b", "", grade));
    cover.append(masthead, stamp, title, list);
    const photo = gamebook.querySelector(".writing-gamebook-visual img");
    if (photo?.currentSrc || photo?.src) cover.style.setProperty("--cover-photo", `url("${photo.currentSrc || photo.src}")`);

    const comment = element("p", "writing-gamebook-editor");
    comment.append(element("b", "", `${extras.editorSays}${colon}`), document.createTextNode(extras.gradeComments[grade]));

    const actions = element("div", "writing-gamebook-actions");
    const status = element("span", "writing-gamebook-copy-status");
    status.setAttribute("aria-live", "polite");
    const fileName = `press-pass-${id}.png`;
    const makeBlob = () => new Promise((resolve) => drawCover(headline, lines, grade).toBlob(resolve, "image/png"));
    const save = element("button", "writing-gamebook-restart writing-gamebook-copy", extras.saveCover);
    save.type = "button";
    save.addEventListener("click", async () => {
      const blob = await makeBlob();
      if (!blob) return;
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = fileName;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(link.href), 4000);
      status.textContent = extras.coverSaved;
    });
    actions.append(save);
    if (navigator.share && navigator.canShare) {
      const share = element("button", "writing-gamebook-restart writing-gamebook-replay", extras.shareCover);
      share.type = "button";
      share.addEventListener("click", async () => {
        const blob = await makeBlob();
        const file = blob && new File([blob], fileName, { type: "image/png" });
        if (!file || !navigator.canShare({ files: [file] })) return;
        try {
          await navigator.share({ files: [file], title: headline, text: `${headline} · mazur.jp/writing.html` });
        } catch {
          // Closing the share sheet is not an error worth showing.
        }
      });
      actions.append(share);
    }
    const section = element("section", "writing-gamebook-cover-block");
    section.append(element("strong", "", extras.coverHeading), cover, comment, actions, status);
    return section;
  };

  const createEndingList = () => {
    const list = element("details", "writing-gamebook-endings");
    const summary = element("summary", "", `${extras.endings}${colon}${discoveredEndings.size}/${endingIds.length}`);
    const endingList = document.createElement("ol");
    endingIds.forEach((id) => {
      const found = discoveredEndings.has(id);
      const item = element("li", found ? "is-found" : "");
      const label = found ? extras.headlines[id] : secretEndings.includes(id) ? extras.secretEnding : extras.notFound;
      item.append(element("b", "", label));
      if (!found) item.append(element("span", "", extras.hints[id]));
      if (id === currentId) item.classList.add("is-current");
      endingList.append(item);
    });
    list.append(summary, endingList);
    return list;
  };

  const pickEncounter = () => {
    if (Math.random() > 0.4) return null;
    const options = Object.entries(extras.encounters).filter(([id, value]) => {
      if (usedEncounters.includes(id)) return false;
      if (value.item && items.includes(value.item)) return false;
      if (value.energy && energy >= 4) return false;
      return true;
    });
    if (!options.length) return null;
    const [id, value] = options[Math.floor(Math.random() * options.length)];
    return { id, ...value };
  };

  const choose = (choice) => {
    history.push(snapshot());
    step += 1;
    energy = Math.max(0, Math.min(4, energy + (choice.energy || 0)));
    minutes += choice.time ?? 30;
    if (choice.note && !notes.includes(choice.note)) notes = [...notes, choice.note];
    encounter = null;
    arrivalItem = null;
    let next = choice.next;
    if (copy[next]?.choices) {
      if (energy === 0) next = "exhaustionEnd";
      else if (minutes >= dayLength) next = "closingEnd";
    }
    if (copy[next]?.choices) {
      const scene = copy[next];
      if (scene.gives && !items.includes(scene.gives)) {
        items = [...items, scene.gives];
        arrivalItem = scene.gives;
      }
      if (next !== "start") {
        encounter = pickEncounter();
        if (encounter) {
          usedEncounters = [...usedEncounters, encounter.id];
          minutes += encounter.time || 0;
          energy = Math.max(0, Math.min(4, energy + (encounter.energy || 0)));
          if (encounter.item && !items.includes(encounter.item)) items = [...items, encounter.item];
          if (encounter.note && !notes.includes(encounter.note)) notes = [...notes, encounter.note];
        }
      }
    }
    currentId = next;
    visited = [...visited, currentId];
    render();
    stage.querySelector("h3")?.focus({ preventScroll: true });
    const top = stage.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.6) stage.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const render = () => {
    const scene = copy[currentId];
    if (!stage || !scene) return;
    stage.replaceChildren();

    if (scene.choices) {
      const heading = element("h3", "", scene.title);
      heading.tabIndex = -1;
      const parts = [createStatus(), createRoute(true)];
      if (arrivalItem && scene.arrival) {
        const card = element("p", "writing-gamebook-event is-item");
        card.append(element("b", "", extras.added.replace("{item}", extras.itemNames[arrivalItem])), document.createTextNode(` ${scene.arrival}`));
        parts.push(card);
      }
      if (encounter) {
        const card = element("p", "writing-gamebook-event");
        card.append(element("b", "", `${extras.surprise}${colon}`), document.createTextNode(encounter.text));
        if (encounter.item) card.append(element("em", "", ` ${extras.added.replace("{item}", extras.itemNames[encounter.item])}`));
        parts.push(card);
      }
      const choices = element("div", "writing-gamebook-choices");
      scene.choices.forEach((choice) => {
        const needs = [].concat(choice.requires || []);
        const missing = needs.filter((item) => !items.includes(item));
        const button = element("button", `writing-gamebook-choice${needs.length ? " is-special" : ""}`);
        button.type = "button";
        const label = element("strong", "", choice.label);
        const detail = element("span", "", missing.length
          ? extras.locked.replace("{item}", missing.map((item) => extras.itemNames[item]).join(", "))
          : choice.detail);
        const time = element("small", "writing-gamebook-time", `${durationText(choice.time ?? 30)}`);
        button.append(label, detail, time);
        if (missing.length) {
          button.disabled = true;
          button.classList.add("is-locked");
        } else {
          button.addEventListener("click", () => choose(choice));
        }
        choices.append(button);
      });
      parts.push(heading, element("p", "", scene.body), createNotebook(), choices);
      stage.append(...parts);
      return;
    }

    const isNew = !discoveredEndings.has(currentId);
    if (endingIds.includes(currentId)) {
      discoveredEndings.add(currentId);
      saveDiscoveries();
    }

    const grade = gradeFor(currentId);
    const result = element("div", `writing-gamebook-result${secretEndings.includes(currentId) ? " is-secret" : ""}`);
    const heading = element("h3", "", scene.title);
    heading.tabIndex = -1;
    const lead = element("p", "writing-gamebook-lead", quote(buildLead(scene)));
    const actions = element("div", "writing-gamebook-actions");
    const restartButton = element("button", "writing-gamebook-restart", copy.restart);
    const replayButton = element("button", "writing-gamebook-restart writing-gamebook-replay", copy.replay);
    const copyLeadButton = element("button", "writing-gamebook-restart writing-gamebook-copy", copy.copyLead);
    const copyStatus = element("span", "writing-gamebook-copy-status");
    [restartButton, replayButton, copyLeadButton].forEach((button) => { button.type = "button"; });
    copyStatus.setAttribute("aria-live", "polite");
    document.dispatchEvent(new CustomEvent("identity:stamp", { detail: { id: "tgs-survivor" } }));
    restartButton.addEventListener("click", restart);
    replayButton.addEventListener("click", () => restore(history.pop()));
    copyLeadButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(buildLead(scene));
        copyStatus.textContent = copy.copiedLead;
      } catch {
        copyStatus.textContent = copy.copyLeadFallback;
      }
    });
    actions.append(copyLeadButton, replayButton, restartButton);
    const kind = element("strong", isNew ? "is-new" : "", scene.kind);
    result.append(
      createStatus(), createRoute(), kind, heading, element("p", "", scene.body),
      createCover(currentId, scene, grade),
      createNotebook(), createScorecard(),
      element("strong", "", copy.possibleLead), lead,
      element("strong", "", copy.editorialMove), element("p", "writing-gamebook-lesson", scene.lesson),
      actions, copyStatus, createEndingList(),
    );
    stage.append(result);
  };

  render();
});

// Links to the collapsed format comparison open it before the page scrolls there.
document.addEventListener("click", (event) => {
  const link = event.target.closest?.('a[href^="#format-table-"]');
  const target = link && document.querySelector(link.getAttribute("href"));
  target?.closest("details")?.setAttribute("open", "");
});

// Copy buttons on the invite page copy the text of the element they name.
document.querySelectorAll("[data-copy-from]").forEach((button) => {
  const label = button.textContent;
  button.addEventListener("click", async () => {
    const node = document.getElementById(button.dataset.copyFrom);
    if (!node) return;
    try {
      await navigator.clipboard.writeText(node.textContent.trim());
    } catch {
      const range = document.createRange();
      range.selectNodeContents(node);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      return;
    }
    button.textContent = button.dataset.copiedLabel || label;
    button.classList.add("is-copied");
    window.setTimeout(() => {
      button.textContent = label;
      button.classList.remove("is-copied");
    }, 1800);
  });
});

document.querySelectorAll("[data-portfolio-chapter-nav]").forEach((chapterNavigation) => {
  const chapterLinks = [...chapterNavigation.querySelectorAll("[data-portfolio-chapter-link]")];
  const chapterList = chapterNavigation.querySelector(".portfolio-chapter-links");
  const chapterLabel = chapterNavigation.querySelector(".portfolio-chapter-label");
  let activeChapter = "";

  // On phones and tablets one button names the current section and opens the full list.
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "chapter-toggle";
  toggle.innerHTML = '<span><small></small><strong></strong></span><i aria-hidden="true"></i>';
  chapterList.id = chapterList.id || "chapter-list";
  toggle.setAttribute("aria-controls", chapterList.id);
  chapterList.before(toggle);
  const progress = document.createElement("span");
  progress.className = "chapter-progress";
  progress.setAttribute("aria-hidden", "true");
  chapterNavigation.append(progress);
  const setListOpen = (open) => {
    chapterNavigation.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  const nameCurrentChapter = () => {
    const current = chapterLinks.find((link) => link.dataset.portfolioChapterLink === activeChapter) || chapterLinks[0];
    toggle.querySelector("small").textContent = chapterLabel?.textContent || "";
    toggle.querySelector("strong").textContent = current?.textContent.trim() || "";
  };
  setListOpen(false);
  toggle.addEventListener("click", () => setListOpen(!chapterNavigation.classList.contains("is-open")));
  document.addEventListener("click", (event) => {
    if (!chapterNavigation.contains(event.target)) setListOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !chapterNavigation.classList.contains("is-open")) return;
    setListOpen(false);
    toggle.focus();
  });

  const getVisibleChapterTargets = () => [...document.querySelectorAll("[data-portfolio-chapter-target]")]
    .filter((target) => !target.hidden && target.getClientRects().length > 0);

  const setActiveChapter = (chapter) => {
    chapterLinks.forEach((link) => {
      const isActive = link.dataset.portfolioChapterLink === chapter;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (activeChapter === chapter) return;
    activeChapter = chapter;
    nameCurrentChapter();
  };

  const updateChapter = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0})`;
    const targets = getVisibleChapterTargets();
    if (targets.length === 0) return;
    const headerOffset = header?.getBoundingClientRect().height || 0;
    const chapterOffset = chapterNavigation.getBoundingClientRect().height || 0;
    const marker = headerOffset + chapterOffset + 36;
    let activeTarget = targets[0];

    targets.forEach((target) => {
      if (target.getBoundingClientRect().top <= marker) activeTarget = target;
    });

    setActiveChapter(activeTarget.dataset.portfolioChapterTarget);
  };

  chapterLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const chapter = link.dataset.portfolioChapterLink;
      const target = getVisibleChapterTargets()
        .find((item) => item.dataset.portfolioChapterTarget === chapter);
      if (!target) return;

      event.preventDefault();
      event.stopPropagation();
      const headerOffset = header?.getBoundingClientRect().height || 0;
      const chapterOffset = chapterNavigation.getBoundingClientRect().height || 0;
      const top = window.scrollY + target.getBoundingClientRect().top - headerOffset - chapterOffset - 24;
      setListOpen(false);
      window.scrollTo({ top, behavior: "smooth" });
      if (target.id) window.history.replaceState(null, "", `#${target.id}`);
      setActiveChapter(chapter);
    });
  });

  window.addEventListener("scroll", updateChapter, { passive: true });
  window.addEventListener("resize", updateChapter);
  document.addEventListener("identity:languagechange", () => {
    window.requestAnimationFrame(() => {
      updateChapter();
      nameCurrentChapter();
    });
  });
  nameCurrentChapter();
  updateChapter();
});

/* --------------------------------------------------------------------------
   Site updates · one data source for the homepage and the complete archive
   -------------------------------------------------------------------------- */

(() => {
  const latestModules = [...document.querySelectorAll("[data-updates-module]")];
  const archive = document.querySelector("[data-updates-archive]");
  if (latestModules.length === 0 && !archive) return;

  const copy = {
    en: {
      latestEyebrow: "Recently added",
      latestTitle: "Recent talks and achievements",
      navUpdates: "What’s new",
      viewAll: "View all updates",
      archiveEyebrow: "Site updates",
      archiveTitle: "What is new on mazur.jp",
      archiveDeck: "Recent talks and achievements, newest first.",
      backHome: "Return to the homepage",
      loading: "Loading updates…",
      empty: "No updates have been published yet.",
      error: "The updates could not be loaded.",
      newLabel: "New",
      open: "Open this addition",
      feedLink: "Follow updates by RSS",
    },
    pl: {
      latestEyebrow: "Ostatnio dodane",
      latestTitle: "Najnowsze wystąpienia i osiągnięcia",
      navUpdates: "Co nowego",
      viewAll: "Zobacz wszystkie aktualności",
      archiveEyebrow: "Aktualizacje strony",
      archiveTitle: "Co nowego na mazur.jp",
      archiveDeck: "Moje wystąpienia i osiągnięcia. Najnowsze wpisy są na górze.",
      backHome: "Wróć na stronę główną",
      loading: "Wczytywanie aktualizacji…",
      empty: "Nie opublikowano jeszcze żadnych aktualizacji.",
      error: "Nie udało się wczytać aktualizacji.",
      newLabel: "Nowe",
      open: "Otwórz materiał",
      feedLink: "Śledź nowości przez RSS",
    },
    ja: {
      latestEyebrow: "最近追加したもの",
      latestTitle: "最近の講演と実績",
      navUpdates: "新着情報",
      viewAll: "すべての更新を見る",
      archiveEyebrow: "サイト更新",
      archiveTitle: "mazur.jpの新着情報",
      archiveDeck: "最近の講演や実績を新しい順に紹介します。",
      backHome: "トップページへ戻る",
      loading: "更新を読み込んでいます…",
      empty: "まだ更新はありません。",
      error: "更新を読み込めませんでした。",
      newLabel: "新着",
      open: "追加内容を見る",
      feedLink: "RSSで更新をフォロー",
    },
  };

  const locale = { en: "en-GB", pl: "pl-PL", ja: "ja-JP" };
  let updates = [];
  let loadFailed = false;

  const language = () => document.documentElement.lang in copy ? document.documentElement.lang : "en";
  const localText = (value, lang) => value?.[lang] || value?.en || "";
  const parseDate = (value) => new Date(`${value}T00:00:00`);
  const formatDate = (value, lang) => new Intl.DateTimeFormat(locale[lang], {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parseDate(value));
  const isNew = (item) => item.newUntil && parseDate(item.newUntil).getTime() >= Date.now();
  // Homepage cards show the first two sentences; the archive keeps the full text.
  // An update can set its own homepage text with a `short` field ({ en, pl, ja }).
  const shortSummary = (text, lang, max = 2) => {
    if (lang === "ja") return text.split(/(?<=[。！？])/).slice(0, max).join("").trim();
    const boundary = /([.!?])([”’"»)]?)\s+(?=[A-ZĄĆĘŁŃÓŚŹŻ0-9“„‘"«(])/gu;
    let count = 0;
    let match;
    while ((match = boundary.exec(text))) {
      const before = text.slice(0, match.index);
      if (match[1] === "." && (/(?:^|\D)\d{1,3}$/.test(before) || /\b(?:np|m\.in|dr|prof|ok|tzw|ul|nr|st|mr|ms|mrs|vs|e\.g|i\.e)$/i.test(before))) continue;
      count += 1;
      if (count === max) return text.slice(0, match.index + match[1].length + match[2].length);
    }
    return text;
  };

  const makeEntry = (item, lang, compact = false) => {
    const article = document.createElement("article");
    article.className = "update-entry";
    article.id = "post-" + item.id;

    const link = document.createElement("a");
    link.href = portfolioHref(typeof item.url === "string" ? item.url : localText(item.url, lang), lang);

    const meta = document.createElement("div");
    meta.className = "update-entry-meta";
    const time = document.createElement("time");
    time.dateTime = item.date;
    time.textContent = formatDate(item.date, lang);
    const category = document.createElement("span");
    category.textContent = localText(item.category, lang);
    meta.append(time, category);
    if (isNew(item)) {
      const badge = document.createElement("b");
      badge.textContent = copy[lang].newLabel;
      meta.append(badge);
    }

    const title = document.createElement("h3");
    title.id = `post-${item.id}-title`;
    title.textContent = localText(item.title, lang);
    // Screen readers announce the card link by its title, not the whole card text.
    link.setAttribute("aria-labelledby", title.id);
    const summary = document.createElement("p");
    summary.textContent = compact
      ? localText(item.short, lang) || shortSummary(localText(item.summary, lang), lang)
      : localText(item.summary, lang);
    const open = document.createElement("span");
    open.className = "update-entry-open";
    open.textContent = `${localText(item.linkLabel || {}, lang) || copy[lang].open} →`;
    link.append(meta, title);
    if (item.image) {
      const image = document.createElement("img");
      image.className = "update-entry-image";
      image.classList.toggle("portrait-update", item.image.height > item.image.width);
      // Slides and posters with text can ask to be shown whole: image: { fit: "contain" }.
      image.classList.toggle("is-contain", item.image.fit === "contain");
      image.src = item.image.src;
      image.width = item.image.width;
      image.height = item.image.height;
      image.alt = localText(item.image.alt, lang);
      image.loading = "lazy";
      image.decoding = "async";
      if (item.image.credit) {
        const figure = document.createElement("figure");
        figure.className = "update-entry-figure";
        const credit = document.createElement("figcaption");
        credit.textContent = localText(item.image.credit, lang);
        figure.append(image, credit);
        link.append(figure);
      } else {
        link.append(image);
      }
    }
    link.append(summary, open);
    article.append(link);
    if (item.related) {
      article.classList.add("with-related");
      const related = document.createElement("a");
      related.className = "update-entry-open related-link";
      related.href = portfolioHref(item.related.url, lang);
      related.textContent = localText(item.related.label, lang) + " →";
      article.append(related);
    }
    return article;
  };

  const renderLabels = (lang) => {
    document.querySelectorAll("[data-update-label]").forEach((node) => {
      const value = copy[lang][node.dataset.updateLabel];
      if (value) node.textContent = value;
    });
  };

  const render = () => {
    const lang = language();
    renderLabels(lang);

    latestModules.forEach((module) => {
      const list = module.querySelector("[data-updates-list]");
      const limit = Math.max(1, Number(list?.dataset.updatesLimit) || 3);
      list?.replaceChildren(...updates.slice(0, limit).map((item) => makeEntry(item, lang, true)));
      module.hidden = updates.length === 0;
    });

    if (!archive) return;
    archive.replaceChildren();
    if (loadFailed) {
      const status = document.createElement("p");
      status.className = "updates-status";
      status.textContent = copy[lang].error;
      archive.append(status);
      return;
    }
    if (updates.length === 0) {
      const status = document.createElement("p");
      status.className = "updates-status";
      status.textContent = copy[lang].empty;
      archive.append(status);
      return;
    }

    const years = updates.reduce((groups, item) => {
      const year = item.date.slice(0, 4);
      if (!groups.has(year)) groups.set(year, []);
      groups.get(year).push(item);
      return groups;
    }, new Map());
    years.forEach((items, year) => {
      const section = document.createElement("section");
      section.className = "updates-year";
      const heading = document.createElement("h2");
      heading.textContent = year;
      const list = document.createElement("div");
      list.className = "updates-archive-list";
      list.append(...items.map((item) => makeEntry(item, lang)));
      section.append(heading, list);
      archive.append(section);
    });
  };

  document.addEventListener("identity:languagechange", render);
  const data = window.identitySiteUpdates;
  if (Array.isArray(data?.updates)) {
    updates = [...data.updates].sort((left, right) => right.date.localeCompare(left.date));
  } else {
    loadFailed = true;
  }
  render();
  if (archive && location.hash.startsWith("#post-")) {
    requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  }
})();

syncHeader();
syncHeaderHeight();
setLanguage(document.documentElement.dataset.pageLanguage || languageFromUrl() || "en");
window.addEventListener("scroll", syncHeader, { passive: true });
window.addEventListener("resize", syncHeaderHeight, { passive: true });
window.addEventListener("load", syncHeaderHeight, { once: true });
document.fonts?.ready?.then(syncHeaderHeight);

/* --------------------------------------------------------------------------
   Explorer Passport · a local, optional stamp rally across the portfolio
   -------------------------------------------------------------------------- */

(() => {
  const storageKey = "mmm-explorer-passport-v1";
  const stampOrder = [
    "classroom-architect",
    "code-mixing",
    "tgs-survivor",
    "follow-the-thread",
    "evidence-hunter",
    "field-correspondent",
    "across-cultures",
  ];
  const stampDefinitions = {
    "classroom-architect": { glyph: "教", icon: "classroom", shape: "round", tone: "gold", href: "workshops.html#teaching-design-studio" },
    "code-mixing": { glyph: "言", icon: "mix", shape: "oval", tone: "teal", href: "research.html#research-method" },
    "tgs-survivor": { glyph: "取", icon: "tgs", shape: "shield", tone: "red", href: "writing.html#writing-tgs" },
    "follow-the-thread": { glyph: "糸", icon: "bridge", shape: "arch", tone: "violet", href: "achievements.html#top" },
    "evidence-hunter": { glyph: "証", icon: "evidence", shape: "oval", tone: "blue", href: "research.html#research-publications" },
    "field-correspondent": { glyph: "記", icon: "press", shape: "round", tone: "orange", href: "writing.html#writing-articles" },
    "across-cultures": { glyph: "間", icon: "bridge", shape: "arch", tone: "green", href: "/#top" },
  };
  const stampArtwork = {
    classroom: `<svg viewBox="0 0 100 100" role="presentation"><text class="stamp-title" x="50" y="14">授業設計</text><path d="M19 29h50v33H19zM24 34h40M29 42l7 6 10-13M50 43h11m-11 7h8M27 68h34M34 62v6m20-6v6"/><circle cx="76" cy="49" r="7"/><path d="M68 72c1-9 4-15 8-15s8 6 9 15M72 49c0-2 2-4 4-4m11-21 2 4 4 2-4 2-2 4-2-4-4-2 4-2zM14 76c7 4 16 6 25 6"/></svg>`,
    mix: `<svg viewBox="0 0 100 100" role="presentation"><text class="stamp-title" x="50" y="14">言語学習</text><path d="M20 61c10-5 20-5 30 1 10-6 20-6 30-1v22c-10-5-20-5-30 1-10-6-20-6-30-1zM50 62v22"/><path d="M17 26c0-5 4-9 9-9h18c5 0 9 4 9 9v7c0 5-4 9-9 9H33l-8 6 2-6h-1c-5 0-9-4-9-9zM51 32c0-5 4-9 9-9h14c5 0 9 4 9 9v6c0 5-4 9-9 9h-6l-7 6 1-6h-2c-5 0-9-4-9-9z"/><text x="29" y="34">A</text><text x="61" y="39">あ</text><path d="M34 54c4-4 9-6 15-6m-4-4 5 4-5 4"/></svg>`,
    tgs: `<svg viewBox="0 0 100 100" role="presentation"><text class="stamp-title" x="50" y="14">東京取材</text><path d="M17 60V35l33-15 33 15v25M11 60h78M25 60V40h50v20M40 40v20m20-20v20M35 29h30"/><path d="M14 71c8-7 15-7 23 0 8-7 15-7 23 0 8-7 15-7 24 0M20 78c8-6 15-6 23 0 8-6 15-6 23 0"/><rect x="65" y="68" width="25" height="17" rx="2"/><text x="68" y="79">PRESS</text><path d="M74 63h7v5"/></svg>`,
    controller: `<svg viewBox="0 0 100 100" role="presentation"><text class="stamp-title" x="50" y="14">ゲーム文化</text><path d="M26 35h48c8 0 13 7 14 16l2 17c1 8-8 12-14 7L64 65H36L24 75c-6 5-15 1-14-7l2-17c1-9 6-16 14-16zM27 47v14m-7-7h14"/><circle cx="68" cy="49" r="3"/><circle cx="77" cy="57" r="3"/><path d="M37 30c4-6 8-9 13-9s9 3 13 9M43 80h14M50 73v14m-7-7h14"/></svg>`,
    evidence: `<svg viewBox="0 0 100 100" role="presentation"><text class="stamp-title" x="50" y="14">研究記録</text><path d="M20 22h41l10 10v37H20zM61 22v11h10M28 40h27M28 48h21M28 56h15"/><circle cx="64" cy="63" r="15"/><path d="M75 74l12 12M55 64l6 5 10-13M13 79h28M17 79v-9h5v9m5 0V65h5v14m5 0V59h5"/></svg>`,
    press: `<svg viewBox="0 0 100 100" role="presentation"><text class="stamp-title" x="50" y="14">現場記者</text><path d="M17 29h39v50H17zM24 39h25M24 47h18M24 55h25M24 63h15"/><circle cx="71" cy="34" r="8"/><path d="M61 76c1-14 4-25 10-25s10 11 11 25M67 34c0-3 2-5 5-5M61 57l-8 6 6 8M75 55l9-8M81 47l7 18M77 68h12"/><rect x="62" y="75" width="25" height="10" rx="2"/><text x="65" y="82">PRESS</text></svg>`,
    bridge: `<svg viewBox="0 0 100 100" role="presentation"><text class="stamp-title" x="50" y="14">文化の間</text><path d="M10 72h80M18 72c4-25 17-38 32-38s28 13 32 38M18 72V49m64 23V49M27 49h46M22 56c8 8 18 12 28 12s20-4 28-12"/><path d="M12 80c9-5 17-5 25 0 9-5 17-5 25 0 8-5 16-5 25 0M22 29l5-8 5 8m-10 0h10M73 25c5-4 10-4 15 0m-12 5c3-2 6-2 9 0"/></svg>`,
  };
  const passportCopy = {
    en: {
      launcher: "Passport",
      minimize: "Hide passport shortcut",
      restore: "Restore Explorer Passport",
      title: "Explorer Passport",
      deck: "Seven stamps are hidden in the interactive parts of this site. You earn each one by doing something: build a teaching activity, finish a language lesson, reach an ending in the reporting story, or open a source behind the work.",
      rewardHint: "Collect all seven to open a personal story from the day I left for Japan.",
      progress: "{count} of {total} stamps",
      close: "Close passport",
      reset: "Reset this passport",
      resetConfirm: "Reset all locally saved stamps?",
      locked: "Not collected yet",
      unlocked: "Collected",
      openRoute: "Follow this route",
      stampHere: "STAMP HERE",
      firstToast: "A new stamp found",
      completeToast: "Passport complete — the final page is open",
      stamps: {
        "classroom-architect": ["Classroom Architect", "Build and copy a usable activity in the Teaching Design Studio."],
        "code-mixing": ["Code-Mixing Explorer", "Complete one full Co-MIX loop: read, notice, recall, and reuse."],
        "tgs-survivor": ["TGS Survivor", "Reach an ending in the Tokyo Game Show field-reporting story."],
        "follow-the-thread": ["Follow the Thread", "Open the Public Record and follow one trace of the work beyond this portfolio."],
        "evidence-hunter": ["Evidence Hunter", "Open a publication record or DOI behind the research."],
        "field-correspondent": ["Field Correspondent", "Open one reporting trail beyond this portfolio — a PSX Extreme source, an interview, or another field note."],
        "across-cultures": ["Across Cultures", "Visit the Teaching, Research, and Writing portfolios."],
      },
      finalEyebrow: "The hidden eighth stamp",
      finalHanko: "BETWEEN WORLDS",
      finalTitle: "Passport complete.",
      finalBody: "You collected all seven stamps and opened the final page.",
      routeLabel: "Your route began as",
      routes: {
        teaching: "Classroom Cartographer",
        research: "Curious Field Researcher",
        writing: "Culture Correspondent",
      },
      routeFinish: "You finished it as a Reader Between Worlds.",
      noteLabel: "A note from Michal",
      note: "Thank you for exploring the Teaching, Research, Writing, and Public Record sections.",
      storyLabel: "One more story",
      storyTitle: "28 March 2009 · A journey without a return date",
      story: [
        "At Kraków airport on 28 March 2009, the photograph caught the part a CV cannot: my parents beside me, a one-way ticket in my bag, and a goodbye that was both beautiful and painful.",
        "The decision may have looked sudden from the outside. It was not. The MEXT scholarship came after three years, two attempts, exams, an interview, and a research plan. When it finally arrived, I left a job I liked and closed a familiar life almost overnight.",
        "Twenty hours later I landed at New Chitose. Otaru and Sapporo followed: Japanese lessons, cognitive science, doctoral work, new friendships, and continued reporting for readers in Poland. I thought starting over was one decisive act.",
        "The first departure was crowded. Later returns taught me that the people and places waiting at ‘home’ also change: my father died, farewells became quieter, and Hokkaido itself filled with friends who would eventually leave. Starting over stopped meaning a clean break. It became a way of carrying earlier homes forward without pretending they remained unchanged.",
        "It was not. Hokkaido taught me that every arrival contains future goodbyes; moving south to Beppu asked me to begin again. We do not find ourselves only once, but repeatedly — in another language, another classroom, and another version of home.",
      ],
      storyClose: "What looked like courage from the outside was, from within, fear wrapped in hope.",
      storyPhotoAlt: "Michal saying goodbye to his parents outside Kraków airport before moving to Japan in 2009",
      storyPhotoCaption: "Kraków, 28 March 2009. A final conversation with my parents before the flight to Japan.",
      storyGroupPhotoAlt: "Michal standing with family and friends outside Kraków airport before departing for Japan in 2009",
      storyGroupPhotoCaption: "The wider farewell: the people who came to see me off before the one-way journey.",
      traceTitle: "The visitors’ stamp",
      traceSave: "Leave a mark",
      traceSaved: "Your mark is here.",
      traceCounter: "Marks left here: {count}",
      traceLoading: "Checking the count…",
      traceSaving: "Stamping…",
      traceError: "Couldn’t confirm your mark. Please try again.",
      traceReadError: "The counter is temporarily unavailable.",
      badgeEarn: "Passport stamp",
      badgeDone: "Stamp collected",
      toastStamp: "Stamp collected: {name} · {count} of {total}",
      toastOpen: "Open",
      traceOffline: "The shared counter is offline at the moment. Your stamp is saved in this browser and will be added when it is back.",
      traceLocal: "Thank you. Your stamp is saved in this browser.",
      badges: {"classroom-architect": "Build an activity and copy it to earn this stamp.", "code-mixing": "Finish one full lesson loop to earn this stamp.", "tgs-survivor": "Reach any ending to earn this stamp.", "follow-the-thread": "Open a video or poster below to earn this stamp.", "evidence-hunter": "Open a DOI or publication record to earn this stamp.", "field-correspondent": "Open an article excerpt or source to earn this stamp."},
    },
    pl: {
      launcher: "Paszport",
      minimize: "Ukryj skrót paszportu",
      restore: "Przywróć Paszport odkrywcy",
      title: "Paszport odkrywcy",
      deck: "Na stronie ukryto siedem pieczątek, w jej interaktywnych częściach. Każdą zdobywasz, robiąc coś konkretnego: tworząc aktywność dydaktyczną, kończąc lekcję językową, docierając do zakończenia opowieści reporterskiej albo otwierając źródło, na którym opiera się praca.",
      rewardHint: "Zbierz wszystkie siedem, aby otworzyć osobistą historię z dnia, w którym wyjechałem do Japonii.",
      progress: "Pieczątki: {count} z {total}",
      close: "Zamknij paszport",
      reset: "Wyczyść ten paszport",
      resetConfirm: "Usunąć wszystkie pieczątki zapisane lokalnie?",
      locked: "Jeszcze niezdobyta",
      unlocked: "Zdobyta",
      openRoute: "Podążaj tym tropem",
      stampHere: "ODCIŚNIJ TUTAJ",
      firstToast: "Nowa pieczątka została zdobyta",
      completeToast: "Paszport ukończony — ostatnia strona jest otwarta",
      stamps: {
        "classroom-architect": ["Architekt zajęć", "Zbuduj i skopiuj użyteczną aktywność w Studiu projektowania zajęć."],
        "code-mixing": ["Odkrywca Co-MIX", "Ukończ jedną pełną pętlę Co-MIX: czytanie, zauważenie, przypomnienie i ponowne użycie."],
        "tgs-survivor": ["Ocalały z TGS", "Dotrzyj do zakończenia reporterskiej opowieści z Tokyo Game Show."],
        "follow-the-thread": ["Podążaj za nicią", "Otwórz Dorobek i podążaj za jednym śladem pracy poza tym portfolio."],
        "evidence-hunter": ["Łowca dowodów", "Otwórz rekord publikacji lub DOI stojący za badaniem."],
        "field-correspondent": ["Korespondent terenowy", "Otwórz poza portfolio jeden ślad pracy reporterskiej — materiał PSX Extreme, wywiad albo inną relację z terenu."],
        "across-cultures": ["Pomiędzy kulturami", "Odwiedź portfolio dydaktyczne, badawcze i pisarskie."],
      },
      finalEyebrow: "Ukryta ósma pieczątka",
      finalHanko: "BETWEEN WORLDS",
      finalTitle: "Paszport ukończony.",
      finalBody: "Zebrałeś wszystkie siedem pieczątek i otworzyłeś ostatnią stronę.",
      routeLabel: "Twoja droga zaczęła się jako",
      routes: {
        teaching: "Kartograf sali zajęciowej",
        research: "Ciekawy świata badacz terenowy",
        writing: "Korespondent kultury",
      },
      routeFinish: "Kończysz ją jako Czytelnik Pomiędzy Światami.",
      noteLabel: "Wiadomość od Michala",
      note: "Dziękuję za odwiedzenie części poświęconych dydaktyce, badaniom, pisaniu i dorobkowi publicznemu.",
      storyLabel: "Jeszcze jedna historia",
      storyTitle: "28 marca 2009 · Podróż bez daty powrotu",
      story: [
        "Na lotnisku w Krakowie, 28 marca 2009 roku, aparat uchwycił część historii, której nie pokazuje CV: obok mnie rodzice, w bagażu bilet w jedną stronę, a między nami pożegnanie zarazem piękne i bolesne.",
        "Z zewnątrz decyzja mogła wyglądać na nagłą. Nie była. Stypendium MEXT przyszło po trzech latach starań, dwóch podejściach, egzaminach, rozmowie i planie badawczym. Kiedy wreszcie się udało, odszedłem z pracy, którą lubiłem, i niemal z dnia na dzień zamknąłem znane życie.",
        "Dwadzieścia godzin później wylądowałem na New Chitose. Potem przyszły Otaru i Sapporo: japoński, kognitywistyka, doktorat, nowe przyjaźnie oraz dalsze pisanie dla czytelników w Polsce. Wydawało mi się, że zaczynanie od nowa jest jednym odważnym ruchem.",
        "Pierwszy wyjazd miał wielu świadków. Kolejne powroty uczyły mnie, że ludzie i miejsca czekające „w domu” także się zmieniają: zmarł mój ojciec, pożegnania stawały się cichsze, a Hokkaido zapełniło się przyjaciółmi, którzy z czasem również wyjeżdżali. Zaczynanie od nowa przestało oznaczać czyste cięcie. Stało się sposobem zabierania dawnych domów ze sobą bez udawania, że pozostały niezmienione.",
        "Tak jednak nie było. Hokkaido nauczyło mnie, że każde przybycie mieści w sobie przyszłe pożegnania; przeprowadzka do Beppu kazała rozpocząć jeszcze raz. Człowiek nie odnajduje siebie raz na zawsze. Robi to wielokrotnie — w kolejnym języku, kolejnej sali i następnej wersji domu.",
      ],
      storyClose: "To, co z zewnątrz wyglądało jak odwaga, od środka było lękiem owiniętym w nadzieję.",
      storyPhotoAlt: "Michal żegna się z rodzicami przed lotniskiem w Krakowie i przeprowadzką do Japonii w 2009 roku",
      storyPhotoCaption: "Kraków, 28 marca 2009. Ostatnia rozmowa z rodzicami przed wylotem do Japonii.",
      storyGroupPhotoAlt: "Michal z rodziną i przyjaciółmi przed lotniskiem w Krakowie, przed wyjazdem do Japonii w 2009 roku",
      storyGroupPhotoCaption: "Szerszy kadr pożegnania: osoby, które przyszły odprowadzić mnie przed podróżą w jedną stronę.",
      traceTitle: "Pieczęć odwiedzających",
      traceSave: "Zostaw ślad",
      traceSaved: "Twój ślad został zapisany.",
      traceCounter: "Pozostawione ślady: {count}",
      traceLoading: "Sprawdzam licznik…",
      traceSaving: "Odbijam pieczątkę…",
      traceError: "Nie udało się potwierdzić zapisu. Spróbuj ponownie.",
      traceReadError: "Licznik jest chwilowo niedostępny.",
      badgeEarn: "Pieczątka do paszportu",
      badgeDone: "Pieczątka zdobyta",
      toastStamp: "Pieczątka zdobyta: {name} · {count} z {total}",
      toastOpen: "Otwórz",
      traceOffline: "Wspólny licznik jest teraz niedostępny. Twoja pieczątka jest zapisana w tej przeglądarce i zostanie dodana, gdy licznik wróci.",
      traceLocal: "Dziękuję. Twoja pieczątka jest zapisana w tej przeglądarce.",
      badges: {"classroom-architect": "Stwórz aktywność i skopiuj ją, żeby zdobyć tę pieczątkę.", "code-mixing": "Ukończ jedną pełną pętlę lekcji, żeby zdobyć tę pieczątkę.", "tgs-survivor": "Dotrzyj do dowolnego zakończenia, żeby zdobyć tę pieczątkę.", "follow-the-thread": "Otwórz film lub plakat poniżej, żeby zdobyć tę pieczątkę.", "evidence-hunter": "Otwórz DOI lub rekord publikacji, żeby zdobyć tę pieczątkę.", "field-correspondent": "Otwórz fragment artykułu lub źródło, żeby zdobyć tę pieczątkę."},
    },
    ja: {
      launcher: "パスポート",
      minimize: "パスポートの表示を小さくする",
      restore: "探検パスポートを戻す",
      title: "探検パスポート",
      deck: "このサイトのインタラクティブな場所に、7つのスタンプが隠れています。授業活動をつくる、語学レッスンを終える、取材ストーリーのエンディングにたどり着く、研究や記事の出典を開く。何かを実際に試すと、スタンプがもらえます。",
      rewardHint: "7つすべて集めると、私が日本へ旅立った日の個人的な物語が開きます。",
      progress: "スタンプ {count} / {total}",
      close: "パスポートを閉じる",
      reset: "パスポートをリセット",
      resetConfirm: "このブラウザに保存されたスタンプをすべて消しますか？",
      locked: "未取得",
      unlocked: "取得済み",
      openRoute: "このルートをたどる",
      stampHere: "ここにスタンプ",
      firstToast: "新しいスタンプを見つけました",
      completeToast: "パスポート完成 — 最後のページが開きました",
      stamps: {
        "classroom-architect": ["授業の設計者", "授業設計スタジオで活動案を作り、コピーする。"],
        "code-mixing": ["Co-MIX 探検者", "読む・気づく・思い出す・再使用する、1つの学習ループを完了する。"],
        "tgs-survivor": ["TGS サバイバー", "東京ゲームショウの取材ストーリーで結末にたどり着く。"],
        "follow-the-thread": ["糸をたどる", "Public Recordを開き、このポートフォリオの外へ続く仕事の痕跡をたどる。"],
        "evidence-hunter": ["エビデンス・ハンター", "研究を支える論文記録または DOI を開く。"],
        "field-correspondent": ["現場記者", "ポートフォリオの外にある取材の痕跡を一つ開く。PSX Extreme、インタビュー、または現場記事が手がかりです。"],
        "across-cultures": ["文化のあいだ", "教育・研究・執筆の3つのポートフォリオを訪れる。"],
      },
      finalEyebrow: "隠されていた8つ目の印",
      finalHanko: "BETWEEN WORLDS",
      finalTitle: "パスポート完成。",
      finalBody: "七つのスタンプを集め、最後のページを開きました。",
      routeLabel: "あなたの旅の始まりは",
      routes: {
        teaching: "教室の地図を描く人",
        research: "好奇心を持つフィールド研究者",
        writing: "文化の特派員",
      },
      routeFinish: "最後には「世界のあいだを読む人」になりました。",
      noteLabel: "ミハウからのメッセージ",
      note: "教育、研究、執筆、公開実績の各セクションをご覧いただき、ありがとうございます。",
      storyLabel: "もう一つの物語",
      storyTitle: "2009年3月28日 · 帰国日を決めない旅",
      story: [
        "2009年3月28日、クラクフ空港で撮られたこの写真には、履歴書には残らない時間が写っています。そばにいる両親、鞄の中の片道切符、そして美しさと痛みが同居する別れです。",
        "外から見れば、突然の決断だったかもしれません。しかし、文部科学省奨学金にたどり着くまでには、3年間、2度の挑戦、試験、面接、研究計画がありました。採用が決まった時、好きだった仕事を辞め、慣れ親しんだ生活をほとんど一夜で閉じました。",
        "約20時間後、新千歳空港に到着しました。その後の小樽と札幌では、日本語、認知科学、博士研究、新しい友人、そしてポーランドの読者に向けた執筆が重なっていきました。当時は、再出発とは一度だけの大きな決断だと思っていました。",
        "最初の出発は、多くの人に見送られました。その後の帰省を通して、『故郷』で待つ人や場所も変わるのだと知りました。父を亡くし、別れは静かになり、北海道で出会った友人たちもやがて旅立っていきました。再出発は、過去を切り離すことではなくなりました。変わってしまった以前の故郷も、自分の中に持って進むことになったのです。",
        "けれど、そうではありませんでした。北海道で、出会いにはいつか別れが含まれることを学び、別府への移動でもう一度始め直しました。自分を見つけるのは一度きりではありません。別の言語、別の教室、別の『家』のかたちの中で、何度も見つけ直すのです。",
      ],
      storyClose: "外からは勇気に見えた旅も、内側では、希望に包まれた不安でした。",
      storyPhotoAlt: "2009年、日本への移住を前にクラクフ空港で両親に別れを告げるミハウ",
      storyPhotoCaption: "2009年3月28日、クラクフ。日本へ出発する前、両親と交わした最後の会話。",
      storyGroupPhotoAlt: "2009年、日本へ出発する前にクラクフ空港で家族や友人と並ぶミハウ",
      storyGroupPhotoCaption: "片道の旅へ出る私を見送りに来てくれた人たちとの、もう一つの別れの風景。",
      traceTitle: "旅人の印",
      traceSave: "印を残す",
      traceSaved: "あなたの印を残しました。",
      traceCounter: "ここに残された印：{count}",
      traceLoading: "集計中…",
      traceSaving: "印を押しています…",
      traceError: "保存を確認できませんでした。もう一度お試しください。",
      traceReadError: "現在、印の数を表示できません。",
      badgeEarn: "パスポートのスタンプ",
      badgeDone: "スタンプ獲得済み",
      toastStamp: "スタンプ獲得：{name}・{total}個中{count}個",
      toastOpen: "開く",
      traceOffline: "現在、共有カウンターに接続できません。あなたの印はこのブラウザに保存され、復旧後に追加されます。",
      traceLocal: "ありがとうございます。あなたの印はこのブラウザに保存されました。",
      badges: {"classroom-architect": "活動をつくってコピーすると、このスタンプがもらえます。", "code-mixing": "レッスンのループを一つ終えると、このスタンプがもらえます。", "tgs-survivor": "どれか一つのエンディングにたどり着くと、このスタンプがもらえます。", "follow-the-thread": "下の動画やポスターを開くと、このスタンプがもらえます。", "evidence-hunter": "DOIや出版記録を開くと、このスタンプがもらえます。", "field-correspondent": "記事の抜粋や出典を開くと、このスタンプがもらえます。"},
    },
  };

  let state = { unlocked: {}, visited: [], completionSeen: false, launcherMinimized: false, followThreadAction: false };
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (saved && typeof saved === "object") state = { ...state, ...saved };
  } catch {
    // The passport remains usable for the current visit if storage is unavailable.
  }
  state.unlocked = state.unlocked && typeof state.unlocked === "object" ? state.unlocked : {};
  if (!state.followThreadAction) {
    delete state.unlocked["follow-the-thread"];
    state.completionSeen = false;
  }
  // "-v2": the shared count moved to GoatCounter and started again from zero.
  const markKey = storageKey + "-visitor-mark-v2";
  let marked = false;
  try {
    marked = localStorage.getItem(markKey + "-saved") === "yes" || localStorage.getItem(markKey + "-pending") === "yes";
  } catch { /* Visitors can still stamp once during this session. */ }
  for (const key of ["trace", "traceCount", "traceApproved", "traceFeed"]) delete state[key];

  const save = () => {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* local-only enhancement */ }
  };
  const currentLanguage = () => ["pl", "ja"].includes(document.documentElement.lang)
    ? document.documentElement.lang
    : "en";
  const currentCopy = () => passportCopy[currentLanguage()];
  const unlockedCount = () => stampOrder.filter((id) => state.unlocked[id]).length;
  const isComplete = () => unlockedCount() === stampOrder.length;
  const ticketImages = {
    en: {
      src: "/assets/story/klamka-ticket-en.png",
      alt: "Boarding pass for Klamka Zapadla Airlines from Krakow to Japan, March 28, 2009",
    },
    pl: {
      src: "/assets/story/klamka-ticket.png?v=2",
      alt: "Bilet lotniczy linii Klamka Zapadła z Krakowa do Japonii, 28 marca 2009",
    },
    ja: {
      src: "/assets/story/klamka-ticket-ja.png",
      alt: "2009年3月28日、クラクフから日本へ向かうKlamka Zapadła航空の搭乗券",
    },
  };
  // The shared count lives in GoatCounter as visits to this virtual path; only the number is public.
  const markSite = "https://mazzijp.goatcounter.com";
  const markPath = "/passport-stamp";
  let markCount = null;
  let readingCount = false;
  let savingMark = false;
  let markError = "";
  const stored = (name) => { try { return localStorage.getItem(markKey + name); } catch { return null; } };
  const store = (name, value) => {
    try { value === null ? localStorage.removeItem(markKey + name) : localStorage.setItem(markKey + name, value); } catch { /* this visit only */ }
  };

  async function readCount() {
    const response = await fetch(`${markSite}/counter/${encodeURIComponent(markPath)}.json`, { signal: AbortSignal.timeout(10000) });
    if (!response.ok && response.status !== 404) throw new Error("Counter unavailable");
    // A path without visits answers 404. The number arrives as text with thousands separators.
    const count = response.ok ? Number(String((await response.json()).count).replace(/\D/g, "")) : 0;
    // GoatCounter may answer with a number that is a few hours old, so include this visitor's own stamp.
    const before = stored("-base");
    markCount = before === null ? count : Math.max(count, Number(before) + 1);
  }

  async function sendMark() {
    const query = new URLSearchParams({ p: markPath, t: "Passport: visitor stamp", ns: "true", rnd: Math.random().toString(36).slice(2, 7) });
    // The answer is not readable from this page; the promise only fails when the request could not be sent.
    await fetch(`${markSite}/count?${query}`, { method: "POST", mode: "no-cors", keepalive: true, signal: AbortSignal.timeout(10000) });
    store("-saved", "yes");
    store("-pending", null);
    store("-base", String(markCount ?? 0));
    if (markCount !== null) markCount += 1;
  }

  async function refreshMarkCount() {
    if (!isComplete() || readingCount) return;
    readingCount = true;
    renderTrace(currentCopy());
    try { await readCount(); } catch { /* Without the number, the stamp itself still works. */ }
    if (stored("-pending") === "yes") {
      try { await sendMark(); markError = ""; } catch { markError = "traceLocal"; }
    }
    readingCount = false;
    renderTrace(currentCopy());
  }

  async function leaveMark() {
    if (!isComplete() || savingMark || readingCount || marked) return;
    savingMark = true;
    markError = "";
    renderTrace(currentCopy());
    try { await sendMark(); }
    catch {
      // Keep the visitor's stamp in this browser; it is sent the next time the passport is opened.
      store("-pending", "yes");
      markError = "traceOffline";
    }
    marked = true;
    savingMark = false;
    renderTrace(currentCopy());
  }

  const routeStarted = () => {
    const candidates = [
      ["teaching", state.unlocked["classroom-architect"]],
      ["research", state.unlocked["code-mixing"] || state.unlocked["evidence-hunter"]],
      ["writing", state.unlocked["tgs-survivor"] || state.unlocked["field-correspondent"]],
    ].filter(([, time]) => time).sort((a, b) => a[1] - b[1]);
    return candidates[0]?.[0] || "teaching";
  };

  const root = document.createElement("div");
  root.className = "stamp-rally";
  root.innerHTML = `
    <div class="stamp-rally-launcher-shell">
      <button class="stamp-rally-launcher" type="button" aria-expanded="false">
        <span class="stamp-rally-launcher-mark" aria-hidden="true">印</span>
        <span data-passport-launcher></span>
        <b data-passport-count>0/7</b>
      </button>
      <button class="stamp-rally-minimize" type="button" data-passport-minimize aria-label="Hide passport shortcut">×</button>
    </div>
    <div class="stamp-rally-scrim" hidden></div>
    <aside class="stamp-rally-drawer" aria-hidden="true" aria-label="Explorer Passport">
      <div class="stamp-rally-drawer-head">
        <div><p class="eyebrow" data-passport-progress></p><h2 data-passport-title></h2></div>
        <button class="stamp-rally-close" type="button" data-passport-close aria-label="Close">×</button>
      </div>
      <p class="stamp-rally-deck" data-passport-deck></p>
      <p class="stamp-rally-reward-hint" data-passport-reward-hint></p>
      <div class="stamp-rally-progressbar" aria-hidden="true" data-passport-bar></div>
      <div class="stamp-rally-grid" data-passport-grid></div>
      <section class="stamp-rally-reward" data-passport-reward hidden></section>
      <button class="stamp-rally-reset" type="button" data-passport-reset></button>
    </aside>
    <div class="stamp-rally-toast" role="status" aria-live="polite" hidden></div>`;
  document.body.append(root);

  const languageSwitch = document.querySelector(".language-switch");
  const headerTools = document.createElement("div");
  headerTools.className = "header-tools";
  const headerLauncher = document.createElement("button");
  headerLauncher.className = "stamp-rally-header-launcher";
  headerLauncher.type = "button";
  const mobilePassport = matchMedia("(max-width: 720px)");
  const syncPassportLauncher = () => { headerLauncher.hidden = !mobilePassport.matches && !state.launcherMinimized; };
  mobilePassport.addEventListener("change", syncPassportLauncher);
  syncPassportLauncher();
  headerLauncher.innerHTML = `<span aria-hidden="true">印</span><b data-passport-header-count>0/7</b>`;
  if (languageSwitch) {
    languageSwitch.before(headerTools);
    headerTools.append(headerLauncher, languageSwitch);
  }

  const launcher = root.querySelector(".stamp-rally-launcher");
  const minimizeButton = root.querySelector("[data-passport-minimize]");
  const scrim = root.querySelector(".stamp-rally-scrim");
  const drawer = root.querySelector(".stamp-rally-drawer");
  const grid = root.querySelector("[data-passport-grid]");
  const reward = root.querySelector("[data-passport-reward]");
  const toast = root.querySelector(".stamp-rally-toast");
  let toastTimer;

  const showToast = (message, completed = false) => {
    clearTimeout(toastTimer);
    toast.replaceChildren();
    const toastText = document.createElement("span");
    toastText.textContent = message;
    const toastButton = document.createElement("button");
    toastButton.type = "button";
    toastButton.textContent = currentCopy().toastOpen;
    toastButton.addEventListener("click", () => setOpen(true));
    toast.append(toastText, toastButton);
    toast.classList.toggle("is-complete", completed);
    toast.hidden = false;
    window.requestAnimationFrame(() => toast.classList.add("is-visible"));
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
      window.setTimeout(() => { toast.hidden = true; }, 220);
    }, 3400);
  };

  const setOpen = (open) => {
    launcher.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
    drawer.classList.toggle("is-open", open);
    scrim.hidden = !open;
    root.classList.toggle("is-open", open);
    if (open && isComplete()) refreshMarkCount();
    if (open) drawer.querySelector("[data-passport-close]")?.focus({ preventScroll: true });
  };

  const setMinimized = (minimized) => {
    state.launcherMinimized = minimized;
    root.classList.toggle("is-minimized", minimized);
    syncPassportLauncher();
    save();
  };

  const renderReward = (copy) => {
    if (!isComplete()) {
      reward.hidden = true;
      reward.replaceChildren();
      return;
    }
    reward.hidden = false;
    const paragraphs = copy.story.map((paragraph) => `<p>${paragraph}</p>`).join("");
    const ticket = ticketImages[currentLanguage()] || ticketImages.en;
    reward.innerHTML = `
      <div class="stamp-rally-final-seal" aria-label="${copy.finalHanko}"><span>間</span><b>${copy.finalHanko}</b></div>
      <p class="eyebrow">${copy.finalEyebrow}</p>
      <h3>${copy.finalTitle}</h3>
      <p class="stamp-rally-final-body">${copy.finalBody}</p>
      <p class="stamp-rally-route-title"><span>${copy.routeLabel}</span><strong>${copy.routes[routeStarted()]}</strong><b>${copy.routeFinish}</b></p>
      <div class="stamp-rally-note"><span>01</span><div><p class="eyebrow">${copy.noteLabel}</p><p>${copy.note}</p></div></div>
      <article class="stamp-rally-story">
        <div class="stamp-rally-story-gallery">
          <figure class="stamp-rally-story-photo has-ticket">
            <img src="/assets/story/airport-farewell-2009.jpg" alt="${copy.storyPhotoAlt}" loading="lazy">
            <figcaption>${copy.storyPhotoCaption}</figcaption>
          </figure>
          <figure class="stamp-rally-story-photo">
            <img src="/assets/story/airport-farewell-group-2009.jpg" alt="${copy.storyGroupPhotoAlt}" loading="lazy">
            <figcaption>${copy.storyGroupPhotoCaption}</figcaption>
          </figure>
          <img class="stamp-rally-story-ticket-image" src="${ticket.src}" alt="${ticket.alt}" loading="lazy">
        </div>
        <div class="stamp-rally-story-copy"><p class="eyebrow">${copy.storyLabel}</p><h4>${copy.storyTitle}</h4>${paragraphs}<strong>${copy.storyClose}</strong></div>
      </article>
      <section class="passport-trace" data-passport-trace></section>`;
    renderTrace(copy);

  };

  const renderTrace = (copy) => {
    const section = reward.querySelector("[data-passport-trace]");
    if (!section) return;
    if (!section.firstElementChild) {
      section.innerHTML = `<h4></h4>
        <button type="button" class="passport-visitor-stamp"><span aria-hidden="true">印</span> <strong></strong></button>
        <p role="status" aria-live="polite"></p>`;
      section.querySelector("button").addEventListener("click", leaveMark);
    }
    section.querySelector("h4").textContent = copy.traceTitle;
    const button = section.querySelector("button");
    button.disabled = marked || savingMark || readingCount;
    button.classList.toggle("is-stamped", marked);
    button.querySelector("strong").textContent = marked ? copy.traceSaved : (savingMark ? copy.traceSaving : copy.traceSave);
    const count = markCount === null ? "" : copy.traceCounter.replace("{count}", markCount.toLocaleString(currentLanguage()));
    section.querySelector("[role=status]").textContent = [count || (readingCount ? copy.traceLoading : ""), copy[markError]].filter(Boolean).join(" ");
  };

  const render = () => {
    const copy = currentCopy();
    const count = unlockedCount();
    root.querySelector("[data-passport-launcher]").textContent = copy.launcher;
    root.querySelector(".stamp-rally-launcher-mark").textContent = isComplete() ? "間" : "印";
    headerLauncher.querySelector("span").textContent = isComplete() ? "間" : "印";
    root.querySelector("[data-passport-count]").textContent = `${count}/${stampOrder.length}`;
    headerLauncher.querySelector("[data-passport-header-count]").textContent = `${count}/${stampOrder.length}`;
    minimizeButton.setAttribute("aria-label", copy.minimize);
    headerLauncher.setAttribute("aria-label", copy.restore);
    root.querySelector("[data-passport-progress]").textContent = copy.progress
      .replace("{count}", String(count)).replace("{total}", String(stampOrder.length));
    root.querySelector("[data-passport-title]").textContent = copy.title;
    root.querySelector("[data-passport-deck]").textContent = copy.deck;
    root.querySelector("[data-passport-reward-hint]").textContent = copy.rewardHint;
    root.querySelector("[data-passport-close]").setAttribute("aria-label", copy.close);
    root.querySelector("[data-passport-reset]").textContent = copy.reset;
    const bar = root.querySelector("[data-passport-bar]");
    if (bar) bar.innerHTML = stampOrder.map((id) => `<i class="stamp-rally-tone-${stampDefinitions[id].tone}${state.unlocked[id] ? " is-on" : ""}"></i>`).join("");
    renderBadges(copy);
    grid.replaceChildren();
    stampOrder.forEach((id, index) => {
      const definition = stampDefinitions[id];
      const [title, description] = copy.stamps[id];
      const unlocked = Boolean(state.unlocked[id]);
      const item = document.createElement("article");
      item.className = `stamp-rally-item stamp-rally-tone-${definition.tone}`;
      item.classList.toggle("is-unlocked", unlocked);
      item.innerHTML = `
        <div class="stamp-rally-stamp-field stamp-rally-shape-${definition.shape}" aria-hidden="true">
          <div class="stamp-rally-stamp">${stampArtwork[definition.icon]}<strong>${definition.glyph}</strong><span>MICHAL MAZUR</span></div>
        </div>
        <div class="stamp-rally-item-copy"><span>${unlocked ? copy.unlocked : copy.locked}</span><h3>${title}</h3><p>${description}</p><a href="${portfolioHref(definition.href)}">${copy.openRoute} <i aria-hidden="true">→</i></a></div>`;
      grid.append(item);
    });
    renderReward(copy);
    root.classList.toggle("is-complete", isComplete());
    root.classList.toggle("is-minimized", Boolean(state.launcherMinimized));
    syncPassportLauncher();
  };

  // Small labels beside each activity that awards a stamp, so the link between the two is visible.
  const badgePlaces = {
    "classroom-architect": "[data-design-studio]",
    "code-mixing": "[data-comix-demo]",
    "tgs-survivor": ".writing-gamebook-play",
    "follow-the-thread": ".video-showcase",
    "evidence-hunter": ".research-publications",
    "field-correspondent": ".writing-key-articles",
  };
  function renderBadges(copy) {
    Object.entries(badgePlaces).forEach(([id, selector]) => {
      document.querySelectorAll(selector).forEach((place) => {
        let badge = place.querySelector(":scope > .passport-badge, :scope > * > .passport-badge");
        if (!badge) {
          badge = document.createElement("button");
          badge.type = "button";
          badge.className = `passport-badge stamp-rally-tone-${stampDefinitions[id].tone}`;
          badge.addEventListener("click", () => setOpen(true));
          const heading = place.querySelector("h2");
          if (heading && heading.parentElement && place.contains(heading)) heading.parentElement.insertBefore(badge, heading.nextSibling);
          else place.prepend(badge);
        }
        const done = Boolean(state.unlocked[id]);
        badge.classList.toggle("is-done", done);
        badge.innerHTML = `<span aria-hidden="true">${done ? "✓" : stampDefinitions[id].glyph}</span><b>${done ? copy.badgeDone : copy.badgeEarn}</b>${done ? "" : `<em>${copy.badges[id]}</em>`}`;
      });
    });
  }

  const unlock = (id, options = {}) => {
    if (!stampDefinitions[id] || state.unlocked[id]) return false;
    state.unlocked[id] = Date.now();
    const completeNow = isComplete();
    save();
    render();
    if (!options.silent) {
      const copy = currentCopy();
      showToast(completeNow ? copy.completeToast : copy.toastStamp
        .replace("{name}", copy.stamps[id][0])
        .replace("{count}", String(unlockedCount()))
        .replace("{total}", String(stampOrder.length)), completeNow);
    }
    if (completeNow && !state.completionSeen) {
      state.completionSeen = true;
      save();
      window.setTimeout(() => setOpen(true), 700);
    }
    return true;
  };

  document.addEventListener("identity:stamp", (event) => unlock(event.detail?.id));
  document.addEventListener("identity:languagechange", render);
  launcher.addEventListener("click", () => setOpen(!drawer.classList.contains("is-open")));
  minimizeButton.addEventListener("click", () => {
    setOpen(false);
    setMinimized(true);
  });
  headerLauncher.addEventListener("click", () => {
    setMinimized(false);
    setOpen(true);
  });
  scrim.addEventListener("click", () => setOpen(false));
  root.querySelector("[data-passport-close]").addEventListener("click", () => setOpen(false));
  root.querySelector("[data-passport-reset]").addEventListener("click", () => {
    if (!window.confirm(currentCopy().resetConfirm)) return;
    state = { unlocked: {}, visited: [], completionSeen: false, launcherMinimized: state.launcherMinimized };
    save();
    render();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("is-open")) setOpen(false);
  });

  document.addEventListener("click", (event) => {
    const clickOrigin = event.target instanceof Element ? event.target : event.target?.parentElement;
    const link = clickOrigin?.closest("a[href]");
    const href = link?.getAttribute("href") || "";
    const opensWritingArticle = Boolean(clickOrigin?.closest(".article-list article, .writing-excerpt summary, .konbini summary"));
    const opensWritingBook = Boolean(clickOrigin?.closest(".book-row"));
    const opensPublicArtifact = Boolean(link && (/youtu\.be|youtube\.com|(?:poster|plakat).*\.(?:pdf|jpe?g|png)(?:$|\?)/i.test(href)
      || link.matches(".video-poster, .video-external, .artifact-item, .course-poster-sheet, .workshop-artifact-image")));
    if (/doi\.org|researchmap\.jp\/.*published_papers/i.test(href)) unlock("evidence-hunter");
    if (opensPublicArtifact) {
      state.followThreadAction = true;
      unlock("follow-the-thread");
    }
    if (/psxextreme|torii\.com\.pl|nagoshi|valkyrie|gamemusic|tokyo-game-show-2011-press|1HZUa_PAf7E|32_fieju3UA/i.test(href)
      || link?.matches(".psx-movie-card")
      || opensWritingArticle
      || opensWritingBook) unlock("field-correspondent");
  }, true);

  const pageName = window.location.pathname.split("/").pop() || "index.html";
  const portfolioPage = {
    "workshops.html": "teaching",
    "research.html": "research",
    "writing.html": "writing",
  }[pageName];
  if (portfolioPage && !state.visited.includes(portfolioPage)) {
    state.visited = [...state.visited, portfolioPage];
    save();
  }
  if (["teaching", "research", "writing"].every((page) => state.visited.includes(page))) {
    unlock("across-cultures");
  }

  window.identityStampRally = { unlock, open: () => setOpen(true) };
  render();
})();

(() => {
  const lang = document.documentElement.lang;
  const copy = {
    en: ['Menu', 'On this page', 'Bio', 'What’s new', 'Teaching materials', 'Contact'],
    pl: ['Menu', 'Na tej stronie', 'Bio', 'Co nowego', 'Materiały dydaktyczne', 'Kontakt'],
    ja: ['メニュー', 'このページの目次', '略歴', '最新情報', '授業資料', 'お問い合わせ']
  }[lang] || [];
  const nav = header?.querySelector('.nav');
  const tools = header?.querySelector('.header-tools');
  const mobile = matchMedia('(max-width: 720px)');
  if (nav && tools) {
    const toggle = document.createElement('button');
    toggle.className = 'mobile-menu-toggle';
    toggle.type = 'button';
    toggle.textContent = copy[0];
    nav.id = 'site-navigation';
    toggle.setAttribute('aria-controls', nav.id);
    tools.append(toggle);
    header.classList.add('has-mobile-menu');
    // Mark the section of the site that the visitor is in.
    const parentPage = { 'apu-pre-fd.html': 'workshops.html', 'co-mix.html': 'research.html', 'understanding-video-games.html': 'workshops.html', 'tokyo-game-show-reporting.html': 'writing.html', 'essay-games-culture-intercultural-learning.html': 'writing.html' };
    const pageFile = location.pathname.split('/').pop() || 'index.html';
    nav.querySelectorAll('a').forEach(link => {
      const file = new URL(link.href, location.href).pathname.split('/').pop() || 'index.html';
      if (file !== 'index.html' && file === (parentPage[pageFile] || pageFile)) link.setAttribute('aria-current', 'page');
    });
    const setMenu = open => {
      header.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    setMenu(false);
    toggle.onclick = () => setMenu(!header.classList.contains('menu-open'));
    nav.addEventListener('click', () => setMenu(false));
    document.addEventListener('click', e => {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && header.classList.contains('menu-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    mobile.addEventListener('change', () => setMenu(false));
    syncHeaderHeight();
  }
})();

// Workshop offer: choose an audience, open one tile at a time, answer the small task.
document.querySelectorAll(".teach-offer").forEach((offer) => {
  const tiles = [...offer.querySelectorAll(".offer-tile")];
  if (!tiles.length) return;
  const panelOf = (tile) => document.getElementById(tile.getAttribute("aria-controls"));
  const open = (chosen) => tiles.forEach((tile) => {
    const on = tile === chosen;
    tile.setAttribute("aria-expanded", String(on));
    panelOf(tile).hidden = !on;
  });
  open(null);
  tiles.forEach((tile) => tile.addEventListener("click", () => {
    const wasOpen = tile.getAttribute("aria-expanded") === "true";
    open(wasOpen ? null : tile);
    if (!wasOpen) panelOf(tile).scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }));
  const filters = [...offer.querySelectorAll("[data-offer-for]")];
  filters.forEach((button) => button.addEventListener("click", () => {
    const group = button.dataset.offerFor;
    filters.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
    open(null);
    tiles.forEach((tile) => { tile.hidden = group !== "all" && !tile.dataset.aud.split(" ").includes(group); });
  }));
  offer.querySelectorAll(".offer-panel").forEach((panel) => {
    const answers = [...panel.querySelectorAll(".offer-opts button")];
    answers.forEach((answer) => answer.addEventListener("click", () => {
      answers.forEach((other) => other.setAttribute("aria-pressed", String(other === answer)));
      panel.querySelector(".offer-say").textContent = answer.dataset.say;
    }));
  });
});
