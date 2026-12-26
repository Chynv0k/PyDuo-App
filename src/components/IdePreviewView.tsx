import { useState } from 'react';
import { FileCode2, Hash, Info } from 'lucide-react';
import { DUO_ASSETS } from '../data/modules';
import { IDE_FILE_PREVIEWS } from '../data/idePreviews';
import { CodeSnippet } from './CodeSnippet';
import { DuoMascot } from './DuoMascot';

export function IdePreviewView() {
  const [selectedFileId, setSelectedFileId] = useState(IDE_FILE_PREVIEWS[0].id);
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const [fontSize, setFontSize] = useState<13 | 14 | 15>(14);
  const [selectedLine, setSelectedLine] = useState<number | null>(
    IDE_FILE_PREVIEWS[0].highlights[0]?.line ?? null,
  );
  const [bannerFailed, setBannerFailed] = useState(false);

  const activeFile =
    IDE_FILE_PREVIEWS.find((file) => file.id === selectedFileId) ??
    IDE_FILE_PREVIEWS[0];

  const activeHighlight =
    activeFile.highlights.find((item) => item.line === selectedLine) ?? null;

  function handleSelectFile(fileId: string) {
    setSelectedFileId(fileId);
    const nextFile = IDE_FILE_PREVIEWS.find((f) => f.id === fileId);
    setSelectedLine(nextFile?.highlights[0]?.line ?? null);
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="relative rounded-3xl overflow-hidden border border-[#1E2833] bg-[#0D1218]">
        {!bannerFailed && (
          <img
            src={DUO_ASSETS.workspaceVisual}
            alt="Ambiente escuro de programação do PyDuo"
            referrerPolicy="no-referrer"
            onError={() => setBannerFailed(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
        )}
        <div className="relative bg-gradient-to-r from-[#080B0E]/95 via-[#080B0E]/82 to-[#080B0E]/60 px-6 py-6 sm:px-8 sm:py-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-[62ch]">
            <p className="text-xs font-medium text-[#38BDF8]">
              Prévia visual · Sem execução ativa nesta etapa
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#EDF2F7]">
              Espaço de código PyDuo
            </h1>
            <p className="text-sm leading-relaxed text-[#B6C5D6]">
              Explore como o editor será organizado no futuro. Você pode alternar entre arquivos de exemplo, ajustar a tipografia e selecionar linhas comentadas pelo DUO.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 text-xs text-[#CBD5E1] shrink-0">
            <Info className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
            <span>Execução Python prevista para a próxima etapa</span>
          </div>
        </div>
      </div>

      {/* IDE Layout Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Explorer + Controls */}
        <div className="lg:col-span-4 space-y-4">
          <section className="p-4 rounded-2xl bg-[#10151B] border border-[#1E2833] space-y-3">
            <h2 className="text-xs font-semibold text-[#9FB0C3] tracking-wide px-1">
              Arquivos de exemplo
            </h2>
            <div className="space-y-1">
              {IDE_FILE_PREVIEWS.map((file) => {
                const isActive = file.id === activeFile.id;
                return (
                  <button
                    key={file.id}
                    type="button"
                    onClick={() => handleSelectFile(file.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`w-full min-h-[48px] px-3 py-2.5 rounded-xl flex items-start gap-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] ${
                      isActive
                        ? 'bg-[#10B981]/14 text-[#EDF2F7]'
                        : 'text-[#9FB0C3] hover:bg-[#161E27] hover:text-[#EDF2F7]'
                    }`}
                  >
                    <FileCode2
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        isActive ? 'text-[#34D399]' : 'text-[#6F8299]'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="font-mono text-xs font-medium truncate">
                        {file.fileName}
                      </p>
                      <p className="text-[11px] text-[#8093A8] truncate mt-0.5">
                        {file.folder} · {file.concept}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Real Working Display Preferences */}
          <section className="p-4 rounded-2xl bg-[#10151B] border border-[#1E2833] space-y-4">
            <h2 className="text-xs font-semibold text-[#9FB0C3] tracking-wide">
              Preferências de leitura
            </h2>

            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-[#CBD5E1] flex items-center gap-2">
                <Hash className="w-3.5 h-3.5 text-[#8FA2B7]" aria-hidden="true" />
                Números de linha
              </span>
              <button
                type="button"
                aria-pressed={showLineNumbers}
                onClick={() => setShowLineNumbers((prev) => !prev)}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] ${
                  showLineNumbers
                    ? 'bg-[#10B981]/16 text-[#34D399]'
                    : 'bg-[#161E27] text-[#9FB0C3]'
                }`}
              >
                {showLineNumbers ? 'Visíveis' : 'Ocultos'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-[#CBD5E1]">Tamanho da fonte</span>
              <div
                role="group"
                aria-label="Tamanho da fonte do código"
                className="flex items-center gap-1 p-1 rounded-lg bg-[#0A0E13] border border-[#1E2833]"
              >
                {([13, 14, 15] as const).map((size) => (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={fontSize === size}
                    onClick={() => setFontSize(size)}
                    className={`min-w-[36px] min-h-[30px] px-2 rounded-md font-mono text-xs tabular-nums transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#10B981] ${
                      fontSize === size
                        ? 'bg-[#1D2834] text-[#EDF2F7]'
                        : 'text-[#8093A8] hover:text-[#EDF2F7]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Code Viewer + DUO Explanation */}
        <div className="lg:col-span-8 space-y-4">
          <CodeSnippet
            title={`${activeFile.folder}/${activeFile.fileName}`}
            code={activeFile.code}
            showLineNumbers={showLineNumbers}
            fontSize={fontSize}
            highlightedLine={selectedLine}
            onLineSelect={(line) => setSelectedLine(line)}
          />

          {/* Line Annotation Selector */}
          <section className="p-5 rounded-2xl bg-[#10151B] border border-[#1E2833] space-y-4">
            <div className="flex items-start gap-3.5">
              <DuoMascot
                variant="compact"
                className="w-11 h-11 border border-[#24303E] shrink-0"
                alt="DUO explicando o código"
              />
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-semibold text-[#34D399]">
                  Análise conceitual do DUO
                </p>
                <p className="text-sm leading-relaxed text-[#CBD5E1]">
                  {activeHighlight
                    ? `Linha ${activeHighlight.line}: ${activeHighlight.note}`
                    : activeFile.duoExplanation}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#1A232D]">
              <span className="text-xs text-[#8FA2B7] mr-1">Pontos destacados:</span>
              {activeFile.highlights.map((item) => {
                const isSelected = selectedLine === item.line;
                return (
                  <button
                    key={item.line}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedLine(item.line)}
                    className={`min-h-[34px] px-3 rounded-lg font-mono text-xs tabular-nums transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] ${
                      isSelected
                        ? 'bg-[#10B981]/16 text-[#34D399]'
                        : 'bg-[#151D26] text-[#9FB0C3] hover:text-[#EDF2F7]'
                    }`}
                  >
                    Linha {item.line}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
