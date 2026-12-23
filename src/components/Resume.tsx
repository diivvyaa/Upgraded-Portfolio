import { useState } from 'react';
import { ChevronDown, Download, FileText } from 'lucide-react';
import { RESUME } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

interface ResumeProps {
  onNavigate: (sectionId: string) => void;
}

export function Resume({ onNavigate }: ResumeProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const hasResume = Boolean(RESUME.pdfUrl);

  return (
    <section
      id="resume"
      className="border-t border-[#DED4C5] bg-[#F2EBE1] py-14 md:py-18"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="10"
            title="Resume"
            subtitle="Curriculum vitae"
            className="mb-7 md:mb-8"
          />
        </Reveal>

        <Reveal>
          <div className="border border-[#DED4C5] bg-[#FFFDFA] p-6 sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[50ch] text-[15px] leading-[1.6] text-[#4D4742]">
                {RESUME.intro}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setPreviewOpen((prev) => !prev)}
                  aria-expanded={previewOpen}
                  className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#DED4C5] bg-[#FAF6F0] px-4 py-2 text-[13px] font-medium text-[#1C1817] hover:border-[#6E2130] hover:text-[#6E2130] transition-colors cursor-pointer"
                >
                  <span>Sections</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      previewOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {hasResume ? (
                  <a
                    href={RESUME.pdfUrl}
                    download={RESUME.fileName}
                    className="inline-flex min-h-[42px] items-center gap-2 bg-[#63222E] px-5 py-2 text-[13.5px] font-medium text-[#FAF8F4] hover:bg-[#4A1720] transition-colors"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                ) : (
                  <span className="inline-flex min-h-[42px] items-center gap-2 border border-[#D8D0C4] bg-[#F6F3EE] px-4 py-2 text-[13px] font-medium text-[#6B635C] select-none">
                    <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>PDF — Upload Pending</span>
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[42px] items-center bg-[#6E2130] px-4 py-2 text-[13px] font-medium text-[#FAF6F0] hover:bg-[#4F1520] transition-colors cursor-pointer"
                >
                  Request via Contact
                </button>
              </div>
            </div>

            {previewOpen && (
              <ul className="animate-panel-swap mt-5 grid grid-cols-1 gap-2 border-t border-[#ECE6DC] pt-5 text-[13.5px] text-[#2F2B28] sm:grid-cols-2">
                {RESUME.sectionsPreview.map((item) => (
                  <li
                    key={item}
                    className="border border-[#E4DACB] bg-[#FAF6F0] px-3.5 py-2"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
