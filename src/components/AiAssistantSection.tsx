import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Columns2,
  Copy,
  Database,
  Eye,
  Filter,
  History,
  Layers,
  Library,
  Lightbulb,
  MessageSquarePlus,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  SlidersHorizontal,
  Sparkles,
  Square,
  Table2,
  Target,
  Trash2,
  Wand2,
  X,
} from 'lucide-react';
import {
  EffectiveQueryMode,
  GRADE_FILTER_OPTIONS,
  GradeFilterValue,
  PROMPT_GROUPS,
  PromptGroupId,
  QUERY_MODE_OPTIONS,
  QueryMode,
  SUBJECT_FILTER_OPTIONS,
  SubjectFilterValue,
  TEACHING_DURATION_OPTIONS,
  TEACHING_FACILITY_OPTIONS,
  TEACHING_GROUPING_OPTIONS,
  TEACHING_METHOD_OPTIONS,
  V3_ARCHITECTURE_SUMMARY,
} from '../data/assistantData';
import {
  CURRICULUM_NODES,
  CURRICULUM_STRANDS,
  CurriculumSubjectId,
  PrimaryGrade,
} from '../data/curriculumMapData';
import {
  DocumentCode,
  getDocumentByCode,
  KNOWLEDGE_DOCUMENTS,
  KnowledgeDocument,
} from '../data/knowledgeRepository';
import { ChatMarkdown } from './ChatMarkdown';
import { EmotionCornerCompanion } from './EmotionCornerCompanion';
import { EmotionDecorations } from './EmotionDecorations';
import { EmotionRobot3D } from './EmotionRobot3D';
import { EmotionWelcomeStage } from './EmotionWelcomeStage';
import { PdfReaderModal } from './PdfReaderModal';
import { StructuredPedagogicalView } from './StructuredPedagogicalView';
import {
  EMOTION_THEMES,
  EmotionId,
  ResearchCompanionPhase,
} from '../data/emotionCompanionData';
import { stopVietnameseSpeech } from '../utils/vietnameseSpeech';

interface AiAssistantSectionProps {
  onBackHome: () => void;
  onOpenLibrary: () => void;
}

interface RetrievedCitation {
  id: string;
  docCode: DocumentCode;
  docTitle: string;
  fileUrl: string;
  pageNumber: number;
  v3FileCode: string;
  v3FileName: string;
  subjectLabel: string;
  grades: string[];
  sectionTitle: string;
  excerpt: string;
  score: number;
  isBoundaryReference?: boolean;
}

interface PedagogicalMeta {
  subjectLabel?: string;
  gradeLabel?: string;
  strandLabel?: string;
  topicTitle?: string;
  outcomeText?: string;
}

interface TeachingDesignOptions {
  duration: string;
  grouping: string;
  facilities: string;
  preferredMethod: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  createdAt: string;
  subjectFilter?: SubjectFilterValue;
  gradeFilter?: GradeFilterValue;
  queryMode?: QueryMode;
  effectiveMode?: EffectiveQueryMode;
  citations?: RetrievedCitation[];
  isStreaming?: boolean;
  isIncomplete?: boolean;
  incompleteReason?: string;
  error?: string;
  retryQuestion?: string;
  pedagogicalMeta?: PedagogicalMeta;
}

interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  subjectFilter: SubjectFilterValue;
  gradeFilter: GradeFilterValue;
  queryMode?: QueryMode;
  messages: ChatMessage[];
}

interface V3IndexEntry {
  v3FileCode: string;
  v3FileName: string;
  docCode: DocumentCode;
  subject: string;
  subjectLabel: string;
  grades: string[];
  pageRange: string;
  pageCount: number;
  sectionTitle: string;
}

interface CorpusMetaResponse {
  methodology: string;
  totalPagesIndexed: number;
  primaryScopePagesCount: number;
  indexTable: V3IndexEntry[];
  hasGeminiKey: boolean;
  model: string;
}

const CHAT_STORAGE_KEY = 'ued_ai_chat_sessions_v1';
const ACTIVE_SESSION_STORAGE_KEY = 'ued_ai_active_session_v1';

