import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, Send, X } from 'lucide-react';
import { FORMSPREE_ENDPOINT } from '../config/appInfo.ts';

interface ForumComment {
  id: string;
  author: string;
  role: string;
  verified: boolean;
  time: string;
  text: string;
}

interface ForumPost {
  id: string;
  author: string;
  role: string;
  credentials: string;
  verified: boolean;
  time: string;
  category: 'Macroeconomia' | 'Monetari & BCE' | 'Fiscalitat & Regulació' | 'Immobiliari' | 'Mercats & ETFs';
  title: string;
  summary: string;
  source: string;
  tags: string[];
  upvotes: number;
  userVoted: boolean;
  comments: ForumComment[];
}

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
    credentials: 'CFA Charterholder · Supervisor de Risc de Cartera a Capitalia',
    verified: true,
    time: 'Fa 8 hores',
    category: 'Mercats & ETFs',
    title: 'Motius pels quals la concentració de les "7 Magnífiques" exigeix carteres indexades equiponderades',
    summary:
      'Tot i que l’S&P 500 continua marcant màxims històrics, el pes del sector tecnològic supera el 31% de l’índex. Des de Capitalia recomanem afegir fons indexats Equal Weight i mercats emergents per no dependre exclusivament del cicle de semiconductors dels Estats Units.',
    source: 'S&P Dow Jones Indices / MSCI Global Research',
    tags: ['#SP500', '#Indexats', '#Vanguard', '#Diversificació'],
    upvotes: 61,
    userVoted: false,
    comments: [],
  },
];

