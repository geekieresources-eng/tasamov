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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      blog_posts: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          cover_url: string | null
          created_at: string
          excerpt: string | null
          id: string
          published: boolean
          published_at: string | null
          seo_description: string | null
          slug: string
          title: string
          updated_at: string
          video_url: string | null
        }
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          cover_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          published?: boolean
          published_at?: string | null
          seo_description?: string | null
          slug: string
          title: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          cover_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          published?: boolean
          published_at?: string | null
          seo_description?: string | null
          slug?: string
          title?: string
          updated_at?: string
          video_url?: string | null
        }
        Relationships: []
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          phone: string | null
          status: string
          subject: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          phone?: string | null
          status?: string
          subject?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          phone?: string | null
          status?: string
          subject?: string | null
        }
        Relationships: []
      }
      donation_records: {
        Row: {
          amount: number | null
          created_at: string
          currency: string
          designation: string | null
          donor_name: string | null
          email: string | null
          frequency: string
          id: string
          method: string | null
          note: string | null
          status: string
        }
        Insert: {
          amount?: number | null
          created_at?: string
          currency?: string
          designation?: string | null
          donor_name?: string | null
          email?: string | null
          frequency?: string
          id?: string
          method?: string | null
          note?: string | null
          status?: string
        }
        Update: {
          amount?: number | null
          created_at?: string
          currency?: string
          designation?: string | null
          donor_name?: string | null
          email?: string | null
          frequency?: string
          id?: string
          method?: string | null
          note?: string | null
          status?: string
        }
        Relationships: []
      }
      events: {
        Row: {
          category: string | null
          contact_person: string | null
          cover_url: string | null
          created_at: string
          description: string | null
          end_time: string | null
          event_date: string | null
          id: string
          location: string | null
          published: boolean
          registration_url: string | null
          slug: string
          start_time: string | null
          status: string
          title: string
          updated_at: string
          venue: string | null
          video_url: string | null
        }
        Insert: {
          category?: string | null
          contact_person?: string | null
          cover_url?: string | null
          created_at?: string
          description?: string | null
          end_time?: string | null
          event_date?: string | null
          id?: string
          location?: string | null
          published?: boolean
          registration_url?: string | null
          slug: string
          start_time?: string | null
          status?: string
          title: string
          updated_at?: string
          venue?: string | null
          video_url?: string | null
        }
        Update: {
          category?: string | null
          contact_person?: string | null
          cover_url?: string | null
          created_at?: string
          description?: string | null
          end_time?: string | null
          event_date?: string | null
          id?: string
          location?: string | null
          published?: boolean
          registration_url?: string | null
          slug?: string
          start_time?: string | null
          status?: string
          title?: string
          updated_at?: string
          venue?: string | null
          video_url?: string | null
        }
        Relationships: []
      }
      impact_statistics: {
        Row: {
          created_at: string
          id: string
          label: string
          published: boolean
          sort_order: number
          updated_at: string
          value: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          label: string
          published?: boolean
          sort_order?: number
          updated_at?: string
          value?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          label?: string
          published?: boolean
          sort_order?: number
          updated_at?: string
          value?: string | null
        }
        Relationships: []
      }
      partners: {
        Row: {
          created_at: string
          description: string | null
          id: string
          logo_url: string | null
          name: string
          published: boolean
          sort_order: number
          updated_at: string
          website: string | null
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          logo_url?: string | null
          name: string
          published?: boolean
          sort_order?: number
          updated_at?: string
          website?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          logo_url?: string | null
          name?: string
          published?: boolean
          sort_order?: number
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      partnership_requests: {
        Row: {
          contact_name: string
          created_at: string
          email: string
          id: string
          message: string | null
          organisation: string
          organisation_type: string | null
          partnership_type: string | null
          phone: string | null
          status: string
        }
        Insert: {
          contact_name: string
          created_at?: string
          email: string
          id?: string
          message?: string | null
          organisation: string
          organisation_type?: string | null
          partnership_type?: string | null
          phone?: string | null
          status?: string
        }
        Update: {
          contact_name?: string
          created_at?: string
          email?: string
          id?: string
          message?: string | null
          organisation?: string
          organisation_type?: string | null
          partnership_type?: string | null
          phone?: string | null
          status?: string
        }
        Relationships: []
      }
      photo_albums: {
        Row: {
          album_date: string | null
          category: string | null
          cover_url: string | null
          created_at: string
          description: string | null
          event_id: string | null
          id: string
          location: string | null
          programme_id: string | null
          published: boolean
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          album_date?: string | null
          category?: string | null
          cover_url?: string | null
          created_at?: string
          description?: string | null
          event_id?: string | null
          id?: string
          location?: string | null
          programme_id?: string | null
          published?: boolean
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          album_date?: string | null
          category?: string | null
          cover_url?: string | null
          created_at?: string
          description?: string | null
          event_id?: string | null
          id?: string
          location?: string | null
          programme_id?: string | null
          published?: boolean
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "photo_albums_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "photo_albums_programme_id_fkey"
            columns: ["programme_id"]
            isOneToOne: false
            referencedRelation: "programmes"
            referencedColumns: ["id"]
          },
        ]
      }
      photos: {
        Row: {
          album_id: string | null
          alt_text: string | null
          caption: string | null
          category: string | null
          created_at: string
          event_id: string | null
          file_url: string
          guardian_consent_obtained: boolean
          guardian_consent_required: boolean
          id: string
          location: string | null
          photo_consent: boolean
          programme_id: string | null
          published: boolean
          sensitive: boolean
          taken_on: string | null
          thumbnail_url: string | null
          title: string | null
          updated_at: string
        }
        Insert: {
          album_id?: string | null
          alt_text?: string | null
          caption?: string | null
          category?: string | null
          created_at?: string
          event_id?: string | null
          file_url: string
          guardian_consent_obtained?: boolean
          guardian_consent_required?: boolean
          id?: string
          location?: string | null
          photo_consent?: boolean
          programme_id?: string | null
          published?: boolean
          sensitive?: boolean
          taken_on?: string | null
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          album_id?: string | null
          alt_text?: string | null
          caption?: string | null
          category?: string | null
          created_at?: string
          event_id?: string | null
          file_url?: string
          guardian_consent_obtained?: boolean
          guardian_consent_required?: boolean
          id?: string
          location?: string | null
          photo_consent?: boolean
          programme_id?: string | null
          published?: boolean
          sensitive?: boolean
          taken_on?: string | null
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "photos_album_id_fkey"
            columns: ["album_id"]
            isOneToOne: false
            referencedRelation: "photo_albums"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "photos_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "photos_programme_id_fkey"
            columns: ["programme_id"]
            isOneToOne: false
            referencedRelation: "programmes"
            referencedColumns: ["id"]
          },
        ]
      }
      programmes: {
        Row: {
          beneficiaries: number | null
          body: string | null
          category: string | null
          cover_url: string | null
          created_at: string
          featured: boolean
          id: string
          location: string | null
          programme_date: string | null
          published: boolean
          slug: string
          sort_order: number
          summary: string | null
          title: string
          updated_at: string
        }
        Insert: {
          beneficiaries?: number | null
          body?: string | null
          category?: string | null
          cover_url?: string | null
          created_at?: string
          featured?: boolean
          id?: string
          location?: string | null
          programme_date?: string | null
          published?: boolean
          slug: string
          sort_order?: number
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          beneficiaries?: number | null
          body?: string | null
          category?: string | null
          cover_url?: string | null
          created_at?: string
          featured?: boolean
          id?: string
          location?: string | null
          programme_date?: string | null
          published?: boolean
          slug?: string
          sort_order?: number
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          data: Json
          id: number
          updated_at: string
        }
        Insert: {
          data?: Json
          id?: number
          updated_at?: string
        }
        Update: {
          data?: Json
          id?: number
          updated_at?: string
        }
        Relationships: []
      }
      stories: {
        Row: {
          after_text: string | null
          before_text: string | null
          body: string | null
          category: string | null
          consent_obtained: boolean
          cover_url: string | null
          created_at: string
          id: string
          location: string | null
          person_name: string | null
          programme_id: string | null
          published: boolean
          slug: string
          story_date: string | null
          summary: string | null
          title: string
          updated_at: string
          video_url: string | null
        }
        Insert: {
          after_text?: string | null
          before_text?: string | null
          body?: string | null
          category?: string | null
          consent_obtained?: boolean
          cover_url?: string | null
          created_at?: string
          id?: string
          location?: string | null
          person_name?: string | null
          programme_id?: string | null
          published?: boolean
          slug: string
          story_date?: string | null
          summary?: string | null
          title: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          after_text?: string | null
          before_text?: string | null
          body?: string | null
          category?: string | null
          consent_obtained?: boolean
          cover_url?: string | null
          created_at?: string
          id?: string
          location?: string | null
          person_name?: string | null
          programme_id?: string | null
          published?: boolean
          slug?: string
          story_date?: string | null
          summary?: string | null
          title?: string
          updated_at?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stories_programme_id_fkey"
            columns: ["programme_id"]
            isOneToOne: false
            referencedRelation: "programmes"
            referencedColumns: ["id"]
          },
        ]
      }
      team_members: {
        Row: {
          bio: string | null
          created_at: string
          id: string
          name: string
          photo_url: string | null
          position: string | null
          published: boolean
          responsibility: string | null
          sort_order: number
          updated_at: string
        }
        Insert: {
          bio?: string | null
          created_at?: string
          id?: string
          name: string
          photo_url?: string | null
          position?: string | null
          published?: boolean
          responsibility?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          bio?: string | null
          created_at?: string
          id?: string
          name?: string
          photo_url?: string | null
          position?: string | null
          published?: boolean
          responsibility?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          consent_obtained: boolean
          created_at: string
          id: string
          name: string
          photo_url: string | null
          published: boolean
          quote: string
          role: string | null
          sort_order: number
          updated_at: string
          video_url: string | null
        }
        Insert: {
          consent_obtained?: boolean
          created_at?: string
          id?: string
          name: string
          photo_url?: string | null
          published?: boolean
          quote: string
          role?: string | null
          sort_order?: number
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          consent_obtained?: boolean
          created_at?: string
          id?: string
          name?: string
          photo_url?: string | null
          published?: boolean
          quote?: string
          role?: string | null
          sort_order?: number
          updated_at?: string
          video_url?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      videos: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          event_id: string | null
          id: string
          published: boolean
          thumbnail_url: string | null
          title: string
          updated_at: string
          video_date: string | null
          video_url: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          event_id?: string | null
          id?: string
          published?: boolean
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          video_date?: string | null
          video_url: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          event_id?: string | null
          id?: string
          published?: boolean
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          video_date?: string | null
          video_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "videos_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      volunteers: {
        Row: {
          area_of_interest: string | null
          availability: string | null
          consent: boolean
          created_at: string
          email: string
          full_name: string
          id: string
          location: string | null
          motivation: string | null
          phone: string | null
          skills: string | null
          status: string
        }
        Insert: {
          area_of_interest?: string | null
          availability?: string | null
          consent: boolean
          created_at?: string
          email: string
          full_name: string
          id?: string
          location?: string | null
          motivation?: string | null
          phone?: string | null
          skills?: string | null
          status?: string
        }
        Update: {
          area_of_interest?: string | null
          availability?: string | null
          consent?: boolean
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          location?: string | null
          motivation?: string | null
          phone?: string | null
          skills?: string | null
          status?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "editor"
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
      app_role: ["admin", "editor"],
    },
  },
} as const
