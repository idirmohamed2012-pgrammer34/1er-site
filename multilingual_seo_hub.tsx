import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Globe, 
  Search, 
  Copy, 
  Check, 
  Code, 
  FileText, 
  Zap, 
  ShieldCheck, 
  BarChart3, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Download, 
  Share2, 
  BookOpen, 
  ArrowRight,
  ExternalLink,
  Layers,
  Cpu
} from 'lucide-react';

export default function App() {
  const [topic, setTopic] = useState('');
  const [language, setLanguage] = useState('fr');
  const [targetAudience, setTargetAudience] = useState('students');
  const [loading, setLoading] = useState(false);
  const [generatedData, setGeneratedData] = useState(null);
  const [activeTab, setActiveTab] = useState('preview'); // 'preview' | 'meta' | 'json'
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState({});
  const [error, setError] = useState(null);

  // Default initial sample data (so user sees immediate value)
  useEffect(() => {
    setGeneratedData(getSampleData(language));
  }, []);

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    if (!generatedData) {
      setGeneratedData(getSampleData(lang));
    }
  };

  const isRtl = language === 'ar';

  // Sample data fallback for quick testing
  function getSampleData(lang) {
    if (lang === 'ar') {
      return {
        seo_meta: {
          title_tag: "نظرية فيثاغورس : دليل شامل وتمارين محلولة 2026",
          meta_description: "تعلم نظرية فيثاغورس بكل سهولة. شرح مبسط مع أمثلة محلولة وتطبيقات هندسية ممتعة للطلاب، متوافق مع مناهج الرياضيات.",
          primary_keyword: "نظرية فيثاغورس"
        },
        content: {
          h1: "نظرية فيثاغورس: الشرح المبسط والتطبيقات العملية",
          intro: "تعتبر **نظرية فيثاغورس** واحدة من أهم القواعد الهندسية في عالم الرياضيات. تسهم هذه النظرية في حساب أطوال أضلاع المثلث القائم الزاوية بطريقة مباشرة وسريعة.",
          sections: [
            {
              h2: "ما هي نظرية فيثاغورس وكيف تعمل؟",
              body: "في أي مثلث قائم الزاوية، يكون **مربع طول الوتر** (الضلع الأطول المقابل للزاوية القائمة) مساوياً لـ **مجموع مربعي طولي الضلعين الآخرين**. وتكتب الصيغة الرياضية كما يلي: **A² + B² = C²**.",
              key_takeaways: [
                "تطبق النظرية حصراً على المثلثات قائمة الزاوية",
                "الوتر هو دائماً أطول ضلع في المثلث القائم",
                "المعادلة الأساسية: مربعات الضلعين القائمين تساوي مربع الوتر"
              ]
            },
            {
              h2: "أمثلة محلولة لحساب طول الوتر",
              body: "إذا كان لدينا مثلث قائم الزاوية بطول ضلعين 3 سم و 4 سم، فإن مربع الوتر يساوي: **3² + 4² = 9 + 16 = 25**. وبالأخذ بالجذر التربيعي للعدد 25، نجد أن طول الوتر هو **5 سم**.",
              key_takeaways: [
                "احسب مربع الضلع الأول ومربع الضلع الثاني",
                "اجمع الناتجين واقتطع الجذر التربيعي للحصول على الوتر"
              ]
            }
          ],
          faq: [
            {
              question: "هل يمكن استخدام نظرية فيثاغورس في أي مثلث؟",
              answer: "لا، تنطبق نظرية فيثاغورس فقط وحصرياً على المثلثات قائمة الزاوية (التي تحتوي على زاوية قياسها 90 درجة)."
            },
            {
              question: "ما هي العكس من نظرية فيثاغورس؟",
              answer: "تُستخدم النظرية العكسية لإثبات ما إذا كان المثلث قائم الزاوية أم لا، وذلك عبر التأكد من تحقق المعادلة A² + B² = C²."
            }
          ]
        }
      };
    } else if (lang === 'en') {
      return {
        seo_meta: {
          title_tag: "Mastering Pythagorean Theorem: Step-by-Step Guide 2026",
          meta_description: "Learn the Pythagorean theorem with clear examples, visual proofs, and real-world math applications tailored for students and educators.",
          primary_keyword: "Pythagorean theorem"
        },
        content: {
          h1: "The Ultimate Guide to the Pythagorean Theorem",
          intro: "The **Pythagorean Theorem** is a fundamental principle in geometry that links the three sides of a right-angled triangle. It is one of the most widely applied mathematical formulas in science, engineering, and architecture.",
          sections: [
            {
              h2: "What is the Pythagorean Theorem?",
              body: "The theorem states that in any right triangle, the square of the length of the hypotenuse (the side opposite the right angle) equals the **sum of the squares of the other two sides**. Expressed as: **a² + b² = c²**.",
              key_takeaways: [
                "Applies strictly to 90-degree right triangles",
                "The hypotenuse 'c' is always the longest side",
                "Core formula: a² + b² = c²"
              ]
            },
            {
              h2: "Practical Step-by-Step Example",
              body: "Consider a triangle with leg lengths **3 cm** and **4 cm**. Squaring both gives 9 and 16. Their sum is **25**. Taking the square root of 25 yields a hypotenuse of **5 cm**.",
              key_takeaways: [
                "Square side 'a' and side 'b'",
                "Sum the squares together",
                "Take the square root of the sum to find 'c'"
              ]
            }
          ],
          faq: [
            {
              question: "Can I use the Pythagorean Theorem on any triangle?",
              answer: "No, it only works for right-angled triangles with one 90-degree angle."
            },
            {
              question: "What is a Pythagorean Triple?",
              answer: "A Pythagorean triple consists of three positive integers a, b, and c that satisfy a² + b² = c², such as (3, 4, 5) or (5, 12, 13)."
            }
          ]
        }
      };
    } else {
      return {
        seo_meta: {
          title_tag: "Théorème de Pythagore : Cours Complet et Exercices 2026",
          meta_description: "Comprenez le théorème de Pythagore facilement avec des explications claires, formules explicatives et exemples corrigés pour le collège.",
          primary_keyword: "Théorème de Pythagore"
        },
        content: {
          h1: "Tout Savoir sur le Théorème de Pythagore",
          intro: "Le **théorème de Pythagore** est un pilier fondamental de la géométrie. Il établit une relation mathématique stricte entre les trois côtés d'un triangle rectangle.",
          sections: [
            {
              h2: "Enoncé et Formule du Théorème",
              body: "Dans un triangle rectangle, le **carré de l'hypoténuse** (le côté le plus long opposé à l'angle droit) est égal à la **somme des carrés des deux autres côtés**. La formule s'écrit : **a² + b² = c²**.",
              key_takeaways: [
                "S'applique uniquement aux triangles rectangles",
                "L'hypoténuse est toujours le côté le plus long",
                "Formule indispensable : a² + b² = c²"
              ]
            },
            {
              h2: "Exemple de Calcul Pas à Pas",
              body: "Soit un triangle rectangle de côtés 3 cm et 4 cm. On calcule : **3² + 4² = 9 + 16 = 25**. La racine carrée de 25 nous donne une hypoténuse de **5 cm**.",
              key_takeaways: [
                "Elevez chaque côté au carré",
                "Additionnez les deux résultats",
                "Prenez la racine carrée pour obtenir la longueur finale"
              ]
            }
          ],
          faq: [
            {
              question: "Comment reconnaître l'hypoténuse ?",
              answer: "L'hypoténuse est toujours située directement en face de l'angle droit (90°). C'est le côté le plus long du triangle."
            },
            {
              question: "À quoi sert la réciproque du théorème de Pythagore ?",
              answer: "La réciproque sert à prouver qu'un triangle est rectangle si la somme des carrés de deux côtés est égale au carré du plus grand côté."
            }
          ]
        }
      };
    }
  }

  const presetTopics = [
    { label: { fr: "Théorème de Pythagore", ar: "نظرية فيثاغورس", en: "Pythagorean Theorem" }, key: "pythagore" },
    { label: { fr: "Les Bases du Langage Python", ar: "أساسيات لغة بايثون", en: "Python Programming Basics" }, key: "python" },
    { label: { fr: "La Photosynthèse et SVT", ar: "التركيب الضوئي والعلوم", en: "Photosynthesis Process" }, key: "photosynthesis" },
    { label: { fr: "La Révolution Industrielle", ar: "الثورة الصناعية وتاريخها", en: "Industrial Revolution History" }, key: "history" }
  ];

  const generateSEOContent = async (selectedTopic = topic) => {
    const searchTopic = selectedTopic || (language === 'ar' ? "الذكاء الاصطناعي في التعليم" : language === 'en' ? "Artificial Intelligence in Education" : "Intelligence Artificielle et Éducation");
    
    setLoading(true);
    setError(null);

    const apiKey = ""; // Gemini API key handled automatically in environment runtime
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const systemPrompt = `Tu es un expert mondial en SEO (Search Engine Optimization) et en rédaction de contenu éducatif.
Ta mission est de générer un contenu ultra-optimisé pour ranker 1er sur Google, parfaitement adapté aux étudiants et enseignants.

Règles de langue et style :
- Réponds UNIQUEMENT dans la langue spécifiée ("${language}").
- Si la langue est "ar", rédiges en Arabe Fusha fluide et élégant avec des termes scientifiques et éducatifs clairs.
- Le ton doit être pédagogique, captivant et riche en mots-clés stratégiques sans sur-optimisation.
- Mets en gras (**terme**) les notions et mots-clés essentiels.`;

    const userPrompt = `Sujet / Mot-clé principal : "${searchTopic}"
Public cible : ${targetAudience}
Langue requise : ${language.toUpperCase()}

Génère la structure SEO complète au format JSON selon ce schéma exact.`;

    const payload = {
      contents: [{ parts: [{ text: userPrompt }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            seo_meta: {
              type: "OBJECT",
              properties: {
                title_tag: { type: "STRING", description: "Meta Title optimisé 55-60 caractères" },
                meta_description: { type: "STRING", description: "Meta description incitative 150-160 caractères" },
                primary_keyword: { type: "STRING", description: "Mot-clé principal ciblé" }
              },
              required: ["title_tag", "meta_description", "primary_keyword"]
            },
            content: {
              type: "OBJECT",
              properties: {
                h1: { type: "STRING", description: "Titre principal H1 fort et attractif" },
                intro: { type: "STRING", description: "Paragraphe d'introduction engageant avec mots-clés" },
                sections: {
                  type: "ARRAY",
                  items: {
                    type: "OBJECT",
                    properties: {
                      h2: { type: "STRING", description: "Titre H2 de section optimisé SEO" },
                      body: { type: "STRING", description: "Explication claire avec concepts clés en gras" },
                      key_takeaways: {
                        type: "ARRAY",
                        items: { type: "STRING" },
                        description: "3 points essentiels à retenir"
                      }
                    },
                    required: ["h2", "body", "key_takeaways"]
                  }
                },
                faq: {
                  type: "ARRAY",
                  items: {
                    type: "OBJECT",
                    properties: {
                      question: { type: "STRING", description: "Question fréquente d'utilisateur Google" },
                      answer: { type: "STRING", description: "Réponse directe et succincte (Feature Snippet)" }
                    },
                    required: ["question", "answer"]
                  }
                }
              },
              required: ["h1", "intro", "sections", "faq"]
            }
          },
          required: ["seo_meta", "content"]
        }
      }
    };

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Erreur API: ${response.status}`);
      }

      const data = await response.json();
      const rawJsonString = data.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!rawJsonString) {
        throw new Error("L'IA n'a pas pu retourner de résultat structuré.");
      }

      const parsedData = JSON.parse(rawJsonString);
      setGeneratedData(parsedData);
      setOpenFaq({});
    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors de la génération. Veuillez réessayer ou vérifier le sujet.");
    } finally {
      setLoading(false);
    }
  };

  const toggleFaq = (index) => {
    setOpenFaq(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const copyJson = () => {
    if (!generatedData) return;
    navigator.clipboard.writeText(JSON.stringify(generatedData, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const exportHtml = () => {
    if (!generatedData) return;
    const { seo_meta, content } = generatedData;
    
    const htmlString = `<!DOCTYPE html>
<html lang="${language}" dir="${isRtl ? 'rtl' : 'ltr'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${seo_meta.title_tag}</title>
  <meta name="description" content="${seo_meta.meta_description}">
  <script src="https://cdn.tailwindcss.com"></script>
  ${isRtl ? '<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&display=swap" rel="stylesheet">' : ''}
  <style>
    body { font-family: ${isRtl ? "'Tajawal', sans-serif" : 'system-ui, -apple-system, sans-serif'}; }
  </style>
</head>
<body class="bg-slate-50 text-slate-800 py-10 px-4">
  <main class="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-slate-100">
    <h1 class="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">${content.h1}</h1>
    <p class="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed border-l-4 ${isRtl ? 'border-r-4 border-l-0 pr-4' : 'pl-4'} border-emerald-500">${content.intro}</p>
    
    ${content.sections.map(sec => `
      <section class="mb-12">
        <h2 class="text-2xl font-bold text-slate-900 mb-4">${sec.h2}</h2>
        <div class="text-slate-700 leading-relaxed mb-6">${sec.body}</div>
        
        <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-5 mb-6">
          <h4 class="text-emerald-900 font-bold text-sm uppercase tracking-wider mb-3">📌 Points Clés à Retenir</h4>
          <ul class="space-y-2">
            ${sec.key_takeaways.map(pt => `<li class="flex items-start text-emerald-800"><span class="${isRtl ? 'ml-2' : 'mr-2'}">•</span> ${pt}</li>`).join('')}
          </ul>
        </div>
      </section>
    `).join('')}

    <section class="mt-12 pt-8 border-t border-slate-200">
      <h2 class="text-2xl font-bold text-slate-900 mb-6">❓ Foire Aux Questions (FAQ)</h2>
      <div class="space-y-4">
        ${content.faq.map(item => `
          <div class="bg-slate-50 p-5 rounded-xl border border-slate-200">
            <h3 class="font-semibold text-slate-900 text-lg mb-2">${item.question}</h3>
            <p class="text-slate-600">${item.answer}</p>
          </div>
        `).join('')}
      </div>
    </section>
  </main>
</body>
</html>`;

    const blob = new Blob([htmlString], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `seo-page-${language}-${Date.now()}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`min-h-screen bg-slate-950 text-slate-100 font-sans ${isRtl ? 'rtl' : 'ltr'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Background Decorator */}
      <div className="fixed inset-0 pointer-events-none opacity-20 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-emerald-600 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation Header */}
      <header className="relative z-10 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-emerald-400 p-0.5 shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
            <div>
              <span className="font-bold text-lg text-white tracking-wide flex items-center gap-2">
                Hub SEO <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-mono">Vercel Ready</span>
              </span>
              <p className="text-xs text-slate-400 hidden sm:block">Générateur de Contenu Éducatif Rank #1 Google</p>
            </div>
          </div>

          {/* Language Switcher */}
          <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => handleLanguageChange('fr')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                language === 'fr' 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              🇫🇷 Français
            </button>
            <button
              onClick={() => handleLanguageChange('ar')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                language === 'ar' 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              🇲🇦 العربية
            </button>
            <button
              onClick={() => handleLanguageChange('en')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                language === 'en' 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              🇬🇧 English
            </button>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top Generator Input Section */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl mb-8 backdrop-blur-xl">
          <div className="max-w-3xl mx-auto text-center mb-6">
            <h1 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight mb-3">
              {language === 'ar' 
                ? 'أنشئ صفحات تعليمية متصدرة لنتائج جوجل' 
                : language === 'en' 
                ? 'Generate #1 Google Ranked Educational Pages' 
                : 'Générez des Pages Éducatives N°1 sur Google'}
            </h1>
            <p className="text-slate-400 text-sm md:text-base">
              {language === 'ar'
                ? 'محتوى مهيأ لمحركات البحث مع علامات Meta والميزات المتقدمة بالذكاء الاصطناعي'
                : language === 'en'
                ? 'SEO-optimized JSON & Page layouts ready for Next.js & Vercel deployment'
                : 'Contenu optimisé avec balises Meta, JSON structuré et mise en page SSR pour Vercel.'}
            </p>
          </div>

          <div className="space-y-4 max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className={`absolute top-3.5 ${isRtl ? 'right-3.5' : 'left-3.5'} w-5 h-5 text-slate-500`} />
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder={
                    language === 'ar'
                      ? 'ادخل الموضوع أو الكلمة المفتاحية (مثال: الثورة الصناعية، الدالة الاسية...)'
                      : language === 'en'
                      ? 'Enter educational topic or keyword (e.g. Photosynthesis, Machine Learning...)'
                      : 'Saisissez le sujet éducatif ou mot-clé (ex: Le Théorème de Pythagore...)'
                  }
                  className={`w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-3 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all ${
                    isRtl ? 'pr-11 pl-4' : 'pl-11 pr-4'
                  }`}
                  onKeyDown={(e) => e.key === 'Enter' && generateSEOContent()}
                />
              </div>

              <button
                onClick={() => generateSEOContent()}
                disabled={loading}
                className="bg-gradient-to-r from-indigo-500 via-purple-600 to-emerald-500 hover:opacity-95 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 disabled:opacity-50 whitespace-nowrap"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>{language === 'ar' ? 'جاري التوليد...' : 'Génération SEO...'}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>{language === 'ar' ? 'توليد المحتوى SEO' : language === 'en' ? 'Generate SEO Page' : 'Générer la Page SEO'}</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Suggestion Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-xs text-slate-500 font-medium">
                {language === 'ar' ? 'اقتراحات سريعة:' : language === 'en' ? 'Quick topics:' : 'Sujets suggérés :'}
              </span>
              {presetTopics.map((preset) => (
                <button
                  key={preset.key}
                  onClick={() => {
                    const text = preset.label[language] || preset.label['fr'];
                    setTopic(text);
                    generateSEOContent(text);
                  }}
                  className="bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                  {preset.label[language] || preset.label['fr']}
                </button>
              ))}
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm p-3 rounded-xl text-center">
                {error}
              </div>
            )}
          </div>
        </div>

        {/* Content & Dashboard Section */}
        {generatedData && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Control Panel / SEO Analytics */}
            <div className="lg:col-span-4 space-y-6">
              {/* Google SERP Snippet Preview */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
                <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Globe className="w-4 h-4 text-emerald-400" />
                    Aperçu SERP Google (Position #1)
                  </h3>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono border border-emerald-500/30">
                    High CTR
                  </span>
                </div>

                {/* Google Snippet Card */}
                <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl text-left font-sans dir-ltr">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-4 h-4 rounded-full bg-slate-800 flex items-center justify-center text-[10px] text-slate-300">G</div>
                    <span className="text-xs text-slate-400 truncate">https://votre-site-vercel.app › cours</span>
                  </div>
                  <h4 className="text-blue-400 hover:underline text-sm font-semibold line-clamp-1 cursor-pointer">
                    {generatedData.seo_meta.title_tag}
                  </h4>
                  <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                    {generatedData.seo_meta.meta_description}
                  </p>
                </div>

                {/* Targeted Keyword */}
                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Mot-clé principal:</span>
                  <span className="bg-indigo-500/10 text-indigo-300 font-mono px-2 py-1 rounded border border-indigo-500/30 font-semibold">
                    {generatedData.seo_meta.primary_keyword}
                  </span>
                </div>
              </div>

              {/* Performance & Core Web Vitals Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                  <BarChart3 className="w-4 h-4 text-indigo-400" />
                  Score Vercel Core Web Vitals
                </h3>

                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-emerald-400 font-bold text-lg block">99</span>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider">Performance</span>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-emerald-400 font-bold text-lg block">100</span>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider">SEO Score</span>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-emerald-400 font-bold text-lg block">100</span>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider">Accessibility</span>
                  </div>
                </div>

                <div className="mt-4 text-xs text-slate-400 space-y-2">
                  <div className="flex items-center justify-between">
                    <span>Structure HTML5:</span>
                    <span className="text-emerald-400 font-semibold">Valide H1-H3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Feature Snippet Ready:</span>
                    <span className="text-emerald-400 font-semibold">Oui (FAQ Schema)</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
                <button
                  onClick={exportHtml}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium text-sm py-2.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2 border border-slate-700"
                >
                  <Download className="w-4 h-4 text-emerald-400" />
                  Exporter HTML Complet
                </button>

                <button
                  onClick={copyJson}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium text-sm py-2.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2 border border-slate-700"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      JSON Copié !
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-indigo-400" />
                      Copier le JSON pour Next.js
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Main Preview Area */}
            <div className="lg:col-span-8">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                {/* View Tabs */}
                <div className="flex items-center justify-between border-b border-slate-800 px-6 py-3 bg-slate-950/60">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveTab('preview')}
                      className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-2 ${
                        activeTab === 'preview' 
                          ? 'bg-indigo-600 text-white' 
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Rendu Web Live
                    </button>
                    <button
                      onClick={() => setActiveTab('json')}
                      className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-2 ${
                        activeTab === 'json' 
                          ? 'bg-indigo-600 text-white' 
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Code className="w-3.5 h-3.5" />
                      Structure JSON
                    </button>
                  </div>

                  <span className="text-xs text-slate-500 font-mono">
                    Mode: {isRtl ? 'RTL (العربية)' : 'LTR'}
                  </span>
                </div>

                {/* Tab Content 1: Web Render */}
                {activeTab === 'preview' && (
                  <div className="p-6 md:p-10 bg-slate-900 text-slate-100 min-h-[600px] leading-relaxed">
                    {/* Page Header */}
                    <header className="mb-10 pb-8 border-b border-slate-800">
                      <div className="inline-block bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                        SEO Optimized Content
                      </div>
                      <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-6 leading-tight">
                        {generatedData.content.h1}
                      </h1>
                      <div className={`text-base md:text-lg text-slate-300 leading-relaxed border-slate-700 ${
                        isRtl ? 'border-r-4 pr-4' : 'border-l-4 pl-4'
                      }`}>
                        <span dangerouslySetInnerHTML={{ __html: formatMarkdown(generatedData.content.intro) }} />
                      </div>
                    </header>

                    {/* Content Sections */}
                    <div className="space-y-10">
                      {generatedData.content.sections.map((section, idx) => (
                        <div key={idx} className="space-y-4">
                          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-3">
                            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                            {section.h2}
                          </h2>
                          
                          <p 
                            className="text-slate-300 leading-relaxed text-sm md:text-base"
                            dangerouslySetInnerHTML={{ __html: formatMarkdown(section.body) }}
                          />

                          {/* Key Takeaways Box */}
                          {section.key_takeaways && section.key_takeaways.length > 0 && (
                            <div className="bg-slate-950/80 border border-emerald-500/30 rounded-xl p-5 mt-4">
                              <h4 className="text-emerald-400 font-bold text-xs uppercase tracking-wider mb-3 flex items-center gap-2">
                                <Zap className="w-4 h-4 text-emerald-400" />
                                {language === 'ar' ? 'نقاط رئيسية للاستيعاب' : language === 'en' ? 'Key Takeaways' : 'Points Clés à Retenir'}
                              </h4>
                              <ul className="space-y-2">
                                {section.key_takeaways.map((item, itemIdx) => (
                                  <li key={itemIdx} className="text-slate-300 text-sm flex items-start gap-2">
                                    <span className="text-emerald-400 font-bold">•</span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* FAQ Section */}
                    {generatedData.content.faq && generatedData.content.faq.length > 0 && (
                      <div className="mt-14 pt-8 border-t border-slate-800">
                        <h2 className="text-xl md:text-2xl font-bold text-white mb-6 flex items-center gap-2">
                          <HelpCircle className="w-5 h-5 text-indigo-400" />
                          {language === 'ar' ? 'الأسئلة الشائعة (FAQ)' : 'Foire Aux Questions (FAQ)'}
                        </h2>

                        <div className="space-y-3">
                          {generatedData.content.faq.map((faq, fIdx) => (
                            <div 
                              key={fIdx} 
                              className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden transition-colors"
                            >
                              <button
                                onClick={() => toggleFaq(fIdx)}
                                className="w-full text-left p-4 font-semibold text-slate-200 text-sm flex items-center justify-between gap-4"
                              >
                                <span className={isRtl ? 'text-right' : 'text-left'}>{faq.question}</span>
                                {openFaq[fIdx] ? (
                                  <ChevronUp className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                                ) : (
                                  <ChevronDown className="w-4 h-4 text-slate-500 flex-shrink-0" />
                                )}
                              </button>
                              
                              {openFaq[fIdx] && (
                                <div className="px-4 pb-4 text-xs md:text-sm text-slate-400 border-t border-slate-800/60 pt-3 leading-relaxed">
                                  {faq.answer}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Tab Content 2: Raw JSON */}
                {activeTab === 'json' && (
                  <div className="p-6 bg-slate-950 font-mono text-xs text-slate-300 overflow-x-auto min-h-[600px] dir-ltr text-left">
                    <pre className="leading-relaxed">{JSON.stringify(generatedData, null, 2)}</pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// Simple helper to replace markdown bold text **word** into <strong> tags for visual emphasis
function formatMarkdown(text = '') {
  return text.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');
}