export const VerifiedForum: React.FC = () => {
  const [posts, setPosts] = useState<ForumPost[]>(INITIAL_POSTS);
  const [selectedCategory, setSelectedCategory] = useState<string>('Totes');
  const [openPostCommentsId, setOpenPostCommentsId] = useState<string | null>(null);
  const [newCommentText, setNewCommentText] = useState<{ [postId: string]: string }>({});
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [newPostForm, setNewPostForm] = useState({
    author: '',
    role: '',
    credentials: '',
    category: 'Macroeconomia' as ForumPost['category'],
    title: '',
    summary: '',
    source: '',
    tags: '',
  });

  const categories = ['Totes', 'Macroeconomia', 'Monetari & BCE', 'Fiscalitat & Regulació', 'Immobiliari', 'Mercats & ETFs'];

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
      author: 'Tu (Membre de Capitalia)',
      role: 'Inversor Registrat',
      verified: true,
      time: 'Ara mateix',
      text,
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
      .map((t) => (t.trim().startsWith('#') ? t.trim() : `#${t.trim()}`))
      .filter((t) => t.length > 1);

    const createdPost: ForumPost = {
      id: `post-${Date.now()}`,
      author: newPostForm.author,
      role: newPostForm.role || 'Assessor Financer Col·legiat',
      credentials: newPostForm.credentials || 'Acreditació Professional Verificada',
      verified: true,
      time: 'Fa un instant',
      category: newPostForm.category,
      title: newPostForm.title,
      summary: newPostForm.summary,
      source: newPostForm.source || 'Auditoria Pròpia / Fonts Institucionals',
      tags: tagsArray.length > 0 ? tagsArray : ['#Finances', '#Capitalia'],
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
        _subject: `[Capitalia Fòrum] ${createdPost.title}`,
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
    <section id="forum" className="border-b border-[#A682FF]/20 bg-white py-12 sm:py-20 lg:py-24 transition-colors dark:border-[#A682FF]/20 dark:bg-[#181526]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-3xl">
            <div className="border-l-2 border-[#A682FF] pl-3 text-xs font-semibold tracking-wider text-[#5E38C8] uppercase dark:text-[#A682FF]">
              Blog Editorial · Comunitat d’Analistes
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#231F33] sm:text-3xl lg:text-4xl dark:text-white [text-wrap:balance]">
              Blog i Fòrum d’Actualitat Financera Verificada
            </h2>
            <p className="mt-3 text-base text-[#554E6E] dark:text-[#CFC9DE]">
              Articles d’anàlisi, notícies d’última hora i alertes monetàries publicades exclusivament
              per economistes, assessors i gestors d’inversió amb acreditació oficial verificada.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="rounded bg-[#A682FF] px-5 py-2.5 text-xs font-bold text-[#181526] hover:bg-[#936BFF] whitespace-nowrap shrink-0 transition-colors cursor-pointer dark:bg-[#E08D79] dark:text-[#1F1A2E] dark:hover:bg-[#d57c67]"
          >
            Publicar Anàlisi Verificada
          </button>
        </div>

        {/* Clean underline category filter */}
        <div className="mt-8 flex flex-wrap items-center gap-5 border-b border-[#A682FF]/20 dark:border-[#A682FF]/20">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`border-b-2 pb-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'border-[#A682FF] text-[#5E38C8] dark:text-[#A682FF]'
                  : 'border-transparent text-[#645E7B] hover:text-[#231F33] dark:text-[#CFC9DE]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Posts Feed */}
        <div className="mt-8 space-y-6">
          {filteredPosts.map((post) => {
            const isCommentsOpen = openPostCommentsId === post.id;
            return (
              <article
                key={post.id}
                className="overflow-hidden rounded-md border border-[#A682FF]/20 bg-[#F8F7FA] p-4 sm:p-6 transition-colors dark:border-[#A682FF]/20 dark:bg-[#221E33]"
              >
                {/* Author Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A682FF]/15 pb-3 dark:border-[#A682FF]/15">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#231F33] dark:text-white">
                        {post.author}
                      </span>
                      {post.verified && (
                        <span
                          title="Acreditació Professional Verificada (CFA / EFA / CNMV)"
                          className="text-[10px] font-bold uppercase tracking-wider text-[#B86350] dark:text-[#E08D79]"
                        >
                          · Acreditat
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[#554E6E] dark:text-[#CFC9DE] mt-0.5">
                      {post.role} · <span className="italic">{post.credentials}</span>
                    </div>
                  </div>

                  <div className="text-[11px] text-[#645E7B] dark:text-[#A682FF] font-mono">
                    {post.time}
                  </div>
                </div>

                {/* Content */}
                <div className="mt-4">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="font-bold uppercase tracking-wider text-[#5E38C8] dark:text-[#A682FF]">
                      {post.category}
                    </span>
                    <span className="text-[#A682FF]">·</span>
                    <span className="text-[#645E7B] dark:text-[#CFC9DE]/80">
                      Font: {post.source}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-bold text-[#231F33] dark:text-white leading-snug">
                    {post.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#554E6E] dark:text-[#EAE6F3]/85">
                    {post.summary}
                  </p>

                  {/* Tags */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {post.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-mono text-[#5E38C8] dark:text-[#A682FF]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer stats & interactions */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#A682FF]/15 pt-3.5 dark:border-[#A682FF]/15">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleUpvote(post.id)}
                      className={`flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        post.userVoted
                          ? 'border-[#E08D79] bg-[#E08D79] text-[#1F1A2E] font-bold'
                          : 'border-[#A682FF]/30 bg-white text-[#231F33] hover:border-[#A682FF] dark:border-[#A682FF]/25 dark:bg-[#181526] dark:text-[#EAE6F3]'
                      }`}
                    >
                      <ThumbsUp className="h-3.5 w-3.5" />
                      <span>{post.upvotes} Recomanacions</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setOpenPostCommentsId(isCommentsOpen ? null : post.id)
                      }
                      className="flex items-center gap-1.5 rounded border border-[#A682FF]/30 bg-white px-3 py-1.5 text-xs text-[#231F33] hover:border-[#A682FF] dark:border-[#A682FF]/25 dark:bg-[#181526] dark:text-[#EAE6F3] transition-colors cursor-pointer"
                    >
                      <MessageSquare className="h-3.5 w-3.5 text-[#5E38C8] dark:text-[#A682FF]" />
                      <span>{post.comments.length} Comentaris d'Experts</span>
                    </button>
                  </div>

                  <span className="text-[11px] text-[#645E7B] dark:text-[#CFC9DE]/60 hidden sm:inline-block">
                    Supervisat per comitè editorial
                  </span>
                </div>

                {/* Comments section */}
                {isCommentsOpen && (
                  <div className="mt-4 space-y-3 rounded border border-[#A682FF]/20 bg-white p-4 dark:border-[#A682FF]/20 dark:bg-[#181526]">
                    <div className="text-xs font-bold text-[#231F33] dark:text-white border-b border-[#A682FF]/15 pb-2 dark:border-[#A682FF]/15">
                      Debat entre Membres Verificats ({post.comments.length})
                    </div>

                    {post.comments.length === 0 ? (
                      <div className="py-2 text-xs text-[#645E7B] dark:text-[#CFC9DE]/70 italic">
                        Encara no hi ha comentaris en aquest fil. Sigues el primer a aportar la teva anàlisi.
                      </div>
                    ) : (
                      post.comments.map((c) => (
                        <div key={c.id} className="rounded bg-[#F8F7FA] p-3 text-xs dark:bg-[#221E33]">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-bold text-[#5E38C8] dark:text-[#A682FF] flex items-center gap-1">
                              {c.author} · <span className="font-normal text-[#645E7B] dark:text-[#CFC9DE]">{c.role}</span>
                            </span>
                            <span className="text-[#645E7B] dark:text-[#A682FF] font-mono">{c.time}</span>
                          </div>
                          <p className="mt-1.5 text-[#554E6E] dark:text-[#EAE6F3] leading-relaxed">
                            {c.text}
                          </p>
                        </div>
                      ))
                    )}

                    {/* Add comment input */}
                    <div className="mt-3 flex gap-2">
                      <input
                        type="text"
                        placeholder="Afegeix la teva aportació tècnica o pregunta a l’autor..."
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
                        className="flex-1 rounded border border-[#A682FF]/35 bg-white px-3 py-2 text-xs text-[#231F33] placeholder:text-[#645E7B]/60 focus:border-[#A682FF] focus:outline-hidden dark:border-[#A682FF]/30 dark:bg-[#221E33] dark:text-white"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddComment(post.id)}
                        aria-label="Enviar comentari"
                        className="flex items-center justify-center rounded bg-[#A682FF] px-3.5 text-[#181526] hover:bg-[#936BFF] dark:bg-[#E08D79] dark:text-[#1F1A2E] transition-colors cursor-pointer"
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
              className="fixed inset-0 bg-[#171423]/75"
              onClick={() => setIsModalOpen(false)}
            />
            <div className="relative w-full max-w-xl rounded-md border border-[#A682FF]/35 bg-white p-6 shadow-2xl dark:bg-[#221E33]">
              <div className="flex items-center justify-between border-b border-[#A682FF]/20 pb-3 dark:border-[#A682FF]/20">
                <div>
                  <span className="text-xs font-bold text-[#5E38C8] uppercase dark:text-[#A682FF]">
                    Comunitat de Professionals
                  </span>
                  <h3 className="text-lg font-bold text-[#231F33] dark:text-white">
                    Publicar Anàlisi o Notícia Financera
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Tancar modal"
                  className="rounded p-1 text-[#645E7B] hover:bg-[#F8F7FA] dark:text-[#CFC9DE] dark:hover:bg-[#2D2842]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleCreatePost} className="mt-4 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-[#231F33] dark:text-[#EAE6F3]">
                      Nom i Cognoms *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex. Carles Rovira, EFA"
                      value={newPostForm.author}
                      onChange={(e) =>
                        setNewPostForm({ ...newPostForm, author: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-[#A682FF]/35 p-2 text-[#231F33] focus:border-[#A682FF] focus:outline-hidden dark:border-[#A682FF]/30 dark:bg-[#181526] dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-[#231F33] dark:text-[#EAE6F3]">
                      Càrrec o Especialitat *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex. Gestor de Renda Fixa"
                      value={newPostForm.role}
                      onChange={(e) =>
                        setNewPostForm({ ...newPostForm, role: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-[#A682FF]/35 p-2 text-[#231F33] focus:border-[#A682FF] focus:outline-hidden dark:border-[#A682FF]/30 dark:bg-[#181526] dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-[#231F33] dark:text-[#EAE6F3]">
                      Acreditació Oficial (CFA, EFA, etc.)
                    </label>
                    <input
                      type="text"
                      placeholder="Ex. Membre EFPA nº 19.821"
                      value={newPostForm.credentials}
                      onChange={(e) =>
                        setNewPostForm({ ...newPostForm, credentials: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-[#A682FF]/35 p-2 text-[#231F33] focus:border-[#A682FF] focus:outline-hidden dark:border-[#A682FF]/30 dark:bg-[#181526] dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-[#231F33] dark:text-[#EAE6F3]">
                      Categoria Temàtica
                    </label>
                    <select
                      value={newPostForm.category}
                      onChange={(e) =>
                        setNewPostForm({
                          ...newPostForm,
                          category: e.target.value as ForumPost['category'],
                        })
                      }
                      className="mt-1 w-full rounded border border-[#A682FF]/35 p-2 text-[#231F33] focus:border-[#A682FF] focus:outline-hidden dark:border-[#A682FF]/30 dark:bg-[#181526] dark:text-white"
                    >
                      <option value="Macroeconomia">Macroeconomia</option>
                      <option value="Monetari & BCE">Monetari & BCE</option>
                      <option value="Fiscalitat & Regulació">Fiscalitat & Regulació</option>
                      <option value="Immobiliari">Immobiliari</option>
                      <option value="Mercats & ETFs">Mercats & ETFs</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-[#231F33] dark:text-[#EAE6F3]">
                    Titular de la Notícia Financera *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex. El Tresor adjudica lletres a 12 mesos amb màxim interès de l'any..."
                    value={newPostForm.title}
                    onChange={(e) =>
                      setNewPostForm({ ...newPostForm, title: e.target.value })
                    }
                    className="mt-1 w-full rounded border border-[#A682FF]/35 p-2 text-[#231F33] focus:border-[#A682FF] focus:outline-hidden dark:border-[#A682FF]/30 dark:bg-[#181526] dark:text-white"
                  />
                </div>

                <div>
                  <label className="font-semibold text-[#231F33] dark:text-[#EAE6F3]">
                    Anàlisi i Resum Tècnic *
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Exposa breument l'impacte d'aquesta notícia sobre el patrimoni i les carteres d'inversió..."
                    value={newPostForm.summary}
                    onChange={(e) =>
                      setNewPostForm({ ...newPostForm, summary: e.target.value })
                    }
                    className="mt-1 w-full rounded border border-[#A682FF]/35 p-2 text-[#231F33] focus:border-[#A682FF] focus:outline-hidden dark:border-[#A682FF]/30 dark:bg-[#181526] dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-[#231F33] dark:text-[#EAE6F3]">
                      Font de les Dades
                    </label>
                    <input
                      type="text"
                      placeholder="Ex. Banc d'Espanya / CNMV"
                      value={newPostForm.source}
                      onChange={(e) =>
                        setNewPostForm({ ...newPostForm, source: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-[#A682FF]/35 p-2 text-[#231F33] focus:border-[#A682FF] focus:outline-hidden dark:border-[#A682FF]/30 dark:bg-[#181526] dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-[#231F33] dark:text-[#EAE6F3]">
                      Etiquetes (separades per comes)
                    </label>
                    <input
                      type="text"
                      placeholder="#BCE, #Deute, #Tresor"
                      value={newPostForm.tags}
                      onChange={(e) =>
                        setNewPostForm({ ...newPostForm, tags: e.target.value })
                      }
                      className="mt-1 w-full rounded border border-[#A682FF]/35 p-2 text-[#231F33] focus:border-[#A682FF] focus:outline-hidden dark:border-[#A682FF]/30 dark:bg-[#181526] dark:text-white"
                    />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#A682FF]/20 flex justify-end gap-2 dark:border-[#A682FF]/20">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="rounded border border-[#A682FF]/35 px-4 py-2 text-[#231F33] dark:border-[#A682FF]/30 dark:text-[#EAE6F3] cursor-pointer"
                  >
                    Cancel·lar
                  </button>
                  <button
                    type="submit"
                    className="rounded bg-[#A682FF] px-5 py-2 font-bold text-[#181526] hover:bg-[#936BFF] transition-colors cursor-pointer"
                  >
                    Publicar Anàlisi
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
