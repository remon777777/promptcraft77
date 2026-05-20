"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Plus, Edit2, Trash2, Eye, Heart, TrendingUp, FileText, Sparkles } from "lucide-react";
import { CATEGORIES, TOOLS, type Prompt } from "@/lib/supabase";

const DEMO_PROMPTS: Prompt[] = [
  { id:"1", title:"كاتب القصص القصيرة",   category:"كتابة إبداعية",  tool:"Claude",   description:"", prompt_text:"", result_preview:"", views:124, likes:38, created_at:"2024-01-01", featured:true  },
  { id:"2", title:"محلل البيانات الخبير", category:"تحليل البيانات", tool:"ChatGPT", description:"", prompt_text:"", result_preview:"", views:97,  likes:29, created_at:"2024-01-02", featured:false },
  { id:"3", title:"صانع إعلانات السوشيال",category:"التسويق",        tool:"Gemini",  description:"", prompt_text:"", result_preview:"", views:211, likes:67, created_at:"2024-01-03", featured:true  },
  { id:"4", title:"المعلم المبسّط",        category:"التعليم",        tool:"Claude",   description:"", prompt_text:"", result_preview:"", views:183, likes:54, created_at:"2024-01-04", featured:false },
  { id:"5", title:"مراجع الكود المحترف",  category:"البرمجة",        tool:"Claude",   description:"", prompt_text:"", result_preview:"", views:156, likes:45, created_at:"2024-01-05", featured:false },
  { id:"6", title:"منظّم المهام اليومية", category:"الإنتاجية",      tool:"ChatGPT", description:"", prompt_text:"", result_preview:"", views:142, likes:41, created_at:"2024-01-06", featured:false },
];

type FormState = Omit<Prompt, "id"|"views"|"likes"|"created_at">;
const EMPTY: FormState = { title:"", description:"", category:"كتابة إبداعية", tool:"Claude", prompt_text:"", result_preview:"", featured:false };

