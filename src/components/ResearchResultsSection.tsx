import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Compass,
  FileCheck2,
  GitCompare,
  Info,
  Layers,
  Lightbulb,
  PieChart as PieChartIcon,
  ShieldAlert,
  Sparkles,
  Table2,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  CHART1_SUMMARY,
  CHART1_V1_V2_DATA,
  CHART2_SUMMARY,
  CHART2_V2_V3_DATA,
  CHART3_SUMMARY,
  CHART3_V2_ERRORS_DATA,
  CHART4_SUMMARY,
  CHART4_UED_AI_DONUT,
  CHART4_UED_AI_QUESTIONS,
  DETAILED_SCORES_20,
  DEVELOPMENT_STAGES,
  OVERVIEW_STATS,
  RESEARCH_CONCLUSIONS,
  SCORING_RUBRIC,
  UED_AI_LIMITATIONS,
  V1_LIMITATIONS,
  V2_ERROR_DETAILS,
  V3_FIX_COMPARISON,
} from '../data/researchResultsData';
import { BenchmarkQuestionsPanel } from './BenchmarkQuestionsPanel';

interface ResearchResultsSectionProps {
  onBackHome: () => void;
}

type PastelKey = 'blue' | 'lavender' | 'mint' | 'pink' | 'cream';

const PASTEL_STYLES: Record<
  PastelKey,
  {
    bg: string;
    border: string;
    accent: string;
    text: string;
    iconBg: string;
  }
> = {
  blue: {
    bg: '#E7F1FF',
    border: '#9BC1F7',
    accent: '#1854A6',
    text: '#102B46',
    iconBg: 'rgba(255,255,255,0.88)',
  },
  lavender: {
    bg: '#F1E9FC',
    border: '#C6A8F5',
    accent: '#5F32AC',
    text: '#102B46',
    iconBg: 'rgba(255,255,255,0.88)',
  },
  mint: {
    bg: '#E5F5ED',
    border: '#84D4B2',
    accent: '#0F6B47',
    text: '#102B46',
    iconBg: 'rgba(255,255,255,0.88)',
  },
  pink: {
    bg: '#FCE8F0',
    border: '#EEA0C3',
    accent: '#A3215A',
    text: '#102B46',
    iconBg: 'rgba(255,255,255,0.88)',
  },
  cream: {
    bg: '#FFF3D9',
    border: '#EAC066',
    accent: '#945606',
    text: '#102B46',
    iconBg: 'rgba(255,255,255,0.9)',
  },
};

const STAT_ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  docs: BookOpen,
  questions: ClipboardList,
  groups: Layers,
  stages: TrendingUp,
};

const CONCLUSION_ICONS: Record<
  string,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  achieved: Award,
  improvement: TrendingUp,
  limitations: AlertTriangle,
  lessons: Lightbulb,
};

const SECTION_ANCHORS = [
  { id: 'kq-tong-quan', label: 'Tổng quan' },
  { id: 'kq-bieu-do', label: 'Biểu đồ kết quả' },
  { id: 'kq-phan-tich-loi', label: 'Phân tích lỗi AI' },
  { id: 'kq-bang-diem', label: 'Bảng điểm 20 câu' },
  { id: 'kq-ket-luan', label: 'Nhận xét & Kết luận' },
] as const;

type ErrorPanelId = 'v1' | 'v2' | 'v3' | 'ued-ai';
type ScoreFilterMode = 'all' | 'has-v3' | 'has-ued-ai';

interface TooltipPayloadEntry {
  name?: string;
  value?: number | string;
  color?: string;
  payload?: Record<string, unknown>;
}

