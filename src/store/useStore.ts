import { create } from 'zustand'

export type User = {
  id: string
  name: string
  avatar?: string
}

type State = {
  user: User | null
  setUser: (u: User | null) => void
  activeConversationId?: string
  setActiveConversation: (id?: string) => void
  drafts: Record<string, string>
  setDraft: (conversationId: string, text: string) => void
  theme: 'dark' | 'light'
  toggleTheme: () => void
}

export const useStore = create<State>((set) => ({
  // Demo user for testing - remove in production
  user: { id: '1', name: 'Demo User', avatar: 'https://i.pravatar.cc/150?u=demo' },
  setUser: (u) => set({ user: u }),
  activeConversationId: undefined,
  setActiveConversation: (id) => set({ activeConversationId: id }),
  drafts: {},
  setDraft: (conversationId, text) =>
    set((s) => ({ drafts: { ...s.drafts, [conversationId]: text } })),
  theme: 'light',
  toggleTheme: () =>
    set((s) => ({ theme: s.theme === 'light' ? 'dark' : 'light' }))
}))
