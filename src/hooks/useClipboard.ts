import { useCallback, useRef, useState } from 'react';

export function useClipboard(onSuccess?: (label?: string) => void, onError?: () => void) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const copy = useCallback(
    async (text: string, id = 'default', label?: string): Promise<boolean> => {
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(text);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.style.position = 'fixed';
          textarea.style.left = '-9999px';
          textarea.style.top = '-9999px';
          document.body.appendChild(textarea);
          textarea.focus();
          textarea.select();
          const ok = document.execCommand('copy');
          document.body.removeChild(textarea);
          if (!ok) throw new Error('Copy failed');
        }

        setCopiedId(id);
        if (timeoutRef.current) {
          window.clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = window.setTimeout(() => {
          setCopiedId(null);
        }, 1800);

        onSuccess?.(label);
        return true;
      } catch {
        onError?.();
        return false;
      }
    },
    [onSuccess, onError]
  );

  return { copiedId, copy };
}
