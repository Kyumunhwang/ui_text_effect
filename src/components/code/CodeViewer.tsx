import { useState } from 'react';
import { Check, Code2, Copy, FileCode2 } from 'lucide-react';
import type { TextEffectPattern } from '../../data/textEffectPatterns';

type CodeTab = 'react' | 'html';

interface CodeViewerProps {
  pattern: TextEffectPattern;
}

export function CodeViewer({ pattern }: CodeViewerProps) {
  const [activeTab, setActiveTab] = useState<CodeTab>('react');
  const [copied, setCopied] = useState(false);

  const codeContent =
    activeTab === 'react' ? pattern.reactCode : pattern.htmlCode;
  const lines = codeContent.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeContent);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for non-HTTPS local previews
      const textarea = document.createElement('textarea');
      textarea.value = codeContent;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <aside className="flex w-full shrink-0 flex-col border-t border-[#E5E8EB] bg-white lg:h-full lg:w-[440px] lg:border-t-0 lg:border-l xl:w-[480px]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#F2F4F6] px-4 py-3.5">
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-[#3182F6]" />
          <span className="text-[13.5px] font-bold text-[#191F28]">
            {pattern.number} {pattern.titleKo} 코드
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[12px] font-bold transition-all active:scale-[0.97] ${
            copied
              ? 'bg-[#03B26C]/12 text-[#03B26C]'
              : 'bg-[#EBF3FE] text-[#3182F6] hover:bg-[#3182F6] hover:text-white'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              복사 완료
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              코드 복사
            </>
          )}
        </button>
      </div>

      {/* Tab Switcher */}
      <div className="flex items-center justify-between border-b border-[#F2F4F6] px-4 py-2.5">
        <div className="flex rounded-xl bg-[#F2F4F6] p-1">
          <button
            type="button"
            onClick={() => setActiveTab('react')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-bold transition-all ${
              activeTab === 'react'
                ? 'bg-white text-[#191F28] shadow-xs'
                : 'text-[#6B7684] hover:text-[#191F28]'
            }`}
          >
            <FileCode2 className="h-3.5 w-3.5 text-[#3182F6]" />
            React + Tailwind
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('html')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-bold transition-all ${
              activeTab === 'html'
                ? 'bg-white text-[#191F28] shadow-xs'
                : 'text-[#6B7684] hover:text-[#191F28]'
            }`}
          >
            <Code2 className="h-3.5 w-3.5 text-[#3182F6]" />
            순수 HTML + CSS + JS
          </button>
        </div>

        <span className="hidden rounded-md bg-[#F2F4F6] px-2 py-1 text-[11px] font-semibold text-[#6B7684] sm:inline-block">
          의존성 0개
        </span>
      </div>

      {/* Code Block */}
      <div className="custom-scrollbar relative flex-1 overflow-auto bg-[#191F28] p-4 font-mono text-[12px] leading-[1.65] text-[#E5E8EB]">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-white/[0.03]">
                <td className="w-8 select-none pr-3 text-right text-[11px] text-[#6B7684] align-top">
                  {idx + 1}
                </td>
                <td className="whitespace-pre text-[#F2F4F6]">{line || ' '}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bottom Helper */}
      <div className="flex items-center justify-between border-t border-[#E5E8EB] bg-[#F9FAFB] px-4 py-2.5 text-[11.5px] text-[#6B7684]">
        <span>
          {activeTab === 'react'
            ? '컴포넌트 파일에 그대로 붙여넣어 사용하세요.'
            : 'HTML 파일로 저장하면 즉시 브라우저에서 실행됩니다.'}
        </span>
        <span className="font-semibold tabular-nums text-[#8B95A1]">
          {lines.length}줄
        </span>
      </div>
    </aside>
  );
}
