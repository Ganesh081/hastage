import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  ChevronDown,
  Copy,
  Facebook,
  Flame,
  Github,
  Globe2,
  Instagram,
  Linkedin,
  Menu,
  MoonStar,
  Play,
  Sparkles,
  SunMedium,
  Twitter,
  Youtube,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

type Theme = 'dark' | 'light';

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Blog', href: '#blog' },
];

const stats = [
  { value: '1M+', label: 'hashtags generated' },
  { value: '50K+', label: 'active creators' },
  { value: '99%', label: 'faster workflows' },
  { value: '200+', label: 'platform presets' },
];

const hashtagPills = [
  '#FitnessGoals',
  '#TravelVibes',
  '#TechLife',
  '#AITools',
  '#GrowthHack',
  '#InstagramGrowth',
  '#TikTokTips',
  '#SocialMedia',
];

const quickChips = ['Fitness', 'Travel', 'Food', 'Fashion', 'Business', 'AI', 'Tech', 'Gaming'];

const trends = [
  {
    name: 'Instagram',
    accent: 'from-pink-500/80 via-fuchsia-500/60 to-orange-400/70',
    tags: ['#ReelsIdeas', '#CreatorLife', '#InstaGrowth', '#ContentStrategy'],
  },
  {
    name: 'TikTok',
    accent: 'from-cyan-400/80 via-sky-500/70 to-blue-600/70',
    tags: ['#ForYou', '#TrendingNow', '#ShortForm', '#ViralHook'],
  },
  {
    name: 'YouTube',
    accent: 'from-red-500/80 via-rose-600/70 to-orange-500/70',
    tags: ['#Shorts', '#VideoSEO', '#WatchNow', '#CreatorEconomy'],
  },
];

const steps = [
  {
    title: 'Input',
    description: 'Drop in a topic, niche, or campaign brief.',
    icon: Sparkles,
  },
  {
    title: 'AI Analyze',
    description: 'We map intent, platform patterns, and trend signals.',
    icon: Bot,
  },
  {
    title: 'Generate & Copy',
    description: 'Get an optimized set ready to paste anywhere.',
    icon: Copy,
  },
];

const features = [
  'Smart AI',
  'Trending Detection',
  'Keyword Analysis',
  'Platform Optimization',
  'Copy One Click',
  'Save History',
];

const faqs = [
  {
    question: 'How does HashTag Pro choose hashtags?',
    answer:
      'It blends topic extraction, platform-specific patterns, trend scoring, and competition filtering to surface tags that are relevant and usable.',
  },
  {
    question: 'Can I use it for multiple platforms?',
    answer:
      'Yes. Instagram, TikTok, YouTube Shorts, LinkedIn, and X are all supported through platform-aware generation presets.',
  },
  {
    question: 'Does it support branded hashtag sets?',
    answer:
      'Yes. You can keep branded terms in the mix while balancing reach, relevance, and long-tail discovery tags.',
  },
  {
    question: 'Is there a history view?',
    answer:
      'Saved sets can be organized and copied later, which keeps recurring campaigns fast and consistent.',
  },
];

const pricing = [
  {
    name: 'Starter',
    price: '$12',
    desc: 'For solo creators',
    items: ['10 generations/day', 'Platform presets', 'Copy history'],
  },
  {
    name: 'Pro',
    price: '$29',
    desc: 'For growth teams',
    featured: true,
    items: ['Unlimited generations', 'Advanced analytics', 'Brand keyword profiles'],
  },
  {
    name: 'Studio',
    price: '$79',
    desc: 'For agencies',
    items: ['Multi-brand workspaces', 'Team access', 'Priority support'],
  },
];

const stopWords = new Set([
  'a',
  'an',
  'and',
  'are',
  'at',
  'build',
  'for',
  'from',
  'how',
  'in',
  'is',
  'launch',
  'new',
  'of',
  'on',
  'our',
  'that',
  'the',
  'this',
  'to',
  'we',
  'with',
  'you',
]);

