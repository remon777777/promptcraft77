import Navbar from "@/components/Navbar";
import { Sparkles, BookOpen, Users, ArrowLeft, Check } from "lucide-react";

const SERVICES = [
  {
    icon: <Sparkles size={24} />,
    title: "كتابة أوامر مخصصة",
    desc: "أكتب لك أوامر احترافية مخصصة لمجالك وأدواتك — مع ضمان نتائج مثلى في كل استخدام.",
    features: ["تحليل احتياجاتك", "٥ أوامر مخصصة", "اختبار وتحسين", "توثيق كامل"],
    price: "ابدأ بطلب استشارة",
    color: "border-brand-200",
    badge: "الأكثر طلباً",
  },
  {
    icon: <BookOpen size={24} />,
    title: "ورشة Prompt Engineering",
    desc: "ورشة عمل تفاعلية تعلّمك كتابة الأوامر الاحترافية من الصفر حتى الاحتراف.",
    features: ["٣ ساعات تدريب مكثف", "مواد تعليمية", "تطبيق عملي", "دعم بعد الورشة"],
    price: "احجز مقعدك",
    color: "border-teal-200",
    badge: null,
  },
  {
    icon: <Users size={24} />,
    title: "استشارة الأعمال",
    desc: "استشارة مخصصة لدمج الذكاء الاصطناعي في سير عمل شركتك أو مشروعك.",
    features: ["تقييم الاحتياجات", "خطة تطبيق مخصصة", "توصيات الأدوات", "متابعة شهرية"],
    price: "تواصل معي",
    color: "border-gray-200",
    badge: null,
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50/30">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold font-display text-gray-900 mb-3">الخدمات</h1>
          <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
            خدمات احترافية في مجال أوامر الذكاء الاصطناعي — من الكتابة المخصصة إلى التدريب المتخصص
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {SERVICES.map(s => (
            <div key={s.title} className={`bg-white border-2 ${s.color} rounded-2xl p-6 flex flex-col relative`}>
              {s.badge && (
                <span className="absolute -top-3 right-4 text-xs bg-brand-600 text-white px-3 py-1 rounded-full font-medium">
                  {s.badge}
                </span>
              )}
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-brand-600 mb-4">
                {s.icon}
              </div>
              <h3 className="font-bold font-display text-gray-900 mb-2">{s.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-1">{s.desc}</p>
              <ul className="flex flex-col gap-2 mb-6">
                {s.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <Check size={14} className="text-teal-500 flex-shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-2.5 bg-brand-600 text-white text-sm font-medium rounded-xl hover:bg-brand-800 transition-colors flex items-center justify-center gap-2">
                {s.price} <ArrowLeft size={14} />
              </button>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-brand-50 border border-brand-100 rounded-2xl p-8 text-center">
          <h2 className="text-xl font-bold font-display text-brand-900 mb-2">لديك سؤال؟</h2>
          <p className="text-sm text-brand-700 mb-5">تواصل معي مباشرة وسأرد خلال ٢٤ ساعة</p>
          <button className="px-6 py-2.5 bg-brand-600 text-white text-sm font-medium rounded-xl hover:bg-brand-800 transition-colors">
            تواصل معي
          </button>
        </div>
      </div>
    </div>
  );
}