export default function DashboardPage() {
  const [prompts, setPrompts]     = useState<Prompt[]>(DEMO_PROMPTS);
  const [showForm, setShowForm]   = useState(false);
  const [editing, setEditing]     = useState<Prompt|null>(null);
  const [form, setForm]           = useState<FormState>(EMPTY);
  const [deleting, setDeleting]   = useState<string|null>(null);

  const totalViews = prompts.reduce((s,p) => s + p.views, 0);
  const totalLikes = prompts.reduce((s,p) => s + p.likes, 0);

  const openAdd  = () => { setEditing(null); setForm(EMPTY); setShowForm(true); };
  const openEdit = (p: Prompt) => { setEditing(p); setForm({ title:p.title, description:p.description, category:p.category, tool:p.tool, prompt_text:p.prompt_text, result_preview:p.result_preview, featured:p.featured }); setShowForm(true); };

  const save = () => {
    if (!form.title || !form.prompt_text) return;
    if (editing) {
      setPrompts(ps => ps.map(p => p.id === editing.id ? { ...p, ...form } : p));
    } else {
      setPrompts(ps => [{ ...form, id: Date.now().toString(), views:0, likes:0, created_at: new Date().toISOString() }, ...ps]);
    }
    setShowForm(false);
  };

  const confirmDelete = (id: string) => { setPrompts(ps => ps.filter(p => p.id !== id)); setDeleting(null); };

  const inp = "w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-brand-300 focus:ring-1 focus:ring-brand-100 bg-white transition-all";
  const sel = inp + " appearance-none cursor-pointer";

  return (
    <div className="min-h-screen bg-gray-50/40">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold font-display text-gray-900">داشبورد الإدارة</h1>
            <p className="text-sm text-gray-500 mt-0.5">إدارة أوامر PromptCraft</p>
          </div>
          <button onClick={openAdd}
            className="flex items-center gap-2 px-4 py-2.5 bg-brand-600 text-white text-sm font-medium rounded-xl hover:bg-brand-800 transition-colors">
            <Plus size={16} /> إضافة أمر جديد
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon:<FileText size={18}/>,   label:"إجمالي الأوامر", val: prompts.length,                         color:"bg-brand-50 text-brand-600" },
            { icon:<Eye size={18}/>,        label:"إجمالي المشاهدات", val: totalViews.toLocaleString("ar"),      color:"bg-blue-50 text-blue-600"   },
            { icon:<Heart size={18}/>,      label:"إجمالي الإعجابات", val: totalLikes.toLocaleString("ar"),      color:"bg-red-50 text-red-500"     },
            { icon:<TrendingUp size={18}/>, label:"الأكثر مشاهدة",   val: Math.max(...prompts.map(p=>p.views)), color:"bg-teal-50 text-teal-600"   },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl border border-gray-100 p-4">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>{s.icon}</div>
              <div className="text-xl font-bold font-display text-gray-900">{s.val}</div>
              <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold font-display text-gray-900">الأوامر ({prompts.length})</h2>
          </div>
          <div className="divide-y divide-gray-50">
            {prompts.map(p => (
              <div key={p.id} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50/50 transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-gray-900 font-display truncate">{p.title}</span>
                    {p.featured && <Sparkles size={12} className="text-amber-500 flex-shrink-0" />}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full">{p.category}</span>
                    <span className="text-xs text-gray-400">{p.tool}</span>
                  </div>
                </div>
                <div className="hidden md:flex items-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Eye size={12}/>{p.views}</span>
                  <span className="flex items-center gap-1"><Heart size={12}/>{p.likes}</span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button onClick={() => openEdit(p)}
                    className="p-2 text-gray-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors">
                    <Edit2 size={15} />
                  </button>
                  <button onClick={() => setDeleting(p.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add / Edit modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-start justify-center pt-10 px-4 overflow-y-auto"
          onClick={e => { if (e.target === e.currentTarget) setShowForm(false); }}>
          <div className="bg-white rounded-2xl w-full max-w-lg mb-10">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="font-semibold font-display text-gray-900">{editing ? "تعديل الأمر" : "إضافة أمر جديد"}</h2>
              <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-700 text-xl leading-none">×</button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">العنوان *</label>
                <input className={inp} value={form.title} onChange={e => setForm(f=>({...f,title:e.target.value}))} placeholder="عنوان الأمر" />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">الوصف</label>
                <input className={inp} value={form.description} onChange={e => setForm(f=>({...f,description:e.target.value}))} placeholder="وصف قصير للأمر" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">الفئة</label>
                  <select className={sel} value={form.category} onChange={e => setForm(f=>({...f,category:e.target.value}))}>
                    {CATEGORIES.filter(c=>c!=="الكل").map(c=><option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">الأداة</label>
                  <select className={sel} value={form.tool} onChange={e => setForm(f=>({...f,tool:e.target.value as Prompt["tool"]}))}>
                    {TOOLS.map(t=><option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">نص الأمر *</label>
                <textarea rows={4} className={inp + " resize-none ltr text-left"} value={form.prompt_text} onChange={e => setForm(f=>({...f,prompt_text:e.target.value}))} placeholder="اكتب الأمر هنا..." />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">مثال على النتيجة</label>
                <textarea rows={3} className={inp + " resize-none"} value={form.result_preview} onChange={e => setForm(f=>({...f,result_preview:e.target.value}))} placeholder="مثال حقيقي على ناتج هذا الأمر" />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.featured} onChange={e => setForm(f=>({...f,featured:e.target.checked}))} className="accent-brand-600" />
                <span className="text-sm text-gray-700">أمر مميز (يظهر في الصفحة الرئيسية)</span>
              </label>
              <button onClick={save}
                className="w-full py-2.5 bg-brand-600 text-white text-sm font-medium rounded-xl hover:bg-brand-800 transition-colors mt-2">
                {editing ? "حفظ التعديلات" : "إضافة الأمر"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {deleting && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-center">
            <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trash2 size={20} className="text-red-500" />
            </div>
            <h3 className="font-semibold font-display text-gray-900 mb-2">تأكيد الحذف</h3>
            <p className="text-sm text-gray-500 mb-5">هل أنت متأكد من حذف هذا الأمر؟ لا يمكن التراجع عن هذا الإجراء.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleting(null)} className="flex-1 py-2 text-sm border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">إلغاء</button>
              <button onClick={() => confirmDelete(deleting)} className="flex-1 py-2 text-sm bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors">حذف</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