function createEmptySession(
  subjectFilter: SubjectFilterValue = 'all',
  gradeFilter: GradeFilterValue = 'all'
): ChatSession {
  const now = new Date().toISOString();
  return {
    id: `chat-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: 'Truy vấn mới',
    createdAt: now,
    updatedAt: now,
    subjectFilter,
    gradeFilter,
    messages: [],
  };
}

function loadStoredSessions(): ChatSession[] {
  try {
    const raw = window.localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item) =>
          item &&
          typeof item.id === 'string' &&
          typeof item.title === 'string' &&
          Array.isArray(item.messages)
      )
      .map((item) => ({
        ...item,
        messages: item.messages.map((m: ChatMessage) => ({
          ...m,
          isStreaming: false,
        })),
      }))
      .sort(
        (a, b) =>
          new Date(b.updatedAt || b.createdAt || 0).getTime() -
          new Date(a.updatedAt || a.createdAt || 0).getTime()
      );
  } catch {
    return [];
  }
}

function loadStoredActiveSessionId(sessions: ChatSession[]): string {
  try {
    const savedId = window.localStorage.getItem(ACTIVE_SESSION_STORAGE_KEY);
    if (savedId && sessions.some((s) => s.id === savedId)) {
      return savedId;
    }
  } catch {
    // Bỏ qua nếu trình duyệt chặn LocalStorage
  }
  return sessions.length > 0 ? sessions[0].id : '';
}

function formatSessionTime(isoDate: string): string {
  try {
    const d = new Date(isoDate);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
    });
  } catch {
    return '';
  }
}

function formatSubjectLabel(value: SubjectFilterValue): string {
  return SUBJECT_FILTER_OPTIONS.find((opt) => opt.value === value)?.shortLabel ?? 'Tất cả';
}

function formatGradeLabel(value: GradeFilterValue): string {
  return GRADE_FILTER_OPTIONS.find((opt) => opt.value === value)?.label ?? 'Tất cả';
}

function formatQueryModeLabel(value: QueryMode): string {
  return QUERY_MODE_OPTIONS.find((opt) => opt.value === value)?.label ?? 'Tự động';
}

function renderQueryModeIcon(mode: QueryMode, className = 'w-3.5 h-3.5') {
  switch (mode) {
    case 'auto':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'retrieve':
      return <Search className={className} aria-hidden="true" />;
    case 'compare':
      return <Columns2 className={className} aria-hidden="true" />;
    case 'synthesize':
      return <Layers className={className} aria-hidden="true" />;
    case 'analyze':
      return <BrainCircuit className={className} aria-hidden="true" />;
    case 'outcome-analysis':
      return <Target className={className} aria-hidden="true" />;
    case 'teaching-activities':
      return <Wand2 className={className} aria-hidden="true" />;
  }
}

export const AiAssistantSection: React.FC<AiAssistantSectionProps> = ({
  onBackHome,
  onOpenLibrary,
}) => {
  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    const saved = loadStoredSessions();
    return saved.length > 0 ? saved : [createEmptySession()];
  });
  const [activeSessionId, setActiveSessionId] = useState<string>(() => {
    const saved = loadStoredSessions();
    return loadStoredActiveSessionId(saved);
  });

  useEffect(() => {
    if (!sessions.some((s) => s.id === activeSessionId)) {
      if (sessions.length > 0) {
        setActiveSessionId(sessions[0].id);
      } else {
        const fresh = createEmptySession();
        setSessions([fresh]);
        setActiveSessionId(fresh.id);
      }
    }
  }, [sessions, activeSessionId]);

  const activeSession =
    sessions.find((s) => s.id === activeSessionId) ?? sessions[0] ?? createEmptySession();

  const [subjectFilter, setSubjectFilter] = useState<SubjectFilterValue>(
    activeSession.subjectFilter ?? 'all'
  );
  const [gradeFilter, setGradeFilter] = useState<GradeFilterValue>(
    activeSession.gradeFilter ?? 'all'
  );
  const [queryMode, setQueryMode] = useState<QueryMode>(
    activeSession.queryMode ?? 'auto'
  );
  const [inputText, setInputText] = useState<string>('');
  const [isSending, setIsSending] = useState<boolean>(false);

  // Mặc định thu gọn Nhật ký truy vấn, Câu hỏi gợi ý và Bộ lọc để giao diện gọn tối đa
  const [historyDrawerOpen, setHistoryDrawerOpen] = useState<boolean>(false);
  const [showPromptsPanel, setShowPromptsPanel] = useState<boolean>(false);
  const [showScopePanel, setShowScopePanel] = useState<boolean>(false);
  const [promptFilter, setPromptFilter] = useState<'all' | PromptGroupId>('all');

  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);
  const [expandedCitationsMap, setExpandedCitationsMap] = useState<Record<string, boolean>>({});
  const [tableViewMap, setTableViewMap] = useState<Record<string, boolean>>({});
  const [durationMenuMessageId, setDurationMenuMessageId] = useState<string | null>(null);

  // Bộ chọn dữ liệu CTGDPT 2018 và tùy chọn thiết kế dạy học cho 2 chế độ mới
  const [showDesignPanel, setShowDesignPanel] = useState<boolean>(true);
  const [pickerSubject, setPickerSubject] = useState<CurriculumSubjectId>('tin-hoc');
  const [pickerGrade, setPickerGrade] = useState<PrimaryGrade>(3);
  const [pickerStrandId, setPickerStrandId] = useState<string>('th-a');
  const [pickerNodeId, setPickerNodeId] = useState<string>('th-3-a1');
  const [pickerOutcomeIndex, setPickerOutcomeIndex] = useState<number>(0);
  const [teachingOptions, setTeachingOptions] = useState<TeachingDesignOptions>({
    duration: '',
    grouping: '',
    facilities: '',
    preferredMethod: '',
  });

  const [corpusMeta, setCorpusMeta] = useState<CorpusMetaResponse | null>(null);
  const [backendStatusError, setBackendStatusError] = useState<string | null>(null);
  const [showV3IndexModal, setShowV3IndexModal] = useState<boolean>(false);
  const [readerTarget, setReaderTarget] = useState<{
    doc: KnowledgeDocument;
    page: number;
  } | null>(null);

  const [companionStage, setCompanionStage] = useState<'welcome' | 'research'>('welcome');
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionId | null>(null);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(false);
  const [reduceMotion, setReduceMotion] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );
  const [companionPhase, setCompanionPhase] = useState<ResearchCompanionPhase>('ready');

  const abortControllerRef = useRef<AbortController | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Tự động lưu Nhật ký truy vấn (câu hỏi, câu trả lời và nguồn trích dẫn) vào localStorage
  useEffect(() => {
    try {
      const sanitized = [...sessions]
        .sort(
          (a, b) =>
            new Date(b.updatedAt || b.createdAt || 0).getTime() -
            new Date(a.updatedAt || a.createdAt || 0).getTime()
        )
        .map((s) => ({
          ...s,
          messages: s.messages.map((m) => ({
            ...m,
            isStreaming: false,
            citations: Array.isArray(m.citations) ? m.citations : [],
          })),
        }));
      window.localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(sanitized.slice(0, 25)));
      if (activeSessionId) {
        window.localStorage.setItem(ACTIVE_SESSION_STORAGE_KEY, activeSessionId);
      }
    } catch {
      // Bỏ qua nếu trình duyệt chặn LocalStorage
    }
  }, [sessions, activeSessionId]);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/assistant/corpus-meta')
      .then(async (res) => {
        if (!res.ok) {
          throw new Error('Không thể kết nối máy chủ RAG V3.');
        }
        return (await res.json()) as CorpusMetaResponse;
      })
      .then((data) => {
        if (cancelled) return;
        setCorpusMeta(data);
        setBackendStatusError(null);
      })
      .catch(() => {
        if (cancelled) return;
        setBackendStatusError(
          'Không kết nối được tới máy chủ truy xuất tài liệu AI. Vui lòng bảo đảm ứng dụng đang chạy qua máy chủ backend (server.ts).'
        );
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [activeSession.messages.length, isSending]);

  const handleSelectSession = useCallback(
    (session: ChatSession) => {
      if (isSending) return;
      setActiveSessionId(session.id);
      setSubjectFilter(session.subjectFilter ?? 'all');
      setGradeFilter(session.gradeFilter ?? 'all');
      setQueryMode(session.queryMode ?? 'auto');
      setHistoryDrawerOpen(false);
      setShowPromptsPanel(false);
      setShowScopePanel(false);
    },
    [isSending]
  );

  const handleNewChat = useCallback(() => {
    if (isSending) {
      abortControllerRef.current?.abort();
      setIsSending(false);
    }
    setInputText('');
    setCompanionPhase('ready');
    const emptyExisting = sessions.find((s) => s.messages.length === 0);
    if (emptyExisting) {
      setActiveSessionId(emptyExisting.id);
      setSubjectFilter(emptyExisting.subjectFilter ?? subjectFilter);
      setGradeFilter(emptyExisting.gradeFilter ?? gradeFilter);
      setQueryMode(emptyExisting.queryMode ?? queryMode);
      setHistoryDrawerOpen(false);
      setShowPromptsPanel(false);
      setShowScopePanel(false);
      textareaRef.current?.focus();
      return;
    }
    const fresh = createEmptySession(subjectFilter, gradeFilter);
    fresh.queryMode = queryMode;
    setSessions((prev) => [fresh, ...prev]);
    setActiveSessionId(fresh.id);
    setHistoryDrawerOpen(false);
    setShowPromptsPanel(false);
    setShowScopePanel(false);
    textareaRef.current?.focus();
  }, [gradeFilter, isSending, queryMode, sessions, subjectFilter]);

  const handleDeleteSession = useCallback(
    (e: React.MouseEvent, sessionId: string) => {
      e.stopPropagation();
      if (isSending && sessionId === activeSession.id) return;
      setSessions((prev) => {
        const remaining = prev.filter((s) => s.id !== sessionId);
        if (remaining.length === 0) {
          const fresh = createEmptySession(subjectFilter, gradeFilter);
          setActiveSessionId(fresh.id);
          return [fresh];
        }
        if (sessionId === activeSession.id) {
          setActiveSessionId(remaining[0].id);
        }
        return remaining;
      });
    },
    [activeSession.id, gradeFilter, isSending, subjectFilter]
  );

  const handleSubjectFilterChange = useCallback(
    (val: SubjectFilterValue) => {
      setSubjectFilter(val);
      setSessions((prev) =>
        prev.map((s) => (s.id === activeSession.id ? { ...s, subjectFilter: val } : s))
      );
    },
    [activeSession.id]
  );

  const handleGradeFilterChange = useCallback(
    (val: GradeFilterValue) => {
      setGradeFilter(val);
      setSessions((prev) =>
        prev.map((s) => (s.id === activeSession.id ? { ...s, gradeFilter: val } : s))
      );
    },
    [activeSession.id]
  );

  const handleQueryModeChange = useCallback(
    (val: QueryMode) => {
      setQueryMode(val);
      if (val === 'outcome-analysis' || val === 'teaching-activities') {
        setShowDesignPanel(true);
      }
      setSessions((prev) =>
        prev.map((s) => (s.id === activeSession.id ? { ...s, queryMode: val } : s))
      );
    },
    [activeSession.id]
  );

  // Dữ liệu dẫn xuất cho bộ chọn YCCĐ từ chương trình hiện có (không tạo dữ liệu mới)
  const pickerStrands = useMemo(
    () =>
      CURRICULUM_STRANDS.filter(
        (strand) =>
          strand.subjectId === pickerSubject &&
          CURRICULUM_NODES.some((n) => n.strandId === strand.id && n.grade === pickerGrade)
      ),
    [pickerSubject, pickerGrade]
  );

  const activePickerStrand = useMemo(
    () => pickerStrands.find((s) => s.id === pickerStrandId) ?? pickerStrands[0],
    [pickerStrands, pickerStrandId]
  );

  const pickerNodes = useMemo(
    () =>
      activePickerStrand
        ? CURRICULUM_NODES.filter(
            (n) => n.strandId === activePickerStrand.id && n.grade === pickerGrade
          )
        : [],
    [activePickerStrand, pickerGrade]
  );

  const activePickerNode = useMemo(
    () => pickerNodes.find((n) => n.id === pickerNodeId) ?? pickerNodes[0],
    [pickerNodes, pickerNodeId]
  );

  const handlePickerSubjectChange = useCallback(
    (nextSub: CurriculumSubjectId) => {
      setPickerSubject(nextSub);
      const nextStrands = CURRICULUM_STRANDS.filter(
        (s) =>
          s.subjectId === nextSub &&
          CURRICULUM_NODES.some((n) => n.strandId === s.id && n.grade === pickerGrade)
      );
      const firstStrand = nextStrands[0];
      if (firstStrand) {
        setPickerStrandId(firstStrand.id);
        const firstNode = CURRICULUM_NODES.find(
          (n) => n.strandId === firstStrand.id && n.grade === pickerGrade
        );
        if (firstNode) {
          setPickerNodeId(firstNode.id);
          setPickerOutcomeIndex(0);
        }
      }
    },
    [pickerGrade]
  );

  const handlePickerGradeChange = useCallback(
    (nextGrade: PrimaryGrade) => {
      setPickerGrade(nextGrade);
      const nextStrands = CURRICULUM_STRANDS.filter(
        (s) =>
          s.subjectId === pickerSubject &&
          CURRICULUM_NODES.some((n) => n.strandId === s.id && n.grade === nextGrade)
      );
      const keepStrand = nextStrands.find((s) => s.id === pickerStrandId) ?? nextStrands[0];
      if (keepStrand) {
        setPickerStrandId(keepStrand.id);
        const firstNode = CURRICULUM_NODES.find(
          (n) => n.strandId === keepStrand.id && n.grade === nextGrade
        );
        if (firstNode) {
          setPickerNodeId(firstNode.id);
          setPickerOutcomeIndex(0);
        }
      }
    },
    [pickerStrandId, pickerSubject]
  );

  const handlePickerStrandChange = useCallback(
    (nextStrandId: string) => {
      setPickerStrandId(nextStrandId);
      const firstNode = CURRICULUM_NODES.find(
        (n) => n.strandId === nextStrandId && n.grade === pickerGrade
      );
      if (firstNode) {
        setPickerNodeId(firstNode.id);
        setPickerOutcomeIndex(0);
      }
    },
    [pickerGrade]
  );

  const handlePickerNodeChange = useCallback((nextNodeId: string) => {
    setPickerNodeId(nextNodeId);
    setPickerOutcomeIndex(0);
  }, []);

  const getSelectedCurriculumPayload = useCallback(() => {
    if (!activePickerNode || !activePickerStrand) return null;
    const subjectLabel = pickerSubject === 'tin-hoc' ? 'Tin học' : 'Công nghệ';
    const gradeLabel = `Lớp ${pickerGrade}` as GradeFilterValue;
    const strandLabel = `${activePickerStrand.code}: ${activePickerStrand.title}`;
    const outcomeText =
      pickerOutcomeIndex === -1
        ? activePickerNode.officialOutcomes.join('\n')
        : activePickerNode.officialOutcomes[pickerOutcomeIndex] ??
          activePickerNode.officialOutcomes[0] ??
          '';
    return {
      subjectFilter: pickerSubject as SubjectFilterValue,
      gradeFilter: gradeLabel,
      meta: {
        subjectLabel,
        gradeLabel,
        strandLabel,
        topicTitle: activePickerNode.title,
        outcomeText,
      } satisfies PedagogicalMeta,
    };
  }, [activePickerNode, activePickerStrand, pickerGrade, pickerOutcomeIndex, pickerSubject]);

  const handleCopyText = useCallback(async (messageId: string, text: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedMessageId(messageId);
      window.setTimeout(() => {
        setCopiedMessageId((prev) => (prev === messageId ? null : prev));
      }, 2000);
    } catch {
      // Bỏ qua nếu trình duyệt chặn clipboard
    }
  }, []);

  const handleStopStreaming = useCallback(() => {
    abortControllerRef.current?.abort();
    setIsSending(false);
    setCompanionPhase('ready');
    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSession.id
          ? {
              ...s,
              updatedAt: new Date().toISOString(),
              messages: s.messages.map((m) => {
                if (!m.isStreaming) return m;
                const hasPartial = m.text.trim().length > 0;
                return hasPartial
                  ? {
                      ...m,
                      isStreaming: false,
                      isIncomplete: true,
                      incompleteReason:
                        'Bạn đã tạm dừng phản hồi giữa chừng — nội dung đã tạo được giữ nguyên.',
                    }
                  : {
                      ...m,
                      isStreaming: false,
                      error: 'Bạn đã dừng truy vấn trước khi nhận được phản hồi.',
                    };
              }),
            }
          : s
      )
    );
  }, [activeSession.id]);

  const sendMessage = useCallback(
    async (
      rawQuestion: string,
      overrides?: {
        queryMode?: QueryMode;
        subjectFilter?: SubjectFilterValue;
        gradeFilter?: GradeFilterValue;
        designContext?: Record<string, unknown>;
        pedagogicalMeta?: PedagogicalMeta;
        continueTarget?: {
          messageId: string;
          existingText: string;
        };
      }
    ) => {
      const question = rawQuestion.trim();
      if (!question || isSending) return;

      const continueTarget = overrides?.continueTarget;
      const effectiveRequestedMode = overrides?.queryMode ?? queryMode;
      const effectiveSubjectFilter = overrides?.subjectFilter ?? subjectFilter;
      const effectiveGradeFilter = overrides?.gradeFilter ?? gradeFilter;
      const effectiveMeta = overrides?.pedagogicalMeta;

      let resolvedDesignContext = overrides?.designContext;
      if (
        !resolvedDesignContext &&
        effectiveRequestedMode === 'teaching-activities' &&
        (teachingOptions.duration ||
          teachingOptions.grouping ||
          teachingOptions.facilities ||
          teachingOptions.preferredMethod ||
          effectiveMeta)
      ) {
        resolvedDesignContext = {
          subjectLabel: effectiveMeta?.subjectLabel,
          gradeLabel: effectiveMeta?.gradeLabel,
          strandLabel: effectiveMeta?.strandLabel,
          topicTitle: effectiveMeta?.topicTitle,
          selectedOutcome: effectiveMeta?.outcomeText,
          duration: teachingOptions.duration || undefined,
          grouping: teachingOptions.grouping || undefined,
          facilities: teachingOptions.facilities || undefined,
          preferredMethod: teachingOptions.preferredMethod || undefined,
        };
      }

      const targetSessionId = activeSession.id;
      const now = new Date().toISOString();
      const userMsgId = `u-${Date.now()}`;
      const assistantMsgId = continueTarget?.messageId ?? `a-${Date.now() + 1}`;

      const targetIndex = continueTarget
        ? activeSession.messages.findIndex((m) => m.id === continueTarget.messageId)
        : -1;
      const historySlice =
        targetIndex >= 0
          ? activeSession.messages.slice(0, targetIndex)
          : activeSession.messages;

      const priorHistory = historySlice
        .filter((m) => !m.error && m.text.trim().length > 0)
        .slice(-8)
        .map((m) => ({ role: m.role, text: m.text }));

      if (continueTarget) {
        setSessions((prev) =>
          prev.map((s) =>
            s.id === targetSessionId
              ? {
                  ...s,
                  updatedAt: now,
                  messages: s.messages.map((m) =>
                    m.id === assistantMsgId
                      ? {
                          ...m,
                          isStreaming: true,
                          isIncomplete: false,
                          incompleteReason: undefined,
                          error: undefined,
                        }
                      : m
                  ),
                }
              : s
          )
        );
      } else {
        const userMsg: ChatMessage = {
          id: userMsgId,
          role: 'user',
          text: question,
          createdAt: now,
          subjectFilter: effectiveSubjectFilter,
          gradeFilter: effectiveGradeFilter,
          queryMode: effectiveRequestedMode,
          pedagogicalMeta: effectiveMeta,
        };

        const assistantPlaceholder: ChatMessage = {
          id: assistantMsgId,
          role: 'assistant',
          text: '',
          createdAt: now,
          subjectFilter: effectiveSubjectFilter,
          gradeFilter: effectiveGradeFilter,
          queryMode: effectiveRequestedMode,
          isStreaming: true,
          citations: [],
          retryQuestion: question,
          pedagogicalMeta: effectiveMeta ?? {
            subjectLabel:
              effectiveSubjectFilter !== 'all'
                ? formatSubjectLabel(effectiveSubjectFilter)
                : undefined,
            gradeLabel:
              effectiveGradeFilter !== 'all'
                ? formatGradeLabel(effectiveGradeFilter)
                : undefined,
            outcomeText: question,
          },
        };

        setSessions((prev) =>
          prev.map((s) => {
            if (s.id !== targetSessionId) return s;
            const nextTitle =
              s.messages.length === 0
                ? question.length > 52
                  ? `${question.slice(0, 52).trim()}…`
                  : question
                : s.title;
            return {
              ...s,
              title: nextTitle,
              updatedAt: now,
              subjectFilter: effectiveSubjectFilter,
              gradeFilter: effectiveGradeFilter,
              queryMode: effectiveRequestedMode,
              messages: [...s.messages, userMsg, assistantPlaceholder],
            };
          })
        );
      }

      if (!continueTarget) {
        setInputText('');
      }
      setShowPromptsPanel(false);
      setShowScopePanel(false);
      setHistoryDrawerOpen(false);
      setDurationMenuMessageId(null);
      setIsSending(true);
      setCompanionPhase('received');

      const controller = new AbortController();
      abortControllerRef.current = controller;

      try {
        setCompanionPhase('retrieving');
        const response = await fetch('/api/assistant/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            message: question,
            subjectFilter: effectiveSubjectFilter,
            gradeFilter: effectiveGradeFilter,
            queryMode: effectiveRequestedMode,
            history: priorHistory,
            ...(resolvedDesignContext ? { designContext: resolvedDesignContext } : {}),
            ...(continueTarget?.existingText
              ? { continueFromText: continueTarget.existingText }
              : {}),
          }),
        });

        const contentType = response.headers.get('content-type') || '';
        if (!response.ok || !contentType.includes('text/event-stream')) {
          let errorText = 'Không thể nhận phản hồi từ trợ lý AI.';
          try {
            const errJson = (await response.json()) as { message?: string };
            if (errJson?.message) errorText = errJson.message;
          } catch {
            // Keep default message
          }
          setSessions((prev) =>
            prev.map((s) =>
              s.id === targetSessionId
                ? {
                    ...s,
                    messages: s.messages.map((m) =>
                      m.id === assistantMsgId
                        ? m.text.trim().length > 0
                          ? {
                              ...m,
                              isStreaming: false,
                              isIncomplete: true,
                              incompleteReason: errorText,
                              error: undefined,
                            }
                          : { ...m, isStreaming: false, error: errorText }
                        : m
                    ),
                  }
                : s
            )
          );
          setIsSending(false);
          setCompanionPhase('error');
          return;
        }

        const reader = response.body?.getReader();
        if (!reader) {
          throw new Error('Trình duyệt không hỗ trợ đọc luồng dữ liệu phản hồi.');
        }

        const decoder = new TextDecoder('utf-8');
        let buffer = '';
        let receivedTerminalEvent = false;
        let receivedAnyText = Boolean(continueTarget?.existingText.trim());
        let hasStartedSynthesizing = false;
        let streamedTextTotal = continueTarget?.existingText ?? '';
        let verifiedCitationCount = 0;

        const processRawEvent = (rawEvent: string) => {
          const dataLines = rawEvent
            .split('\n')
            .filter((l) => l.startsWith('data: '))
            .map((l) => l.slice(6));
          if (dataLines.length === 0) return;

          const jsonText = dataLines.join('\n');
          try {
            const payload = JSON.parse(jsonText) as {
              type: string;
              text?: string;
              citations?: RetrievedCitation[];
              retrievedCount?: number;
              message?: string;
              effectiveMode?: EffectiveQueryMode;
            };

            if (payload.type === 'retrieval_meta') {
              if (!hasStartedSynthesizing) {
                setCompanionPhase(
                  typeof payload.retrievedCount === 'number' && payload.retrievedCount > 0
                    ? 'cross_checking'
                    : 'retrieving'
                );
              }
              if (payload.effectiveMode) {
                const resolvedMode = payload.effectiveMode;
                setSessions((prev) =>
                  prev.map((s) =>
                    s.id === targetSessionId
                      ? {
                          ...s,
                          messages: s.messages.map((m) =>
                            m.id === assistantMsgId ? { ...m, effectiveMode: resolvedMode } : m
                          ),
                        }
                      : s
                  )
                );
              }
              return;
            }

            if (
              (payload.type === 'citations_verified' || payload.type === 'citations') &&
              Array.isArray(payload.citations)
            ) {
              const verifiedList = payload.citations;
              verifiedCitationCount = verifiedList.length;
              setSessions((prev) =>
                prev.map((s) =>
                  s.id === targetSessionId
                    ? {
                        ...s,
                        messages: s.messages.map((m) =>
                          m.id === assistantMsgId ? { ...m, citations: verifiedList } : m
                        ),
                      }
                    : s
                )
              );
              if (verifiedList.length > 0) {
                setExpandedCitationsMap((prev) => ({
                  ...prev,
                  [assistantMsgId]: true,
                }));
              }
            } else if (payload.type === 'delta' && typeof payload.text === 'string') {
              if (payload.text.length > 0) {
                receivedAnyText = true;
                streamedTextTotal += payload.text;
                if (!hasStartedSynthesizing) {
                  hasStartedSynthesizing = true;
                  setCompanionPhase('synthesizing');
                }
              }
              setSessions((prev) =>
                prev.map((s) =>
                  s.id === targetSessionId
                    ? {
                        ...s,
                        messages: s.messages.map((m) =>
                          m.id === assistantMsgId
                            ? { ...m, text: m.text + payload.text }
                            : m
                        ),
                      }
                    : s
                )
              );
            } else if (payload.type === 'interrupted') {
              receivedTerminalEvent = true;
              setCompanionPhase('error');
              const reasonMsg =
                payload.message ||
                'Phản hồi bị gián đoạn trước khi hoàn tất. Nội dung đã tạo được giữ nguyên.';
              setSessions((prev) =>
                prev.map((s) =>
                  s.id === targetSessionId
                    ? {
                        ...s,
                        updatedAt: new Date().toISOString(),
                        messages: s.messages.map((m) =>
                          m.id === assistantMsgId
                            ? {
                                ...m,
                                isStreaming: false,
                                isIncomplete: true,
                                incompleteReason: reasonMsg,
                                error: undefined,
                              }
                            : m
                        ),
                      }
                    : s
                )
              );
            } else if (payload.type === 'error') {
              receivedTerminalEvent = true;
              setCompanionPhase('error');
              const errMsg =
                payload.message || 'Đã xảy ra lỗi trong quá trình xử lý câu trả lời.';
              setSessions((prev) =>
                prev.map((s) =>
                  s.id === targetSessionId
                    ? {
                        ...s,
                        updatedAt: new Date().toISOString(),
                        messages: s.messages.map((m) =>
                          m.id === assistantMsgId
                            ? receivedAnyText || m.text.trim().length > 0
                              ? {
                                  ...m,
                                  isStreaming: false,
                                  isIncomplete: true,
                                  incompleteReason: errMsg,
                                  error: undefined,
                                }
                              : { ...m, isStreaming: false, error: errMsg }
                            : m
                        ),
                      }
                    : s
                )
              );
            } else if (payload.type === 'done') {
              receivedTerminalEvent = true;
              const lacksEvidence =
                verifiedCitationCount === 0 &&
                /chưa thấy dữ liệu trực tiếp|chưa đủ căn cứ|không có dữ liệu trực tiếp|chưa tìm thấy dữ liệu/i.test(
                  streamedTextTotal
                );
              setCompanionPhase(lacksEvidence ? 'insufficient' : 'completed');
              setSessions((prev) =>
                prev.map((s) =>
                  s.id === targetSessionId
                    ? {
                        ...s,
                        updatedAt: new Date().toISOString(),
                        messages: s.messages.map((m) =>
                          m.id === assistantMsgId
                            ? {
                                ...m,
                                isStreaming: false,
                                isIncomplete: false,
                                incompleteReason: undefined,
                                error: undefined,
                              }
                            : m
                        ),
                      }
                    : s
                )
              );
            }
          } catch {
            // Bỏ qua gói tin hỏng
          }
        };

        while (true) {
          const { value, done } = await reader.read();
          if (done) {
            buffer += decoder.decode();
            break;
          }
          buffer += decoder.decode(value, { stream: true });

          const events = buffer.split('\n\n');
          buffer = events.pop() ?? '';

          for (const rawEvent of events) {
            processRawEvent(rawEvent);
          }
        }

        if (buffer.trim().length > 0) {
          for (const rawEvent of buffer.split('\n\n')) {
            if (rawEvent.trim().length > 0) {
              processRawEvent(rawEvent);
            }
          }
        }

        if (!receivedTerminalEvent) {
          setCompanionPhase('error');
          setSessions((prev) =>
            prev.map((s) =>
              s.id === targetSessionId
                ? {
                    ...s,
                    updatedAt: new Date().toISOString(),
                    messages: s.messages.map((m) =>
                      m.id === assistantMsgId
                        ? receivedAnyText || m.text.trim().length > 0
                          ? {
                              ...m,
                              isStreaming: false,
                              isIncomplete: true,
                              incompleteReason:
                                'Luồng phản hồi bị ngắt kết nối giữa chừng trước khi hoàn tất.',
                              error: undefined,
                            }
                          : {
                              ...m,
                              isStreaming: false,
                              error:
                                'Luồng phản hồi từ máy chủ bị ngắt trước khi hoàn tất. Vui lòng thử lại.',
                            }
                        : m
                    ),
                  }
                : s
            )
          );
        }
      } catch (err) {
        if ((err as { name?: string })?.name === 'AbortError') {
          return;
        }
        setCompanionPhase('error');
        setSessions((prev) =>
          prev.map((s) =>
            s.id === targetSessionId
              ? {
                  ...s,
                  updatedAt: new Date().toISOString(),
                  messages: s.messages.map((m) =>
                    m.id === assistantMsgId
                      ? m.text.trim().length > 0
                        ? {
                            ...m,
                            isStreaming: false,
                            isIncomplete: true,
                            incompleteReason:
                              'Mất kết nối tới máy chủ xử lý AI giữa chừng — nội dung đã tạo được giữ nguyên.',
                            error: undefined,
                          }
                        : {
                            ...m,
                            isStreaming: false,
                            error:
                              'Mất kết nối tới máy chủ xử lý AI. Vui lòng kiểm tra kết nối và thử lại.',
                          }
                      : m
                  ),
                }
              : s
          )
        );
      } finally {
        setIsSending(false);
        abortControllerRef.current = null;
      }
    },
    [
      activeSession.id,
      activeSession.messages,
      gradeFilter,
      isSending,
      queryMode,
      subjectFilter,
      teachingOptions,
    ]
  );

  const handleAnalyzeSelectedOutcome = useCallback(() => {
    const payload = getSelectedCurriculumPayload();
    if (!payload || isSending) return;
    setSubjectFilter(payload.subjectFilter);
    setGradeFilter(payload.gradeFilter);
    setQueryMode('outcome-analysis');
    setShowDesignPanel(false);
    const prompt = `Phân tích yêu cầu cần đạt (${payload.meta.subjectLabel} · ${payload.meta.gradeLabel} · ${payload.meta.strandLabel} – ${payload.meta.topicTitle}):\n"${payload.meta.outcomeText}"`;
    sendMessage(prompt, {
      queryMode: 'outcome-analysis',
      subjectFilter: payload.subjectFilter,
      gradeFilter: payload.gradeFilter,
      pedagogicalMeta: payload.meta,
      designContext: {
        subjectLabel: payload.meta.subjectLabel,
        gradeLabel: payload.meta.gradeLabel,
        strandLabel: payload.meta.strandLabel,
        topicTitle: payload.meta.topicTitle,
        selectedOutcome: payload.meta.outcomeText,
      },
    });
  }, [getSelectedCurriculumPayload, isSending, sendMessage]);

  const handleFillSelectedOutcome = useCallback(() => {
    const payload = getSelectedCurriculumPayload();
    if (!payload) return;
    setSubjectFilter(payload.subjectFilter);
    setGradeFilter(payload.gradeFilter);
    setInputText(
      `Phân tích yêu cầu cần đạt (${payload.meta.subjectLabel} · ${payload.meta.gradeLabel} · ${payload.meta.topicTitle}): "${payload.meta.outcomeText}"`
    );
    textareaRef.current?.focus();
  }, [getSelectedCurriculumPayload]);

  const handleSuggestActivitiesFromAnalysis = useCallback(
    (msg: ChatMessage) => {
      if (isSending) return;
      const nextSubject = msg.subjectFilter ?? subjectFilter;
      const nextGrade = msg.gradeFilter ?? gradeFilter;
      const meta = msg.pedagogicalMeta ?? {
        subjectLabel: nextSubject !== 'all' ? formatSubjectLabel(nextSubject) : undefined,
        gradeLabel: nextGrade !== 'all' ? formatGradeLabel(nextGrade) : undefined,
        outcomeText: msg.retryQuestion,
      };

      setQueryMode('teaching-activities');
      setSubjectFilter(nextSubject);
      setGradeFilter(nextGrade);
      setShowDesignPanel(false);

      const scopeSummary = [meta.subjectLabel, meta.gradeLabel, meta.strandLabel, meta.topicTitle]
        .filter(Boolean)
        .join(' · ');
      const prompt = scopeSummary
        ? `Gợi ý 2–3 hoạt động dạy học từ kết quả phân tích yêu cầu cần đạt (${scopeSummary}).`
        : 'Gợi ý 2–3 hoạt động dạy học phù hợp với kết quả phân tích yêu cầu cần đạt ở trên.';

      sendMessage(prompt, {
        queryMode: 'teaching-activities',
        subjectFilter: nextSubject,
        gradeFilter: nextGrade,
        pedagogicalMeta: meta,
        designContext: {
          subjectLabel: meta.subjectLabel,
          gradeLabel: meta.gradeLabel,
          strandLabel: meta.strandLabel,
          topicTitle: meta.topicTitle,
          selectedOutcome: meta.outcomeText,
          sourceAnalysisText: msg.text,
          duration: teachingOptions.duration || undefined,
          grouping: teachingOptions.grouping || undefined,
          facilities: teachingOptions.facilities || undefined,
          preferredMethod: teachingOptions.preferredMethod || undefined,
        },
      });
    },
    [gradeFilter, isSending, sendMessage, subjectFilter, teachingOptions]
  );

  const handleMessagePedagogicalAction = useCallback(
    (
      msg: ChatMessage,
      actionType: 'another-activity' | 'adjust-duration' | 'deeper-analysis',
      durationValue?: string
    ) => {
      if (isSending) return;
      const msgMode: QueryMode = msg.queryMode ?? msg.effectiveMode ?? queryMode;
      const nextSubject = msg.subjectFilter ?? subjectFilter;
      const nextGrade = msg.gradeFilter ?? gradeFilter;
      const meta = msg.pedagogicalMeta;

      if (actionType === 'another-activity') {
        sendMessage(
          'Đề xuất 2–3 ý tưởng hoạt động dạy học khác biệt hoàn toàn về hình thức và phương pháp tổ chức so với các hoạt động vừa gợi ý cho cùng yêu cầu cần đạt trên.',
          {
            queryMode: 'teaching-activities',
            subjectFilter: nextSubject,
            gradeFilter: nextGrade,
            pedagogicalMeta: meta,
            designContext: {
              subjectLabel: meta?.subjectLabel,
              gradeLabel: meta?.gradeLabel,
              strandLabel: meta?.strandLabel,
              topicTitle: meta?.topicTitle,
              selectedOutcome: meta?.outcomeText,
              sourceAnalysisText: msg.text,
              duration: teachingOptions.duration || undefined,
              grouping: teachingOptions.grouping || undefined,
              facilities: teachingOptions.facilities || undefined,
              preferredMethod: teachingOptions.preferredMethod || undefined,
              actionHint: 'Tránh trùng lặp ý tưởng vừa tạo, ưu tiên trải nghiệm / trò chơi / thực hành sáng tạo mới.',
            },
          }
        );
        return;
      }

      if (actionType === 'adjust-duration' && durationValue) {
        setTeachingOptions((prev) => ({ ...prev, duration: durationValue }));
        sendMessage(
          `Điều chỉnh thời lượng các hoạt động dạy học vừa đề xuất cho phù hợp với khung thời gian: ${durationValue}.`,
          {
            queryMode: 'teaching-activities',
            subjectFilter: nextSubject,
            gradeFilter: nextGrade,
            pedagogicalMeta: meta,
            designContext: {
              subjectLabel: meta?.subjectLabel,
              gradeLabel: meta?.gradeLabel,
              strandLabel: meta?.strandLabel,
              topicTitle: meta?.topicTitle,
              selectedOutcome: meta?.outcomeText,
              sourceAnalysisText: msg.text,
              duration: durationValue,
              grouping: teachingOptions.grouping || undefined,
              facilities: teachingOptions.facilities || undefined,
              preferredMethod: teachingOptions.preferredMethod || undefined,
              actionHint: `Tổ chức lại tiến trình, phân bổ thời gian và quy mô nhiệm vụ vừa vặn trong ${durationValue}.`,
            },
          }
        );
        return;
      }

      if (actionType === 'deeper-analysis') {
        const prompt =
          msgMode === 'teaching-activities'
            ? 'Phân tích sâu hơn về các lưu ý sư phạm, tình huống học sinh dễ lúng túng và bộ tiêu chí đánh giá cụ thể cho các hoạt động dạy học vừa đề xuất.'
            : 'Phân tích sâu hơn về những lỗi sai hoặc hiểu nhầm phổ biến của học sinh tiểu học, cách phân hóa hỗ trợ học sinh gặp khó khăn và câu hỏi/bài tập kiểm chứng mức độ đạt cho yêu cầu cần đạt trên.';
        sendMessage(prompt, {
          queryMode: msgMode,
          subjectFilter: nextSubject,
          gradeFilter: nextGrade,
          pedagogicalMeta: meta,
          designContext: {
            subjectLabel: meta?.subjectLabel,
            gradeLabel: meta?.gradeLabel,
            strandLabel: meta?.strandLabel,
            topicTitle: meta?.topicTitle,
            selectedOutcome: meta?.outcomeText,
            sourceAnalysisText: msg.text,
            actionHint: 'Đào sâu phân hóa học sinh và minh chứng/rubric đánh giá thực tế trên lớp.',
          },
        });
      }
    },
    [gradeFilter, isSending, queryMode, sendMessage, subjectFilter, teachingOptions]
  );

  const handleContinueMessage = useCallback(
    (msg: ChatMessage) => {
      if (isSending || !msg.text.trim()) return;
      const msgMode: QueryMode = msg.queryMode ?? msg.effectiveMode ?? queryMode;
      const nextSubject = msg.subjectFilter ?? subjectFilter;
      const nextGrade = msg.gradeFilter ?? gradeFilter;
      const meta = msg.pedagogicalMeta;
      const originalQuestion =
        msg.retryQuestion?.trim() ||
        meta?.outcomeText?.trim() ||
        'Tiếp tục hoàn thiện câu trả lời dựa trên tài liệu chính thức.';

      sendMessage(originalQuestion, {
        queryMode: msgMode,
        subjectFilter: nextSubject,
        gradeFilter: nextGrade,
        pedagogicalMeta: meta,
        ...(meta || msgMode === 'teaching-activities' || msgMode === 'outcome-analysis'
          ? {
              designContext: {
                subjectLabel: meta?.subjectLabel,
                gradeLabel: meta?.gradeLabel,
                strandLabel: meta?.strandLabel,
                topicTitle: meta?.topicTitle,
                selectedOutcome: meta?.outcomeText,
                duration: teachingOptions.duration || undefined,
                grouping: teachingOptions.grouping || undefined,
                facilities: teachingOptions.facilities || undefined,
                preferredMethod: teachingOptions.preferredMethod || undefined,
              },
            }
          : {}),
        continueTarget: {
          messageId: msg.id,
          existingText: msg.text,
        },
      });
    },
    [gradeFilter, isSending, queryMode, sendMessage, subjectFilter, teachingOptions]
  );

  const handleSubmitForm = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      sendMessage(inputText);
    },
    [inputText, sendMessage]
  );

  const handleTextareaKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage(inputText);
      }
    },
    [inputText, sendMessage]
  );

  const openDocumentAtPage = useCallback((docCode: DocumentCode, pageNumber: number) => {
    const doc = getDocumentByCode(docCode);
    if (doc) {
      setReaderTarget({ doc, page: pageNumber });
    }
  }, []);

  const visiblePromptGroups =
    promptFilter === 'all'
      ? PROMPT_GROUPS
      : PROMPT_GROUPS.filter((group) => group.id === promptFilter);

  const savedSessions = [...sessions]
    .filter((s) => s.messages.length > 0)
    .sort(
      (a, b) =>
        new Date(b.updatedAt || b.createdAt || 0).getTime() -
        new Date(a.updatedAt || a.createdAt || 0).getTime()
    );

  const activeModeObj =
    QUERY_MODE_OPTIONS.find((m) => m.value === queryMode) ?? QUERY_MODE_OPTIONS[0];
  const hasCustomFilter = subjectFilter !== 'all' || gradeFilter !== 'all';
  const activeTheme = selectedEmotion ? EMOTION_THEMES[selectedEmotion] : null;

  const handleContinueFromWelcome = useCallback((emotion: EmotionId | null) => {
    setSelectedEmotion(emotion);
    setCompanionPhase('ready');
    setCompanionStage('research');
    window.setTimeout(() => {
      textareaRef.current?.focus();
    }, 80);
  }, []);

  const handleSkipWelcome = useCallback(() => {
    setCompanionPhase('ready');
    setCompanionStage('research');
    window.setTimeout(() => {
      textareaRef.current?.focus();
    }, 80);
  }, []);

  const handleOpenMoodCheckin = useCallback(() => {
    stopVietnameseSpeech();
    setCompanionStage('welcome');
  }, []);

  const handleEndStudySession = useCallback(() => {
    setCompanionPhase('ended');
  }, []);

  const handleReturnToReady = useCallback(() => {
    setCompanionPhase((prev) => (prev === 'completed' ? 'ready' : prev));
  }, []);

  return (
    <div
      id="tro-ly-ai-page"
      className={`w-full flex-1 min-h-0 flex flex-col ued-page-enter transition-colors duration-500 ${
        reduceMotion ? 'ued-reduce-motion' : ''
      }`}
      style={{ backgroundColor: activeTheme?.researchTintBg ?? '#F7F6F2' }}
    >
      {/* Khung Trợ lý AI tận dụng toàn bộ chiều rộng và chiều cao màn hình desktop, không cuộn trang */}
      <section className="max-w-7xl w-full mx-auto px-2 sm:px-4 lg:px-6 py-2 flex-1 min-h-0 flex flex-col">
        <div
          className="relative bg-white border rounded-2xl shadow-[0_6px_22px_rgba(16,43,70,0.06)] flex-1 min-h-0 flex flex-col overflow-hidden transition-colors duration-500"
          style={{
            borderColor: activeTheme?.researchShellBorder ?? 'rgba(16, 43, 70, 0.15)',
          }}
        >
          {companionStage === 'welcome' ? (
            <EmotionWelcomeStage
              initialEmotion={selectedEmotion}
              voiceEnabled={voiceEnabled}
              reduceMotion={reduceMotion}
              onToggleVoice={setVoiceEnabled}
              onToggleReduceMotion={setReduceMotion}
              onContinue={handleContinueFromWelcome}
              onSkip={handleSkipWelcome}
              onBackHome={onBackHome}
            />
          ) : (
            <>
          {/* 1. Thanh tiêu đề màu xanh navy (#102B46) */}
          <div className="px-3 pt-2.5 shrink-0">
            <div className="bg-[#102B46] text-white rounded-xl px-4 py-2 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-full bg-white/12 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-[#D9A62E]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h1 className="text-sm sm:text-[15.5px] font-bold tracking-tight text-white truncate">
                    UED AI – Trợ lý nghiên cứu
                  </h1>
                  <p className="text-[11.5px] text-white/80 truncate">
                    Chương trình GDPT 2018 · AI Cảm Xúc đồng hành
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleOpenMoodCheckin}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>
                    {activeTheme ? `Cảm xúc: ${activeTheme.label}` : 'Chọn cảm xúc'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-[#D9A62E]" aria-hidden="true" />
                  <span className="hidden sm:inline">Trang chủ</span>
                </button>
              </div>
            </div>
          </div>

          {/* 2. Thanh công cụ: Nhật ký truy vấn (mặc định thu gọn), Truy vấn mới, Câu hỏi gợi ý */}
          <div className="px-4 py-1.5 border-b border-[#102B46]/10 flex flex-wrap items-center justify-between gap-2 shrink-0 bg-white">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setHistoryDrawerOpen((prev) => !prev)}
                aria-expanded={historyDrawerOpen}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  historyDrawerOpen
                    ? 'bg-[#102B46] text-white border-[#102B46]'
                    : 'bg-white text-[#102B46] border-[#102B46]/18 hover:border-[#164B82]'
                }`}
              >
                <History className="w-3.5 h-3.5 text-[#164B82]" aria-hidden="true" />
                <span>
                  Nhật ký truy vấn{savedSessions.length > 0 ? ` (${savedSessions.length})` : ''}
                </span>
              </button>

              <button
                type="button"
                onClick={handleNewChat}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F7F6F2] hover:bg-[#164B82] text-[#102B46] hover:text-white border border-[#102B46]/15 text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 group"
              >
                <MessageSquarePlus
                  className="w-3.5 h-3.5 text-[#164B82] group-hover:text-[#D9A62E]"
                  aria-hidden="true"
                />
                <span>Truy vấn mới</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setShowPromptsPanel((prev) => !prev);
                  setShowScopePanel(false);
                }}
                aria-expanded={showPromptsPanel}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  showPromptsPanel
                    ? 'bg-[#164B82] text-white border-[#164B82]'
                    : 'bg-white text-[#102B46] border-[#102B46]/18 hover:border-[#164B82]'
                }`}
              >
                <Lightbulb
                  className={`w-3.5 h-3.5 ${showPromptsPanel ? 'text-[#D9A62E]' : 'text-[#164B82]'}`}
                  aria-hidden="true"
                />
                <span>Câu hỏi gợi ý</span>
                {showPromptsPanel ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowScopePanel((prev) => !prev);
                  setShowPromptsPanel(false);
                }}
                aria-expanded={showScopePanel}
                title="Bộ lọc môn học, khối lớp và tài liệu gốc"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  showScopePanel || hasCustomFilter
                    ? 'bg-[#F7F6F2] text-[#164B82] border-[#164B82]/50'
                    : 'bg-white text-[#102B46]/80 border-[#102B46]/18 hover:border-[#164B82]'
                }`}
              >
                <Filter className="w-3.5 h-3.5 text-[#164B82]" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {hasCustomFilter
                    ? `${formatSubjectLabel(subjectFilter)} · ${formatGradeLabel(gradeFilter)}`
                    : 'Phạm vi & Tài liệu'}
                </span>
              </button>
            </div>
          </div>

          {/* 3. Hệ thống chế độ truy vấn chia 2 nhóm: Nghiên cứu chương trình & Hỗ trợ thiết kế dạy học */}
          <div className="px-4 py-2 border-b border-[#102B46]/10 bg-white shrink-0 space-y-1.5">
            <div
              className="flex flex-wrap items-center gap-x-3 gap-y-1.5"
              role="radiogroup"
              aria-label="Chế độ truy vấn và hỗ trợ thiết kế dạy học"
            >
              {/* Nhóm 1: Nghiên cứu chương trình (5 chế độ ban đầu) */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#102B46]/55 mr-0.5">
                  Nghiên cứu chương trình:
                </span>
                {QUERY_MODE_OPTIONS.filter((opt) => opt.group === 'research').map((opt) => {
                  const isActive = queryMode === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      disabled={isSending}
                      onClick={() => handleQueryModeChange(opt.value)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60 ${
                        isActive
                          ? 'bg-[#164B82] text-white border-[#164B82]'
                          : 'bg-white text-[#102B46] border-[#102B46]/15 hover:border-[#164B82]/50 hover:bg-[#F7F6F2]/70'
                      }`}
                    >
                      <span className={isActive ? 'text-white' : 'text-[#164B82]'}>
                        {renderQueryModeIcon(opt.value)}
                      </span>
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden lg:block w-px h-5 bg-[#102B46]/15" aria-hidden="true" />

              {/* Nhóm 2: Hỗ trợ thiết kế dạy học (2 chế độ mới pastel tím lavender & xanh mint) */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#6D28D9]/80 mr-0.5">
                  Hỗ trợ thiết kế dạy học:
                </span>
                {QUERY_MODE_OPTIONS.filter((opt) => opt.group === 'design').map((opt) => {
                  const isActive = queryMode === opt.value;
                  const isLavender = opt.value === 'outcome-analysis';
                  const activeCls = isLavender
                    ? 'bg-[#6D28D9] text-white border-[#6D28D9] shadow-xs'
                    : 'bg-[#0F766E] text-white border-[#0F766E] shadow-xs';
                  const inactiveCls = isLavender
                    ? 'bg-[#F1E9FC] text-[#5B21B6] border-[#C4B5FD] hover:bg-[#E7D8FA]'
                    : 'bg-[#E5F5ED] text-[#0F766E] border-[#8ED1B2] hover:bg-[#D4EFE1]';

                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      disabled={isSending}
                      onClick={() => handleQueryModeChange(opt.value)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[12px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60 ${
                        isActive ? activeCls : inactiveCls
                      }`}
                    >
                      <span
                        className={
                          isActive
                            ? 'text-white'
                            : isLavender
                              ? 'text-[#6D28D9]'
                              : 'text-[#0F766E]'
                        }
                      >
                        {renderQueryModeIcon(opt.value)}
                      </span>
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11.5px] text-[#102B46]/70 leading-snug truncate">
                {activeModeObj.description}
              </p>

              {(queryMode === 'outcome-analysis' || queryMode === 'teaching-activities') && (
                <button
                  type="button"
                  onClick={() => setShowDesignPanel((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#164B82] hover:underline cursor-pointer shrink-0"
                >
                  <SlidersHorizontal className="w-3 h-3" aria-hidden="true" />
                  <span>
                    {showDesignPanel
                      ? queryMode === 'outcome-analysis'
                        ? 'Thu gọn bộ chọn YCCĐ'
                        : 'Thu gọn tùy chọn dạy học'
                      : queryMode === 'outcome-analysis'
                        ? 'Chọn YCCĐ từ chương trình'
                        : 'Mở tùy chọn dạy học'}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Bảng chọn YCCĐ từ dữ liệu CTGDPT 2018 & Tùy chọn thiết kế dạy học */}
          {showDesignPanel &&
            (queryMode === 'outcome-analysis' || queryMode === 'teaching-activities') && (
              <div
                className={`px-4 py-2.5 border-b shrink-0 space-y-2 ${
                  queryMode === 'outcome-analysis'
                    ? 'bg-[#F1E9FC]/50 border-[#C4B5FD]/60'
                    : 'bg-[#E5F5ED]/55 border-[#8ED1B2]/60'
                }`}
              >
                {queryMode === 'outcome-analysis' ? (
                  <div className="space-y-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                      <div>
                        <label className="block text-[10.5px] font-bold text-[#4C1D95] mb-0.5">
                          Môn học
                        </label>
                        <select
                          value={pickerSubject}
                          onChange={(e) =>
                            handlePickerSubjectChange(e.target.value as CurriculumSubjectId)
                          }
                          className="w-full px-2.5 py-1.5 text-xs font-semibold bg-white border border-[#C4B5FD] rounded-lg text-[#102B46] focus:outline-2 focus:outline-[#6D28D9]"
                        >
                          <option value="tin-hoc">Tin học (TL02)</option>
                          <option value="cong-nghe">Công nghệ (TL03)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10.5px] font-bold text-[#4C1D95] mb-0.5">
                          Khối lớp
                        </label>
                        <select
                          value={pickerGrade}
                          onChange={(e) =>
                            handlePickerGradeChange(Number(e.target.value) as PrimaryGrade)
                          }
                          className="w-full px-2.5 py-1.5 text-xs font-semibold bg-white border border-[#C4B5FD] rounded-lg text-[#102B46] focus:outline-2 focus:outline-[#6D28D9]"
                        >
                          <option value={3}>Lớp 3</option>
                          <option value={4}>Lớp 4</option>
                          <option value={5}>Lớp 5</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10.5px] font-bold text-[#4C1D95] mb-0.5">
                          Chủ đề / Mạch nội dung
                        </label>
                        <select
                          value={activePickerStrand?.id ?? ''}
                          onChange={(e) => handlePickerStrandChange(e.target.value)}
                          className="w-full px-2.5 py-1.5 text-xs font-semibold bg-white border border-[#C4B5FD] rounded-lg text-[#102B46] focus:outline-2 focus:outline-[#6D28D9]"
                        >
                          {pickerStrands.map((strand) => (
                            <option key={strand.id} value={strand.id}>
                              {strand.code}: {strand.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10.5px] font-bold text-[#4C1D95] mb-0.5">
                          Nội dung bài học
                        </label>
                        <select
                          value={activePickerNode?.id ?? ''}
                          onChange={(e) => handlePickerNodeChange(e.target.value)}
                          className="w-full px-2.5 py-1.5 text-xs font-semibold bg-white border border-[#C4B5FD] rounded-lg text-[#102B46] focus:outline-2 focus:outline-[#6D28D9]"
                        >
                          {pickerNodes.map((node) => (
                            <option key={node.id} value={node.id}>
                              {node.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {activePickerNode && (
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                        <div className="flex-1 min-w-0">
                          <select
                            aria-label="Chọn yêu cầu cần đạt cụ thể"
                            value={pickerOutcomeIndex}
                            onChange={(e) => setPickerOutcomeIndex(Number(e.target.value))}
                            className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#C4B5FD] rounded-lg text-[#102B46] focus:outline-2 focus:outline-[#6D28D9]"
                          >
                            {activePickerNode.officialOutcomes.map((item, idx) => (
                              <option key={idx} value={idx}>
                                YCCĐ {idx + 1}: {item}
                              </option>
                            ))}
                            {activePickerNode.officialOutcomes.length > 1 && (
                              <option value={-1}>
                                Phân tích toàn bộ ({activePickerNode.officialOutcomes.length} YCCĐ
                                của mục này)
                              </option>
                            )}
                          </select>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={handleFillSelectedOutcome}
                            className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#F7F6F2] text-[#5B21B6] border border-[#C4B5FD] text-xs font-semibold transition-colors cursor-pointer"
                          >
                            Điền vào ô nhập
                          </button>
                          <button
                            type="button"
                            disabled={isSending}
                            onClick={handleAnalyzeSelectedOutcome}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
                          >
                            <Target className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Phân tích YCCĐ này</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-[#0F766E]">
                        Tùy chọn thiết kế hoạt động (không bắt buộc — bỏ trống để AI chọn linh hoạt)
                      </span>
                      {(teachingOptions.duration ||
                        teachingOptions.grouping ||
                        teachingOptions.facilities ||
                        teachingOptions.preferredMethod) && (
                        <button
                          type="button"
                          onClick={() =>
                            setTeachingOptions({
                              duration: '',
                              grouping: '',
                              facilities: '',
                              preferredMethod: '',
                            })
                          }
                          className="text-[11px] font-semibold text-[#0F766E] hover:underline cursor-pointer"
                        >
                          Đặt lại tùy chọn
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                      <div>
                        <label className="block text-[10.5px] font-semibold text-[#0F5132] mb-0.5">
                          Thời lượng tổ chức
                        </label>
                        <select
                          value={teachingOptions.duration}
                          onChange={(e) =>
                            setTeachingOptions((prev) => ({ ...prev, duration: e.target.value }))
                          }
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#8ED1B2] rounded-lg text-[#102B46] focus:outline-2 focus:outline-[#0F766E]"
                        >
                          <option value="">Tùy chọn (linh hoạt)</option>
                          {TEACHING_DURATION_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10.5px] font-semibold text-[#0F5132] mb-0.5">
                          Hình thức tổ chức
                        </label>
                        <select
                          value={teachingOptions.grouping}
                          onChange={(e) =>
                            setTeachingOptions((prev) => ({ ...prev, grouping: e.target.value }))
                          }
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#8ED1B2] rounded-lg text-[#102B46] focus:outline-2 focus:outline-[#0F766E]"
                        >
                          <option value="">Tùy chọn (linh hoạt)</option>
                          {TEACHING_GROUPING_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10.5px] font-semibold text-[#0F5132] mb-0.5">
                          Cơ sở vật chất
                        </label>
                        <select
                          value={teachingOptions.facilities}
                          onChange={(e) =>
                            setTeachingOptions((prev) => ({ ...prev, facilities: e.target.value }))
                          }
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#8ED1B2] rounded-lg text-[#102B46] focus:outline-2 focus:outline-[#0F766E]"
                        >
                          <option value="">Tùy chọn (linh hoạt)</option>
                          {TEACHING_FACILITY_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10.5px] font-semibold text-[#0F5132] mb-0.5">
                          Phương pháp mong muốn
                        </label>
                        <select
                          value={teachingOptions.preferredMethod}
                          onChange={(e) =>
                            setTeachingOptions((prev) => ({
                              ...prev,
                              preferredMethod: e.target.value,
                            }))
                          }
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#8ED1B2] rounded-lg text-[#102B46] focus:outline-2 focus:outline-[#0F766E]"
                        >
                          <option value="">Tùy chọn (AI gợi ý đa dạng)</option>
                          {TEACHING_METHOD_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

          {/* Ngăn kéo Câu hỏi gợi ý (chỉ mở khi người dùng bấm nút) */}
          {showPromptsPanel && (
            <div className="px-4 py-3 bg-[#F7F6F2] border-b border-[#102B46]/12 max-h-[260px] overflow-y-auto shrink-0">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPromptFilter('all')}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                      promptFilter === 'all'
                        ? 'bg-[#164B82] text-white border-[#164B82]'
                        : 'bg-white text-[#102B46] border-[#102B46]/15'
                    }`}
                  >
                    Tất cả (4 nhóm)
                  </button>
                  {PROMPT_GROUPS.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setPromptFilter(g.id)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                        promptFilter === g.id
                          ? 'bg-[#164B82] text-white border-[#164B82]'
                          : 'bg-white text-[#102B46] border-[#102B46]/15'
                      }`}
                    >
                      {g.title}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowPromptsPanel(false)}
                  className="p-1 text-[#102B46]/60 hover:text-[#102B46] cursor-pointer"
                  aria-label="Đóng câu hỏi gợi ý"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {visiblePromptGroups.map((group) => (
                  <div
                    key={group.id}
                    className="bg-white border border-[#102B46]/12 rounded-lg overflow-hidden"
                  >
                    <div className="px-3 py-1.5 bg-[#102B46] text-white text-[11.5px] font-bold flex items-center justify-between">
                      <span>{group.title}</span>
                      <span className="text-[#D9A62E] text-[10.5px]">{group.prompts.length} mẫu</span>
                    </div>
                    <div className="divide-y divide-[#102B46]/10">
                      {group.prompts.map((prompt) => (
                        <button
                          key={prompt.id}
                          type="button"
                          disabled={isSending}
                          onClick={() => sendMessage(prompt.text)}
                          className="w-full text-left px-3 py-2 hover:bg-[#F7F6F2] transition-colors cursor-pointer disabled:opacity-50"
                        >
                          <p className="text-[10.5px] font-semibold text-[#164B82]">
                            {prompt.targetScope}
                          </p>
                          <p className="text-[12px] text-[#102B46] leading-snug mt-0.5">
                            {prompt.text}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bảng Phạm vi lọc & Tài liệu gốc (chỉ mở khi cần) */}
          {showScopePanel && (
            <div className="px-4 py-3 bg-[#F7F6F2] border-b border-[#102B46]/12 shrink-0 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11.5px] font-bold text-[#102B46]">
                  Bộ lọc phạm vi và tài liệu nguồn chính thức
                </span>
                <button
                  type="button"
                  onClick={() => setShowScopePanel(false)}
                  className="p-1 text-[#102B46]/60 hover:text-[#102B46] cursor-pointer"
                  aria-label="Đóng bảng phạm vi"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-[#102B46]/70">Môn học</span>
                  <div className="flex flex-wrap gap-1.5">
                    {SUBJECT_FILTER_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleSubjectFilterChange(opt.value)}
                        className={`px-2.5 py-1 rounded-md text-[11.5px] font-semibold border transition-colors cursor-pointer ${
                          subjectFilter === opt.value
                            ? 'bg-[#164B82] text-white border-[#164B82]'
                            : 'bg-white text-[#102B46] border-[#102B46]/15'
                        }`}
                      >
                        {opt.shortLabel ?? opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-[#102B46]/70">Khối lớp</span>
                  <div className="flex flex-wrap gap-1.5">
                    {GRADE_FILTER_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleGradeFilterChange(opt.value)}
                        className={`px-2.5 py-1 rounded-md text-[11.5px] font-semibold border transition-colors cursor-pointer ${
                          gradeFilter === opt.value
                            ? 'bg-[#164B82] text-white border-[#164B82]'
                            : 'bg-white text-[#102B46] border-[#102B46]/15'
                        }`}
                      >
                        {opt.value === 'all' ? 'Tất cả' : opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#102B46]/10">
                <div className="flex flex-wrap items-center gap-1.5">
                  {KNOWLEDGE_DOCUMENTS.map((doc) => (
                    <button
                      key={doc.code}
                      type="button"
                      onClick={() => openDocumentAtPage(doc.code, 1)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white hover:bg-[#164B82] text-[#102B46] hover:text-white border border-[#102B46]/15 text-[11px] font-semibold transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-3 h-3" aria-hidden="true" />
                      <span>{doc.code} ({doc.pageCount} tr.)</span>
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShowV3IndexModal(true)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white hover:bg-[#102B46] text-[#102B46] hover:text-white border border-[#102B46]/15 text-[11px] font-semibold transition-colors cursor-pointer"
                  >
                    <Database className="w-3 h-3 text-[#D9A62E]" aria-hidden="true" />
                    <span>Chỉ mục V3</span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenLibrary}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#D9A62E] text-[#102B46] text-[11px] font-bold transition-colors cursor-pointer"
                  >
                    <Library className="w-3 h-3" aria-hidden="true" />
                    <span>Kho tài liệu</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Thông báo lỗi kết nối hoặc thiếu API key (chỉ hiện khi thực sự gặp sự cố) */}
          {backendStatusError && (
            <div className="mx-4 mt-3 p-3 rounded-lg bg-[#D71920]/8 border border-[#D71920]/30 flex items-start gap-2 text-xs text-[#102B46] shrink-0">
              <AlertTriangle className="w-4 h-4 text-[#D71920] shrink-0 mt-0.5" />
              <p className="leading-relaxed">{backendStatusError}</p>
            </div>
          )}

          {corpusMeta && !corpusMeta.hasGeminiKey && (
            <div className="mx-4 mt-3 p-3 rounded-lg bg-[#D9A62E]/15 border border-[#D9A62E]/50 flex items-start gap-2 text-xs text-[#102B46] shrink-0">
              <AlertTriangle className="w-4 h-4 text-[#102B46] shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                Chưa phát hiện <strong>GEMINI_API_KEY</strong> trong biến môi trường máy chủ. Vui lòng bổ sung trong <strong>Settings &gt; Secrets</strong> của Google AI Studio.
              </p>
            </div>
          )}

          {/* 4. Khu vực nội dung chính (Nền trắng, chỉ cuộn bên trong vùng tin nhắn) */}
          <div className="relative flex-1 min-h-0 flex flex-col bg-white">
            {/* Ngăn kéo Nhật ký truy vấn (mặc định thu gọn, chỉ mở khi bấm nút) */}
            {historyDrawerOpen && (
              <>
                <div
                  className="absolute inset-0 bg-[#102B46]/25 z-20"
                  onClick={() => setHistoryDrawerOpen(false)}
                  aria-hidden="true"
                />
                <aside
                  aria-label="Nhật ký truy vấn"
                  className="absolute inset-y-0 left-0 w-72 sm:w-80 bg-[#F7F6F2] border-r border-[#102B46]/15 shadow-xl z-30 flex flex-col"
                >
                  <div className="px-3.5 py-2.5 bg-[#102B46] text-white flex items-center justify-between gap-2 shrink-0">
                    <div className="flex items-center gap-2">
                      <History className="w-4 h-4 text-[#D9A62E]" aria-hidden="true" />
                      <span className="text-xs font-bold">Nhật ký truy vấn</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setHistoryDrawerOpen(false)}
                      className="p-1 text-white/80 hover:text-[#D9A62E] cursor-pointer"
                      aria-label="Đóng nhật ký truy vấn"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-3 border-b border-[#102B46]/12 bg-white shrink-0">
                    <button
                      type="button"
                      onClick={handleNewChat}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#164B82] hover:bg-[#102B46] text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      <MessageSquarePlus className="w-3.5 h-3.5 text-[#D9A62E]" aria-hidden="true" />
                      <span>Truy vấn mới</span>
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
                    {savedSessions.length === 0 ? (
                      <p className="p-3 bg-white border border-dashed border-[#102B46]/20 rounded-lg text-[12px] text-[#102B46]/65 leading-relaxed">
                        Chưa có cuộc trò chuyện nào được lưu. Câu hỏi, câu trả lời và nguồn trích dẫn sẽ tự động lưu tại đây.
                      </p>
                    ) : (
                      savedSessions.map((session) => {
                        const isActive = session.id === activeSession.id;
                        const citationTotal = session.messages.reduce(
                          (sum, m) => sum + (m.citations?.length ?? 0),
                          0
                        );
                        const formattedTime = formatSessionTime(
                          session.updatedAt || session.createdAt
                        );
                        return (
                          <div
                            key={session.id}
                            onClick={() => handleSelectSession(session)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                handleSelectSession(session);
                              }
                            }}
                            className={`w-full px-3 py-2 rounded-lg border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-[#102B46] text-white border-[#102B46]'
                                : 'bg-white text-[#102B46] border-[#102B46]/12 hover:border-[#164B82]'
                            }`}
                          >
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-semibold truncate">{session.title}</p>
                              <p
                                className={`text-[10.5px] mt-0.5 truncate ${
                                  isActive ? 'text-white/75' : 'text-[#102B46]/60'
                                }`}
                              >
                                {formattedTime ? `${formattedTime} · ` : ''}
                                {Math.ceil(session.messages.length / 2)} lượt
                                {citationTotal > 0 ? ` · ${citationTotal} nguồn` : ''}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => handleDeleteSession(e, session.id)}
                              title="Xóa cuộc trò chuyện"
                              aria-label={`Xóa ${session.title}`}
                              className={`p-1 transition-colors cursor-pointer shrink-0 ${
                                isActive
                                  ? 'text-white/70 hover:text-[#D9A62E]'
                                  : 'text-[#102B46]/45 hover:text-[#D71920]'
                              }`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        );
                      })
                    )}
                  </div>
                </aside>
              </>
            )}

            {/* Vùng tin nhắn có thanh cuộn độc lập */}
            <div
              className="relative flex-1 min-h-0 overflow-y-auto px-4 sm:px-8 pt-4 pb-20 transition-colors duration-300"
              style={
                activeSession.messages.length === 0
                  ? {
                      backgroundColor: activeTheme?.researchTintBg ?? '#F7FAFF',
                    }
                  : undefined
              }
            >
              {activeSession.messages.length === 0 ? (
                /* Khu vực chào đón nghiên cứu khi chưa có câu hỏi: robot 3D + trang trí nhẹ + gợi ý truy vấn nhanh */
                <div className="relative min-h-full flex flex-col items-center justify-center text-center px-2 sm:px-4 py-4">
                  <EmotionDecorations emotion={selectedEmotion} subtle />

                  <div className="relative z-10 flex flex-col items-center max-w-3xl w-full">
                    <EmotionRobot3D
                      mood={selectedEmotion ?? 'normal'}
                      size="lg"
                      glowColor={activeTheme?.cardBorder}
                      className="mb-1"
                    />
                    <h2 className="text-lg sm:text-[22px] font-extrabold text-[#102B46] tracking-tight text-balance">
                      Bạn muốn tìm hiểu điều gì?
                    </h2>
                    <p className="mt-1 text-[13px] sm:text-[13.5px] text-[#102B46]/70 max-w-lg">
                      Truy vấn và phân tích chương trình giáo dục dựa trên nguồn tài liệu chính thức.
                    </p>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full text-left">
                      {PROMPT_GROUPS.map((group) => {
                        const starter = group.prompts[0];
                        if (!starter) return null;
                        return (
                          <button
                            key={starter.id}
                            type="button"
                            disabled={isSending}
                            onClick={() => sendMessage(starter.text)}
                            style={{
                              borderColor:
                                activeTheme?.researchShellBorder ?? 'rgba(16, 43, 70, 0.12)',
                            }}
                            className="group rounded-2xl bg-white/90 hover:bg-white backdrop-blur-sm border px-3.5 py-2.5 shadow-[0_6px_18px_-8px_rgba(16,43,70,0.1)] hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-8px_rgba(22,75,130,0.16)] transition-all duration-150 cursor-pointer disabled:opacity-50"
                          >
                            <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                              <span
                                style={{ color: activeTheme?.accentColor ?? '#164B82' }}
                              >
                                {group.title}
                              </span>
                              <span className="text-[#102B46]/55 font-medium">
                                {starter.targetScope}
                              </span>
                            </div>
                            <p className="mt-1 text-[12px] text-[#102B46]/85 line-clamp-2 leading-snug group-hover:text-[#102B46]">
                              {starter.text}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="max-w-5xl mx-auto space-y-4">
                  {activeSession.messages.map((msg) => {
                    if (msg.role === 'user') {
                      return (
                        <div key={msg.id} className="flex justify-end">
                          <div className="max-w-[85%] sm:max-w-[76%] bg-[#164B82] text-white rounded-xl px-4 py-2.5 shadow-xs">
                            {(msg.queryMode || msg.subjectFilter !== 'all' || msg.gradeFilter !== 'all') && (
                              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#D9A62E] font-medium mb-1">
                                {msg.queryMode && (
                                  <span>Chế độ: {formatQueryModeLabel(msg.queryMode)}</span>
                                )}
                                {msg.subjectFilter && msg.subjectFilter !== 'all' && (
                                  <span>· {formatSubjectLabel(msg.subjectFilter)}</span>
                                )}
                                {msg.gradeFilter && msg.gradeFilter !== 'all' && (
                                  <span>· {formatGradeLabel(msg.gradeFilter)}</span>
                                )}
                              </div>
                            )}
                            <p className="text-[14px] leading-relaxed whitespace-pre-wrap">
                              {msg.text}
                            </p>
                          </div>
                        </div>
                      );
                    }

                    const citations = msg.citations ?? [];
                    const isCitationsExpanded = expandedCitationsMap[msg.id] ?? true;
                    const resolvedEffectiveMode = msg.effectiveMode ?? msg.queryMode;
                    const isDesignModeMessage =
                      resolvedEffectiveMode === 'outcome-analysis' ||
                      resolvedEffectiveMode === 'teaching-activities';
                    const isTableView = Boolean(tableViewMap[msg.id]);

                    const modeSummary =
                      msg.queryMode === 'auto' && msg.effectiveMode
                        ? `Tự động → ${formatQueryModeLabel(msg.effectiveMode)}`
                        : msg.queryMode
                          ? formatQueryModeLabel(msg.queryMode)
                          : msg.effectiveMode
                            ? formatQueryModeLabel(msg.effectiveMode)
                            : null;

                    return (
                      <div key={msg.id} className="flex items-start gap-3">
                        <div
                          className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-extrabold ${
                            resolvedEffectiveMode === 'outcome-analysis'
                              ? 'bg-[#F1E9FC] border-[#C4B5FD] text-[#5B21B6]'
                              : resolvedEffectiveMode === 'teaching-activities'
                                ? 'bg-[#E5F5ED] border-[#8ED1B2] text-[#0F766E]'
                                : 'bg-[#EDF4FC] border-[#164B82]/18 text-[#164B82]'
                          }`}
                          aria-hidden="true"
                        >
                          UED
                        </div>

                        <div className="flex-1 min-w-0 bg-[#F7F6F2]/60 border border-[#102B46]/12 rounded-xl p-4">
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#102B46]/10">
                            <div className="flex flex-wrap items-center gap-2 text-[11.5px] text-[#102B46]/75">
                              <span className="font-bold text-[#164B82]">UED AI</span>
                              {modeSummary && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>Chế độ: {modeSummary}</span>
                                </>
                              )}
                            </div>

                            {msg.text && !msg.isStreaming && (
                              <div className="flex flex-wrap items-center gap-1.5">
                                {isDesignModeMessage && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setTableViewMap((prev) => ({
                                        ...prev,
                                        [msg.id]: !prev[msg.id],
                                      }))
                                    }
                                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                                      isTableView
                                        ? 'bg-[#164B82] text-white border-[#164B82]'
                                        : 'bg-white hover:bg-[#EDF2F8] text-[#102B46] border-[#102B46]/15'
                                    }`}
                                  >
                                    <Table2 className="w-3 h-3" aria-hidden="true" />
                                    <span>{isTableView ? 'Xem dạng thẻ' : 'Trình bày dạng bảng'}</span>
                                  </button>
                                )}

                                <button
                                  type="button"
                                  onClick={() => handleCopyText(msg.id, msg.text)}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold bg-white hover:bg-[#164B82] text-[#102B46] hover:text-white border border-[#102B46]/15 transition-colors cursor-pointer"
                                >
                                  {copiedMessageId === msg.id ? (
                                    <>
                                      <Check className="w-3 h-3 text-[#D9A62E]" />
                                      <span>Đã sao chép</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3 h-3" />
                                      <span>Sao chép nội dung</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            )}
                          </div>

                          {msg.error && !msg.text.trim() ? (
                            <div className="p-3 rounded-lg bg-[#D71920]/8 border border-[#D71920]/25 text-[13px] text-[#102B46] space-y-2">
                              <p className="font-bold text-[#D71920]">
                                Không thể hoàn tất truy vấn AI
                              </p>
                              <p className="leading-relaxed">{msg.error}</p>
                              {msg.retryQuestion && !isSending && (
                                <button
                                  type="button"
                                  onClick={() => sendMessage(msg.retryQuestion!)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#164B82] hover:bg-[#102B46] text-white text-[11.5px] font-semibold transition-colors cursor-pointer"
                                >
                                  <RotateCcw className="w-3.5 h-3.5 text-[#D9A62E]" />
                                  <span>Thử gửi lại</span>
                                </button>
                              )}
                            </div>
                          ) : (
                            <div>
                              {msg.text ? (
                                isDesignModeMessage && resolvedEffectiveMode ? (
                                  <StructuredPedagogicalView
                                    content={msg.text}
                                    mode={resolvedEffectiveMode}
                                    viewAsTable={isTableView}
                                    onOpenCitation={openDocumentAtPage}
                                  />
                                ) : (
                                  <ChatMarkdown
                                    content={msg.text}
                                    onOpenCitation={openDocumentAtPage}
                                  />
                                )
                              ) : (
                                <p className="text-xs text-[#102B46]/65 italic">
                                  Đang truy xuất tài liệu chính thức và tổng hợp câu trả lời…
                                </p>
                              )}

                              {msg.isStreaming && (
                                <span
                                  className="inline-block w-2 h-4 bg-[#164B82] ml-1 align-middle animate-pulse"
                                  aria-hidden="true"
                                />
                              )}

                              {msg.isIncomplete && !msg.isStreaming && msg.text.trim() && (
                                <div className="mt-3 p-3 rounded-lg bg-[#FFF3D9]/75 border border-[#EAC066] text-[12.5px] text-[#102B46] space-y-2">
                                  <div className="flex items-start gap-2">
                                    <AlertTriangle
                                      className="w-4 h-4 text-[#B48216] shrink-0 mt-0.5"
                                      aria-hidden="true"
                                    />
                                    <div>
                                      <p className="font-bold text-[#784A06]">
                                        Phản hồi chưa hoàn chỉnh — nội dung đã tạo được giữ nguyên
                                      </p>
                                      {msg.incompleteReason && (
                                        <p className="text-[12px] text-[#102B46]/80 mt-0.5 leading-relaxed">
                                          {msg.incompleteReason}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                  {!isSending && (
                                    <div className="flex flex-wrap items-center gap-2">
                                      <button
                                        type="button"
                                        onClick={() => handleContinueMessage(msg)}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#164B82] hover:bg-[#102B46] text-white text-[11.5px] font-semibold transition-colors cursor-pointer"
                                      >
                                        <ArrowRight className="w-3.5 h-3.5 text-[#D9A62E]" />
                                        <span>Tiếp tục trả lời</span>
                                      </button>
                                      {msg.retryQuestion && (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            sendMessage(msg.retryQuestion!, {
                                              queryMode:
                                                msg.queryMode ?? msg.effectiveMode ?? queryMode,
                                              subjectFilter: msg.subjectFilter ?? subjectFilter,
                                              gradeFilter: msg.gradeFilter ?? gradeFilter,
                                              pedagogicalMeta: msg.pedagogicalMeta,
                                            })
                                          }
                                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#F7F6F2] text-[#102B46] border border-[#102B46]/20 text-[11.5px] font-semibold transition-colors cursor-pointer"
                                        >
                                          <RotateCcw className="w-3.5 h-3.5" />
                                          <span>Thử lại từ đầu</span>
                                        </button>
                                      )}
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          )}

                          {/* Thanh nút tương tác thực tế cho 2 chế độ hỗ trợ thiết kế dạy học */}
                          {isDesignModeMessage && msg.text && !msg.isStreaming && !msg.error && (
                            <div className="mt-3.5 pt-3 border-t border-[#102B46]/10 flex flex-wrap items-center gap-2">
                              {resolvedEffectiveMode === 'outcome-analysis' && (
                                <button
                                  type="button"
                                  disabled={isSending}
                                  onClick={() => handleSuggestActivitiesFromAnalysis(msg)}
                                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-bold transition-colors cursor-pointer shadow-xs disabled:opacity-60"
                                >
                                  <Wand2 className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Gợi ý hoạt động dạy học từ kết quả này</span>
                                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              )}

                              {resolvedEffectiveMode === 'teaching-activities' && (
                                <>
                                  <button
                                    type="button"
                                    disabled={isSending}
                                    onClick={() =>
                                      handleMessagePedagogicalAction(msg, 'another-activity')
                                    }
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E5F5ED] hover:bg-[#D4EFE1] text-[#0F766E] border border-[#8ED1B2] text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
                                  >
                                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Gợi ý hoạt động khác</span>
                                  </button>

                                  <button
                                    type="button"
                                    disabled={isSending}
                                    onClick={() =>
                                      setDurationMenuMessageId((prev) =>
                                        prev === msg.id ? null : msg.id
                                      )
                                    }
                                    aria-expanded={durationMenuMessageId === msg.id}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFF3D9] hover:bg-[#FDE8BD] text-[#8A5A00] border border-[#EAC066] text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
                                  >
                                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Điều chỉnh thời lượng</span>
                                    <ChevronDown
                                      className={`w-3 h-3 transition-transform ${
                                        durationMenuMessageId === msg.id ? 'rotate-180' : ''
                                      }`}
                                      aria-hidden="true"
                                    />
                                  </button>
                                </>
                              )}

                              <button
                                type="button"
                                disabled={isSending}
                                onClick={() =>
                                  handleMessagePedagogicalAction(msg, 'deeper-analysis')
                                }
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F1E9FC] hover:bg-[#E7D8FA] text-[#5B21B6] border border-[#C4B5FD] text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
                              >
                                <BrainCircuit className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Phân tích sâu hơn</span>
                              </button>

                              {resolvedEffectiveMode === 'teaching-activities' &&
                                durationMenuMessageId === msg.id && (
                                  <div className="w-full mt-1 flex flex-wrap items-center gap-1.5 p-2.5 rounded-lg bg-[#FFF3D9]/45 border border-[#EAC066]">
                                    <span className="text-[11px] font-bold text-[#784A06] mr-1">
                                      Chọn thời lượng mới:
                                    </span>
                                    {TEACHING_DURATION_OPTIONS.map((dur) => (
                                      <button
                                        key={dur}
                                        type="button"
                                        disabled={isSending}
                                        onClick={() =>
                                          handleMessagePedagogicalAction(
                                            msg,
                                            'adjust-duration',
                                            dur
                                          )
                                        }
                                        className="px-2.5 py-1 rounded-md bg-white hover:bg-[#FFF3D9] text-[#784A06] border border-[#EAC066] text-[11px] font-bold cursor-pointer transition-colors"
                                      >
                                        {dur}
                                      </button>
                                    ))}
                                  </div>
                                )}
                            </div>
                          )}

                          {/* Danh sách nguồn đối chiếu từ RAG V3 */}
                          {citations.length > 0 && (
                            <div className="mt-3.5 pt-3 border-t border-[#102B46]/10">
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedCitationsMap((prev) => ({
                                    ...prev,
                                    [msg.id]: !isCitationsExpanded,
                                  }))
                                }
                                className="w-full flex items-center justify-between gap-2 text-left text-[11.5px] font-bold text-[#164B82] cursor-pointer"
                              >
                                <span>
                                  Nguồn đối chiếu trực tiếp ({citations.length} trang PDF gốc)
                                </span>
                                {isCitationsExpanded ? (
                                  <ChevronUp className="w-4 h-4" />
                                ) : (
                                  <ChevronDown className="w-4 h-4" />
                                )}
                              </button>

                              {isCitationsExpanded && (
                                <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {citations.slice(0, 8).map((cit) => (
                                    <div
                                      key={cit.id}
                                      className="bg-white border border-[#102B46]/12 rounded-lg p-2.5 flex flex-col justify-between gap-2"
                                    >
                                      <div>
                                        <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-bold text-[#164B82]">
                                          <span>
                                            {cit.docCode} · Trang {cit.pageNumber}
                                          </span>
                                          <span className="text-[10.5px] font-medium text-[#102B46]/60">
                                            {cit.v3FileCode}
                                            {cit.isBoundaryReference ? ' · Đối chứng THCS/THPT' : ''}
                                          </span>
                                        </div>
                                        <p className="mt-0.5 text-[11.5px] font-semibold text-[#102B46] leading-snug">
                                          {cit.sectionTitle}
                                        </p>
                                        <p className="mt-1 text-[11px] text-[#102B46]/70 line-clamp-2 leading-relaxed">
                                          {cit.excerpt}
                                        </p>
                                      </div>

                                      <button
                                        type="button"
                                        onClick={() =>
                                          openDocumentAtPage(cit.docCode, cit.pageNumber)
                                        }
                                        className="self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F7F6F2] hover:bg-[#164B82] text-[#164B82] hover:text-white border border-[#102B46]/15 text-[11px] font-semibold transition-colors cursor-pointer"
                                      >
                                        <Eye className="w-3 h-3" />
                                        <span>Xem trang {cit.pageNumber} PDF gốc</span>
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>
          </div>

          {/* 6 & 7. Ô nhập câu hỏi cố định phía dưới khung chat + chú thích nguồn dữ liệu */}
          <div className="px-4 pt-1.5 pb-2.5 bg-white shrink-0">
            <form onSubmit={handleSubmitForm} className="space-y-1.5">
              <div className="rounded-xl border border-[#102B46]/20 focus-within:border-[#164B82] bg-white px-3.5 py-2 transition-colors">
                <textarea
                  ref={textareaRef}
                  rows={2}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleTextareaKeyDown}
                  placeholder={
                    queryMode === 'outcome-analysis'
                      ? 'Nhập hoặc dán yêu cầu cần đạt cần phân tích, hoặc chọn trực tiếp từ chương trình ở trên...'
                      : queryMode === 'teaching-activities'
                        ? 'Nhập yêu cầu cần đạt hoặc tên bài học cần gợi ý hoạt động dạy học...'
                        : 'Nhập câu hỏi về chương trình giáo dục...'
                  }
                  className="w-full resize-none bg-transparent text-[13.5px] text-[#102B46] placeholder:text-[#102B46]/45 focus:outline-none leading-relaxed max-h-28"
                />

                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="text-[12px] text-[#102B46]/65 font-medium">
                    Chế độ: {activeModeObj.label}
                  </span>

                  {isSending ? (
                    <button
                      type="button"
                      onClick={handleStopStreaming}
                      aria-label="Dừng trả lời"
                      title="Dừng trả lời"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#D71920] hover:bg-[#b5141a] text-white transition-colors cursor-pointer shrink-0"
                    >
                      <Square className="w-3.5 h-3.5 fill-current" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={!inputText.trim()}
                      aria-label="Gửi câu hỏi"
                      title="Gửi câu hỏi (Enter)"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#164B82] hover:bg-[#102B46] disabled:bg-[#164B82]/45 disabled:cursor-not-allowed text-white transition-colors cursor-pointer shrink-0"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <p className="text-center text-[11.5px] text-[#102B46]/60">
                Nguồn dữ liệu: TL01 · TL02 · TL03
              </p>
            </form>
          </div>

          <EmotionCornerCompanion
            emotion={selectedEmotion}
            phase={companionPhase}
            voiceEnabled={voiceEnabled}
            reduceMotion={reduceMotion}
            onToggleVoice={setVoiceEnabled}
            onToggleReduceMotion={setReduceMotion}
            onOpenMoodCheckin={handleOpenMoodCheckin}
            onEndSession={handleEndStudySession}
            onReturnToReady={handleReturnToReady}
          />
            </>
          )}
        </div>
      </section>

      {/* Modal Bảng chỉ mục nguồn V3 */}
      {showV3IndexModal && (
        <div
          className="fixed inset-0 z-50 bg-[#102B46]/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="v3-index-title"
        >
          <div className="bg-white border border-[#102B46]/25 rounded-xl shadow-2xl max-w-4xl w-full max-h-[85vh] flex flex-col overflow-hidden">
            <div className="bg-[#102B46] text-white px-5 py-3.5 border-b-2 border-[#D9A62E] flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold text-[#D9A62E]">
                  Phương pháp tổ chức dữ liệu RAG V3
                </p>
                <h2 id="v3-index-title" className="text-base font-bold">
                  Bảng chỉ mục nguồn (12 phân vùng từ 03 tài liệu gốc)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowV3IndexModal(false)}
                className="p-1.5 text-white hover:text-[#D9A62E] cursor-pointer"
                aria-label="Đóng bảng chỉ mục"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4">
              <p className="text-[13px] text-[#102B46]/85 leading-relaxed bg-[#F7F6F2] border border-[#102B46]/12 rounded-lg p-3.5">
                {V3_ARCHITECTURE_SUMMARY}
              </p>

              {corpusMeta ? (
                <div className="overflow-x-auto border border-[#102B46]/18 rounded-lg">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#164B82] text-white">
                        <th className="px-3 py-2.5 font-bold">Mã V3</th>
                        <th className="px-3 py-2.5 font-bold">Tài liệu</th>
                        <th className="px-3 py-2.5 font-bold">Môn / Nhóm</th>
                        <th className="px-3 py-2.5 font-bold">Khối lớp</th>
                        <th className="px-3 py-2.5 font-bold">Trang gốc</th>
                        <th className="px-3 py-2.5 font-bold">Mục nội dung chính</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#102B46]/12">
                      {corpusMeta.indexTable.map((entry, idx) => (
                        <tr key={entry.v3FileCode} className={idx % 2 === 1 ? 'bg-[#F7F6F2]/70' : ''}>
                          <td className="px-3 py-2 font-bold text-[#164B82] whitespace-nowrap">
                            {entry.v3FileCode}
                          </td>
                          <td className="px-3 py-2 font-bold text-[#102B46] whitespace-nowrap">
                            {entry.docCode}
                          </td>
                          <td className="px-3 py-2 text-[#102B46]/90 whitespace-nowrap">
                            {entry.subjectLabel}
                          </td>
                          <td className="px-3 py-2 text-[#102B46]/90">
                            {entry.grades.join(', ')}
                          </td>
                          <td className="px-3 py-2 font-semibold tabular-nums whitespace-nowrap">
                            Tr. {entry.pageRange}
                          </td>
                          <td className="px-3 py-2 text-[#102B46]/85 leading-snug">
                            {entry.sectionTitle}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-4 text-xs text-[#102B46]/70 flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 animate-spin text-[#164B82]" />
                  <span>Đang tải bảng chỉ mục từ máy chủ...</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Trình đọc PDF kiểm chứng trực tiếp tại trang trích dẫn */}
      <PdfReaderModal
        documentItem={readerTarget?.doc ?? null}
        initialPage={readerTarget?.page ?? 1}
        onClose={() => setReaderTarget(null)}
      />
    </div>
  );
};
