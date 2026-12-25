import { Fragment } from 'react';

/** 渲染纯文本段落：空行分段，支持 **加粗**。 */
export function Prose({ text, className = '' }: { text: string; className?: string }) {
  return (
    <div className={`space-y-5 ${className}`}>
      {text.split(/\n{2,}/).map((paragraph, index) => (
        <p key={index} className="whitespace-pre-line break-words">
          {paragraph.split(/\*\*(.+?)\*\*/g).map((part, i) =>
            i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>,
          )}
        </p>
      ))}
    </div>
  );
}
