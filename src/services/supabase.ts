import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not configured. Some features may not work.');
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
);

// Auth Services
export const authService = {
  async signUp(email: string, password: string, username: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username,
        },
      },
    });
    return { data, error };
  },

  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    return { error };
  },

  async getCurrentUser() {
    const { data: { user }, error } = await supabase.auth.getUser();
    return { user, error };
  },

  async resetPassword(email: string) {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email);
    return { data, error };
  },
};

// User Services
export const userService = {
  async getProfile(userId: string) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();
    return { data, error };
  },

  async updateProfile(userId: string, updates: any) {
    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();
    return { data, error };
  },

  async getCredits(userId: string) {
    const { data, error } = await supabase
      .from('users')
      .select('credits')
      .eq('id', userId)
      .single();
    return { data, error };
  },
};

// Media Services
export const mediaService = {
  async generateMedia(userId: string, modelId: string, prompt: string, mediaType: string) {
    const { data, error } = await supabase
      .from('generated_media')
      .insert([
        {
          user_id: userId,
          model_id: modelId,
          prompt,
          media_type: mediaType,
          status: 'pending',
        },
      ])
      .select()
      .single();
    return { data, error };
  },

  async getMediaLibrary(userId: string, limit = 50, offset = 0) {
    const { data, error } = await supabase
      .from('generated_media')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);
    return { data, error };
  },

  async getMediaById(mediaId: string) {
    const { data, error } = await supabase
      .from('generated_media')
      .select('*')
      .eq('id', mediaId)
      .single();
    return { data, error };
  },

  async deleteMedia(mediaId: string) {
    const { error } = await supabase
      .from('generated_media')
      .delete()
      .eq('id', mediaId);
    return { error };
  },

  async updateMediaStatus(mediaId: string, status: string, url?: string) {
    const { data, error } = await supabase
      .from('generated_media')
      .update({ status, url })
      .eq('id', mediaId)
      .select()
      .single();
    return { data, error };
  },
};

// Chat Services
export const chatService = {
  async createConversation(userId: string, title: string) {
    const { data, error } = await supabase
      .from('chat_conversations')
      .insert([
        {
          user_id: userId,
          title,
        },
      ])
      .select()
      .single();
    return { data, error };
  },

  async getConversations(userId: string) {
    const { data, error } = await supabase
      .from('chat_conversations')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });
    return { data, error };
  },

  async getConversationMessages(conversationId: string) {
    const { data, error } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true });
    return { data, error };
  },

  async addMessage(conversationId: string, userId: string, content: string, role: 'user' | 'assistant', mode: 'text' | 'voice' | 'video' = 'text') {
    const { data, error } = await supabase
      .from('chat_messages')
      .insert([
        {
          conversation_id: conversationId,
          user_id: userId,
          content,
          role,
          mode,
        },
      ])
      .select()
      .single();
    return { data, error };
  },

  async deleteConversation(conversationId: string) {
    const { error } = await supabase
      .from('chat_conversations')
      .delete()
      .eq('id', conversationId);
    return { error };
  },
};

// Credit Services
export const creditService = {
  async getTransactions(userId: string, limit = 50) {
    const { data, error } = await supabase
      .from('credit_transactions')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);
    return { data, error };
  },

  async addTransaction(userId: string, type: string, amount: number, description: string) {
    const { data: userData } = await userService.getCredits(userId);
    const balanceAfter = (userData?.credits || 0) + amount;

    const { data, error } = await supabase
      .from('credit_transactions')
      .insert([
        {
          user_id: userId,
          type,
          amount,
          balance_after: balanceAfter,
          description,
        },
      ])
      .select()
      .single();
    return { data, error };
  },

  async updateCredits(userId: string, amount: number) {
    const { data, error } = await supabase
      .from('users')
      .update({ credits: amount })
      .eq('id', userId)
      .select()
      .single();
    return { data, error };
  },
};

// Real-time Subscriptions
export const subscriptionService = {
  subscribeToUserCredits(userId: string, callback: (credits: number) => void) {
    return supabase
      .channel(`user:${userId}:credits`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'users',
          filter: `id=eq.${userId}`,
        },
        (payload: any) => {
          callback(payload.new.credits);
        }
      )
      .subscribe();
  },

  subscribeToMediaStatus(userId: string, callback: (media: any) => void) {
    return supabase
      .channel(`user:${userId}:media`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'generated_media',
          filter: `user_id=eq.${userId}`,
        },
        (payload: any) => {
          callback(payload.new);
        }
      )
      .subscribe();
  },

  subscribeToMessages(conversationId: string, callback: (message: any) => void) {
    return supabase
      .channel(`conversation:${conversationId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'chat_messages',
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload: any) => {
          callback(payload.new);
        }
      )
      .subscribe();
  },
};