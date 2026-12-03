export type EmotionId =
  | 'happy'
  | 'normal'
  | 'sad'
  | 'stressed'
  | 'tired'
  | 'excited';

export type RobotMoodState =
  | 'neutral'
  | EmotionId
  | 'encouraging'
  | 'received'
  | 'retrieving'
  | 'cross_checking'
  | 'synthesizing'
  | 'completed'
  | 'insufficient'
  | 'error'
  | 'ended';

export type ResearchCompanionPhase =
  | 'ready'
  | 'received'
  | 'retrieving'
  | 'cross_checking'
  | 'synthesizing'
  | 'completed'
  | 'insufficient'
  | 'error'
  | 'ended';

export interface EmotionThemeConfig {
  id: EmotionId;
  label: string;
  welcomeBg: string;
  welcomeGradient: string;
  researchTintBg: string;
  researchShellBorder: string;
  cardBg: string;
  cardBorder: string;
  cardGlow: string;
  accentColor: string;
  accentSoftBg: string;
  message: string;
  voiceRate: number;
  voicePitch: number;
}

export const AI_EMOTION_IDENTITY = {
  name: 'AI CẢM XÚC',
  slogan: 'Lắng nghe cảm xúc – Đồng hành tri thức',
  welcomeGreeting:
    'Xin chào! Mình là AI Cảm Xúc – người bạn đồng hành cùng bạn trên hành trình khám phá tri thức. Trước khi bắt đầu, mình muốn biết hôm nay bạn cảm thấy thế nào?',
  welcomeQuestion: 'Tâm trạng của bạn hôm nay thế nào?',
  researchWelcomeMessage:
    'Bạn đã sẵn sàng rồi chứ? Chào mừng bạn đến với không gian nghiên cứu UED AI. Hãy đặt câu hỏi, mình sẽ cùng bạn khám phá câu trả lời từ những nguồn tài liệu chính thức nhé!',
} as const;

export const RESEARCH_PHASE_MESSAGES: Record<
  Exclude<ResearchCompanionPhase, 'ready'>,
  string
> = {
  received: 'Mình nhận được câu hỏi của bạn rồi!',
  retrieving: 'Mình đang tìm kiếm thông tin trong kho tài liệu nhé!',
  cross_checking: 'Mình đang tìm kiếm và đối chiếu các căn cứ trong tài liệu.',
  synthesizing: 'Mình đang sắp xếp các thông tin để bạn dễ hiểu hơn.',
  completed: 'Xong rồi nè! Cùng khám phá kết quả nhé!',
  insufficient:
    'Tiếc quá! Mình chưa tìm thấy đủ căn cứ trong tài liệu để trả lời chính xác câu hỏi này.',
  error: 'Ôi, có một chút trục trặc rồi! Bạn thử lại cùng mình nhé!',
  ended:
    'Cảm ơn bạn đã dành thời gian học tập cùng mình. Hẹn gặp lại bạn trong những hành trình khám phá tiếp theo!',
};

