import type { ComponentProps } from 'react';

/** 用于私密内容：关闭拼写检查与自动填充，避免浏览器把文字发给云端服务。 */
export function PrivateTextarea({ className = '', ...props }: ComponentProps<'textarea'>) {
  return (
    <textarea
      {...props}
      className={`field ${className}`}
      autoComplete="off"
      autoCorrect="off"
      spellCheck={false}
      data-gramm="false"
      data-enable-grammarly="false"
    />
  );
}
