import { CSSProperties, useCallback, useEffect, useState } from 'react';
import { AiAssistantSection } from './components/AiAssistantSection';
import { BackToTop } from './components/BackToTop';
import { CurriculumExplore } from './components/CurriculumExplore';
import { CurriculumMapSection } from './components/CurriculumMapSection';
import { DigitalLibrarySection } from './components/DigitalLibrarySection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { LearningOutcomesLookupSection } from './components/LearningOutcomesLookupSection';
import { ModalTarget, ModuleRoadmapModal } from './components/ModuleRoadmapModal';
import { ProjectIntro } from './components/ProjectIntro';
import { QuickAccessBar } from './components/QuickAccessBar';
import { ResearcherProfileModal } from './components/ResearcherProfileModal';
import { ResearchProcess } from './components/ResearchProcess';
import { ResearchResultsSection } from './components/ResearchResultsSection';
import { TopUtilityBar } from './components/TopUtilityBar';
import {
  ECOSYSTEM_MODULES,
  QuickAccessItem,
} from './data/uedData';
import { CurriculumSubjectId } from './data/curriculumMapData';

const ZOOM_STORAGE_KEY = 'ued_ai_zoom_level';
const MIN_ZOOM = 70;
const MAX_ZOOM = 150;
const ZOOM_STEP = 10;

type AppView =
  | 'home'
  | 'library'
  | 'assistant'
  | 'curriculum-map'
  | 'outcomes-lookup'
  | 'research-results';

const SECTION_TO_NAV_ID: Record<string, string> = {
  'trang-chu': 'trang-chu',
  'chuong-trinh': 'chuong-trinh',
  'quy-trinh': 'quy-trinh',
  'gioi-thieu': 'gioi-thieu',
};

