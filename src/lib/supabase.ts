import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

export type Prompt = {
  id: string;
  title: string;
  description: string;
  category: string;
  tool: "Claude" | "ChatGPT" | "Gemini" | "Midjourney";
  prompt_text: string;
  result_preview: string;
  views: number;
  likes: number;
  created_at: string;
  featured: boolean;
};

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  created_at: string;
  read_time: number;
};

export const CATEGORIES = [
  "الكل",
  "كتابة إبداعية",
  "تحليل البيانات",
  "البرمجة",
  "التسويق",
  "التعليم",
  "الإنتاجية",
  "التصميم",
];

export const TOOLS = ["Claude", "ChatGPT", "Gemini", "Midjourney"];

export const TOOL_COLORS: Record<string, string> = {
  Claude:     "bg-brand-50 text-brand-800",
  ChatGPT:    "bg-teal-50 text-teal-600",
  Gemini:     "bg-blue-50 text-blue-700",
  Midjourney: "bg-purple-50 text-purple-700",
};
