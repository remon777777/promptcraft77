"use client";
import { useState } from "react";
import { Copy, Check, Eye, Heart, Sparkles } from "lucide-react";
import type { Prompt } from "@/lib/supabase";
import { TOOL_COLORS } from "@/lib/supabase";

export default function PromptCard({ prompt }: { prompt: Prompt }) {
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(prompt.likes);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt.prompt_text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col gap-4 hover:border-brand-200 hover:shadow-sm transition-all group">

      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs px-2.5 py-1 rounded-full bg-brand-50 text-brand-800 font-medium">
            {prompt.category}
          </span>
          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${TOOL_COLORS[prompt.tool]}`}>
            {prompt.tool}
          </span>
          {prompt.featured && (
            <span className="text-xs px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 font-medium flex items-center gap-1">
              <Sparkles size={10} /> مميز
            </span>
          )}
        </div>
      </div>

      {/* Title + Desc */}
      <div>
        <h3 className="font-semibold text-gray-900 font-display mb-1 text-[15px] leading-snug">
          {prompt.title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed">{prompt.description}</p>
      </div>

      {/* Prompt text */}
      <div className="bg-gray-50 rounded-xl p-3 border-r-2 border-brand-400">
        <p className="text-xs text-gray-600 font-mono leading-relaxed line-clamp-3 ltr text-left">
          {prompt.prompt_text}
        </p>
      </div>

      {/* Result preview */}
      {prompt.result_preview && (
        <div className="bg-teal-50 rounded-xl p-3 border-r-2 border-teal-400">
          <div className="text-xs text-teal-600 font-medium mb-1.5 flex items-center gap-1">
            <Sparkles size={10} /> مثال على النتيجة
          </div>
          <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
            {prompt.result_preview}
          </p>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-1 border-t border-gray-50">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-xs text-gray-400">
            <Eye size={13} /> {prompt.views.toLocaleString("ar")}
          </span>
          <button
            onClick={handleLike}
            className={`flex items-center gap-1.5 text-xs transition-colors ${liked ? "text-red-500" : "text-gray-400 hover:text-red-400"}`}
          >
            <Heart size={13} fill={liked ? "currentColor" : "none"} />
            {likes.toLocaleString("ar")}
          </button>
        </div>

        <button
          onClick={handleCopy}
          className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-all ${
            copied
              ? "bg-teal-50 border-teal-200 text-teal-700"
              : "border-gray-200 text-gray-600 hover:bg-brand-50 hover:border-brand-200 hover:text-brand-700"
          }`}
        >
          {copied ? <><Check size={12} /> تم النسخ</> : <><Copy size={12} /> نسخ الأمر</>}
        </button>
      </div>
    </div>
  );
}
