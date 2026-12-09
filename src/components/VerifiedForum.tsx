import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, Send, X } from 'lucide-react';
import { FORMSPREE_ENDPOINT } from '../config/appInfo.ts';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { FORUM_CONTACT_TRANSLATIONS, ForumCategoryKey } from '../i18n/translationsForumContact.ts';

interface ForumComment {
  id: string;
  author: string;
  role: string;
  verified: boolean;
  time: string;
  text: string;
  isUserComment?: boolean;
}

interface ForumPost {
  id: string;
  author: string;
  role: string;
  credentials: string;
  verified: boolean;
  time: string;
  category: ForumCategoryKey;
  title: string;
  summary: string;
  source: string;
  tags: string[];
  upvotes: number;
  userVoted: boolean;
  comments: ForumComment[];
}

const CATEGORY_KEYS: ForumCategoryKey[] = [
  'Macroeconomia',
  'Monetari & BCE',
  'Fiscalitat & Regulació',
  'Immobiliari',
  'Mercats & ETFs',
];

const INITIAL_POSTS: ForumPost[] = [
  {
    id: 'post-1',
    author: 'Marc Fontcuberta, CFA',
    role: 'Analista Sènior d’Estratègia de Mercats',
    credentials: 'CFA Charterholder · 16 anys a gestores de fons a Londres i Barcelona',
    verified: true,
    time: 'Fa 25 minuts',
    category: 'Monetari & BCE',
    title: 'El BCE prepara una nova rebaixa de tipus al 2,50%: impacte directe en carteres de bons i hipoteques',
    summary:
      'Les darreres declaracions de membres del consell de govern del Banc Central Europeu anticipen un alleujament de la política monetària davant la desacceleració manufacturera. Per a l’inversor conservador, és el moment clau de fixar rendibilitats en deute sobirà a mitjà termini abans que desapareguin les yields del 3%.',
    source: 'Banc Central Europeu / Bloomberg Terminal',
    tags: ['#BCE', '#TipusDInterès', '#RendaFixa', '#Bons'],
    upvotes: 48,
    userVoted: false,
    comments: [
      {
        id: 'c1',
        author: 'Dra. Mireia Camps',
        role: 'Economista Col·legiada',
        verified: true,
        time: 'Fa 15 minuts',
        text: 'Totalment d’acord, Marc. A més, les lletres del Tresor ja reflecteixen aquesta baixada cotitzant per sota del 2,80%. Qui mantingui liquiditat ociosa pagarà car el cost d’oportunitat.',
      },
    ],
  },
  {
    id: 'post-2',
    author: 'Pol Rovira, EFA',
    role: 'Assessor Tributari & Planificador Patrimonial',
    credentials: 'Membre EFPA nº 16.420 · Especialista en IRPF i Patrimoni a Catalunya',
    verified: true,
    time: 'Fa 2 hores',
    category: 'Fiscalitat & Regulació',
    title: 'Claus de l’Impost sobre el Patrimoni a Catalunya i el nou escenari de l’Impost de Solidaritat',
    summary:
      'Recordatori per a patrimonis superiors a 500.000 €: la correcta estructuració d’empreses familiars (art. 4 de la Llei de Patrimoni) i la planificació mitjançant fons indexats traspassables permet evitar tributacions duplicades. Cal revisar la regla de compensació de rendes de l’estalvi abans del tancament d’any.',
    source: 'Agència Tributària de Catalunya (ATC)',
    tags: ['#Fiscalitat', '#Patrimoni', '#Catalunya', '#IRPF'],
    upvotes: 82,
    userVoted: false,
    comments: [
      {
        id: 'c2',
        author: 'Joan Carles Vives',
        role: 'Assessor Fiscal Pimes',
        verified: true,
        time: 'Fa 1 hora',
        text: 'Molt oportú, Pol. Molts clients desconeixen que la traspassabilitat de fons estrangers d’acumulació UCITS estalvia milers d’euros anuals en la base liquidable de l’estalvi.',
      },
    ],
  },
  {
    id: 'post-3',
    author: 'Gemma Valls i Mas',
    role: 'Directora d’Inversions Immobiliàries & Consultora Real Estate',
    credentials: 'Llicenciada en Administració d’Empreses · 18 anys al sector residencial català',
    verified: true,
    time: 'Fa 5 hores',
    category: 'Immobiliari',
    title: 'Rendibilitats del lloguer a Barcelona i l’Àrea Metropolitana al Q1: pressió en zones perifèriques',
    summary:
      'La contenció de preus al centre de Barcelona està desviant la inversió institucional cap a l’Hospitalet, Badalona i el Vallès, on les rendibilitats brutes se situen entre el 6,2% i el 7,1%. Tanmateix, recomanem computar un 10% d’ITP i un 1,5% anual de manteniment per obtenir la rendibilitat neta real abans de decidir.',
    source: 'Institut Català del Sòl (INCASÒL)',
    tags: ['#Immobiliari', '#Barcelona', '#Lloguer', '#RealEstate'],
    upvotes: 39,
    userVoted: false,
    comments: [],
  },
  {
    id: 'post-4',
    author: 'Xavier Soler i Font, CFA',
    role: 'Ex-Director de Riscos a Lombard Odier & Vocal del Comitè de Supervisió',
    credentials: 'CFA Charterholder · Supervisor de Risc de Cartera a MoneyTrees',
    verified: true,
    time: 'Fa 8 hores',
    category: 'Mercats & ETFs',
    title: 'Motius pels quals la concentració de les "7 Magnífiques" exigeix carteres indexades equiponderades',
    summary:
      'Tot i que l’S&P 500 continua marcant màxims històrics, el pes del sector tecnològic supera el 31% de l’índex. Des de MoneyTrees recomanem afegir fons indexats Equal Weight i mercats emergents per no dependre exclusivament del cicle de semiconductors dels Estats Units.',
    source: 'S&P Dow Jones Indices / MSCI Global Research',
    tags: ['#SP500', '#Indexats', '#Vanguard', '#Diversificació'],
    upvotes: 61,
    userVoted: false,
    comments: [],
  },
];