export const EMOTION_THEMES: Record<EmotionId, EmotionThemeConfig> = {
  happy: {
    id: 'happy',
    label: 'Hạnh phúc',
    welcomeBg: '#FFF7DE',
    welcomeGradient:
      'radial-gradient(circle at 14% 18%, rgba(255, 224, 130, 0.48), transparent 46%), radial-gradient(circle at 88% 82%, rgba(255, 210, 92, 0.36), transparent 48%), linear-gradient(135deg, #FFF7DE 0%, #FFFDF5 55%, #FFF4CC 100%)',
    researchTintBg: '#FFFCF2',
    researchShellBorder: 'rgba(217, 166, 46, 0.32)',
    cardBg: '#FFFDF4',
    cardBorder: '#F2C94C',
    cardGlow: '0 14px 28px -8px rgba(217, 166, 46, 0.38)',
    accentColor: '#B57B00',
    accentSoftBg: '#FFF3C4',
    message:
      'Oa, thật tuyệt khi bạn đang có một ngày vui vẻ! Mình cũng vui lây rồi đấy. Hãy cùng biến nguồn năng lượng tích cực này thành những khám phá thú vị nhé!',
    voiceRate: 1.04,
    voicePitch: 1.12,
  },
  normal: {
    id: 'normal',
    label: 'Bình thường',
    welcomeBg: '#EDF6FF',
    welcomeGradient:
      'radial-gradient(circle at 12% 20%, rgba(164, 210, 255, 0.42), transparent 48%), radial-gradient(circle at 86% 78%, rgba(186, 223, 255, 0.38), transparent 46%), linear-gradient(135deg, #EDF6FF 0%, #F7FBFF 55%, #E4F2FF 100%)',
    researchTintBg: '#F7FBFF',
    researchShellBorder: 'rgba(22, 75, 130, 0.22)',
    cardBg: '#F6FAFF',
    cardBorder: '#7EB6EC',
    cardGlow: '0 14px 28px -8px rgba(59, 130, 214, 0.28)',
    accentColor: '#164B82',
    accentSoftBg: '#E1F0FF',
    message:
      'Không phải ngày nào cũng cần thật đặc biệt. Đôi khi, một ngày bình dị lại là khởi đầu của những điều tuyệt vời. Hôm nay, mình cùng khám phá thêm một điều mới nhé!',
    voiceRate: 0.99,
    voicePitch: 1.04,
  },
  sad: {
    id: 'sad',
    label: 'Buồn',
    welcomeBg: '#F3EEFC',
    welcomeGradient:
      'radial-gradient(circle at 16% 20%, rgba(203, 184, 246, 0.42), transparent 48%), radial-gradient(circle at 85% 80%, rgba(217, 198, 252, 0.36), transparent 48%), linear-gradient(135deg, #F3EEFC 0%, #FAF7FF 55%, #EBE2FA 100%)',
    researchTintBg: '#FAF8FE',
    researchShellBorder: 'rgba(124, 96, 186, 0.24)',
    cardBg: '#FAF7FF',
    cardBorder: '#B39DDB',
    cardGlow: '0 14px 28px -8px rgba(126, 98, 194, 0.3)',
    accentColor: '#5B3FA6',
    accentSoftBg: '#ECE3FC',
    message:
      'Có những ngày mọi chuyện không diễn ra như chúng ta mong muốn. Bạn không cần phải cố gắng vui vẻ ngay lúc này. Hãy dành cho bản thân một chút dịu dàng. Nếu bạn muốn học, mình sẽ cùng bạn bắt đầu thật nhẹ nhàng nhé!',
    voiceRate: 0.9,
    voicePitch: 0.97,
  },
  stressed: {
    id: 'stressed',
    label: 'Áp lực',
    welcomeBg: '#EAF7F0',
    welcomeGradient:
      'radial-gradient(circle at 15% 18%, rgba(164, 227, 194, 0.4), transparent 48%), radial-gradient(circle at 86% 80%, rgba(182, 235, 207, 0.34), transparent 48%), linear-gradient(135deg, #EAF7F0 0%, #F5FCF8 55%, #DFF4E8 100%)',
    researchTintBg: '#F5FBF8',
    researchShellBorder: 'rgba(46, 125, 91, 0.22)',
    cardBg: '#F4FBF7',
    cardBorder: '#74C69D',
    cardGlow: '0 14px 28px -8px rgba(45, 140, 96, 0.28)',
    accentColor: '#1E6B49',
    accentSoftBg: '#DCF3E6',
    message:
      'Có phải hôm nay bạn đang có rất nhiều việc phải hoàn thành không? Bạn không cần giải quyết tất cả mọi thứ cùng một lúc. Chúng mình sẽ chia những điều phức tạp thành từng phần nhỏ và cùng nhau giải quyết nhé!',
    voiceRate: 0.92,
    voicePitch: 1.0,
  },
  tired: {
    id: 'tired',
    label: 'Mệt mỏi',
    welcomeBg: '#FFF1E8',
    welcomeGradient:
      'radial-gradient(circle at 16% 18%, rgba(255, 200, 168, 0.42), transparent 48%), radial-gradient(circle at 86% 82%, rgba(255, 214, 186, 0.36), transparent 48%), linear-gradient(135deg, #FFF1E8 0%, #FFF9F5 55%, #FFE8DA 100%)',
    researchTintBg: '#FFF9F5',
    researchShellBorder: 'rgba(196, 108, 60, 0.22)',
    cardBg: '#FFF8F3',
    cardBorder: '#F2A97E',
    cardGlow: '0 14px 28px -8px rgba(212, 124, 74, 0.28)',
    accentColor: '#A14D1E',
    accentSoftBg: '#FFE6D6',
    message:
      'Hôm nay bạn đã cố gắng nhiều rồi nhỉ? Đừng quên rằng nghỉ ngơi cũng là một phần của hành trình học tập. Nếu bạn vẫn muốn tiếp tục, mình sẽ giúp bạn tìm hiểu kiến thức theo cách đơn giản và dễ hiểu nhất!',
    voiceRate: 0.9,
    voicePitch: 0.98,
  },
  excited: {
    id: 'excited',
    label: 'Hào hứng',
    welcomeBg: '#FFF0F7',
    welcomeGradient:
      'radial-gradient(circle at 14% 20%, rgba(247, 178, 217, 0.42), transparent 46%), radial-gradient(circle at 88% 80%, rgba(206, 178, 248, 0.38), transparent 48%), linear-gradient(135deg, #FFF0F7 0%, #FDF8FF 55%, #F8E8FB 100%)',
    researchTintBg: '#FDF8FC',
    researchShellBorder: 'rgba(176, 62, 134, 0.22)',
    cardBg: '#FFF7FC',
    cardBorder: '#E68AC3',
    cardGlow: '0 14px 28px -8px rgba(201, 78, 152, 0.3)',
    accentColor: '#9C2770',
    accentSoftBg: '#FCE2F1',
    message:
      'Wow! Mình cảm nhận được nguồn năng lượng tuyệt vời của bạn rồi! Bạn đã sẵn sàng khám phá những điều mới mẻ chưa? Cùng biến sự tò mò thành kiến thức và những ý tưởng sáng tạo nào!',
    voiceRate: 1.05,
    voicePitch: 1.14,
  },
};

export const EMOTION_ORDER: EmotionId[] = [
  'happy',
  'normal',
  'sad',
  'stressed',
  'tired',
  'excited',
];