const ChartTooltipBox: React.FC<{
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  label?: string;
  unit?: string;
  subtitleKey?: string;
}> = ({ active, payload, label, unit = 'điểm', subtitleKey }) => {
  if (!active || !payload || payload.length === 0) return null;

  const extraDesc =
    subtitleKey && payload[0]?.payload && typeof payload[0].payload[subtitleKey] === 'string'
      ? (payload[0].payload[subtitleKey] as string)
      : null;

  return (
    <div className="bg-white border border-[#102B46]/15 rounded-xl px-3.5 py-2.5 shadow-[0_10px_24px_rgba(16,43,70,0.14)] text-xs max-w-[260px]">
      {label && <p className="font-extrabold text-[#102B46] mb-1">{label}</p>}
      {extraDesc && <p className="text-[11px] text-[#102B46]/75 mb-1.5 leading-snug">{extraDesc}</p>}
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div key={`${entry.name ?? idx}`} className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 text-[#102B46]/80">
              <span
                className="w-2.5 h-2.5 rounded-sm shrink-0"
                style={{ backgroundColor: entry.color || '#6AA8F5' }}
                aria-hidden="true"
              />
              <span>{entry.name}</span>
            </span>
            <span className="font-bold text-[#102B46] tabular-nums">
              {entry.value} {unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ResearchResultsSection: React.FC<ResearchResultsSectionProps> = ({
  onBackHome,
}) => {
  const [openErrorPanels, setOpenErrorPanels] = useState<Record<ErrorPanelId, boolean>>({
    v1: false,
    v2: true,
    v3: true,
    'ued-ai': false,
  });

  const [isScoreTableExpanded, setIsScoreTableExpanded] = useState(false);
  const [scoreFilter, setScoreFilter] = useState<ScoreFilterMode>('all');

  const toggleErrorPanel = (panelId: ErrorPanelId) => {
    setOpenErrorPanels((prev) => ({ ...prev, [panelId]: !prev[panelId] }));
  };

  const allErrorPanelsOpen = Object.values(openErrorPanels).every(Boolean);

  const handleToggleAllErrorPanels = () => {
    const nextState = !allErrorPanelsOpen;
    setOpenErrorPanels({
      v1: nextState,
      v2: nextState,
      v3: nextState,
      'ued-ai': nextState,
    });
  };

  const filteredScores = useMemo(() => {
    if (scoreFilter === 'has-v3') {
      return DETAILED_SCORES_20.filter((row) => row.v3 !== null);
    }
    if (scoreFilter === 'has-ued-ai') {
      return DETAILED_SCORES_20.filter((row) => row.uedAi !== null);
    }
    return DETAILED_SCORES_20;
  }, [scoreFilter]);

  const visibleScoreRows = useMemo(() => {
    if (scoreFilter !== 'all' || isScoreTableExpanded) {
      return filteredScores;
    }
    return filteredScores.slice(0, 8);
  }, [filteredScores, isScoreTableExpanded, scoreFilter]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="ket-qua-nghien-cuu-page"
      className="w-full flex-1 bg-[#F7F6F2] py-6 sm:py-8 px-4 sm:px-6 lg:px-8 ued-page-enter"
      aria-label="Kết quả nghiên cứu"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* =================================================================== */}
        {/* HEADER DASHBOARD                                                    */}
        {/* =================================================================== */}
        <header className="bg-[#164B82] text-white rounded-2xl border-2 border-[#102B46] shadow-[0_12px_32px_rgba(16,43,70,0.14)] overflow-hidden">
          <div className="px-5 sm:px-8 py-6 sm:py-7">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/15">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#102B46] hover:bg-[#0b1f33] text-white text-xs font-bold border border-[#D9A62E]/70 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9A62E]"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#D9A62E]" aria-hidden="true" />
                <span>Quay lại Trang chủ</span>
              </button>

              <span className="text-xs font-semibold text-[#D9A62E] tracking-wide">
                CTGDPT 2018 · Tin học &amp; Công nghệ cấp tiểu học
              </span>
            </div>

            <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D9A62E]">
                  Báo cáo thực nghiệm &amp; Thống kê đánh giá
                </p>
                <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-white text-balance">
                  Kết quả nghiên cứu Trợ lý UED AI
                </h1>
                <p className="mt-2 text-sm sm:text-[15px] text-white/85 leading-relaxed">
                  Tổng hợp số liệu kiểm thử, phân tích lỗi và theo dõi hiệu quả cải tiến qua bốn
                  giai đoạn phát triển từ NotebookLM (V1, V2, V3) đến website UED AI tích hợp
                  Gemini và RAG.
                </p>
              </div>

              {/* Thanh nhảy mục nhanh trên dashboard cuộn dọc */}
              <nav
                aria-label="Điều hướng nội dung kết quả nghiên cứu"
                className="flex flex-wrap gap-1.5"
              >
                {SECTION_ANCHORS.map((anchor) => (
                  <button
                    key={anchor.id}
                    type="button"
                    onClick={() => scrollToSection(anchor.id)}
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {anchor.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>
          <div className="h-1.5 w-full bg-gradient-to-r from-[#6DA6F2] via-[#9C84E8] via-[#57C296] to-[#EBB34B]" />
        </header>

        {/* =================================================================== */}
        {/* II. TỔNG QUAN NGHIÊN CỨU                                            */}
        {/* =================================================================== */}
        <section id="kq-tong-quan" className="space-y-6 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#102B46]/12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#1854A6]">
                Tổng quan nghiên cứu
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#102B46]">
                Quy mô kiểm thử, lộ trình phát triển và thang đánh giá
              </h2>
            </div>
            <span className="text-xs text-[#102B46]/65 tabular-nums">
              Thang tối đa 10 điểm / câu · Tổng bộ 200 điểm
            </span>
          </div>

          {/* 4 thẻ thống kê nhỏ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {OVERVIEW_STATS.map((stat) => {
              const theme = PASTEL_STYLES[stat.themeKey];
              const Icon = STAT_ICONS[stat.id] || BarChart3;
              return (
                <article
                  key={stat.id}
                  style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                  className="rounded-2xl border-2 p-5 flex flex-col justify-between shadow-[0_6px_18px_-10px_rgba(16,43,70,0.16)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-3xl sm:text-4xl font-extrabold tabular-nums leading-none text-[#102B46]">
                      {stat.value}
                    </span>
                    <span
                      className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: theme.iconBg,
                        borderColor: theme.border,
                        color: theme.accent,
                      }}
                      aria-hidden="true"
                    >
                      <Icon className="w-5 h-5" strokeWidth={2} />
                    </span>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-sm font-extrabold text-[#102B46] leading-snug">
                      {stat.label}
                    </h3>
                    <p className="mt-1 text-xs text-[#102B46]/75 leading-relaxed">
                      {stat.detail}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Quá trình phát triển (4 giai đoạn) + Thang điểm 4 tiêu chí */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Quá trình phát triển */}
            <div className="lg:col-span-8 bg-white rounded-2xl border border-[#102B46]/12 p-5 sm:p-6 shadow-[0_4px_16px_rgba(16,43,70,0.04)] flex flex-col justify-between">
              <div className="flex items-center gap-2.5 pb-3 border-b border-[#102B46]/10">
                <Compass className="w-4 h-4 text-[#1854A6]" aria-hidden="true" />
                <h3 className="text-base font-extrabold text-[#102B46]">
                  Quá trình phát triển 4 giai đoạn
                </h3>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {DEVELOPMENT_STAGES.map((stage, index) => {
                  const theme = PASTEL_STYLES[stage.themeKey];
                  return (
                    <div
                      key={stage.code}
                      style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                      className="rounded-xl border p-4 flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-sm font-extrabold tracking-tight"
                          style={{ color: theme.accent }}
                        >
                          {stage.code}
                        </span>
                        <span className="text-[11px] font-bold text-[#102B46]/60 tabular-nums">
                          Giai đoạn 0{index + 1}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[13.5px] font-bold text-[#102B46]">
                        {stage.title}
                      </p>
                      <p className="mt-1 text-xs text-[#102B46]/80 leading-relaxed">
                        {stage.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Thang điểm mỗi câu hỏi */}
            <div className="lg:col-span-4 bg-white rounded-2xl border border-[#102B46]/12 p-5 sm:p-6 shadow-[0_4px_16px_rgba(16,43,70,0.04)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#102B46]/10">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-[#0F6B47]" aria-hidden="true" />
                    <h3 className="text-base font-extrabold text-[#102B46]">
                      Thang điểm mỗi câu hỏi
                    </h3>
                  </div>
                  <span className="text-xs font-extrabold text-[#1854A6] tabular-nums">
                    10 điểm
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {SCORING_RUBRIC.map((item) => {
                    const theme = PASTEL_STYLES[item.themeKey];
                    const widthPercent = (item.maxPoints / 10) * 100;
                    return (
                      <div key={item.name} className="space-y-1.5">
                        <div className="flex items-center justify-between text-[13px]">
                          <span className="font-semibold text-[#102B46]">{item.name}</span>
                          <span
                            className="font-extrabold tabular-nums"
                            style={{ color: theme.accent }}
                          >
                            {item.maxPoints} điểm
                          </span>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-[#F1F3F6] overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${widthPercent}%`,
                              backgroundColor: theme.border,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <p className="mt-4 pt-3 border-t border-[#102B46]/10 text-xs text-[#102B46]/70 leading-relaxed">
                Mỗi câu trả lời được chấm theo 4 tiêu chí độc lập để kiểm soát cả độ đúng kiến
                thức lẫn tính trung thực dẫn nguồn.
              </p>
            </div>
          </div>
        </section>

        {/* =================================================================== */}
        {/* BỘ 20 CÂU HỎI KIỂM THỬ (MẶC ĐỊNH THU GỌN)                           */}
        {/* =================================================================== */}
        <BenchmarkQuestionsPanel />

        {/* =================================================================== */}
        {/* III. BIỂU ĐỒ KẾT QUẢ NGHIÊN CỨU                                     */}
        {/* =================================================================== */}
        <section id="kq-bieu-do" className="space-y-6 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#102B46]/12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#5F32AC]">
                Trực quan hóa số liệu thực nghiệm
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#102B46]">
                Biểu đồ kết quả nghiên cứu
              </h2>
            </div>
            <span className="text-xs text-[#102B46]/65">
              Rê chuột vào các cột hoặc phần biểu đồ để xem chi tiết số liệu
            </span>
          </div>

          {/* Hàng 1: Biểu đồ 1 & Biểu đồ 2 */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
            {/* BIỂU ĐỒ 1: V1 vs V2 */}
            <article className="bg-white rounded-2xl border border-[#102B46]/12 p-5 sm:p-6 shadow-[0_6px_22px_-12px_rgba(24,84,166,0.18)] flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-[#1854A6]">Biểu đồ 1</p>
                    <h3 className="mt-0.5 text-lg font-extrabold text-[#102B46]">
                      So sánh kết quả kiểm thử V1 và V2
                    </h3>
                    <p className="mt-1 text-xs text-[#102B46]/70">
                      Điểm theo 4 nhóm câu hỏi (điểm tối đa mỗi nhóm: 50 điểm)
                    </p>
                  </div>
                  <span className="w-10 h-10 rounded-xl bg-[#E7F1FF] border border-[#9BC1F7] text-[#1854A6] flex items-center justify-center shrink-0">
                    <BarChart3 className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>

                {/* Chỉ số tổng hợp */}
                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl bg-[#E7F1FF] border border-[#9BC1F7] px-3 py-2.5">
                    <p className="text-[11px] font-bold text-[#1854A6]">Phiên bản V1</p>
                    <p className="mt-0.5 text-base sm:text-lg font-extrabold text-[#102B46] tabular-nums">
                      {CHART1_SUMMARY.v1Total}/{CHART1_SUMMARY.maxTotal}
                    </p>
                    <p className="text-[11.5px] font-semibold text-[#102B46]/75 tabular-nums">
                      Đạt {CHART1_SUMMARY.v1Percent}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F1E9FC] border border-[#C6A8F5] px-3 py-2.5">
                    <p className="text-[11px] font-bold text-[#5F32AC]">Phiên bản V2</p>
                    <p className="mt-0.5 text-base sm:text-lg font-extrabold text-[#102B46] tabular-nums">
                      {CHART1_SUMMARY.v2Total}/{CHART1_SUMMARY.maxTotal}
                    </p>
                    <p className="text-[11.5px] font-semibold text-[#102B46]/75 tabular-nums">
                      Đạt {CHART1_SUMMARY.v2Percent}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#FCE8F0] border border-[#EEA0C3] px-3 py-2.5">
                    <p className="text-[11px] font-bold text-[#A3215A]">Chênh lệch</p>
                    <p className="mt-0.5 text-base sm:text-lg font-extrabold text-[#102B46] tabular-nums">
                      −4 điểm
                    </p>
                    <p className="text-[11.5px] font-semibold text-[#102B46]/75 tabular-nums">
                      −2 điểm %
                    </p>
                  </div>
                </div>

                {/* Biểu đồ Recharts cột ghép V1 & V2 */}
                <div className="mt-5 h-[280px] w-full">
                  <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                    <BarChart
                      data={CHART1_V1_V2_DATA}
                      margin={{ top: 22, right: 12, left: -12, bottom: 4 }}
                      barGap={6}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E9F0" vertical={false} />
                      <XAxis
                        dataKey="group"
                        tick={{ fill: '#102B46', fontSize: 12, fontWeight: 600 }}
                        axisLine={{ stroke: '#CBD5E1' }}
                        tickLine={false}
                      />
                      <YAxis
                        domain={[0, 55]}
                        ticks={[0, 10, 20, 30, 40, 50]}
                        tick={{ fill: '#475569', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        cursor={{ fill: 'rgba(231, 241, 255, 0.45)' }}
                        content={<ChartTooltipBox unit="điểm" />}
                      />
                      <Legend
                        wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
                        iconType="circle"
                      />
                      <Bar
                        dataKey="v1"
                        name="V1 (NotebookLM ban đầu)"
                        fill="#6AA8F5"
                        radius={[8, 8, 0, 0]}
                        maxBarSize={36}
                        isAnimationActive
                        animationDuration={750}
                      >
                        <LabelList
                          dataKey="v1"
                          position="top"
                          fill="#1854A6"
                          fontSize={11}
                          fontWeight={700}
                        />
                      </Bar>
                      <Bar
                        dataKey="v2"
                        name="V2 (Cải tiến prompt)"
                        fill="#A48CF2"
                        radius={[8, 8, 0, 0]}
                        maxBarSize={36}
                        isAnimationActive
                        animationDuration={850}
                      >
                        <LabelList
                          dataKey="v2"
                          position="top"
                          fill="#5F32AC"
                          fontSize={11}
                          fontWeight={700}
                        />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Ghi chú bắt buộc */}
              <div className="rounded-xl bg-[#FFF3D9] border border-[#EAC066] px-4 py-3 flex items-start gap-2.5 text-xs text-[#102B46]/90 leading-relaxed">
                <Info className="w-4 h-4 text-[#945606] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  <strong className="text-[#945606]">Lưu ý phương pháp:</strong>{' '}
                  {CHART1_SUMMARY.requiredNote}
                </p>
              </div>
            </article>

            {/* BIỂU ĐỒ 2: V2 vs V3 */}
            <article className="bg-white rounded-2xl border border-[#102B46]/12 p-5 sm:p-6 shadow-[0_6px_22px_-12px_rgba(15,107,71,0.18)] flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-[#0F6B47]">Biểu đồ 2</p>
                    <h3 className="mt-0.5 text-lg font-extrabold text-[#102B46]">
                      Hiệu quả cải tiến V2 và V3
                    </h3>
                    <p className="mt-1 text-xs text-[#102B46]/70">
                      Đối chiếu trên 4 câu hỏi trọng tâm (Q09, Q10, Q14, Q15 · thang 10 điểm/câu)
                    </p>
                  </div>
                  <span className="w-10 h-10 rounded-xl bg-[#E5F5ED] border border-[#84D4B2] text-[#0F6B47] flex items-center justify-center shrink-0">
                    <GitCompare className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>

                {/* Chỉ số nổi bật */}
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div className="rounded-xl bg-[#F1E9FC] border border-[#C6A8F5] px-3 py-2.5">
                    <p className="text-[11px] font-bold text-[#5F32AC]">V2 (4 câu)</p>
                    <p className="mt-0.5 text-base font-extrabold text-[#102B46] tabular-nums">
                      30/40
                    </p>
                    <p className="text-[11px] font-semibold text-[#102B46]/75 tabular-nums">
                      Đạt 75%
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#E5F5ED] border border-[#84D4B2] px-3 py-2.5">
                    <p className="text-[11px] font-bold text-[#0F6B47]">V3 (4 câu)</p>
                    <p className="mt-0.5 text-base font-extrabold text-[#102B46] tabular-nums">
                      33/40
                    </p>
                    <p className="text-[11px] font-semibold text-[#102B46]/75 tabular-nums">
                      Đạt 82,5%
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#E7F1FF] border border-[#9BC1F7] px-3 py-2.5">
                    <p className="text-[11px] font-bold text-[#1854A6]">Mức tăng điểm</p>
                    <p className="mt-0.5 text-base font-extrabold text-[#102B46] tabular-nums">
                      {CHART2_SUMMARY.pointGain}
                    </p>
                    <p className="text-[11px] font-semibold text-[#102B46]/75">Trên 4 câu</p>
                  </div>
                  <div className="rounded-xl bg-[#FFF3D9] border border-[#EAC066] px-3 py-2.5">
                    <p className="text-[11px] font-bold text-[#945606]">Tỷ lệ tăng</p>
                    <p className="mt-0.5 text-base font-extrabold text-[#102B46] tabular-nums">
                      +7,5%
                    </p>
                    <p className="text-[11px] font-semibold text-[#102B46]/75">Điểm phần trăm</p>
                  </div>
                </div>

                {/* Biểu đồ Recharts cột ghép V2 & V3 */}
                <div className="mt-5 h-[280px] w-full">
                  <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                    <BarChart
                      data={CHART2_V2_V3_DATA}
                      margin={{ top: 22, right: 12, left: -12, bottom: 4 }}
                      barGap={8}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E9F0" vertical={false} />
                      <XAxis
                        dataKey="question"
                        tick={{ fill: '#102B46', fontSize: 12, fontWeight: 700 }}
                        axisLine={{ stroke: '#CBD5E1' }}
                        tickLine={false}
                      />
                      <YAxis
                        domain={[0, 10]}
                        ticks={[0, 2, 4, 6, 8, 10]}
                        tick={{ fill: '#475569', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        cursor={{ fill: 'rgba(229, 245, 237, 0.45)' }}
                        content={<ChartTooltipBox unit="điểm" />}
                      />
                      <Legend
                        wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
                        iconType="circle"
                      />
                      <Bar
                        dataKey="v2"
                        name="Phiên bản V2"
                        fill="#A48CF2"
                        radius={[8, 8, 0, 0]}
                        maxBarSize={38}
                        isAnimationActive
                        animationDuration={750}
                      >
                        <LabelList
                          dataKey="v2"
                          position="top"
                          fill="#5F32AC"
                          fontSize={11}
                          fontWeight={700}
                        />
                      </Bar>
                      <Bar
                        dataKey="v3"
                        name="Phiên bản V3 (Tái cấu trúc kho)"
                        fill="#57C296"
                        radius={[8, 8, 0, 0]}
                        maxBarSize={38}
                        isAnimationActive
                        animationDuration={850}
                      >
                        <LabelList
                          dataKey="v3"
                          position="top"
                          fill="#0F6B47"
                          fontSize={11}
                          fontWeight={700}
                        />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-xl bg-[#FFF3D9] border border-[#EAC066] px-4 py-3 flex items-start gap-2.5 text-xs text-[#102B46]/90 leading-relaxed">
                <Info className="w-4 h-4 text-[#945606] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  <strong className="text-[#945606]">Điều kiện đối chứng:</strong>{' '}
                  {CHART2_SUMMARY.note}
                </p>
              </div>
            </article>
          </div>

          {/* Hàng 2: Biểu đồ 3 & Biểu đồ 4 */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
            {/* BIỂU ĐỒ 3: Thống kê lỗi AI phiên bản V2 (Thanh ngang) */}
            <article className="bg-white rounded-2xl border border-[#102B46]/12 p-5 sm:p-6 shadow-[0_6px_22px_-12px_rgba(163,33,90,0.16)] flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-[#A3215A]">Biểu đồ 3</p>
                    <h3 className="mt-0.5 text-lg font-extrabold text-[#102B46]">
                      Thống kê lỗi AI phiên bản V2
                    </h3>
                    <p className="mt-1 text-xs text-[#102B46]/70">
                      {CHART3_SUMMARY.totalOccurrences} lượt ghi nhận mã lỗi trên{' '}
                      {CHART3_SUMMARY.affectedQuestions} (sắp xếp giảm dần)
                    </p>
                  </div>
                  <span className="w-10 h-10 rounded-xl bg-[#FCE8F0] border border-[#EEA0C3] text-[#A3215A] flex items-center justify-center shrink-0">
                    <ShieldAlert className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>

                {/* Biểu đồ thanh ngang */}
                <div className="mt-4 h-[260px] w-full">
                  <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                    <BarChart
                      data={CHART3_V2_ERRORS_DATA}
                      layout="vertical"
                      margin={{ top: 8, right: 34, left: 6, bottom: 4 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E9F0" horizontal={false} />
                      <XAxis
                        type="number"
                        domain={[0, 10]}
                        ticks={[0, 2, 4, 6, 8, 10]}
                        tick={{ fill: '#475569', fontSize: 11 }}
                        axisLine={{ stroke: '#CBD5E1' }}
                        tickLine={false}
                      />
                      <YAxis
                        type="category"
                        dataKey="code"
                        width={46}
                        tick={{ fill: '#102B46', fontSize: 12, fontWeight: 800 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        cursor={{ fill: 'rgba(252, 232, 240, 0.45)' }}
                        content={
                          <ChartTooltipBox unit="lượt" subtitleKey="description" />
                        }
                      />
                      <Bar
                        dataKey="count"
                        name="Số lượt ghi nhận"
                        radius={[0, 8, 8, 0]}
                        maxBarSize={30}
                        isAnimationActive
                        animationDuration={800}
                      >
                        {CHART3_V2_ERRORS_DATA.map((entry) => (
                          <Cell key={entry.code} fill={entry.fill} />
                        ))}
                        <LabelList
                          dataKey="count"
                          position="right"
                          fill="#102B46"
                          fontSize={12}
                          fontWeight={700}
                          formatter={(val: unknown) => `${val} lượt`}
                        />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Chú giải mô tả từng mã lỗi */}
                <div className="mt-3 pt-3 border-t border-[#102B46]/10 space-y-2">
                  {CHART3_V2_ERRORS_DATA.map((item) => (
                    <div
                      key={item.code}
                      className="flex items-start justify-between gap-3 text-xs"
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        <span
                          className="mt-1 w-2.5 h-2.5 rounded-sm shrink-0"
                          style={{ backgroundColor: item.fill }}
                          aria-hidden="true"
                        />
                        <span className="font-mono font-extrabold text-[#102B46] shrink-0">
                          {item.code}
                        </span>
                        <span className="text-[#102B46]/80 leading-snug">
                          {item.description}
                        </span>
                      </div>
                      <span className="font-bold text-[#102B46] tabular-nums shrink-0">
                        {item.count} lượt
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-[#FCE8F0] border border-[#EEA0C3] px-4 py-3 flex items-start gap-2.5 text-xs text-[#102B46]/90 leading-relaxed">
                <Info className="w-4 h-4 text-[#A3215A] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  {CHART3_SUMMARY.notes.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            </article>

            {/* BIỂU ĐỒ 4: Kết quả kiểm thử website UED AI (Donut + BarChart) */}
            <article className="bg-white rounded-2xl border border-[#102B46]/12 p-5 sm:p-6 shadow-[0_6px_22px_-12px_rgba(24,84,166,0.18)] flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-[#1854A6]">Biểu đồ 4</p>
                    <h3 className="mt-0.5 text-lg font-extrabold text-[#102B46]">
                      Kết quả kiểm thử website UED AI
                    </h3>
                    <p className="mt-1 text-xs text-[#102B46]/70">
                      Biểu đồ tỷ lệ đạt điểm tổng và chi tiết từng câu hỏi đã kiểm thử
                    </p>
                  </div>
                  <span className="w-10 h-10 rounded-xl bg-[#E7F1FF] border border-[#9BC1F7] text-[#1854A6] flex items-center justify-center shrink-0">
                    <PieChartIcon className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>

                {/* 4 chỉ số tổng quan của UED AI */}
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div className="rounded-xl bg-[#E5F5ED] border border-[#84D4B2] px-3 py-2.5">
                    <p className="text-[11px] font-bold text-[#0F6B47]">Tổng điểm</p>
                    <p className="mt-0.5 text-base font-extrabold text-[#102B46] tabular-nums">
                      {CHART4_SUMMARY.totalScore}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#E7F1FF] border border-[#9BC1F7] px-3 py-2.5">
                    <p className="text-[11px] font-bold text-[#1854A6]">Tỷ lệ đạt</p>
                    <p className="mt-0.5 text-base font-extrabold text-[#102B46] tabular-nums">
                      {CHART4_SUMMARY.achievedPercent}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#FCE8F0] border border-[#EEA0C3] px-3 py-2.5">
                    <p className="text-[11px] font-bold text-[#A3215A]">Điểm bị trừ</p>
                    <p className="mt-0.5 text-base font-extrabold text-[#102B46] tabular-nums">
                      {CHART4_SUMMARY.deductedPercent}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#FFF3D9] border border-[#EAC066] px-3 py-2.5">
                    <p className="text-[11px] font-bold text-[#945606]">Trung bình</p>
                    <p className="mt-0.5 text-base font-extrabold text-[#102B46] tabular-nums">
                      {CHART4_SUMMARY.averageScore}
                    </p>
                  </div>
                </div>

                {/* Donut + BarChart đặt cạnh nhau */}
                <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  {/* Donut Chart với 92,5% ở chính giữa */}
                  <div className="md:col-span-5 flex flex-col items-center">
                    <div className="relative h-[220px] w-full max-w-[230px]">
                      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                        <PieChart>
                          <Pie
                            data={CHART4_UED_AI_DONUT}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            innerRadius={62}
                            outerRadius={88}
                            startAngle={90}
                            endAngle={-270}
                            paddingAngle={3}
                            strokeWidth={0}
                            isAnimationActive
                            animationDuration={850}
                          >
                            {CHART4_UED_AI_DONUT.map((slice) => (
                              <Cell key={slice.name} fill={slice.fill} />
                            ))}
                          </Pie>
                          <Tooltip content={<ChartTooltipBox unit="%" />} />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="text-2xl font-extrabold text-[#102B46] tabular-nums leading-none">
                          92,5%
                        </span>
                        <span className="mt-1 text-[11px] font-semibold text-[#0F6B47] tabular-nums">
                          37/40 điểm
                        </span>
                      </div>
                    </div>

                    <div className="mt-1 flex items-center justify-center gap-4 text-[11.5px]">
                      <span className="inline-flex items-center gap-1.5 text-[#102B46]/80">
                        <span className="w-2.5 h-2.5 rounded-sm bg-[#57C296]" />
                        <span>Đạt (92,5%)</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#102B46]/80">
                        <span className="w-2.5 h-2.5 rounded-sm bg-[#F19BC0]" />
                        <span>Trừ (7,5%)</span>
                      </span>
                    </div>
                  </div>

                  {/* BarChart từng câu hỏi Q04, Q07, Q11, Q16 */}
                  <div className="md:col-span-7 h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                      <BarChart
                        data={CHART4_UED_AI_QUESTIONS}
                        margin={{ top: 22, right: 12, left: -14, bottom: 4 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5E9F0" vertical={false} />
                        <XAxis
                          dataKey="question"
                          tick={{ fill: '#102B46', fontSize: 12, fontWeight: 700 }}
                          axisLine={{ stroke: '#CBD5E1' }}
                          tickLine={false}
                        />
                        <YAxis
                          domain={[0, 10]}
                          ticks={[0, 2, 4, 6, 8, 10]}
                          tick={{ fill: '#475569', fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip
                          cursor={{ fill: 'rgba(231, 241, 255, 0.45)' }}
                          content={<ChartTooltipBox unit="điểm" />}
                        />
                        <Bar
                          dataKey="score"
                          name="Điểm website UED AI"
                          radius={[8, 8, 0, 0]}
                          maxBarSize={42}
                          isAnimationActive
                          animationDuration={850}
                        >
                          {CHART4_UED_AI_QUESTIONS.map((entry, idx) => (
                            <Cell
                              key={entry.question}
                              fill={
                                idx === 0
                                  ? '#57C296'
                                  : idx === 1
                                    ? '#6AA8F5'
                                    : idx === 2
                                      ? '#A48CF2'
                                      : '#EBB34B'
                              }
                            />
                          ))}
                          <LabelList
                            dataKey="score"
                            position="top"
                            fill="#102B46"
                            fontSize={12}
                            fontWeight={700}
                            formatter={(val: unknown) => `${val}/10`}
                          />
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#FFF3D9] border border-[#EAC066] px-4 py-3 flex items-start gap-2.5 text-xs text-[#102B46]/90 leading-relaxed">
                <Info className="w-4 h-4 text-[#945606] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  <strong className="text-[#945606]">Phạm vi ghi nhận:</strong>{' '}
                  {CHART4_SUMMARY.note}
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* =================================================================== */}
        {/* IV. PHÂN TÍCH CHI TIẾT LỖI AI (THU GỌN / MỞ RỘNG)                   */}
        {/* =================================================================== */}
        <section id="kq-phan-tich-loi" className="space-y-5 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-[#102B46]/12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#A3215A]">
                Trọng tâm phân tích chất lượng AI
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#102B46]">
                Phân tích chi tiết lỗi AI qua các phiên bản
              </h2>
            </div>

            <button
              type="button"
              onClick={handleToggleAllErrorPanels}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#E7F1FF] text-[#1854A6] text-xs font-bold border border-[#9BC1F7] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{allErrorPanelsOpen ? 'Thu gọn tất cả' : 'Mở rộng tất cả 4 phần'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  allErrorPanelsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="space-y-3.5">
            {/* 1. Các hạn chế ghi nhận ở V1 */}
            <div className="bg-white rounded-2xl border border-[#9BC1F7] overflow-hidden shadow-[0_3px_14px_rgba(16,43,70,0.04)]">
              <button
                type="button"
                onClick={() => toggleErrorPanel('v1')}
                aria-expanded={openErrorPanels.v1}
                className="w-full px-5 py-4 bg-[#E7F1FF] flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#dcebff] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-white border border-[#9BC1F7] text-[#1854A6] flex items-center justify-center shrink-0">
                    <ClipboardList className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-extrabold text-[#102B46]">
                      1. Các hạn chế ghi nhận ở V1
                    </h3>
                    <p className="text-xs text-[#102B46]/70 tabular-nums">
                      {V1_LIMITATIONS.length} ghi nhận sơ bộ cần kiểm chứng thêm
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#1854A6] shrink-0 transition-transform duration-200 ${
                    openErrorPanels.v1 ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openErrorPanels.v1 && (
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {V1_LIMITATIONS.map((item) => (
                      <div
                        key={item.question}
                        className="rounded-xl bg-[#F8FAFC] border border-[#102B46]/10 px-3.5 py-2.5 flex items-start gap-2.5 text-[13px]"
                      >
                        <span className="font-mono font-extrabold text-[#1854A6] shrink-0 tabular-nums">
                          {item.question}
                        </span>
                        <span className="text-[#102B46]/85 leading-snug">{item.note}</span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-xl bg-[#FFF3D9] border border-[#EAC066] px-4 py-2.5 text-xs text-[#945606] font-medium">
                    Lưu ý: Các nhận xét V1 chưa được xác minh đầy đủ, không trình bày tất cả như
                    lỗi đã được chứng minh.
                  </div>
                </div>
              )}
            </div>

            {/* 2. Các lỗi ghi nhận ở V2 */}
            <div className="bg-white rounded-2xl border border-[#C6A8F5] overflow-hidden shadow-[0_3px_14px_rgba(16,43,70,0.04)]">
              <button
                type="button"
                onClick={() => toggleErrorPanel('v2')}
                aria-expanded={openErrorPanels.v2}
                className="w-full px-5 py-4 bg-[#F1E9FC] flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#e8dbfb] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-white border border-[#C6A8F5] text-[#5F32AC] flex items-center justify-center shrink-0">
                    <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-extrabold text-[#102B46]">
                      2. Các lỗi ghi nhận ở V2
                    </h3>
                    <p className="text-xs text-[#102B46]/70 tabular-nums">
                      {V2_ERROR_DETAILS.length} câu hỏi có mã lỗi (tổng 21 lượt ghi nhận)
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#5F32AC] shrink-0 transition-transform duration-200 ${
                    openErrorPanels.v2 ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openErrorPanels.v2 && (
                <div className="p-5 overflow-x-auto">
                  <table className="w-full min-w-[540px] text-left border-collapse text-[13px]">
                    <thead>
                      <tr className="border-b border-[#102B46]/15 text-xs uppercase tracking-wider text-[#5F32AC]">
                        <th className="py-2.5 pr-4 font-extrabold w-24">Câu</th>
                        <th className="py-2.5 pr-4 font-extrabold w-40">Mã lỗi</th>
                        <th className="py-2.5 font-extrabold">Nội dung</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#102B46]/10">
                      {V2_ERROR_DETAILS.map((row) => (
                        <tr
                          key={row.question}
                          className="hover:bg-[#F8F5FE] transition-colors"
                        >
                          <td className="py-2.5 pr-4 font-mono font-extrabold text-[#102B46] tabular-nums">
                            {row.question}
                          </td>
                          <td className="py-2.5 pr-4 font-mono font-bold text-[#A3215A]">
                            {row.codes}
                          </td>
                          <td className="py-2.5 text-[#102B46]/85">{row.content}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* 3. Kết quả khắc phục lỗi ở V3 */}
            <div className="bg-white rounded-2xl border border-[#84D4B2] overflow-hidden shadow-[0_3px_14px_rgba(16,43,70,0.04)]">
              <button
                type="button"
                onClick={() => toggleErrorPanel('v3')}
                aria-expanded={openErrorPanels.v3}
                className="w-full px-5 py-4 bg-[#E5F5ED] flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#d8efe4] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-white border border-[#84D4B2] text-[#0F6B47] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-extrabold text-[#102B46]">
                      3. Kết quả khắc phục lỗi ở V3
                    </h3>
                    <p className="text-xs text-[#102B46]/70">
                      Đối chiếu trực tiếp 4 câu kiểm thử lại (Q09, Q10, Q14, Q15)
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#0F6B47] shrink-0 transition-transform duration-200 ${
                    openErrorPanels.v3 ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openErrorPanels.v3 && (
                <div className="p-5 space-y-4">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left border-collapse text-[13px]">
                      <thead>
                        <tr className="border-b border-[#102B46]/15 text-xs uppercase tracking-wider text-[#0F6B47]">
                          <th className="py-2.5 pr-4 font-extrabold w-20">Câu</th>
                          <th className="py-2.5 pr-4 font-extrabold">Vấn đề ở V2</th>
                          <th className="py-2.5 pr-4 font-extrabold">Kết quả ở V3</th>
                          <th className="py-2.5 font-extrabold">Hạn chế còn lại</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#102B46]/10">
                        {V3_FIX_COMPARISON.map((row) => (
                          <tr
                            key={row.question}
                            className="hover:bg-[#F3FBF7] transition-colors"
                          >
                            <td className="py-2.5 pr-4 font-mono font-extrabold text-[#102B46] tabular-nums">
                              {row.question}
                            </td>
                            <td className="py-2.5 pr-4 text-[#A3215A] font-medium">
                              {row.v2Issue}
                            </td>
                            <td className="py-2.5 pr-4 text-[#0F6B47] font-semibold">
                              {row.v3Result}
                            </td>
                            <td className="py-2.5 text-[#102B46]/80">{row.remainingLimit}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="rounded-xl bg-[#E5F5ED] border border-[#84D4B2] px-4 py-3 text-xs text-[#102B46]/90 leading-relaxed">
                    <strong className="text-[#0F6B47]">Giải pháp đã thực hiện:</strong> Giữ nguyên
                    câu hỏi và prompt, tái cấu trúc tài liệu nguồn thành 11 PDF nội dung và 1 chỉ
                    mục; tắt Web và Drive khi kiểm thử V3.
                  </div>
                </div>
              )}
            </div>

            {/* 4. Các hạn chế của website UED AI */}
            <div className="bg-white rounded-2xl border border-[#EAC066] overflow-hidden shadow-[0_3px_14px_rgba(16,43,70,0.04)]">
              <button
                type="button"
                onClick={() => toggleErrorPanel('ued-ai')}
                aria-expanded={openErrorPanels['ued-ai']}
                className="w-full px-5 py-4 bg-[#FFF3D9] flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#fceac3] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-white border border-[#EAC066] text-[#945606] flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-extrabold text-[#102B46]">
                      4. Các hạn chế của website UED AI
                    </h3>
                    <p className="text-xs text-[#102B46]/70">
                      Ghi nhận từ 4 câu kiểm thử (Q04, Q07, Q11, Q16) và tinh chỉnh prompt tiếp theo
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#945606] shrink-0 transition-transform duration-200 ${
                    openErrorPanels['ued-ai'] ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openErrorPanels['ued-ai'] && (
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {UED_AI_LIMITATIONS.map((item) => (
                      <div
                        key={item.question}
                        className="rounded-xl bg-[#FFFDF8] border border-[#EAC066]/60 px-4 py-3 flex items-start gap-2.5 text-[13px]"
                      >
                        <span className="font-mono font-extrabold text-[#945606] shrink-0 tabular-nums">
                          {item.question}
                        </span>
                        <span className="text-[#102B46]/85 leading-snug">{item.note}</span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl bg-[#E7F1FF] border border-[#9BC1F7] px-4 py-3 text-xs text-[#102B46]/90 leading-relaxed space-y-1">
                    <p>
                      <strong className="text-[#1854A6]">Giải pháp tiếp theo đã thực hiện:</strong>{' '}
                      Tinh chỉnh system prompt để tăng độ đầy đủ, sử dụng đúng thuật ngữ, ưu tiên
                      căn cứ trực tiếp, hạn chế suy diễn và khẳng định tuyệt đối.
                    </p>
                    <p className="text-[#102B46]/75">
                      Chưa có kết quả kiểm thử lại sau lần tinh chỉnh này (không tự tạo điểm số
                      mới).
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* =================================================================== */}
        {/* V. BẢNG ĐIỂM KIỂM THỬ CHI TIẾT (20 CÂU HỎI - CÓ THỂ MỞ RỘNG)       */}
        {/* =================================================================== */}
        <section id="kq-bang-diem" className="space-y-4 scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-3 border-b border-[#102B46]/12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#1854A6]">
                Dữ liệu đối chiếu từng câu hỏi
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#102B46]">
                Bảng điểm kiểm thử chi tiết (Q01 – Q20)
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                className="inline-flex p-1 bg-white border border-[#102B46]/12 rounded-xl gap-1"
                role="tablist"
                aria-label="Lọc câu hỏi theo giai đoạn kiểm thử"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={scoreFilter === 'all'}
                  onClick={() => setScoreFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    scoreFilter === 'all'
                      ? 'bg-[#1854A6] text-white'
                      : 'text-[#102B46]/75 hover:bg-[#F7F6F2]'
                  }`}
                >
                  Tất cả (20)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={scoreFilter === 'has-v3'}
                  onClick={() => setScoreFilter('has-v3')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    scoreFilter === 'has-v3'
                      ? 'bg-[#0F6B47] text-white'
                      : 'text-[#102B46]/75 hover:bg-[#F7F6F2]'
                  }`}
                >
                  Có điểm V3 (4)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={scoreFilter === 'has-ued-ai'}
                  onClick={() => setScoreFilter('has-ued-ai')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    scoreFilter === 'has-ued-ai'
                      ? 'bg-[#945606] text-white'
                      : 'text-[#102B46]/75 hover:bg-[#F7F6F2]'
                  }`}
                >
                  Có điểm UED AI (4)
                </button>
              </div>

              {scoreFilter === 'all' && (
                <button
                  type="button"
                  onClick={() => setIsScoreTableExpanded((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E7F1FF] hover:bg-[#d7e8ff] text-[#1854A6] text-xs font-bold border border-[#9BC1F7] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {isScoreTableExpanded
                      ? 'Thu gọn (xem 8 câu đầu)'
                      : 'Mở rộng đủ 20 câu hỏi'}
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#102B46]/12 shadow-[0_4px_18px_rgba(16,43,70,0.04)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left border-collapse">
                <thead>
                  <tr className="bg-[#F5F7FA] border-b border-[#102B46]/12 text-xs font-extrabold uppercase tracking-wider text-[#102B46]">
                    <th className="py-3 px-5">Câu hỏi</th>
                    <th className="py-3 px-4 text-right text-[#1854A6]">V1</th>
                    <th className="py-3 px-4 text-right text-[#5F32AC]">V2</th>
                    <th className="py-3 px-4 text-right text-[#0F6B47]">V3</th>
                    <th className="py-3 px-5 text-right text-[#945606]">UED AI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#102B46]/8 text-[13.5px]">
                  {visibleScoreRows.map((row) => (
                    <tr
                      key={row.question}
                      className="hover:bg-[#F7FAFF] transition-colors"
                    >
                      <td className="py-2.5 px-5 font-mono font-bold text-[#102B46] tabular-nums">
                        {row.question}
                      </td>
                      <td className="py-2.5 px-4 text-right font-semibold text-[#102B46] tabular-nums">
                        {row.v1 !== null ? row.v1 : '—'}
                      </td>
                      <td className="py-2.5 px-4 text-right font-semibold text-[#102B46] tabular-nums">
                        {row.v2 !== null ? row.v2 : '—'}
                      </td>
                      <td
                        className={`py-2.5 px-4 text-right tabular-nums ${
                          row.v3 !== null
                            ? 'font-extrabold text-[#0F6B47]'
                            : 'text-[#102B46]/40'
                        }`}
                      >
                        {row.v3 !== null ? row.v3 : '—'}
                      </td>
                      <td
                        className={`py-2.5 px-5 text-right tabular-nums ${
                          row.uedAi !== null
                            ? 'font-extrabold text-[#945606]'
                            : 'text-[#102B46]/40'
                        }`}
                      >
                        {row.uedAi !== null ? row.uedAi : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-5 py-3.5 bg-[#FFFDF8] border-t border-[#102B46]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#102B46]/75">
              <p>
                Dấu <strong className="font-mono text-[#102B46]">—</strong> nghĩa là không có kết
                quả kiểm thử trong dữ liệu được cung cấp, không phải 0 điểm.
              </p>
              {scoreFilter === 'all' && !isScoreTableExpanded && (
                <button
                  type="button"
                  onClick={() => setIsScoreTableExpanded(true)}
                  className="self-start sm:self-auto font-bold text-[#1854A6] hover:underline cursor-pointer whitespace-nowrap"
                >
                  Xem thêm 12 câu còn lại →
                </button>
              )}
            </div>
          </div>
        </section>

        {/* =================================================================== */}
        {/* VI. NHẬN XÉT VÀ KẾT LUẬN                                            */}
        {/* =================================================================== */}
        <section id="kq-ket-luan" className="space-y-4 scroll-mt-20 pb-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#102B46]/12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0F6B47]">
                Tổng hợp khoa học
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#102B46]">
                Nhận xét và kết luận
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#102B46]/65">
              <FileCheck2 className="w-3.5 h-3.5 text-[#0F6B47]" aria-hidden="true" />
              <span>Bám sát đúng phạm vi dữ liệu thực nghiệm</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
            {RESEARCH_CONCLUSIONS.map((card) => {
              const theme = PASTEL_STYLES[card.themeKey];
              const Icon = CONCLUSION_ICONS[card.id] || CheckCircle2;
              return (
                <article
                  key={card.id}
                  style={{ backgroundColor: theme.bg, borderColor: theme.border }}
                  className="rounded-2xl border-2 p-5 flex flex-col justify-between shadow-[0_6px_18px_-12px_rgba(16,43,70,0.16)]"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-9 h-9 rounded-xl border flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: theme.iconBg,
                          borderColor: theme.border,
                          color: theme.accent,
                        }}
                        aria-hidden="true"
                      >
                        <Icon className="w-4 h-4" strokeWidth={2} />
                      </span>
                      <h3
                        className="text-base font-extrabold"
                        style={{ color: theme.accent }}
                      >
                        {card.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-[13.5px] text-[#102B46]/90 leading-relaxed">
                      {card.content}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </section>
  );
};