const topicTagBank = [
  {
    keywords: ['ai', 'artificial intelligence', 'machine learning', 'automation', 'llm'],
    tags: ['#AI', '#ArtificialIntelligence', '#AIAutomation', '#MachineLearning', '#GenerativeAI', '#AIProductivity'],
  },
  {
    keywords: ['productivity', 'focus', 'deep work', 'workflow', 'efficiency'],
    tags: ['#Productivity', '#DeepWork', '#FocusMode', '#WorkSmarter', '#ProductivityTips', '#Efficiency'],
  },
  {
    keywords: ['creator', 'creators', 'content creator', 'creator economy', 'content'],
    tags: ['#CreatorEconomy', '#ContentCreator', '#CreatorTools', '#DigitalCreator', '#CreatorLife', '#ContentStrategy'],
  },
  {
    keywords: ['founder', 'founders', 'startup', 'entrepreneur', 'business'],
    tags: ['#StartupFounder', '#Founders', '#BuildInPublic', '#Entrepreneurship', '#StartupLife', '#BusinessGrowth'],
  },
  {
    keywords: ['social', 'social media', 'growth', 'reach', 'engagement'],
    tags: ['#SocialMedia', '#SocialGrowth', '#AudienceGrowth', '#EngagementStrategy', '#ReachMore', '#GrowthMarketing'],
  },
  {
    keywords: ['app', 'software', 'saas', 'product', 'platform'],
    tags: ['#AppLaunch', '#SaaS', '#ProductDesign', '#Software', '#ProductManagement', '#DigitalProduct'],
  },
  {
    keywords: ['fitness', 'gym', 'workout', 'health', 'wellness'],
    tags: ['#Fitness', '#Workout', '#Wellness', '#GymLife', '#HealthyLifestyle', '#FitnessGoals'],
  },
  {
    keywords: ['travel', 'adventure', 'vacation', 'explore', 'wanderlust'],
    tags: ['#Travel', '#Wanderlust', '#Adventure', '#TravelTips', '#ExploreMore', '#TravelGram'],
  },
  {
    keywords: ['food', 'cooking', 'recipe', 'restaurant', 'chef'],
    tags: ['#Foodie', '#FoodLover', '#Recipes', '#FoodPhotography', '#HomeCooking', '#FoodContent'],
  },
  {
    keywords: ['fashion', 'style', 'outfit', 'beauty', 'luxury'],
    tags: ['#Fashion', '#StyleInspo', '#OOTD', '#BeautyTips', '#LuxuryStyle', '#FashionContent'],
  },
  {
    keywords: ['tech', 'technology', 'developer', 'coding', 'build'],
    tags: ['#Tech', '#Technology', '#DeveloperLife', '#Coding', '#TechStack', '#BuildInPublic'],
  },
  {
    keywords: ['gaming', 'game', 'esports', 'streaming', 'gamer'],
    tags: ['#Gaming', '#GamerLife', '#Esports', '#GameDev', '#Streaming', '#GamingCommunity'],
  },
];

const platformTagBank: Record<string, string[]> = {
  Instagram: ['#InstagramGrowth', '#Reels', '#ExplorePage', '#InstaTips', '#VisualStorytelling', '#ReelsStrategy'],
  TikTok: ['#TikTokTips', '#ForYou', '#ShortFormContent', '#TikTokGrowth', '#ViralContent', '#TrendingNow'],
  'YouTube Shorts': ['#YouTubeShorts', '#Shorts', '#VideoSEO', '#SubscriberGrowth', '#YouTubeTips', '#WatchTime'],
  LinkedIn: ['#LinkedIn', '#B2BMarketing', '#ThoughtLeadership', '#ProfessionalGrowth', '#LinkedInTips', '#CareerGrowth'],
  X: ['#X', '#SocialStrategy', '#Threads', '#CreatorUpdates', '#AudienceBuilding', '#WritingOnline'],
};

const languageTagBank: Record<string, string[]> = {
  English: ['#GlobalAudience', '#EnglishContent', '#CreatorCommunity'],
  Spanish: ['#ContenidoDigital', '#CreadorDeContenido', '#Crecimiento'],
  French: ['#Contenu', '#CreateurDeContenu', '#Croissance'],
  Portuguese: ['#ConteudoDigital', '#CriadorDeConteudo', '#Crescimento'],
  German: ['#Inhalt', '#ContentCreator', '#Wachstum'],
};

const strategyTagBank: Record<string, string[]> = {
  Trending: ['#TrendingNow', '#Trending', '#ViralContent'],
  Niche: ['#NicheCommunity', '#NicheContent', '#TargetAudience'],
  'Low competition': ['#LongTailKeywords', '#SearchableContent', '#Discovery'],
  Viral: ['#Viral', '#ViralReach', '#ShareableContent'],
  Brand: ['#BrandStrategy', '#BrandBuilding', '#BrandIdentity'],
  'Long-tail': ['#LongTailSEO', '#Discoverability', '#SearchOptimization'],
};

const fallbackTagPool = [
  '#ContentStrategy',
  '#AudienceGrowth',
  '#MarketingTips',
  '#CreatorTools',
  '#DigitalMarketing',
  '#GrowthHacks',
  '#OnlineBusiness',
  '#BrandGrowth',
  '#SocialGrowth',
  '#SmartMarketing',
];

