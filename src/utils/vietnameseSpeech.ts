export interface SpeakOptions {
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export function isSpeechSynthesisSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

export function pickVietnameseVoice(): SpeechSynthesisVoice | null {
  if (!isSpeechSynthesisSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const viVoices = voices.filter((v) =>
    v.lang.toLowerCase().replace('_', '-').startsWith('vi')
  );
  if (viVoices.length === 0) return null;

  const preferredKeywords = [
    'hoaimy',
    'linh',
    'google tiếng việt',
    'google vietnamese',
    'natural',
    'neural',
    'female',
  ];

  for (const kw of preferredKeywords) {
    const match = viVoices.find((v) => v.name.toLowerCase().includes(kw));
    if (match) return match;
  }

  return viVoices[0];
}

export function hasVietnameseVoiceAvailable(): boolean {
  return pickVietnameseVoice() !== null;
}

export function stopVietnameseSpeech(): void {
  if (!isSpeechSynthesisSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Bỏ qua lỗi trình duyệt khi hủy phát âm
  }
}

export function speakVietnameseText(text: string, options: SpeakOptions = {}): boolean {
  if (!isSpeechSynthesisSupported() || !text.trim()) {
    options.onEnd?.();
    return false;
  }

  try {
    window.speechSynthesis.cancel();

    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = 'vi-VN';
    utterance.rate = options.rate ?? 0.98;
    utterance.pitch = options.pitch ?? 1.04;

    const chosenVoice = pickVietnameseVoice();
    if (chosenVoice) {
      utterance.voice = chosenVoice;
    }

    utterance.onstart = () => {
      options.onStart?.();
    };
    utterance.onend = () => {
      options.onEnd?.();
    };
    utterance.onerror = () => {
      options.onError?.();
      options.onEnd?.();
    };

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    options.onError?.();
    options.onEnd?.();
    return false;
  }
}
