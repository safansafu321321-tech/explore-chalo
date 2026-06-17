"use client";

import { MessageCircle } from "lucide-react";
import { useChatOptional } from "@/components/layout/ChatContext";

interface OpenChatButtonProps {
  className?: string;
  children?: React.ReactNode;
  variant?: "footer" | "inline";
}

export function OpenChatButton({
  className,
  children,
  variant = "footer",
}: OpenChatButtonProps) {
  const chat = useChatOptional();

  const baseClass =
    variant === "footer"
      ? "inline-flex items-center gap-2 mt-2 px-4 py-2 rounded-full bg-gold-500/10 text-gold-400 text-sm hover:bg-gold-500/20 transition-colors"
      : "inline-flex items-center gap-2";

  return (
    <button
      type="button"
      onClick={() => chat?.openChat()}
      className={className ?? baseClass}
    >
      {children ?? (
        <>
          <MessageCircle size={14} />
          Chat with us
        </>
      )}
    </button>
  );
}
