import { useState, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeSnippetProps {
  code: string;
  title?: string;
  showLineNumbers?: boolean;
  fontSize?: 13 | 14 | 15;
  highlightedLine?: number | null;
  onLineSelect?: (lineNumber: number) => void;
  className?: string;
}

const PYTHON_KEYWORDS = new Set([
  'def',
  'return',
  'from',
  'import',
  'class',
  'if',
  'elif',
  'else',
  'for',
  'in',
  'while',
  'with',
  'as',
  'try',
  'except',
  'True',
  'False',
  'None',
  'and',
  'or',
  'not',
]);

const PYTHON_BUILTINS = new Set([
  'print',
  'sum',
  'len',
  'range',
  'int',
  'str',
  'float',
  'bool',
  'dataclass',
  'Path',
]);

function tokenizePythonLine(line: string, lineIndex: number): ReactNode[] {
  const trimmed = line.trimStart();
  if (trimmed.startsWith('#')) {
    return [
      <span key={`${lineIndex}-comment`} className="text-[#6F8299] italic">
        {line}
      </span>,
    ];
  }

  const tokens: ReactNode[] = [];
  const pattern =
    /(f?"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@[A-Za-z_]\w*|#.*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null = pattern.exec(line);
  let part = 0;

  while (match !== null) {
    if (match.index > lastIndex) {
      tokens.push(line.slice(lastIndex, match.index));
    }

    const value = match[0];
    if (value.startsWith('#')) {
      tokens.push(
        <span key={`${lineIndex}-${part}`} className="text-[#6F8299] italic">
          {value}
        </span>,
      );
    } else if (
      value.startsWith('"') ||
      value.startsWith("'") ||
      value.startsWith('f"')
    ) {
      tokens.push(
        <span key={`${lineIndex}-${part}`} className="text-[#6EE7B7]">
          {value}
        </span>,
      );
    } else if (value.startsWith('@')) {
      tokens.push(
        <span key={`${lineIndex}-${part}`} className="text-[#FCD34D]">
          {value}
        </span>,
      );
    } else if (/^\d/.test(value)) {
      tokens.push(
        <span key={`${lineIndex}-${part}`} className="text-[#FBBF24]">
          {value}
        </span>,
      );
    } else if (PYTHON_KEYWORDS.has(value)) {
      tokens.push(
        <span key={`${lineIndex}-${part}`} className="text-[#7DD3FC] font-medium">
          {value}
        </span>,
      );
    } else if (PYTHON_BUILTINS.has(value)) {
      tokens.push(
        <span key={`${lineIndex}-${part}`} className="text-[#34D399]">
          {value}
        </span>,
      );
    } else {
      tokens.push(
        <span key={`${lineIndex}-${part}`} className="text-[#E2E8F0]">
          {value}
        </span>,
      );
    }

    lastIndex = match.index + value.length;
    part += 1;
    match = pattern.exec(line);
  }

  if (lastIndex < line.length) {
    tokens.push(line.slice(lastIndex));
  }

  return tokens.length > 0 ? tokens : [' '];
}

export function CodeSnippet({
  code,
  title,
  showLineNumbers = true,
  fontSize = 13,
  highlightedLine = null,
  onLineSelect,
  className = '',
}: CodeSnippetProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.split('\n');

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  const fontSizeClass =
    fontSize === 15
      ? 'text-[15px] leading-7'
      : fontSize === 14
        ? 'text-[14px] leading-6'
        : 'text-[13px] leading-6';

  return (
    <div
      className={`rounded-2xl bg-[#0A0E13] border border-[#1E2833] overflow-hidden ${className}`}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-2.5 border-b border-[#1E2833] bg-[#0D1218]">
        <span className="font-mono text-xs text-[#9FB0C3] truncate">
          {title ?? 'exemplo.py'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Código copiado' : `Copiar código de ${title ?? 'exemplo.py'}`}
          className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 rounded-lg text-xs font-medium text-[#CBD5E1] hover:text-white hover:bg-[#19222C] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
              <span className="text-[#34D399]">Copiado</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copiar</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto py-3">
        <pre className={`font-mono ${fontSizeClass} m-0 min-w-full`}>
          <code>
            {lines.map((line, idx) => {
              const lineNumber = idx + 1;
              const isHighlighted = highlightedLine === lineNumber;
              return (
                <div
                  key={lineNumber}
                  className={`flex items-start px-4 transition-colors ${
                    isHighlighted
                      ? 'bg-[#10B981]/12'
                      : onLineSelect
                        ? 'hover:bg-white/[0.03]'
                        : ''
                  }`}
                >
                  {showLineNumbers &&
                    (onLineSelect ? (
                      <button
                        type="button"
                        onClick={() => onLineSelect(lineNumber)}
                        aria-label={`Destacar linha ${lineNumber}`}
                        className={`w-8 pr-4 text-right select-none shrink-0 tabular-nums cursor-pointer focus-visible:outline-1 focus-visible:outline-[#10B981] ${
                          isHighlighted ? 'text-[#34D399] font-medium' : 'text-[#52647A] hover:text-[#9FB0C3]'
                        }`}
                      >
                        {lineNumber}
                      </button>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="w-8 pr-4 text-right text-[#52647A] select-none shrink-0 tabular-nums"
                      >
                        {lineNumber}
                      </span>
                    ))}
                  <span className="whitespace-pre flex-1">
                    {tokenizePythonLine(line, lineNumber)}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
}
