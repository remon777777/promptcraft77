"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import PromptCard from "@/components/PromptCard";
import { Search } from "lucide-react";
import { CATEGORIES, TOOLS, type Prompt } from "@/lib/supabase";

const DEMO_DATA: Prompt[] = [
  {
    id: "1", title: "كاتب القصص القصيرة", category: "كتابة إبداعية", tool: "Claude",
    description: "يحول فكرة بسيطة إلى قصة قصيرة مكتملة بشخصيات وحبكة وخاتمة مؤثرة.",
    prompt_text: "اكتب قصة قصيرة عن [الموضوع] لا تتجاوز 500 كلمة، مع بداية جذابة وشخصية رئيسية تواجه [التحدي]. الأسلوب: [واقعي/خيالي]. الجمهور: [كبار/أطفال].",
    result_preview: "في ليلة باردة من ليالي كانون، وجد أحمد نفسه أمام باب بيته القديم. لم يكن يعلم أن هذه العودة ستغير كل شيء...",
    views: 124, likes: 38, created_at: "2024-01-01", featured: true,
  },
  {
    id: "2", title: "محلل البيانات الخبير", category: "تحليل البيانات", tool: "ChatGPT",
    description: "يحلل جداول البيانات ويستخرج الأنماط والتوصيات بأسلوب واضح وقابل للتنفيذ.",
    prompt_text: "أنت محلل بيانات خبير. حلّل البيانات التالية واستخرج: ١) الأنماط الرئيسية ٢) المخاطر المحتملة ٣) التوصيات العملية. البيانات: [ألصق بياناتك هنا].",
    result_preview: "بناءً على البيانات: نمو ٢٣٪ في Q3، انخفاض ملحوظ في منتج X. أوصي بإعادة التسعير وزيادة ميزانية التسويق الرقمي...",
    views: 97, likes: 29, created_at: "2024-01-02", featured: false,
  },
  {
    id: "3", title: "صانع إعلانات السوشيال", category: "التسويق", tool: "Gemini",
    description: "ينتج نصوص إعلانية مقنعة لمنصات مختلفة مع دعوة واضحة للتصرف.",
    prompt_text: "اكتب ٥ إعلانات لـ [المنتج/الخدمة] على منصة [إنستغرام/تويتر/لينكدإن]. الجمهور: [الوصف]. الهدف: [وعي/مبيعات/متابعين]. النبرة: [رسمية/ودية/مثيرة].",
    result_preview: "١. هل تبحث عن الحل الأمثل؟ جرّب [المنتج] اليوم واحصل على خصم ٣٠٪ لفترة محدودة. لا تفوّت الفرصة! ↓",
    views: 211, likes: 67, created_at: "2024-01-03", featured: true,
  },
  {
    id: "4", title: "المعلم المبسّط للمفاهيم", category: "التعليم", tool: "Claude",
    description: "يشرح المفاهيم المعقدة بأسلوب بسيط مع أمثلة من الحياة اليومية.",
    prompt_text: "اشرح مفهوم [الموضوع] لشخص عمره ١٢ سنة. استخدم ٣ أمثلة من الحياة اليومية. تجنب المصطلحات التقنية. اختم بسؤال يشجع التفكير.",
    result_preview: "تخيّل الذكاء الاصطناعي مثل طفل يتعلم: كلما رأى أمثلة أكثر، أصبح أذكى. مثلاً، إذا أريته ألف صورة قطة...",
    views: 183, likes: 54, created_at: "2024-01-04", featured: false,
  },
  {
    id: "5", title: "مراجع الكود المحترف", category: "البرمجة", tool: "Claude",
    description: "يراجع الكود ويكتشف الأخطاء ويقترح تحسينات بأسلوب المبرمج الخبير.",
    prompt_text: "راجع الكود التالي بعيون مبرمج خبير. ابحث عن: أخطاء منطقية، مشاكل أمان، فرص تحسين الأداء، وأفضل الممارسات. الكود: [ألصق كودك].",
    result_preview: "وجدت ٣ مشاكل: (١) SQL injection في السطر ١٢ (خطورة: عالية) (٢) متغير غير مستخدم في السطر ٣٤ (٣) يمكن تحسين الأداء بـ...",
    views: 156, likes: 45, created_at: "2024-01-05", featured: false,
  },
  {
    id: "6", title: "منظّم المهام اليومية", category: "الإنتاجية", tool: "ChatGPT",
    description: "يرتب مهامك حسب الأولوية ويبني جدولاً زمنياً واقعياً ليومك.",
    prompt_text: "لدي المهام التالية ليوم [التاريخ]: [اكتب مهامك]. وقت العمل: [الساعة X إلى Y]. رتّبها حسب الأهمية وقدّر وقت كل مهمة وأضف فترات استراحة.",
    result_preview: "جدولك المثالي: ٨:٠٠ تحليل التقرير (٩٠ دقيقة) — الأهم. ٩:٤٥ استراحة. ١٠:٠٠ اجتماع الفريق (٦٠ دقيقة)...",
    views: 142, likes: 41, created_at: "2024-01-06", featured: false,
  },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [activeTool, setActiveTool] = useState("الكل");
  const [search, setSearch] = useState("");
  const [prompts, setPrompts] = useState<Prompt[]>(DEMO_DATA);

  useEffect(() => {
    let filtered = DEMO_DATA;
    if (activeCategory !== "الكل") filtered = filtered.filter(p => p.category === activeCategory);
    if (activeTool    !== "الكل") filtered = filtered.filter(p => p.tool    === activeTool);
    if (search) filtered = filtered.filter(p =>
      p.title.includes(search) || p.description.includes(search) || p.prompt_text.includes(search)
    );
    setPrompts(filtered);
  }, [activeCategory, activeTool, search]);

  return (
    <div className="min-h-screen bg-gray-50/30">
      <Navbar />

      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 py-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold font-display text-gray-900 mb-1">معرض الأوامر</h1>
          <p className="text-sm text-gray-500 mb-6">{DEMO_DATA.length} أمر جاهز للاستخدام</p>

          {/* Search */}
          <div className="relative max-w-md">
            <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="ابحث عن أمر..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pr-10 pl-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-brand-300 focus:bg-white transition-all"
            />
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6">

        {/* Filters row */}
        <div className="flex flex-wrap gap-2 mb-3">
          {CATEGORIES.map(cat => (
            <button key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                activeCategory === cat
                  ? "bg-brand-600 text-white border-brand-600"
                  : "bg-white text-gray-600 border-gray-200 hover:border-brand-300"
              }`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Tool filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {["الكل", ...TOOLS].map(tool => (
            <button key={tool}
              onClick={() => setActiveTool(tool)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                activeTool === tool
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-white text-gray-500 border-gray-200 hover:border-gray-400"
              }`}>
              {tool}
            </button>
          ))}
        </div>

        {/* Grid */}
        {prompts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {prompts.map(prompt => <PromptCard key={prompt.id} prompt={prompt} />)}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg font-display mb-2">لا توجد نتائج</p>
            <p className="text-sm">جرّب كلمة بحث مختلفة أو فئة أخرى</p>
          </div>
        )}
      </div>
    </div>
  );
}