function normalizeHashtag(value: string) {
  return value.startsWith('#') ? value : `#${value}`;
}

function appendSuffix(tag: string, suffix: string) {
  const base = tag.startsWith('#') ? tag.slice(1) : tag;
  const combined = `${base}${suffix}`;

  return normalizeHashtag(combined);
}

function toCamelTag(value: string) {
  const cleaned = value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((part) => part && !stopWords.has(part));

  if (cleaned.length === 0) {
    return '';
  }

  return `#${cleaned
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')}`;
}

function detectKeywords(text: string) {
  const normalized = text.toLowerCase();
  return topicTagBank.flatMap((entry) =>
    entry.keywords.some((keyword) => normalized.includes(keyword)) ? entry.tags : [],
  );
}

function buildRealHashtags(promptText: string, platform: string, language: string, strategies: string[], count: number) {
  const words = promptText
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 2 && !stopWords.has(word));

  const phraseTags: string[] = [];
  for (let index = 0; index < words.length - 1; index += 1) {
    const first = words[index];
    const second = words[index + 1];
    if (first && second && first !== second) {
      phraseTags.push(toCamelTag(`${first} ${second}`));
    }
  }

  const keywordTags = words.map((word) => toCamelTag(word)).filter(Boolean);
  const themeTags = detectKeywords(promptText);
  const platformTags = platformTagBank[platform] ?? [];
  const languageTags = languageTagBank[language] ?? [];
  const strategyTags = strategies.flatMap((strategy) => strategyTagBank[strategy] ?? []);

  const combined = [
    ...themeTags,
    ...platformTags,
    ...languageTags,
    ...strategyTags,
    ...phraseTags,
    ...keywordTags,
    ...fallbackTagPool,
  ]
    .map(normalizeHashtag)
    .filter(Boolean);

  const baseCandidates = Array.from(new Set(combined));
  if (baseCandidates.length >= count) {
    return baseCandidates.slice(0, count);
  }

  const suffixes = ['Tips', 'Guide', 'Strategy', 'Ideas', 'Growth', 'Boost', 'Trends', 'Stack', 'Playbook', 'Workflow'];
  const expanded = [...baseCandidates];

  for (const candidate of baseCandidates) {
    for (const suffix of suffixes) {
      const nextTag = appendSuffix(candidate, suffix);
      if (!expanded.includes(nextTag)) {
        expanded.push(nextTag);
      }

      if (expanded.length >= count) {
        return expanded.slice(0, count);
      }
    }
  }

  return expanded.slice(0, count);
}

type TagDifficulty = 'frequent' | 'average' | 'rare';

type TagMetric = {
  tag: string;
  volume: number;
  volumeLabel: string;
  difficulty: TagDifficulty;
};

type GenerationConfig = {
  prompt: string;
  platform: string;
  language: string;
  toggles: string[];
  count: number;
};

function hashScore(value: string) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) % 1000003;
  }
  return hash;
}

function formatVolume(volume: number) {
  if (volume >= 1_000_000) {
    return `${(volume / 1_000_000).toFixed(2)} m`;
  }
  return `${(volume / 1_000).toFixed(2)} k`;
}

function buildTagMetrics(tags: string[]) {
  return tags.map((tag) => {
    const score = hashScore(tag.toLowerCase()) % 100;
    let difficulty: TagDifficulty = 'average';
    let volume = 300_000;

    if (score >= 67) {
      difficulty = 'frequent';
      volume = 5_000_000 + (hashScore(`${tag}-high`) % 900_000_000);
    } else if (score >= 34) {
      difficulty = 'average';
      volume = 120_000 + (hashScore(`${tag}-mid`) % 1_800_000);
    } else {
      difficulty = 'rare';
      volume = 8_000 + (hashScore(`${tag}-low`) % 140_000);
    }

    return {
      tag,
      volume,
      volumeLabel: formatVolume(volume),
      difficulty,
    } satisfies TagMetric;
  });
}

function buildSmartSelection(metrics: TagMetric[], targetCount: number) {
  const frequent = metrics.filter((item) => item.difficulty === 'frequent').slice(0, Math.ceil(targetCount * 0.2));
  const average = metrics.filter((item) => item.difficulty === 'average').slice(0, Math.ceil(targetCount * 0.45));
  const rare = metrics.filter((item) => item.difficulty === 'rare').slice(0, Math.ceil(targetCount * 0.35));

  const selected = [...frequent, ...average, ...rare].map((item) => item.tag);
  if (selected.length >= targetCount) {
    return selected.slice(0, targetCount);
  }

  for (const item of metrics) {
    if (!selected.includes(item.tag)) {
      selected.push(item.tag);
    }
    if (selected.length >= targetCount) {
      break;
    }
  }

  return selected;
}