export const VerifiedForum: React.FC = () => {
  const { language } = useLanguage();
  const t = FORUM_CONTACT_TRANSLATIONS[language].forum;

  const [posts, setPosts] = useState<ForumPost[]>(INITIAL_POSTS);
  const [selectedCategory, setSelectedCategory] = useState<'Totes' | ForumCategoryKey>('Totes');
  const [openPostCommentsId, setOpenPostCommentsId] = useState<string | null>(null);
  const [newCommentText, setNewCommentText] = useState<{ [postId: string]: string }>({});
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [newPostForm, setNewPostForm] = useState({
    author: '',
    role: '',
    credentials: '',
    category: 'Macroeconomia' as ForumCategoryKey,
    title: '',
    summary: '',
    source: '',
    tags: '',
  });

  const categories: Array<'Totes' | ForumCategoryKey> = ['Totes', ...CATEGORY_KEYS];

  const filteredPosts = posts.filter((p) => {
    if (selectedCategory === 'Totes') return true;
    return p.category === selectedCategory;
  });

  const handleUpvote = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const nextVoted = !p.userVoted;
          return {
            ...p,
            userVoted: nextVoted,
            upvotes: nextVoted ? p.upvotes + 1 : p.upvotes - 1,
          };
        }
        return p;
      })
    );
  };

  const handleAddComment = (postId: string) => {
    const text = newCommentText[postId]?.trim();
    if (!text) return;

    const newComment: ForumComment = {
      id: `c-${Date.now()}`,
      author: t.youAuthor,
      role: t.registeredInvestorRole,
      verified: true,
      time: t.justNow,
      text,
      isUserComment: true,
    };

    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          return {
            ...p,
            comments: [...p.comments, newComment],
          };
        }
        return p;
      })
    );

    setNewCommentText({ ...newCommentText, [postId]: '' });
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostForm.title.trim() || !newPostForm.summary.trim() || !newPostForm.author.trim()) return;

    const tagsArray = newPostForm.tags
      .split(',')
      .map((tag) => (tag.trim().startsWith('#') ? tag.trim() : `#${tag.trim()}`))
      .filter((tag) => tag.length > 1);

    const createdPost: ForumPost = {
      id: `post-${Date.now()}`,
      author: newPostForm.author,
      role: newPostForm.role || t.defaultRole,
      credentials: newPostForm.credentials || t.defaultCredentials,
      verified: true,
      time: t.aMomentAgo,
      category: newPostForm.category,
      title: newPostForm.title,
      summary: newPostForm.summary,
      source: newPostForm.source || t.defaultSource,
      tags: tagsArray.length > 0 ? tagsArray : ['#Finances', '#MoneyTrees'],
      upvotes: 1,
      userVoted: true,
      comments: [],
    };

    setPosts([createdPost, ...posts]);
    setIsModalOpen(false);
    setNewPostForm({
      author: '',
      role: '',
      credentials: '',
      category: 'Macroeconomia',
      title: '',
      summary: '',
      source: '',
      tags: '',
    });

    void fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `[MoneyTrees Fòrum] ${createdPost.title}`,
        formulari: 'Publicació al Fòrum Verificat',
        autor: createdPost.author,
        carrec: createdPost.role,
        acreditacio: createdPost.credentials,
        categoria: createdPost.category,
        titular: createdPost.title,
        resum: createdPost.summary,
        font: createdPost.source,
        etiquetes: createdPost.tags.join(', '),
      }),
    }).catch(() => {});
  };

  return (
    <section
      id="forum"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-12 sm:py-20 lg:py-24 transition-colors dark:border-[#2E1065] dark:bg-[#0F0626]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-3xl">
            <div className="border-l-2 border-[#2E1065] pl-3 text-xs font-semibold tracking-wider text-[#2E1065] uppercase dark:border-[#2563EB] dark:text-[#93C5FD]">
              {t.eyebrow}
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl dark:text-white [text-wrap:balance]">
              {t.title}
            </h2>
            <p className="mt-3 text-base text-[#475569] dark:text-[#CBD5E1]">
              {t.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="rounded bg-[#7C3AED] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#6D28D9] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            {t.publishBtn}
          </button>
        </div>

        {/* Clean underline category filter */}
        <div className="mt-8 flex flex-wrap items-center gap-5 border-b border-[#E2E8F0] dark:border-[#2E1065]">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`border-b-2 pb-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'border-[#7C3AED] text-[#7C3AED] dark:border-[#60A5FA] dark:text-[#93C5FD]'
                  : 'border-transparent text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-white'
              }`}
            >
              {cat === 'Totes' ? t.allCategoryLabel : t.categoryLabels[cat]}
            </button>
          ))}
        </div>

        {/* Posts Feed */}
        <div className="mt-8 space-y-6">
          {filteredPosts.map((post) => {
            const isCommentsOpen = openPostCommentsId === post.id;
            const localizedPost = t.posts[post.id];
            const displayRole = localizedPost?.role ?? post.role;
            const displayCredentials = localizedPost?.credentials ?? post.credentials;
            const displayTime = localizedPost?.time ?? post.time;
            const displayTitle = localizedPost?.title ?? post.title;
            const displaySummary = localizedPost?.summary ?? post.summary;
            const displaySource = localizedPost?.source ?? post.source;
            const displayTags = localizedPost?.tags ?? post.tags;
            const displayCategory = t.categoryLabels[post.category] ?? post.category;

            return (
              <article
                key={post.id}
                className="overflow-hidden rounded-md border border-[#E2E8F0] bg-white p-4 sm:p-6 transition-colors dark:border-[#2E1065] dark:bg-[#1E0A45]"
              >
                {/* Author Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3 dark:border-[#2E1065]">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#0F172A] dark:text-white">
                        {post.author}
                      </span>
                      {post.verified && (
                        <span
                          title={t.verifiedTitle}
                          className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]"
                        >
                          {t.accreditedBadge}
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[#475569] dark:text-[#CBD5E1] mt-0.5">
                      {displayRole} · <span className="italic">{displayCredentials}</span>
                    </div>
                  </div>

                  <div className="text-[11px] text-[#475569] dark:text-[#93C5FD] font-medium">
                    {displayTime}
                  </div>
                </div>

                {/* Content */}
                <div className="mt-4">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="font-bold uppercase tracking-wider text-[#2E1065] dark:text-[#93C5FD]">
                      {displayCategory}
                    </span>
                    <span className="text-[#CBD5E1] dark:text-[#60A5FA]">·</span>
                    <span className="text-[#475569] dark:text-[#CBD5E1]/85">
                      {t.sourceLabel} {displaySource}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-bold text-[#0F172A] dark:text-white leading-snug">
                    {displayTitle}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#E2E8F0]/90">
                    {displaySummary}
                  </p>

                  {/* Tags */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {displayTags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-medium text-[#2563EB] dark:text-[#93C5FD]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer stats & interactions */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3.5 dark:border-[#2E1065]">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleUpvote(post.id)}
                      className={`flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        post.userVoted
                          ? 'border-[#7C3AED] bg-[#7C3AED] text-white font-bold hover:bg-[#6D28D9]'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#2E1065] dark:border-[#2E1065] dark:bg-[#0F0626] dark:text-[#F8FAFC]'
                      }`}
                    >
                      <ThumbsUp className="h-3.5 w-3.5" />
                      <span className="font-display tabular-nums">{post.upvotes}</span>
                      <span>{t.recommendationsLabel}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setOpenPostCommentsId(isCommentsOpen ? null : post.id)
                      }
                      className="flex items-center gap-1.5 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs text-[#0F172A] hover:border-[#2E1065] dark:border-[#2E1065] dark:bg-[#0F0626] dark:text-[#F8FAFC] dark:hover:border-[#2563EB] transition-colors cursor-pointer"
                    >
                      <MessageSquare className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#93C5FD]" />
                      <span className="font-display tabular-nums">{post.comments.length}</span>
                      <span>{t.expertCommentsLabel}</span>
                    </button>
                  </div>

                  <span className="text-[11px] text-[#475569] dark:text-[#CBD5E1]/75 hidden sm:inline-block">
                    {t.supervisedBy}
                  </span>
                </div>

                {/* Comments section */}
                {isCommentsOpen && (
                  <div className="mt-4 space-y-3 rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#2E1065] dark:bg-[#0F0626]">
                    <div className="text-xs font-bold text-[#0F172A] dark:text-white border-b border-[#E2E8F0] pb-2 dark:border-[#2E1065]">
                      {t.debateTitle} (<span className="font-display tabular-nums">{post.comments.length}</span>)
                    </div>

                    {post.comments.length === 0 ? (
                      <div className="py-2 text-xs text-[#475569] dark:text-[#CBD5E1]/80 italic">
                        {t.noComments}
                      </div>
                    ) : (
                      post.comments.map((c, cIdx) => {
                        const localizedComment = !c.isUserComment
                          ? localizedPost?.comments?.[cIdx]
                          : undefined;
                        const commentAuthor = c.isUserComment ? t.youAuthor : c.author;
                        const commentRole = c.isUserComment
                          ? t.registeredInvestorRole
                          : localizedComment?.role ?? c.role;
                        const commentTime = c.isUserComment
                          ? t.justNow
                          : localizedComment?.time ?? c.time;
                        const commentText = localizedComment?.text ?? c.text;

                        return (
                          <div key={c.id} className="rounded border border-[#E2E8F0] bg-white p-3 text-xs dark:border-[#2E1065] dark:bg-[#1E0A45]">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-bold text-[#2563EB] dark:text-[#93C5FD] flex items-center gap-1">
                                {commentAuthor} · <span className="font-normal text-[#475569] dark:text-[#CBD5E1]">{commentRole}</span>
                              </span>
                              <span className="text-[#475569] dark:text-[#93C5FD]">{commentTime}</span>
                            </div>
                            <p className="mt-1.5 text-[#475569] dark:text-[#F8FAFC] leading-relaxed">
                              {commentText}
                            </p>
                          </div>
                        );
                      })
                    )}

                    {/* Add comment input */}
                    <div className="mt-3 flex gap-2">
                      <input
                        type="text"
                        placeholder={t.commentPlaceholder}
                        value={newCommentText[post.id] || ''}
                        onChange={(e) =>
                          setNewCommentText({
                            ...newCommentText,
                            [post.id]: e.target.value,
                          })
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddComment(post.id);
                          }
                        }}
                        className="flex-1 rounded border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#0F172A] placeholder:text-[#475569]/70 focus:border-[#2E1065] focus:outline-hidden dark:border-[#2E1065] dark:bg-[#1E0A45] dark:text-white dark:focus:border-[#60A5FA]"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddComment(post.id)}
                        aria-label={t.sendCommentAria}
                        className="flex items-center justify-center rounded bg-[#7C3AED] px-3.5 text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
                      >
                        <Send className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Modal for Publishing New Post */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div
              className="fixed inset-0 bg-[#0F0626]/85"
              onClick={() => setIsModalOpen(false)}
            />
            <div className="relative w-full max-w-xl rounded-md border border-[#E2E8F0] bg-white p-6 shadow-2xl dark:border-[#2563EB]/30 dark:bg-[#1E0A45]">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3 dark:border-[#2E1065]">
                <div>
                  <span className="text-xs font-bold text-[#2563EB] uppercase dark:text-[#93C5FD]">
                    {t.modalEyebrow}
                  </span>
                  <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">
                    {t.modalTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label={t.closeModalAria}
                  className="rounded p-1 text-[#475569] hover:bg-[#F8FAFC] dark:text-[#CBD5E1] dark:hover:bg-[#2E1065] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleCreatePost} className="mt-4 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {t.fields.author}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.fields.authorPh}
                      value={newPostForm.author}
                      onChange={(e) =>
                        setNewPostForm({ ...newPostForm, author: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-[#E2E8F0] p-2 text-[#0F172A] focus:border-[#2E1065] focus:outline-hidden dark:border-[#2E1065] dark:bg-[#0F0626] dark:text-white dark:focus:border-[#60A5FA]"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {t.fields.role}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.fields.rolePh}
                      value={newPostForm.role}
                      onChange={(e) =>
                        setNewPostForm({ ...newPostForm, role: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-[#E2E8F0] p-2 text-[#0F172A] focus:border-[#2E1065] focus:outline-hidden dark:border-[#2E1065] dark:bg-[#0F0626] dark:text-white dark:focus:border-[#60A5FA]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {t.fields.credentials}
                    </label>
                    <input
                      type="text"
                      placeholder={t.fields.credentialsPh}
                      value={newPostForm.credentials}
                      onChange={(e) =>
                        setNewPostForm({ ...newPostForm, credentials: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-[#E2E8F0] p-2 text-[#0F172A] focus:border-[#2E1065] focus:outline-hidden dark:border-[#2E1065] dark:bg-[#0F0626] dark:text-white dark:focus:border-[#60A5FA]"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {t.fields.category}
                    </label>
                    <select
                      value={newPostForm.category}
                      onChange={(e) =>
                        setNewPostForm({
                          ...newPostForm,
                          category: e.target.value as ForumCategoryKey,
                        })
                      }
                      className="mt-1 w-full rounded border border-[#E2E8F0] p-2 text-[#0F172A] focus:border-[#2E1065] focus:outline-hidden dark:border-[#2E1065] dark:bg-[#0F0626] dark:text-white dark:focus:border-[#60A5FA]"
                    >
                      {CATEGORY_KEYS.map((cat) => (
                        <option key={cat} value={cat}>
                          {t.categoryLabels[cat]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {t.fields.title}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={t.fields.titlePh}
                    value={newPostForm.title}
                    onChange={(e) =>
                      setNewPostForm({ ...newPostForm, title: e.target.value })
                    }
                    className="mt-1 w-full rounded border border-[#E2E8F0] p-2 text-[#0F172A] focus:border-[#2E1065] focus:outline-hidden dark:border-[#2E1065] dark:bg-[#0F0626] dark:text-white dark:focus:border-[#60A5FA]"
                  />
                </div>

                <div>
                  <label className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {t.fields.summary}
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder={t.fields.summaryPh}
                    value={newPostForm.summary}
                    onChange={(e) =>
                      setNewPostForm({ ...newPostForm, summary: e.target.value })
                    }
                    className="mt-1 w-full rounded border border-[#E2E8F0] p-2 text-[#0F172A] focus:border-[#2E1065] focus:outline-hidden dark:border-[#2E1065] dark:bg-[#0F0626] dark:text-white dark:focus:border-[#60A5FA]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {t.fields.source}
                    </label>
                    <input
                      type="text"
                      placeholder={t.fields.sourcePh}
                      value={newPostForm.source}
                      onChange={(e) =>
                        setNewPostForm({ ...newPostForm, source: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-[#E2E8F0] p-2 text-[#0F172A] focus:border-[#2E1065] focus:outline-hidden dark:border-[#2E1065] dark:bg-[#0F0626] dark:text-white dark:focus:border-[#60A5FA]"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {t.fields.tags}
                    </label>
                    <input
                      type="text"
                      placeholder={t.fields.tagsPh}
                      value={newPostForm.tags}
                      onChange={(e) =>
                        setNewPostForm({ ...newPostForm, tags: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-[#E2E8F0] p-2 text-[#0F172A] focus:border-[#2E1065] focus:outline-hidden dark:border-[#2E1065] dark:bg-[#0F0626] dark:text-white dark:focus:border-[#60A5FA]"
                    />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex justify-end gap-2 dark:border-[#2E1065]">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="rounded border border-[#E2E8F0] px-4 py-2 text-[#0F172A] dark:border-[#2E1065] dark:text-[#F8FAFC] cursor-pointer"
                  >
                    {t.fields.cancel}
                  </button>
                  <button
                    type="submit"
                    className="rounded bg-[#7C3AED] px-5 py-2 font-bold text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
                  >
                    {t.fields.submit}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
