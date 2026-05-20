import Navbar from "@/components/Navbar";
import { Clock, ArrowLeft } from "lucide-react";

const POSTS = [
  {
    slug: "prompt-engineering-basics",
    title: "أساسيات كتابة الأوامر: الدليل الشامل للمبتدئين",
    excerpt: "تعلّم الفرق بين الأمر العشوائي والأمر الاحترافي — وكيف تصيغ أوامر تحصل منها على نتائج استثنائية في كل مرة.",
    category: "تعليمي",
    readTime: 7,
    date: "مايو 2024",
  },
  {
    slug: "chain-of-thought",
    title: "تقنية Chain-of-Thought: اجعل الذكاء الاصطناعي يفكر خطوة بخطوة",
    excerpt: "هذه التقنية البسيطة تضاعف جودة إجابات Claude وChatGPT في المسائل المعقدة — مع أمثلة عملية وأوامر جاهزة.",
    category: "تقنيات متقدمة",
    readTime: 5,
    date: "أبريل 2024",
  },
  {
    slug: "system-prompts",
    title: "قوة System Prompts: كيف تبني شخصية مخصصة للذكاء الاصطناعي",
    excerpt: "System Prompt هو السر وراء الأدوات الاحترافية المبنية على الذكاء الاصطناعي — تعلّم كيف تكتبه بشكل صحيح.",
    category: "تقنيات متقدمة",
    readTime: 8,
    date: "مارس 2024",
  },
  {
    slug: "claude-vs-chatgpt",
    title: "Claude مقابل ChatGPT: متى تستخدم كلاً منهما؟",
    excerpt: "مقارنة عملية بين النموذجين مع أمثلة حقيقية — وأي المهام يتفوق فيها كل منهما على الآخر.",
    category: "مقارنات",
    readTime: 6,
    date: "فبراير 2024",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  "تعليمي":        "bg-brand-50 text-brand-700",
  "تقنيات متقدمة": "bg-teal-50 text-teal-700",
  "مقارنات":       "bg-amber-50 text-amber-700",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50/30">
      <Navbar />

      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold font-display text-gray-900 mb-2">المدونة</h1>
        <p className="text-gray-500 mb-10">مقالات تعليمية في كتابة أوامر الذكاء الاصطناعي</p>

        <div className="flex flex-col gap-6">
          {POSTS.map(post => (
            <article key={post.slug}
              className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-brand-200 hover:shadow-sm transition-all group cursor-pointer">
              <div className="flex items-center gap-2 mb-3">
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${CATEGORY_COLORS[post.category] ?? "bg-gray-100 text-gray-600"}`}>
                  {post.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-gray-400">
                  <Clock size={11} /> {post.readTime} دقائق قراءة
                </span>
                <span className="text-xs text-gray-300">·</span>
                <span className="text-xs text-gray-400">{post.date}</span>
              </div>

              <h2 className="text-lg font-bold font-display text-gray-900 mb-2 group-hover:text-brand-700 transition-colors leading-snug">
                {post.title}
              </h2>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">{post.excerpt}</p>

              <div className="flex items-center gap-1 text-sm text-brand-600 font-medium group-hover:gap-2 transition-all">
                اقرأ المقال <ArrowLeft size={14} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
