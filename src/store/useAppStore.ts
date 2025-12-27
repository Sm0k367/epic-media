import { create } from 'zustand';
import { User, GeneratedMedia, ChatConversation, AIModel } from '../types';

interface AppStore {
  // Auth State
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // User Actions
  setUser: (user: User | null) => void;
  setIsAuthenticated: (value: boolean) => void;
  setIsLoading: (value: boolean) => void;
  setError: (error: string | null) => void;
  updateCredits: (credits: number) => void;

  // Generator State
  selectedModel: AIModel | null;
  prompt: string;
  isGenerating: boolean;
  generatedMedia: GeneratedMedia | null;

  // Generator Actions
  setSelectedModel: (model: AIModel | null) => void;
  setPrompt: (prompt: string) => void;
  setIsGenerating: (value: boolean) => void;
  setGeneratedMedia: (media: GeneratedMedia | null) => void;

  // Library State
  mediaLibrary: GeneratedMedia[];
  libraryFilter: string;
  librarySearch: string;

  // Library Actions
  setMediaLibrary: (media: GeneratedMedia[]) => void;
  addToLibrary: (media: GeneratedMedia) => void;
  removeFromLibrary: (mediaId: string) => void;
  setLibraryFilter: (filter: string) => void;
  setLibrarySearch: (search: string) => void;

  // Chat State
  conversations: ChatConversation[];
  activeConversation: ChatConversation | null;
  chatMode: 'text' | 'voice' | 'video';

  // Chat Actions
  setConversations: (conversations: ChatConversation[]) => void;
  setActiveConversation: (conversation: ChatConversation | null) => void;
  setChatMode: (mode: 'text' | 'voice' | 'video') => void;
  addConversation: (conversation: ChatConversation) => void;

  // UI State
  showCreditModal: boolean;
  showGeneratorModal: boolean;
  showLibraryModal: boolean;

  // UI Actions
  setShowCreditModal: (value: boolean) => void;
  setShowGeneratorModal: (value: boolean) => void;
  setShowLibraryModal: (value: boolean) => void;

  // Reset
  reset: () => void;
}

const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  selectedModel: null,
  prompt: '',
  isGenerating: false,
  generatedMedia: null,
  mediaLibrary: [],
  libraryFilter: 'all',
  librarySearch: '',
  conversations: [],
  activeConversation: null,
  chatMode: 'text' as const,
  showCreditModal: false,
  showGeneratorModal: false,
  showLibraryModal: false,
};

export const useAppStore = create<AppStore>((set) => ({
  ...initialState,

  // Auth Actions
  setUser: (user) => set({ user }),
  setIsAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setIsLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  updateCredits: (credits) =>
    set((state) => ({
      user: state.user ? { ...state.user, credits } : null,
    })),

  // Generator Actions
  setSelectedModel: (selectedModel) => set({ selectedModel }),
  setPrompt: (prompt) => set({ prompt }),
  setIsGenerating: (isGenerating) => set({ isGenerating }),
  setGeneratedMedia: (generatedMedia) => set({ generatedMedia }),

  // Library Actions
  setMediaLibrary: (mediaLibrary) => set({ mediaLibrary }),
  addToLibrary: (media) =>
    set((state) => ({
      mediaLibrary: [media, ...state.mediaLibrary],
    })),
  removeFromLibrary: (mediaId) =>
    set((state) => ({
      mediaLibrary: state.mediaLibrary.filter((m) => m.id !== mediaId),
    })),
  setLibraryFilter: (libraryFilter) => set({ libraryFilter }),
  setLibrarySearch: (librarySearch) => set({ librarySearch }),

  // Chat Actions
  setConversations: (conversations) => set({ conversations }),
  setActiveConversation: (activeConversation) => set({ activeConversation }),
  setChatMode: (chatMode) => set({ chatMode }),
  addConversation: (conversation) =>
    set((state) => ({
      conversations: [conversation, ...state.conversations],
    })),

  // UI Actions
  setShowCreditModal: (showCreditModal) => set({ showCreditModal }),
  setShowGeneratorModal: (showGeneratorModal) => set({ showGeneratorModal }),
  setShowLibraryModal: (showLibraryModal) => set({ showLibraryModal }),

  // Reset
  reset: () => set(initialState),
}));