const getInitialZoom = (): number => {
  try {
    const saved = window.localStorage.getItem(ZOOM_STORAGE_KEY);
    if (saved) {
      const parsed = Number.parseInt(saved, 10);
      if (
        !Number.isNaN(parsed) &&
        parsed >= MIN_ZOOM &&
        parsed <= MAX_ZOOM &&
        parsed % ZOOM_STEP === 0
      ) {
        return parsed;
      }
    }
  } catch {
    // Bỏ qua nếu trình duyệt chặn LocalStorage
  }
  return 100;
};

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [activeNav, setActiveNav] = useState<string>('trang-chu');
  const [modalTarget, setModalTarget] = useState<ModalTarget>(null);
  const [isResearcherModalOpen, setIsResearcherModalOpen] = useState(false);
  const [mapInitialSubject, setMapInitialSubject] = useState<CurriculumSubjectId>('tin-hoc');
  const [zoomPercent, setZoomPercent] = useState<number>(getInitialZoom);

  useEffect(() => {
    try {
      window.localStorage.setItem(ZOOM_STORAGE_KEY, String(zoomPercent));
    } catch {
      // Bỏ qua nếu trình duyệt chặn LocalStorage
    }
  }, [zoomPercent]);

  const handleZoomIn = useCallback(() => {
    setZoomPercent((prev) => Math.min(MAX_ZOOM, prev + ZOOM_STEP));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoomPercent((prev) => Math.max(MIN_ZOOM, prev - ZOOM_STEP));
  }, []);

  const handleZoomReset = useCallback(() => {
    setZoomPercent(100);
  }, []);

  useEffect(() => {
    if (activeView !== 'home') {
      setActiveNav(
        activeView === 'curriculum-map' || activeView === 'outcomes-lookup'
          ? 'chuong-trinh'
          : activeView === 'research-results'
            ? 'ket-qua-nghien-cuu'
            : 'tro-ly-ai'
      );
      return;
    }

    const sectionIds = Object.keys(SECTION_TO_NAV_ID);
    const handleScroll = () => {
      const scrollY = window.scrollY + 120;
      let current = 'trang-chu';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = SECTION_TO_NAV_ID[id];
        }
      }
      setActiveNav(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeView]);

  const openLibraryView = useCallback(() => {
    setModalTarget(null);
    setActiveView('library');
    setActiveNav('tro-ly-ai');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openAssistantView = useCallback(() => {
    setModalTarget(null);
    setActiveView('assistant');
    setActiveNav('tro-ly-ai');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openCurriculumMapView = useCallback((subject: CurriculumSubjectId = 'tin-hoc') => {
    setModalTarget(null);
    setMapInitialSubject(subject);
    setActiveView('curriculum-map');
    setActiveNav('chuong-trinh');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openOutcomesLookupView = useCallback(() => {
    setModalTarget(null);
    setActiveView('outcomes-lookup');
    setActiveNav('chuong-trinh');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openResearchResultsView = useCallback(() => {
    setModalTarget(null);
    setActiveView('research-results');
    setActiveNav('ket-qua-nghien-cuu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigate = useCallback(
    (href: string, moduleId?: string) => {
      if (moduleId === '02' || href === '#tro-ly-ai-page') {
        openAssistantView();
        return;
      }

      if (moduleId === '03' || href === '#kho-tai-lieu-so') {
        openLibraryView();
        return;
      }

      if (href === '#ban-do-tin-hoc') {
        openCurriculumMapView('tin-hoc');
        return;
      }

      if (href === '#ban-do-cong-nghe') {
        openCurriculumMapView('cong-nghe');
        return;
      }

      if (moduleId === '04' || href === '#ban-do-chuong-trinh') {
        openCurriculumMapView('tin-hoc');
        return;
      }

      if (moduleId === '05' || href === '#tra-cuu-yeu-cau-can-dat') {
        openOutcomesLookupView();
        return;
      }

      if (moduleId === '10' || href === '#ket-qua-nghien-cuu-page') {
        openResearchResultsView();
        return;
      }

      if (href === '#nguoi-thuc-hien') {
        setIsResearcherModalOpen(true);
        return;
      }

      if (href === '#he-sinh-thai' && !moduleId) {
        openAssistantView();
        return;
      }

      if (moduleId) {
        const found = ECOSYSTEM_MODULES.find((m) => m.id === moduleId);
        if (found) {
          setModalTarget({ type: 'module', data: found });
        }
        if (href === '#he-sinh-thai') {
          return;
        }
      }

      const cleanId = href.replace('#', '');
      const scrollToTarget = () => {
        const targetEl = document.getElementById(cleanId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (cleanId === 'trang-chu') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      };

      if (activeView !== 'home') {
        setActiveView('home');
        window.setTimeout(scrollToTarget, 60);
      } else {
        scrollToTarget();
      }

      if (SECTION_TO_NAV_ID[cleanId]) {
        setActiveNav(SECTION_TO_NAV_ID[cleanId]);
      }
    },
    [
      activeView,
      openAssistantView,
      openCurriculumMapView,
      openLibraryView,
      openOutcomesLookupView,
      openResearchResultsView,
    ]
  );

  const handleQuickAccess = useCallback(
    (item: QuickAccessItem) => {
      handleNavigate(item.targetId, item.moduleId);
    },
    [handleNavigate]
  );

  const supportsCssZoom =
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('zoom', '1.1');

  const zoomScale = zoomPercent / 100;
  const zoomWrapperStyle: CSSProperties =
    zoomPercent === 100
      ? {}
      : supportsCssZoom
        ? { zoom: zoomScale }
        : {
            transform: `scale(${zoomScale})`,
            transformOrigin: 'top left',
            width: `${100 / zoomScale}%`,
          };

  return (
    <div
      className={
        activeView === 'assistant'
          ? 'min-h-screen sm:h-screen sm:overflow-hidden flex flex-col bg-white text-[#102B46] overflow-x-clip'
          : 'min-h-screen flex flex-col bg-white text-[#102B46] overflow-x-clip'
      }
    >
      {/* Thanh thông tin đầu trang giữ nguyên kích thước, không bị thu nhỏ theo vùng Zoom */}
      <TopUtilityBar
        zoomPercent={zoomPercent}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onZoomReset={handleZoomReset}
      />

      {/* Toàn bộ nội dung website chịu tác động của công cụ Zoom */}
      <div id="zoom-root" className="flex-1 min-h-0 flex flex-col" style={zoomWrapperStyle}>
        <Header
          activeSection={activeNav}
          onNavigate={handleNavigate}
          onOpenResearcherProfile={() => setIsResearcherModalOpen(true)}
        />

        {activeView === 'assistant' ? (
          <main className="flex-1 min-h-0 flex flex-col">
            <AiAssistantSection
              onBackHome={() => handleNavigate('#trang-chu')}
              onOpenLibrary={openLibraryView}
            />
          </main>
        ) : activeView === 'library' ? (
          <main className="flex-1 flex flex-col">
            <DigitalLibrarySection onBackHome={() => handleNavigate('#trang-chu')} />
          </main>
        ) : activeView === 'research-results' ? (
          <main className="flex-1 flex flex-col">
            <ResearchResultsSection onBackHome={() => handleNavigate('#trang-chu')} />
          </main>
        ) : activeView === 'curriculum-map' || activeView === 'outcomes-lookup' ? (
          <main className="flex-1 flex flex-col">
            <div className="w-full bg-white border-b border-[#102B46]/15">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-bold text-[#102B46]/70">
                    Phân hệ Chương trình:
                  </span>
                  <div
                    role="tablist"
                    aria-label="Chuyển đổi phân hệ Chương trình"
                    className="inline-flex p-1 bg-[#F7F6F2] border border-[#102B46]/15 rounded-lg gap-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeView === 'curriculum-map'}
                      onClick={() => openCurriculumMapView(mapInitialSubject)}
                      className={`px-3.5 py-1.5 text-xs font-bold rounded transition-colors cursor-pointer whitespace-nowrap ${
                        activeView === 'curriculum-map'
                          ? 'bg-[#164B82] text-white'
                          : 'text-[#102B46] hover:bg-white'
                      }`}
                    >
                      {mapInitialSubject === 'tin-hoc'
                        ? 'Chương trình môn Tin học'
                        : 'Chương trình môn Công nghệ'}
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeView === 'outcomes-lookup'}
                      onClick={openOutcomesLookupView}
                      className={`px-3.5 py-1.5 text-xs font-bold rounded transition-colors cursor-pointer whitespace-nowrap ${
                        activeView === 'outcomes-lookup'
                          ? 'bg-[#164B82] text-white'
                          : 'text-[#102B46] hover:bg-white'
                      }`}
                    >
                      Tra cứu yêu cầu cần đạt
                    </button>
                  </div>
                </div>

                <span className="text-xs text-[#102B46]/60 hidden sm:inline">
                  CTGDPT 2018 · {mapInitialSubject === 'tin-hoc' ? 'Môn Tin học' : 'Môn Công nghệ'} (Lớp 3–5)
                </span>
              </div>
            </div>

            {activeView === 'curriculum-map' ? (
              <CurriculumMapSection
                initialSubject={mapInitialSubject}
                onSubjectChange={setMapInitialSubject}
                onBackHome={() => handleNavigate('#trang-chu')}
              />
            ) : (
              <LearningOutcomesLookupSection
                onBackHome={() => handleNavigate('#trang-chu')}
              />
            )}
          </main>
        ) : (
          <main className="flex-1 ued-page-enter">
            <HeroBanner onExploreClick={() => handleNavigate('#chuong-trinh')} />
            <QuickAccessBar onSelectItem={handleQuickAccess} />
            <CurriculumExplore onOpenCurriculumMap={openCurriculumMapView} />
            <ResearchProcess />
            <ProjectIntro />
          </main>
        )}

        {activeView !== 'assistant' && (
          <Footer onNavigate={(href) => handleNavigate(href)} />
        )}
      </div>

      {activeView !== 'assistant' && <BackToTop />}

      <ResearcherProfileModal
        isOpen={isResearcherModalOpen}
        onClose={() => setIsResearcherModalOpen(false)}
      />

      <ModuleRoadmapModal
        target={modalTarget}
        onClose={() => setModalTarget(null)}
        onNavigateSection={(href) => handleNavigate(href)}
      />
    </div>
  );
}
