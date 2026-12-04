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
      admin_logs: {
        Row: {
          action: string
          admin_id: string | null
          created_at: string | null
          details: Json | null
          id: number
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_id?: string | null
          created_at?: string | null
          details?: Json | null
          id?: number
        }
        Update: {
          action?: string
          admin_id?: string | null
          created_at?: string | null
          details?: Json | null
          id?: number
        }
        Relationships: []
      }
      auto_messages: {
        Row: {
          body: string | null
          created_at: string
          enabled: boolean
          id: string
          image_url: string | null
          sort: number
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          enabled?: boolean
          id?: string
          image_url?: string | null
          sort?: number
        }
        Update: {
          body?: string | null
          created_at?: string
          enabled?: boolean
          id?: string
          image_url?: string | null
          sort?: number
        }
        Relationships: []
      }
      captcha_challenges: {
        Row: {
          attempts: number
          consumed: boolean
          created_at: string
          id: string
          image: number
          passed_at: string | null
          target_x: number
          target_y: number
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          consumed?: boolean
          created_at?: string
          id?: string
          image: number
          passed_at?: string | null
          target_x: number
          target_y: number
        }
        Update: {
          attempts?: number
          consumed?: boolean
          created_at?: string
          id?: string
          image?: number
          passed_at?: string | null
          target_x?: number
          target_y?: number
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          body: string | null
          created_at: string
          id: string
          image_path: string | null
          image_url: string | null
          read_by_admin: boolean
          read_by_user: boolean
          sender: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          image_path?: string | null
          image_url?: string | null
          read_by_admin?: boolean
          read_by_user?: boolean
          sender: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          image_path?: string | null
          image_url?: string | null
          read_by_admin?: boolean
          read_by_user?: boolean
          sender?: string
          user_id?: string
        }
        Relationships: []
      }
      coin_deductions: {
        Row: {
          account_name: string | null
          account_number: string | null
          admin_note: string | null
          amount: number
          created_at: string
          cross_bet_count: number
          id: string
          is_cross_bet: boolean
          method: string | null
          note: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_name?: string | null
          account_number?: string | null
          admin_note?: string | null
          amount: number
          created_at?: string
          cross_bet_count?: number
          id?: string
          is_cross_bet?: boolean
          method?: string | null
          note: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id: string
        }
        Update: {
          account_name?: string | null
          account_number?: string | null
          admin_note?: string | null
          amount?: number
          created_at?: string
          cross_bet_count?: number
          id?: string
          is_cross_bet?: boolean
          method?: string | null
          note?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      coin_requests: {
        Row: {
          admin_note: string | null
          amount: number
          created_at: string
          id: string
          note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          screenshot_path: string | null
          source: string | null
          status: string
          txn_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          amount: number
          created_at?: string
          id?: string
          note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          screenshot_path?: string | null
          source?: string | null
          status?: string
          txn_id?: string | null
          user_id: string
        }
        Update: {
          admin_note?: string | null
          amount?: number
          created_at?: string
          id?: string
          note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          screenshot_path?: string | null
          source?: string | null
          status?: string
          txn_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      content: {
        Row: {
          en: string
          key: string
          updated_at: string | null
          ur: string
        }
        ComputedFields: never
        Insert: {
          en: string
          key: string
          updated_at?: string | null
          ur?: string
        }
        Update: {
          en?: string
          key?: string
          updated_at?: string | null
          ur?: string
        }
        Relationships: []
      }
      crash_cycle: {
        Row: {
          big_at: number
          played: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          big_at?: number
          played?: number
          user_id: string
        }
        Update: {
          big_at?: number
          played?: number
          user_id?: string
        }
        Relationships: []
      }
      cross_bets: {
        Row: {
          created_at: string
          details: Json | null
          duration: number
          game: string
          id: string
          kind: string
          period: number
          reviewed: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: Json | null
          duration: number
          game: string
          id?: string
          kind: string
          period: number
          reviewed?: boolean
          user_id: string
        }
        Update: {
          created_at?: string
          details?: Json | null
          duration?: number
          game?: string
          id?: string
          kind?: string
          period?: number
          reviewed?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cross_bets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      faqs: {
        Row: {
          answer_en: string
          answer_ur: string | null
          id: string
          question_en: string
          question_ur: string | null
          sort: number | null
        }
        ComputedFields: never
        Insert: {
          answer_en: string
          answer_ur?: string | null
          id?: string
          question_en: string
          question_ur?: string | null
          sort?: number | null
        }
        Update: {
          answer_en?: string
          answer_ur?: string | null
          id?: string
          question_en?: string
          question_ur?: string | null
          sort?: number | null
        }
        Relationships: []
      }
      game_rounds: {
        Row: {
          created_at: string
          game: string
          id: number
          payout: number
          result: Json | null
          round_code: string
          selection: Json | null
          stake: number
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          game: string
          id?: number
          payout?: number
          result?: Json | null
          round_code: string
          selection?: Json | null
          stake: number
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          game?: string
          id?: number
          payout?: number
          result?: Json | null
          round_code?: string
          selection?: Json | null
          stake?: number
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      game_seed: {
        Row: {
          id: number
          seed: string
        }
        ComputedFields: never
        Insert: {
          id: number
          seed: string
        }
        Update: {
          id?: number
          seed?: string
        }
        Relationships: []
      }
      game_sessions: {
        Row: {
          active: boolean
          created_at: string
          game: string
          id: string
          secret: NonNullable<Json>
          stake: number
          state: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          game: string
          id?: string
          secret: NonNullable<Json>
          stake: number
          state?: NonNullable<Json>
          user_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          game?: string
          id?: string
          secret?: NonNullable<Json>
          stake?: number
          state?: NonNullable<Json>
          user_id?: string
        }
        Relationships: []
      }
      games: {
        Row: {
          announcement: string | null
          badge: string | null
          enabled: boolean
          featured: boolean
          image_url: string
          maintenance: boolean
          max_stake: number
          min_stake: number
          name: string
          rules: string | null
          slug: string
          sort: number
        }
        ComputedFields: never
        Insert: {
          announcement?: string | null
          badge?: string | null
          enabled?: boolean
          featured?: boolean
          image_url: string
          maintenance?: boolean
          max_stake?: number
          min_stake?: number
          name: string
          rules?: string | null
          slug: string
          sort?: number
        }
        Update: {
          announcement?: string | null
          badge?: string | null
          enabled?: boolean
          featured?: boolean
          image_url?: string
          maintenance?: boolean
          max_stake?: number
          min_stake?: number
          name?: string
          rules?: string | null
          slug?: string
          sort?: number
        }
        Relationships: []
      }
      gift_codes: {
        Row: {
          active: boolean
          code: string
          created_at: string | null
          description: string | null
          expires_at: string | null
          id: string
          is_public: boolean
          reward: number
          usage_limit: number
          used_count: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string | null
          description?: string | null
          expires_at?: string | null
          id?: string
          is_public?: boolean
          reward: number
          usage_limit?: number
          used_count?: number
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string | null
          description?: string | null
          expires_at?: string | null
          id?: string
          is_public?: boolean
          reward?: number
          usage_limit?: number
          used_count?: number
        }
        Relationships: []
      }
      gift_redemptions: {
        Row: {
          code_id: string
          created_at: string | null
          id: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code_id: string
          created_at?: string | null
          id?: number
          user_id: string
        }
        Update: {
          code_id?: string
          created_at?: string | null
          id?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gift_redemptions_code_id_fkey"
            columns: ["code_id"]
            isOneToOne: false
            referencedRelation: "gift_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      login_attempts: {
        Row: {
          created_at: string
          id: number
          phone: string
          success: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          phone: string
          success: boolean
        }
        Update: {
          created_at?: string
          id?: number
          phone?: string
          success?: boolean
        }
        Relationships: []
      }
      media_items: {
        Row: {
          created_at: string | null
          enabled: boolean
          ends_at: string | null
          id: string
          image_url: string
          kind: string
          link: string | null
          sort: number
          starts_at: string | null
          title: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          enabled?: boolean
          ends_at?: string | null
          id?: string
          image_url: string
          kind: string
          link?: string | null
          sort?: number
          starts_at?: string | null
          title?: string | null
        }
        Update: {
          created_at?: string | null
          enabled?: boolean
          ends_at?: string | null
          id?: string
          image_url?: string
          kind?: string
          link?: string | null
          sort?: number
          starts_at?: string | null
          title?: string | null
        }
        Relationships: []
      }
      notification_reads: {
        Row: {
          notification_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          notification_id: string
          user_id: string
        }
        Update: {
          notification_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_reads_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string
          created_at: string
          id: string
          kind: string
          title: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          kind?: string
          title: string
          user_id?: string | null
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          kind?: string
          title?: string
          user_id?: string | null
        }
        Relationships: []
      }
      payout_accounts: {
        Row: {
          account_name: string
          account_number: string
          created_at: string
          method: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_name: string
          account_number: string
          created_at?: string
          method: string
          user_id: string
        }
        Update: {
          account_name?: string
          account_number?: string
          created_at?: string
          method?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar: number
          balance: number
          commission_claimed: number
          created_at: string
          id: string
          last_seen: string
          must_change_password: boolean
          phone: string
          referral_code: string | null
          referrer_id: string | null
          status: string
          uid: string
          username: string
          wager_done: number
          wager_required: number
        }
        ComputedFields: never
        Insert: {
          avatar?: number
          balance?: number
          commission_claimed?: number
          created_at?: string
          id: string
          last_seen?: string
          must_change_password?: boolean
          phone: string
          referral_code?: string | null
          referrer_id?: string | null
          status?: string
          uid: string
          username: string
          wager_done?: number
          wager_required?: number
        }
        Update: {
          avatar?: number
          balance?: number
          commission_claimed?: number
          created_at?: string
          id?: string
          last_seen?: string
          must_change_password?: boolean
          phone?: string
          referral_code?: string | null
          referrer_id?: string | null
          status?: string
          uid?: string
          username?: string
          wager_done?: number
          wager_required?: number
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string | null
          value: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      ticket_replies: {
        Row: {
          body: string
          created_at: string | null
          id: number
          sender: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string | null
          id?: number
          sender: string
          ticket_id: string
        }
        Update: {
          body?: string
          created_at?: string | null
          id?: number
          sender?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_replies_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tickets: {
        Row: {
          created_at: string | null
          description: string
          id: string
          image_path: string | null
          status: string
          subject: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description: string
          id?: string
          image_path?: string | null
          status?: string
          subject: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          description?: string
          id?: string
          image_path?: string | null
          status?: string
          subject?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      transactions: {
        Row: {
          amount: number
          balance_after: number
          created_at: string
          id: number
          kind: string
          note: string | null
          ref: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          balance_after: number
          created_at?: string
          id?: number
          kind: string
          note?: string | null
          ref?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          balance_after?: number
          created_at?: string
          id?: number
          kind?: string
          note?: string | null
          ref?: string | null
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
      user_secrets: {
        Row: {
          recovery_hash: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          recovery_hash: string
          user_id: string
        }
        Update: {
          recovery_hash?: string
          user_id?: string
        }
        Relationships: []
      }
      wingo_bets: {
        Row: {
          created_at: string | null
          duration: number
          game: string
          id: number
          kind: string
          period: number
          settled: boolean
          stake: number
          user_id: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          duration: number
          game: string
          id?: number
          kind: string
          period: number
          settled?: boolean
          stake: number
          user_id: string
          value: string
        }
        Update: {
          created_at?: string | null
          duration?: number
          game?: string
          id?: number
          kind?: string
          period?: number
          settled?: boolean
          stake?: number
          user_id?: string
          value?: string
        }
        Relationships: []
      }
      wingo_results: {
        Row: {
          duration: number
          game: string
          number: number
          period: number
        }
        ComputedFields: never
        Insert: {
          duration: number
          game: string
          number: number
          period: number
        }
        Update: {
          duration?: number
          game?: string
          number?: number
          period?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      _check_play: { Args: { _game: string; _stake: number }; Returns: string }
      _chicken_p: { Args: { _d: string }; Returns: number }
      _crash_point: { Args: { _u: string }; Returns: number }
      _crash_settle: {
        Args: {
          _cash: number
          s: Omit<
            Database["public"]["Tables"]["game_sessions"]["Row"],
            Database["public"]["Tables"]["game_sessions"]["ComputedFields"]
          >
        }
        Returns: Json
      }
      _finish: {
        Args: {
          _code: string
          _game: string
          _payout: number
          _res: Json
          _sel: Json
          _stake: number
          _u: string
        }
        Returns: number
      }
      _javelin_settle: {
        Args: {
          _cash: number
          s: Omit<
            Database["public"]["Tables"]["game_sessions"]["Row"],
            Database["public"]["Tables"]["game_sessions"]["ComputedFields"]
          >
        }
        Returns: Json
      }
      _mines_mult: { Args: { _k: number; _m: number }; Returns: number }
      _ref_commission: { Args: { _since: string; _u: string }; Returns: number }
      _ref_rates: { Args: Record<PropertyKey, never>; Returns: number[] }
      _ref_tree: {
        Args: { _u: string }
        Returns: {
          id: string
          lvl: number
        }[]
      }
      _round_code: { Args: { _game: string }; Returns: string }
      _wingo_mult: {
        Args: { _kind: string; _n: number; _value: string }
        Returns: number
      }
      _wingo_number: {
        Args: { _duration: number; _game: string; _period: number }
        Returns: number
      }
      adjust_balance: {
        Args: {
          _amount: number
          _kind: string
          _note: string
          _ref: string
          _user: string
        }
        Returns: number
      }
      admin_adjust_balance: {
        Args: { _amount: number; _reason: string; _user: string }
        Returns: number
      }
      admin_conversations: {
        Args: Record<PropertyKey, never>
        Returns: {
          last_at: string
          last_body: string
          phone: string
          uid: string
          unread: number
          user_id: string
          username: string
        }[]
      }
      admin_referrals: { Args: { _user: string }; Returns: Json }
      admin_reset_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_review_coin: {
        Args: { _approve: boolean; _id: string; _note: string }
        Returns: Json
      }
      admin_review_deduction: {
        Args: {
          _approve: boolean
          _id: string
          _note: string
          _penalty_wager?: number
        }
        Returns: Json
      }
      admin_set_status: {
        Args: { _status: string; _user: string }
        Returns: undefined
      }
      admin_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_unbind_payout: { Args: { _user: string }; Returns: undefined }
      bind_payout_account: {
        Args: { _method: string; _name: string; _number: string }
        Returns: Json
      }
      chicken_cashout: { Args: { _session: string }; Returns: Json }
      chicken_reset_stuck: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      chicken_start: {
        Args: { _difficulty: string; _stake: number }
        Returns: Json
      }
      chicken_step: { Args: { _session: string }; Returns: Json }
      claim_commission: { Args: Record<PropertyKey, never>; Returns: Json }
      clear_must_change: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      crash_check: {
        Args: { _cashout: boolean; _session: string }
        Returns: Json
      }
      crash_start: { Args: { _auto: number; _stake: number }; Returns: Json }
      double_fortune_spin: { Args: { _stake: number }; Returns: Json }
      fortune_gems_spin: { Args: { _stake: number }; Returns: Json }
      fortune_tiger_spin: { Args: { _stake: number }; Returns: Json }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      javelin_check: {
        Args: { _cashout: boolean; _session: string }
        Returns: Json
      }
      javelin_reset_stuck: { Args: Record<PropertyKey, never>; Returns: Json }
      javelin_start: { Args: { _auto: number; _stake: number }; Returns: Json }
      mines_cashout: { Args: { _session: string }; Returns: Json }
      mines_reveal: { Args: { _session: string; _tile: number }; Returns: Json }
      mines_start: { Args: { _mines: number; _stake: number }; Returns: Json }
      moto_racing_play: {
        Args: { _params: Json; _stake: number }
        Returns: Json
      }
      my_earn: { Args: Record<PropertyKey, never>; Returns: Json }
      notify: {
        Args: { _body: string; _kind: string; _title: string; _user: string }
        Returns: undefined
      }
      play_instant: {
        Args: { _game: string; _params: Json; _stake: number }
        Returns: Json
      }
      rand01: { Args: Record<PropertyKey, never>; Returns: number }
      redeem_gift: { Args: { _code: string }; Returns: Json }
      royal_fishing_shoot: {
        Args: { _fish_type: string; _stake: number }
        Returns: Json
      }
      submit_coin_deduction: {
        Args: { _amount: number; _note: string }
        Returns: Json
      }
      submit_coin_request: {
        Args: {
          _amount: number
          _note: string
          _screenshot: string
          _source: string
          _txn: string
        }
        Returns: Json
      }
      wingo_bet: {
        Args: {
          _duration: number
          _game: string
          _kind: string
          _stake: number
          _value: string
        }
        Returns: Json
      }
      wingo_history: {
        Args: { _duration: number; _game: string; _n: number }
        Returns: Json
      }
      wingo_record_results: {
        Args: { _duration: number; _game: string; _items: Json }
        Returns: undefined
      }
      wingo_settle: { Args: { _results?: Json }; Returns: Json }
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
