import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Sparkles, BookOpen, Briefcase, ArrowLeft, Zap, Users, Star } from "lucide-react";

const DEMO_PROMPTS = [
  { cat: "كتابة", tool: "Claude",  title: "كاتب القصص القصيرة",  views: 124 },
  { cat: "تسويق", tool: "ChatGPT", title: "صانع إعلانات السوشيال", views: 211 },
  { cat: "تعليم", tool: "Claude",  title: "المعلم المبسّط للمفاهيم", views: 183 },
  { cat: "بيانات", tool: "Gemini", title: "محلل البيانات الخبير",   views: 97  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,#EEEDFE,transparent)]" />
        <div className="relative max-w-4xl mx-auto px-4 pt-20 pb-24 text-center">
          <div className="inline-flex items-center gap-2 text-xs bg-brand-50 text-brand-600 px-4 py-2 rounded-full mb-6 border border-brand-100">
            <Sparkles size={12} />
            معرض أوامر الذكاء الاصطناعي
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 font-display leading-tight mb-5 text-balance">
            أوامر جاهزة للاستخدام
            <br />
            <span className="text-brand-600">نتائج احترافية فورية</span>
          </h1>

          <p className="text-lg text-gray-500 max-w-xl mx-auto mb-8 leading-relaxed">
            مجموعة مختارة من أفضل أوامر ChatGPT وClaude وGemini — مع أمثلة حية على كل نتيجة، نسخ بنقرة واحدة
          </p>

          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/gallery"
              className="px-6 py-3 bg-brand-600 text-white rounded-xl font-medium hover:bg-brand-800 transition-colors flex items-center gap-2">
              استعرض المعرض <ArrowLeft size={16} />
            </Link>
            <Link href="/blog"
              className="px-6 py-3 bg-white text-gray-700 rounded-xl font-medium border border-gray-200 hover:bg-gray-50 transition-colors">
              تعلّم كتابة الأوامر
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-gray-100 bg-gray-50/50">
        <div className="max-w-4xl mx-auto px-4 py-8 grid grid-cols-3 gap-4 text-center">
          {[
            { icon: <Zap size={20} />, num: "+٥٠", label: "أمر جاهز" },
            { icon: <Users size={20} />, num: "+١٢٠٠", label: "زائر شهرياً" },
            { icon: <Star size={20} />, num: "٣", label: "أدوات مدعومة" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-1">
              <div className="text-brand-400 mb-1">{s.icon}</div>
              <div className="text-2xl font-bold font-display text-gray-900">{s.num}</div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Preview cards */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold font-display text-gray-900">أحدث الأوامر</h2>
          <Link href="/gallery" className="text-sm text-brand-600 hover:text-brand-800 flex items-center gap-1">
            عرض الكل <ArrowLeft size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {DEMO_PROMPTS.map((p) => (
            <div key={p.title} className="bg-white border border-gray-100 rounded-2xl p-4 hover:border-brand-200 transition-all">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full">{p.cat}</span>
                <span className="text-xs text-gray-400">{p.tool}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-800 font-display leading-snug">{p.title}</h3>
              <p className="text-xs text-gray-400 mt-2">{p.views} مشاهدة</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white border-t border-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          {[
            { icon: <Sparkles size={24} />, title: "أوامر مجربة",    desc: "كل أمر اختبرته شخصياً وعرضت نتيجته الحقيقية" },
            { icon: <BookOpen size={24} />, title: "مدونة تعليمية",  desc: "مقالات تشرح تقنيات كتابة الأوامر خطوة بخطوة" },
            { icon: <Briefcase size={24} />, title: "خدمات مخصصة", desc: "كتابة أوامر احترافية مخصصة لاحتياجك" },
          ].map((f) => (
            <div key={f.title} className="text-center">
              <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 mx-auto mb-4">
                {f.icon}
              </div>
              <h3 className="font-semibold font-display text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 text-center text-sm text-gray-400">
        <div className="flex items-center justify-center gap-2 mb-1">
          <div className="w-6 h-6 rounded-lg bg-brand-600 flex items-center justify-center text-white text-xs font-bold">P</div>
          <span className="font-display font-medium text-gray-700">PromptCraft</span>
        </div>
        <p>حرفة الأوامر — جميع الحقوق محفوظة {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