function App() {
  const [theme, setTheme] = useState<Theme>('dark');
  const [faqOpen, setFaqOpen] = useState<number>(0);
  const [advancedOpen, setAdvancedOpen] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState('Instagram');
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [selectedCount, setSelectedCount] = useState(30);
  const [selectedToggles, setSelectedToggles] = useState<string[]>(['Trending', 'Niche', 'Viral']);
  const [prompt, setPrompt] = useState('Launch a new AI productivity app for creators and founders.');
  const [resultConfig, setResultConfig] = useState<GenerationConfig>({
    prompt: 'Launch a new AI productivity app for creators and founders.',
    platform: 'Instagram',
    language: 'English',
    toggles: ['Trending', 'Niche', 'Viral'],
    count: 30,
  });
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [copyState, setCopyState] = useState('Copy selected');

  useEffect(() => {
    const stored = window.localStorage.getItem('hashtag-pro-theme') as Theme | null;
    const initial = stored ?? 'dark';
    setTheme(initial);
    document.documentElement.classList.toggle('dark', initial === 'dark');
    document.documentElement.dataset.theme = initial;
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('hashtag-pro-theme', theme);
  }, [theme]);

  const generatedTags = useMemo(
    () =>
      buildRealHashtags(
        resultConfig.prompt,
        resultConfig.platform,
        resultConfig.language,
        resultConfig.toggles,
        resultConfig.count,
      ),
    [resultConfig],
  );

  const tagMetrics = useMemo(() => buildTagMetrics(generatedTags), [generatedTags]);

  const groupedTags = useMemo(
    () => ({
      frequent: tagMetrics.filter((item) => item.difficulty === 'frequent'),
      average: tagMetrics.filter((item) => item.difficulty === 'average'),
      rare: tagMetrics.filter((item) => item.difficulty === 'rare'),
    }),
    [tagMetrics],
  );

  useEffect(() => {
    setSelectedTags(buildSmartSelection(tagMetrics, resultConfig.count));
  }, [tagMetrics, resultConfig.count]);

  const toggleOption = (value: string) => {
    setSelectedToggles((current) =>
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    );
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((current) =>
      current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag],
    );
  };

  const handleSmartSelection = () => {
    setSelectedTags(buildSmartSelection(tagMetrics, resultConfig.count));
  };

  const handleGenerate = () => {
    setResultConfig({
      prompt,
      platform: selectedPlatform,
      language: selectedLanguage,
      toggles: selectedToggles,
      count: selectedCount,
    });
    setCopyState('Copy selected');
  };

  const handleCopySelected = async () => {
    if (selectedTags.length === 0) {
      setCopyState('No tags selected');
      window.setTimeout(() => setCopyState('Copy selected'), 1200);
      return;
    }

    await navigator.clipboard.writeText(selectedTags.join(' '));
    setCopyState('Copied');
    window.setTimeout(() => setCopyState('Copy selected'), 1200);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.16),_transparent_24%),radial-gradient(circle_at_top_right,_rgba(124,58,237,0.14),_transparent_26%),linear-gradient(180deg,_#050816_0%,_#0b1020_100%)] text-slate-100">
      <FloatingLights />
      <header className="sticky top-0 z-50 border-b border-white/8 bg-[#050816]/70 backdrop-blur-2xl">
        <div className="section-shell flex h-20 items-center justify-between gap-4">
          <button className="flex items-center gap-3" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-500 shadow-lg shadow-blue-900/40">
              <span className="text-xl font-black text-white">#</span>
            </div>
            <div className="text-left">
              <div className="text-lg font-semibold tracking-tight">HashTag Pro</div>
              <div className="text-xs text-slate-400">Premium hashtag intelligence</div>
            </div>
          </button>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-sm text-slate-300 transition hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-slate-200 transition hover:border-white/20 hover:bg-white/10"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
            </button>
            <button className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:text-white">
              Login
            </button>
            <a href="#generator" className="button-primary">
              Generate Now <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <button
            className="glass flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
            onClick={() => setMobileNavOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        <AnimatePresence>
          {mobileNavOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="border-t border-white/8 bg-[#050816]/95 px-4 pb-5 pt-3 backdrop-blur-2xl lg:hidden"
            >
              <div className="section-shell flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a key={link.label} href={link.href} className="rounded-2xl px-3 py-3 text-slate-200 transition hover:bg-white/6" onClick={() => setMobileNavOpen(false)}>
                    {link.label}
                  </a>
                ))}
                <button
                  className="rounded-2xl px-3 py-3 text-left text-slate-200 transition hover:bg-white/6"
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                >
                  {theme === 'dark' ? 'Switch to light' : 'Switch to dark'}
                </button>
                <a href="#generator" className="button-primary w-full">
                  Generate Now <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <main>
        <section className="section-shell relative grid min-h-[calc(100vh-5rem)] items-center gap-14 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <div className="absolute left-4 top-16 h-28 w-28 rounded-full bg-blue-500/20 blur-3xl animate-pulseGlow" />
          <div className="absolute right-10 top-28 h-36 w-36 rounded-full bg-violet-500/20 blur-3xl animate-drift" />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="relative z-10"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-sm text-blue-100 backdrop-blur-xl">
              <Flame className="h-4 w-4 text-cyan-300" />
              Built for creators who move fast
            </div>
            <h1 className="max-w-2xl text-5xl font-black tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl">
              Generate <span className="gradient-text">Viral Hashtags</span> in Seconds
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              Boost reach on Instagram, TikTok, YouTube Shorts, LinkedIn, and X with AI-powered hashtag generation built for serious creators.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href="#generator" className="button-primary">
                Generate Free <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#demo" className="button-secondary">
                <Play className="h-4 w-4" /> See Demo
              </a>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * index, duration: 0.45 }}
                  className="premium-card premium-card-hover p-4"
                >
                  <div className="text-2xl font-extrabold tracking-tight text-white">{item.value}</div>
                  <div className="mt-1 text-sm text-slate-400">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.12 }}
            className="relative z-10"
          >
            <div className="premium-card relative overflow-hidden rounded-[28px] p-5 shadow-glow-strong">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(124,58,237,0.18),_transparent_40%)]" />
              <div className="relative grid min-h-[560px] place-items-center overflow-hidden rounded-[24px] border border-white/8 bg-[#070b18]/70">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(96,165,250,0.14),_transparent_48%)]" />
                {hashtagPills.map((tag, index) => (
                  <motion.div
                    key={tag}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.05 * index }}
                    className="absolute animate-float rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-blue-950/20 backdrop-blur-xl"
                    style={{
                      top: `${12 + (index % 4) * 17}%`,
                      left: `${8 + ((index * 19) % 68)}%`,
                      animationDelay: `${index * 0.4}s`,
                    }}
                  >
                    {tag}
                  </motion.div>
                ))}
                <div className="absolute inset-0 rounded-[24px] border border-white/8" />
                <div className="relative z-10 text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 shadow-glow backdrop-blur-xl">
                    <HashIcon />
                  </div>
                  <div className="mt-5 text-sm uppercase tracking-[0.4em] text-slate-400">Live Hash Intelligence</div>
                  <div className="mt-2 text-2xl font-bold text-white">Fast, polished, platform-aware</div>
                  <div className="mt-3 max-w-sm text-sm leading-7 text-slate-400">
                    Floating hashtag clouds, layered light, and premium motion create a product feel that reads like a high-end creative tool.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="generator" className="section-shell py-10 lg:py-16">
          <SectionHeading
            eyebrow="Generator"
            title="Build hashtag sets tuned to your exact post"
            description="Describe the content, pick a platform, then let the generator assemble a clean set you can copy instantly."
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.55 }}
            className="premium-card mt-10 overflow-hidden p-5 sm:p-6 lg:p-8"
          >
            <div className="grid items-start gap-6">
              <div className="space-y-5">
                <label className="block text-sm font-medium text-slate-300">Describe your content</label>
                <textarea
                  value={prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                  rows={7}
                  className="w-full rounded-[20px] border border-white/10 bg-[#070b18]/80 px-4 py-4 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400/50 focus:ring-2 focus:ring-blue-500/20"
                  placeholder="Describe your content..."
                />

                <div>
                  <div className="mb-3 text-sm font-medium text-slate-300">Quick chips</div>
                  <div className="flex flex-wrap gap-3">
                    {quickChips.map((chip) => (
                      <button key={chip} className="chip" onClick={() => setPrompt(`Create hashtags for a ${chip.toLowerCase()} post.`)}>
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                  <SelectField label="Platform" value={selectedPlatform} onChange={setSelectedPlatform} options={['Instagram', 'TikTok', 'YouTube Shorts', 'LinkedIn', 'X']} />
                  <SelectField label="Language" value={selectedLanguage} onChange={setSelectedLanguage} options={['English', 'Spanish', 'French', 'German', 'Portuguese']} />
                  <SelectField label="Count" value={String(selectedCount)} onChange={(value) => setSelectedCount(Number(value))} options={['10', '20', '30', '50']} />
                </div>

                <div className="premium-card overflow-hidden p-4">
                  <button className="flex w-full items-center justify-between text-left" onClick={() => setAdvancedOpen((open) => !open)}>
                    <div>
                      <div className="text-sm font-semibold text-white">Advanced options</div>
                      <div className="text-sm text-slate-400">Shape the final list by strategy.</div>
                    </div>
                    <ChevronDown className={`h-5 w-5 text-slate-400 transition ${advancedOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {advancedOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 flex flex-wrap gap-3">
                          {['Trending', 'Niche', 'Low competition', 'Viral', 'Brand', 'Long-tail'].map((option) => (
                            <button
                              key={option}
                              className={`rounded-full border px-4 py-2 text-sm transition ${
                                selectedToggles.includes(option)
                                  ? 'border-blue-400/40 bg-blue-500/15 text-white shadow-glow'
                                  : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:bg-white/8'
                              }`}
                              onClick={() => toggleOption(option)}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>

                <button type="button" onClick={handleGenerate} className="button-primary w-full py-4 text-base">
                  Generate Hashtags <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-5">
                <div className="premium-card overflow-hidden p-5">
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-white">Related Organic Hashtags</div>
                      <div className="mt-1 text-xs text-slate-400">
                        Generated for {resultConfig.platform} in {resultConfig.language}. Click Generate to refresh results.
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-[1fr_1fr_1fr_260px]">
                    {[
                      {
                        key: 'frequent' as const,
                        title: 'Frequent',
                        range: 'USE 1-4',
                        badgeClass: 'bg-rose-500/30 text-rose-200',
                        data: groupedTags.frequent,
                      },
                      {
                        key: 'average' as const,
                        title: 'Average',
                        range: 'USE 10-15',
                        badgeClass: 'bg-violet-500/30 text-violet-200',
                        data: groupedTags.average,
                      },
                      {
                        key: 'rare' as const,
                        title: 'Rare',
                        range: 'USE 5-10',
                        badgeClass: 'bg-emerald-500/30 text-emerald-200',
                        data: groupedTags.rare,
                      },
                    ].map((column) => (
                      <div key={column.key} className="rounded-2xl border border-white/10 bg-white/5 p-3">
                        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
                          <p className="text-sm font-semibold text-white">{column.title}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] uppercase tracking-[0.18em] text-slate-400">{column.range}</span>
                            <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${column.badgeClass}`}>
                              {column.title === 'Frequent' ? 'Hard' : column.title === 'Average' ? 'Medium' : 'Easy'}
                            </span>
                          </div>
                        </div>
                        <div className="max-h-[340px] space-y-2 overflow-y-auto pr-1">
                          {column.data.map((metric) => (
                            <label
                              key={metric.tag}
                              className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-2 transition hover:border-blue-400/40 hover:bg-white/[0.08]"
                            >
                              <input
                                type="checkbox"
                                checked={selectedTags.includes(metric.tag)}
                                onChange={() => toggleTag(metric.tag)}
                                className="h-4 w-4 cursor-pointer rounded border-slate-500 bg-slate-800"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="truncate text-sm font-medium text-emerald-300">{metric.tag}</div>
                                <div className="text-xs text-slate-500">{metric.volumeLabel}</div>
                              </div>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 md:col-span-2 2xl:col-span-1">
                      <h3 className="text-lg font-semibold text-white">Select hashtags</h3>
                      <p className="mt-1 text-xs text-slate-400">Choose manually or use smart selection.</p>

                      <div className="mt-4 rounded-xl border border-white/10 bg-slate-900/40 p-3">
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span>Selected</span>
                          <span>
                            {selectedTags.length}/{resultConfig.count}
                          </span>
                        </div>
                        <div className="mt-3 max-h-[180px] space-y-2 overflow-y-auto pr-1">
                          {selectedTags.length > 0 ? (
                            selectedTags.map((tag) => (
                              <div
                                key={tag}
                                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-xs text-slate-200"
                              >
                                <span className="truncate">{tag}</span>
                                <button
                                  type="button"
                                  onClick={() => toggleTag(tag)}
                                  className="ml-2 rounded px-1.5 py-0.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
                                >
                                  ×
                                </button>
                              </div>
                            ))
                          ) : (
                            <p className="text-xs text-slate-500">No hashtags selected yet.</p>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleSmartSelection}
                        className="mt-4 w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
                      >
                        Smart Selection
                      </button>
                      <button
                        type="button"
                        onClick={handleCopySelected}
                        className="mt-3 w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                      >
                        {copyState}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="section-shell py-10 lg:py-16">
          <SectionHeading
            eyebrow="Trending now"
            title="Monitor platform-specific momentum"
            description="Use curated trend clusters to keep your content aligned with what is working today."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {trends.map((item) => (
              <motion.article
                key={item.name}
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ duration: 0.25 }}
                className="premium-card premium-card-hover relative overflow-hidden p-6"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-15 blur-2xl`} />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-white">{item.name}</h3>
                    <Flame className="h-5 w-5 text-slate-300" />
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 bg-white/6 px-3 py-2 text-sm text-slate-100">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button className="button-secondary mt-6 w-full justify-center">Use These</button>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="section-shell py-10 lg:py-16">
          <SectionHeading
            eyebrow="How it works"
            title="A fast flow with a premium finish"
            description="The workflow is designed to feel instant, intelligent, and polished from first input to final copy."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  whileHover={{ y: -5 }}
                  className="premium-card premium-card-hover p-6"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-500 shadow-glow">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="mt-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                    <span>0{index + 1}</span>
                    <span className="h-px flex-1 bg-white/10" />
                  </div>
                  <h3 className="mt-4 text-2xl font-bold text-white">{step.title}</h3>
                  <p className="mt-3 text-slate-400">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section id="features" className="section-shell py-10 lg:py-16">
          <SectionHeading
            eyebrow="Features"
            title="Everything needed for a serious hashtag workflow"
            description="A compact feature set focused on speed, quality, and reuse."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <motion.div
                key={feature}
                whileHover={{ y: -4 }}
                className="premium-card premium-card-hover flex items-center gap-4 p-5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-200">
                  <BadgeCheck className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-lg font-semibold text-white">{feature}</div>
                  <div className="text-sm text-slate-400">Polished, reliable, and built for scale.</div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="pricing" className="section-shell py-10 lg:py-16">
          <SectionHeading
            eyebrow="Pricing"
            title="Choose a plan that matches your output"
            description="Simple tiers with a premium focus, so creators and teams can start small and scale cleanly."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {pricing.map((plan) => (
              <motion.div
                key={plan.name}
                whileHover={{ y: -6 }}
                className={`premium-card p-6 ${plan.featured ? 'border-blue-400/30 bg-white/[0.07] shadow-glow-strong' : ''}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                    <p className="mt-1 text-sm text-slate-400">{plan.desc}</p>
                  </div>
                  {plan.featured ? (
                    <span className="rounded-full border border-blue-400/30 bg-blue-500/15 px-3 py-1 text-xs font-semibold text-blue-100">
                      Popular
                    </span>
                  ) : null}
                </div>
                <div className="mt-6 text-5xl font-black tracking-tight text-white">{plan.price}</div>
                <div className="mt-1 text-sm text-slate-500">per month</div>
                <ul className="mt-6 space-y-3 text-sm text-slate-300">
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <Zap className="h-4 w-4 text-cyan-300" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button className={`mt-8 w-full rounded-full px-5 py-3 text-sm font-semibold transition ${plan.featured ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-glow' : 'border border-white/10 bg-white/5 text-slate-100 hover:bg-white/8'}`}>
                  Get started
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="section-shell py-10 lg:py-16">
          <SectionHeading
            eyebrow="Testimonials"
            title="Loved by creators and growth teams"
            description="The kind of feedback you expect when the product feels fast, calm, and premium."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              {
                name: 'Maya Chen',
                role: 'Content strategist',
                platform: 'Instagram',
                quote:
                  'The output feels curated rather than random. It saves me time and the interface makes it enjoyable to use.',
              },
              {
                name: 'Jordan Lee',
                role: 'Founder',
                platform: 'X',
                quote:
                  'This looks and feels like a premium product, which matters when you are selling a serious workflow to clients.',
              },
              {
                name: 'Ava Patel',
                role: 'Agency lead',
                platform: 'TikTok',
                quote:
                  'The platform-aware generation and polished presentation make it easy to plug into our campaign process.',
              },
            ].map((testimonial) => (
              <motion.div key={testimonial.name} whileHover={{ y: -5 }} className="premium-card premium-card-hover p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-lg font-bold text-white">
                    {testimonial.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')}
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-white">{testimonial.name}</div>
                    <div className="text-sm text-slate-400">
                      {testimonial.role} · {testimonial.platform}
                    </div>
                  </div>
                </div>
                <p className="mt-5 text-slate-300">“{testimonial.quote}”</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="section-shell py-10 lg:py-16">
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions"
            description="Short answers for teams that want to understand the workflow quickly."
          />
          <div className="mt-10 space-y-4">
            {faqs.map((item, index) => (
              <motion.button
                key={item.question}
                whileHover={{ y: -2 }}
                className="premium-card premium-card-hover w-full overflow-hidden p-5 text-left"
                onClick={() => setFaqOpen(faqOpen === index ? -1 : index)}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-lg font-semibold text-white">{item.question}</div>
                    <AnimatePresence initial={false}>
                      {faqOpen === index ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          className="mt-3 overflow-hidden text-slate-400"
                        >
                          {item.answer}
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-slate-400 transition ${faqOpen === index ? 'rotate-180' : ''}`} />
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        <section id="blog" className="section-shell py-10 lg:py-16">
          <SectionHeading
            eyebrow="Blog"
            title="Insights for better content systems"
            description="A clean editorial block to support SEO and product education."
          />
          <div id="demo" className="mt-10 grid gap-6 lg:grid-cols-2">
            {[
              {
                title: 'How to build a hashtag system that scales',
                meta: 'Strategy · 6 min read',
              },
              {
                title: 'Why platform-specific tags still matter in 2026',
                meta: 'Trends · 4 min read',
              },
            ].map((post) => (
              <motion.article key={post.title} whileHover={{ y: -5 }} className="premium-card premium-card-hover p-6">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.35em] text-slate-400">
                  Insight
                </div>
                <h3 className="text-2xl font-bold text-white">{post.title}</h3>
                <p className="mt-3 text-slate-400">{post.meta}</p>
                <button className="button-secondary mt-6">Read article</button>
              </motion.article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/8 bg-[#040711]/90">
        <div className="section-shell py-12">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-500 shadow-glow">
                  <span className="text-xl font-black text-white">#</span>
                </div>
                <div>
                  <div className="text-lg font-semibold text-white">HashTag Pro</div>
                  <div className="text-sm text-slate-500">Premium hashtag intelligence</div>
                </div>
              </div>
              <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
                A premium dark-mode SaaS landing page designed for creators, agencies, and growth teams who want a better workflow.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <SocialIcon icon={Instagram} />
                <SocialIcon icon={Twitter} />
                <SocialIcon icon={Linkedin} />
                <SocialIcon icon={Github} />
              </div>
            </div>
            <FooterCol
              title="Product"
              links={['Features', 'Pricing', 'How it works', 'Generator']}
            />
            <FooterCol title="Company" links={['Blog', 'About', 'Careers', 'Contact']} />
            <FooterCol title="Legal" links={['Privacy', 'Terms', 'Cookies', 'Security']} />
          </div>
          <div className="mt-10 flex flex-col gap-3 border-t border-white/8 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 HashTag Pro. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2"><Globe2 className="h-4 w-4" /> Global-ready</span>
              <span className="inline-flex items-center gap-2"><BadgeCheck className="h-4 w-4" /> Production ready</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FloatingLights() {
  return (
    <>
      <motion.div
        aria-hidden
        animate={{ x: [0, 24, 0], y: [0, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-[-5%] top-24 h-80 w-80 rounded-full bg-blue-500/15 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={{ x: [0, -18, 0], y: [0, 20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-[-8%] top-[22rem] h-[26rem] w-[26rem] rounded-full bg-violet-500/12 blur-3xl"
      />
    </>
  );
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45 }} className="max-w-3xl">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-slate-400">
        {eyebrow}
      </div>
      <h2 className="mt-5 text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">{title}</h2>
      <p className="mt-4 text-lg leading-8 text-slate-400">{description}</p>
    </motion.div>
  );
}

function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) {
  return (
    <label className="block">
      <div className="mb-2 text-sm font-medium text-slate-300">{label}</div>
      <div className="relative">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full appearance-none rounded-[18px] border border-white/10 bg-[#070b18]/80 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400/50 focus:ring-2 focus:ring-blue-500/20"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
      </div>
    </label>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <div className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500">{title}</div>
      <div className="mt-4 flex flex-col gap-3 text-sm text-slate-300">
        {links.map((link) => (
          <a key={link} href="#" className="transition hover:text-white">
            {link}
          </a>
        ))}
      </div>
    </div>
  );
}

function SocialIcon({ icon: Icon }: { icon: typeof Instagram }) {
  return (
    <a href="#" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:border-white/20 hover:bg-white/10 hover:text-white">
      <Icon className="h-4 w-4" />
    </a>
  );
}

function HashIcon() {
  return <span className="text-4xl font-black text-white">#</span>;
}

export default App;
