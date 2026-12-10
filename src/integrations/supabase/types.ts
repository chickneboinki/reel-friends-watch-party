export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      party_members: {
        Row: {
          party_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          party_id: string
          user_id: string
        }
        Update: {
          party_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "party_members_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "watch_parties"
            referencedColumns: ["id"]
          },
        ]
      }
      party_messages: {
        Row: {
          avatar: string | null
          body: string
          created_at: string
          id: string
          name: string
          party_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar?: string | null
          body: string
          created_at?: string
          id?: string
          name?: string
          party_id: string
          user_id: string
        }
        Update: {
          avatar?: string | null
          body?: string
          created_at?: string
          id?: string
          name?: string
          party_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "party_messages_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "watch_parties"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          id: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          id: string
          username?: string | null
        }
        Update: {
          id?: string
          username?: string | null
        }
        Relationships: []
      }
      saved_parties: {
        Row: {
          anilist_id: number | null
          audio: string
          created_at: string
          episode: number | null
          id: string
          is_private: boolean
          media_id: string
          media_type: string
          name: string
          position: number
          poster: string | null
          season: number | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          anilist_id?: number | null
          audio?: string
          created_at?: string
          episode?: number | null
          id?: string
          is_private?: boolean
          media_id: string
          media_type: string
          name?: string
          position?: number
          poster?: string | null
          season?: number | null
          title?: string
          user_id: string
        }
        Update: {
          anilist_id?: number | null
          audio?: string
          created_at?: string
          episode?: number | null
          id?: string
          is_private?: boolean
          media_id?: string
          media_type?: string
          name?: string
          position?: number
          poster?: string | null
          season?: number | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      viewer_profiles: {
        Row: {
          avatar_url: string
          created_at: string
          id: string
          is_kids: boolean
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url: string
          created_at?: string
          id?: string
          is_kids?: boolean
          name: string
          user_id: string
        }
        Update: {
          avatar_url?: string
          created_at?: string
          id?: string
          is_kids?: boolean
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      watch_parties: {
        Row: {
          anilist_id: number | null
          audio: string
          code: string
          created_at: string
          episode: number | null
          host_id: string
          host_name: string
          id: string
          is_private: boolean
          media_id: string
          media_type: string
          name: string
          playing: boolean
          position: number
          poster: string | null
          season: number | null
          state_at: string
          title: string
        }
        ComputedFields: never
        Insert: {
          anilist_id?: number | null
          audio?: string
          code?: string
          created_at?: string
          episode?: number | null
          host_id: string
          host_name?: string
          id?: string
          is_private?: boolean
          media_id: string
          media_type: string
          name?: string
          playing?: boolean
          position?: number
          poster?: string | null
          season?: number | null
          state_at?: string
          title?: string
        }
        Update: {
          anilist_id?: number | null
          audio?: string
          code?: string
          created_at?: string
          episode?: number | null
          host_id?: string
          host_name?: string
          id?: string
          is_private?: boolean
          media_id?: string
          media_type?: string
          name?: string
          playing?: boolean
          position?: number
          poster?: string | null
          season?: number | null
          state_at?: string
          title?: string
        }
        Relationships: []
      }
      watch_progress: {
        Row: {
          backdrop: string | null
          duration: number
          episode: number | null
          media_id: string
          media_type: string
          position: number
          poster: string | null
          profile_id: string
          season: number | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          backdrop?: string | null
          duration?: number
          episode?: number | null
          media_id: string
          media_type: string
          position?: number
          poster?: string | null
          profile_id: string
          season?: number | null
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          backdrop?: string | null
          duration?: number
          episode?: number | null
          media_id?: string
          media_type?: string
          position?: number
          poster?: string | null
          profile_id?: string
          season?: number | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "watch_progress_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "viewer_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_see_party: { Args: { _party: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      join_party_by_code: { Args: { _code: string }; Returns: string }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
