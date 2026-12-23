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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      _backup_male_vitality_template_20260515: {
        Row: {
          ai_insight_prompt: string | null
          assessment_key: string | null
          coach_options: Json | null
          coach_prompt: string | null
          coach_type: string | null
          created_at: string | null
          created_by_partner_id: string | null
          description: string | null
          dimensions: Json | null
          emoji: string | null
          gradient: string | null
          id: string | null
          is_active: boolean | null
          max_score: number | null
          package_key: string | null
          page_route: string | null
          qr_image_url: string | null
          qr_title: string | null
          question_count: number | null
          questions: Json | null
          recommended_camp_types: Json | null
          require_auth: boolean | null
          require_payment: boolean | null
          result_patterns: Json | null
          result_renderer: string | null
          score_options: Json | null
          scoring_logic: string | null
          scoring_type: string | null
          source_type: string | null
          subtitle: string | null
          title: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          ai_insight_prompt?: string | null
          assessment_key?: string | null
          coach_options?: Json | null
          coach_prompt?: string | null
          coach_type?: string | null
          created_at?: string | null
          created_by_partner_id?: string | null
          description?: string | null
          dimensions?: Json | null
          emoji?: string | null
          gradient?: string | null
          id?: string | null
          is_active?: boolean | null
          max_score?: number | null
          package_key?: string | null
          page_route?: string | null
          qr_image_url?: string | null
          qr_title?: string | null
          question_count?: number | null
          questions?: Json | null
          recommended_camp_types?: Json | null
          require_auth?: boolean | null
          require_payment?: boolean | null
          result_patterns?: Json | null
          result_renderer?: string | null
          score_options?: Json | null
          scoring_logic?: string | null
          scoring_type?: string | null
          source_type?: string | null
          subtitle?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          ai_insight_prompt?: string | null
          assessment_key?: string | null
          coach_options?: Json | null
          coach_prompt?: string | null
          coach_type?: string | null
          created_at?: string | null
          created_by_partner_id?: string | null
          description?: string | null
          dimensions?: Json | null
          emoji?: string | null
          gradient?: string | null
          id?: string | null
          is_active?: boolean | null
          max_score?: number | null
          package_key?: string | null
          page_route?: string | null
          qr_image_url?: string | null
          qr_title?: string | null
          question_count?: number | null
          questions?: Json | null
          recommended_camp_types?: Json | null
          require_auth?: boolean | null
          require_payment?: boolean | null
          result_patterns?: Json | null
          result_renderer?: string | null
          score_options?: Json | null
          scoring_logic?: string | null
          scoring_type?: string | null
          source_type?: string | null
          subtitle?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      ab_tests: {
        Row: {
          ai_suggestion: string | null
          campaign_id: string
          clicks_a: number
          clicks_b: number
          created_at: string
          id: string
          status: string
          title_a: string
          title_b: string
          winner: string
        }
        ComputedFields: never
        Insert: {
          ai_suggestion?: string | null
          campaign_id: string
          clicks_a?: number
          clicks_b?: number
          created_at?: string
          id?: string
          status?: string
          title_a: string
          title_b: string
          winner?: string
        }
        Update: {
          ai_suggestion?: string | null
          campaign_id?: string
          clicks_a?: number
          clicks_b?: number
          created_at?: string
          id?: string
          status?: string
          title_a?: string
          title_b?: string
          winner?: string
        }
        Relationships: [
          {
            foreignKeyName: "ab_tests_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_impersonation_logs: {
        Row: {
          admin_ip: string | null
          admin_user_agent: string | null
          admin_user_id: string
          ended_at: string | null
          id: string
          magic_link_token: string | null
          opened_via: string | null
          reason: string
          started_at: string
          target_display_name: string | null
          target_ip: string | null
          target_phone: string | null
          target_user_agent: string | null
          target_user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_ip?: string | null
          admin_user_agent?: string | null
          admin_user_id: string
          ended_at?: string | null
          id?: string
          magic_link_token?: string | null
          opened_via?: string | null
          reason: string
          started_at?: string
          target_display_name?: string | null
          target_ip?: string | null
          target_phone?: string | null
          target_user_agent?: string | null
          target_user_id: string
        }
        Update: {
          admin_ip?: string | null
          admin_user_agent?: string | null
          admin_user_id?: string
          ended_at?: string | null
          id?: string
          magic_link_token?: string | null
          opened_via?: string | null
          reason?: string
          started_at?: string
          target_display_name?: string | null
          target_ip?: string | null
          target_phone?: string | null
          target_user_agent?: string | null
          target_user_id?: string
        }
        Relationships: []
      }
      admin_quota_recharges: {
        Row: {
          admin_user_id: string
          after_total_quota: number | null
          applied_at: string | null
          before_total_quota: number | null
          created_at: string
          error_message: string | null
          expiry_days: number | null
          id: string
          notes: string | null
          package_type: string
          quantity: number
          remaining_quota_after: number | null
          request_id: string
          status: string
          target_user_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_user_id: string
          after_total_quota?: number | null
          applied_at?: string | null
          before_total_quota?: number | null
          created_at?: string
          error_message?: string | null
          expiry_days?: number | null
          id?: string
          notes?: string | null
          package_type?: string
          quantity: number
          remaining_quota_after?: number | null
          request_id: string
          status?: string
          target_user_id: string
          updated_at?: string
        }
        Update: {
          admin_user_id?: string
          after_total_quota?: number | null
          applied_at?: string | null
          before_total_quota?: number | null
          created_at?: string
          error_message?: string | null
          expiry_days?: number | null
          id?: string
          notes?: string | null
          package_type?: string
          quantity?: number
          remaining_quota_after?: number | null
          request_id?: string
          status?: string
          target_user_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      admin_user_notes: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          note: string
          tags: string[]
          updated_at: string
          updated_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string
          tags?: string[]
          updated_at?: string
          updated_by?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string
          tags?: string[]
          updated_at?: string
          updated_by?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ai_coach_calls: {
        Row: {
          call_status: string
          coach_type: string
          connected_at: string | null
          context: Json | null
          created_at: string
          duration_seconds: number | null
          ended_at: string | null
          id: string
          opening_message: string | null
          points_consumed: number | null
          ring_started_at: string | null
          scenario: string
          scheduled_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          call_status?: string
          coach_type?: string
          connected_at?: string | null
          context?: Json | null
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          opening_message?: string | null
          points_consumed?: number | null
          ring_started_at?: string | null
          scenario: string
          scheduled_at?: string | null
          user_id: string
        }
        Update: {
          call_status?: string
          coach_type?: string
          connected_at?: string | null
          context?: Json | null
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          opening_message?: string | null
          points_consumed?: number | null
          ring_started_at?: string | null
          scenario?: string
          scheduled_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      alive_check_contacts: {
        Row: {
          contact_email: string
          contact_name: string
          created_at: string | null
          id: string
          is_primary: boolean | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_email: string
          contact_name: string
          created_at?: string | null
          id?: string
          is_primary?: boolean | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          contact_email?: string
          contact_name?: string
          created_at?: string | null
          id?: string
          is_primary?: boolean | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      alive_check_logs: {
        Row: {
          ai_witness: string | null
          awakening_type: string | null
          checked_at: string
          created_at: string | null
          id: string
          note: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_witness?: string | null
          awakening_type?: string | null
          checked_at?: string
          created_at?: string | null
          id?: string
          note?: string | null
          user_id: string
        }
        Update: {
          ai_witness?: string | null
          awakening_type?: string | null
          checked_at?: string
          created_at?: string | null
          id?: string
          note?: string | null
          user_id?: string
        }
        Relationships: []
      }
      alive_check_settings: {
        Row: {
          created_at: string | null
          days_threshold: number | null
          emergency_contact_email: string | null
          emergency_contact_name: string | null
          id: string
          is_enabled: boolean | null
          last_notification_at: string | null
          updated_at: string | null
          user_display_name: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          days_threshold?: number | null
          emergency_contact_email?: string | null
          emergency_contact_name?: string | null
          id?: string
          is_enabled?: boolean | null
          last_notification_at?: string | null
          updated_at?: string | null
          user_display_name?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          days_threshold?: number | null
          emergency_contact_email?: string | null
          emergency_contact_name?: string | null
          id?: string
          is_enabled?: boolean | null
          last_notification_at?: string | null
          updated_at?: string | null
          user_display_name?: string | null
          user_id?: string
        }
        Relationships: []
      }
      api_cost_logs: {
        Row: {
          created_at: string | null
          estimated_cost_cny: number | null
          estimated_cost_usd: number | null
          feature_key: string | null
          function_name: string
          id: string
          input_tokens: number | null
          metadata: Json | null
          model: string | null
          output_tokens: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          estimated_cost_cny?: number | null
          estimated_cost_usd?: number | null
          feature_key?: string | null
          function_name: string
          id?: string
          input_tokens?: number | null
          metadata?: Json | null
          model?: string | null
          output_tokens?: number | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          estimated_cost_cny?: number | null
          estimated_cost_usd?: number | null
          feature_key?: string | null
          function_name?: string
          id?: string
          input_tokens?: number | null
          metadata?: Json | null
          model?: string | null
          output_tokens?: number | null
          user_id?: string | null
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          description: string | null
          id: string
          setting_key: string
          setting_value: NonNullable<Json>
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          id?: string
          setting_key: string
          setting_value: NonNullable<Json>
          updated_at?: string | null
        }
        Update: {
          description?: string | null
          id?: string
          setting_key?: string
          setting_value?: NonNullable<Json>
          updated_at?: string | null
        }
        Relationships: []
      }
      appointment_notification_logs: {
        Row: {
          appointment_id: string | null
          created_at: string | null
          id: string
          recipient_id: string
          recipient_type: string
          scenario: string
          sent_at: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_id?: string | null
          created_at?: string | null
          id?: string
          recipient_id: string
          recipient_type: string
          scenario: string
          sent_at?: string | null
        }
        Update: {
          appointment_id?: string | null
          created_at?: string | null
          id?: string
          recipient_id?: string
          recipient_type?: string
          scenario?: string
          sent_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "appointment_notification_logs_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "coaching_appointments"
            referencedColumns: ["id"]
          },
        ]
      }
      appointment_reviews: {
        Row: {
          appointment_id: string
          coach_id: string
          coach_replied_at: string | null
          coach_reply: string | null
          comment: string | null
          created_at: string | null
          flag_reason: string | null
          id: string
          is_anonymous: boolean | null
          is_flagged: boolean | null
          is_visible: boolean | null
          quick_tags: string[] | null
          rating_communication: number | null
          rating_helpfulness: number | null
          rating_overall: number
          rating_professionalism: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          appointment_id: string
          coach_id: string
          coach_replied_at?: string | null
          coach_reply?: string | null
          comment?: string | null
          created_at?: string | null
          flag_reason?: string | null
          id?: string
          is_anonymous?: boolean | null
          is_flagged?: boolean | null
          is_visible?: boolean | null
          quick_tags?: string[] | null
          rating_communication?: number | null
          rating_helpfulness?: number | null
          rating_overall: number
          rating_professionalism?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          appointment_id?: string
          coach_id?: string
          coach_replied_at?: string | null
          coach_reply?: string | null
          comment?: string | null
          created_at?: string | null
          flag_reason?: string | null
          id?: string
          is_anonymous?: boolean | null
          is_flagged?: boolean | null
          is_visible?: boolean | null
          quick_tags?: string[] | null
          rating_communication?: number | null
          rating_helpfulness?: number | null
          rating_overall?: number
          rating_professionalism?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointment_reviews_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: true
            referencedRelation: "coaching_appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_reviews_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_reviews_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches_public"
            referencedColumns: ["id"]
          },
        ]
      }
      audience_illustrations: {
        Row: {
          audience_id: string
          created_at: string | null
          id: string
          image_url: string
        }
        ComputedFields: never
        Insert: {
          audience_id: string
          created_at?: string | null
          id?: string
          image_url: string
        }
        Update: {
          audience_id?: string
          created_at?: string | null
          id?: string
          image_url?: string
        }
        Relationships: []
      }
      awakening_entries: {
        Row: {
          created_at: string
          id: string
          input_text: string
          life_card: NonNullable<Json>
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          input_text: string
          life_card: NonNullable<Json>
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          input_text?: string
          life_card?: NonNullable<Json>
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      billing_corrections: {
        Row: {
          alert_id: string | null
          completed_at: string | null
          correction_amount: number
          correction_type: string
          created_at: string
          error_message: string | null
          expected_amount: number
          feature_key: string | null
          feature_name: string | null
          id: string
          original_amount: number
          status: string
          usage_record_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alert_id?: string | null
          completed_at?: string | null
          correction_amount: number
          correction_type: string
          created_at?: string
          error_message?: string | null
          expected_amount: number
          feature_key?: string | null
          feature_name?: string | null
          id?: string
          original_amount: number
          status?: string
          usage_record_id?: string | null
          user_id: string
        }
        Update: {
          alert_id?: string | null
          completed_at?: string | null
          correction_amount?: number
          correction_type?: string
          created_at?: string
          error_message?: string | null
          expected_amount?: number
          feature_key?: string | null
          feature_name?: string | null
          id?: string
          original_amount?: number
          status?: string
          usage_record_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "billing_corrections_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "cost_alerts"
            referencedColumns: ["id"]
          },
        ]
      }
      bloom_delivery_completions: {
        Row: {
          assignment_id: string | null
          camp_id: string | null
          camp_type: string
          coach_cost: number | null
          coach_id: string | null
          completed_at: string | null
          created_at: string | null
          id: string
          l1_commission: number | null
          l2_commission: number | null
          order_amount: number
          partner_id: string | null
          profit: number | null
          purchase_id: string | null
          settlement_id: string | null
          status: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assignment_id?: string | null
          camp_id?: string | null
          camp_type: string
          coach_cost?: number | null
          coach_id?: string | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          l1_commission?: number | null
          l2_commission?: number | null
          order_amount: number
          partner_id?: string | null
          profit?: number | null
          purchase_id?: string | null
          settlement_id?: string | null
          status?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          assignment_id?: string | null
          camp_id?: string | null
          camp_type?: string
          coach_cost?: number | null
          coach_id?: string | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          l1_commission?: number | null
          l2_commission?: number | null
          order_amount?: number
          partner_id?: string | null
          profit?: number | null
          purchase_id?: string | null
          settlement_id?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bloom_delivery_completions_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "camp_coach_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloom_delivery_completions_camp_id_fkey"
            columns: ["camp_id"]
            isOneToOne: false
            referencedRelation: "training_camps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloom_delivery_completions_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloom_delivery_completions_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloom_delivery_completions_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloom_delivery_completions_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloom_delivery_completions_purchase_id_fkey"
            columns: ["purchase_id"]
            isOneToOne: false
            referencedRelation: "user_camp_purchases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloom_delivery_completions_settlement_id_fkey"
            columns: ["settlement_id"]
            isOneToOne: false
            referencedRelation: "coach_settlements"
            referencedColumns: ["id"]
          },
        ]
      }
      bloom_monthly_cashflow_summary: {
        Row: {
          calculated_at: string | null
          cash_balance: number | null
          coach_settlement_outflow: number | null
          created_at: string | null
          cumulative_inflow: number | null
          cumulative_outflow: number | null
          id: string
          l1_commission_outflow: number | null
          l2_commission_outflow: number | null
          net_cashflow: number | null
          partner_package_amount: number | null
          partner_package_inflow: number | null
          pending_coach_settlement: number | null
          pending_commission: number | null
          single_camp_amount: number | null
          single_camp_inflow: number | null
          total_cash_inflow: number | null
          total_cash_outflow: number | null
          total_commission_outflow: number | null
          total_pending_payment: number | null
          updated_at: string | null
          year_month: string
        }
        ComputedFields: never
        Insert: {
          calculated_at?: string | null
          cash_balance?: number | null
          coach_settlement_outflow?: number | null
          created_at?: string | null
          cumulative_inflow?: number | null
          cumulative_outflow?: number | null
          id?: string
          l1_commission_outflow?: number | null
          l2_commission_outflow?: number | null
          net_cashflow?: number | null
          partner_package_amount?: number | null
          partner_package_inflow?: number | null
          pending_coach_settlement?: number | null
          pending_commission?: number | null
          single_camp_amount?: number | null
          single_camp_inflow?: number | null
          total_cash_inflow?: number | null
          total_cash_outflow?: number | null
          total_commission_outflow?: number | null
          total_pending_payment?: number | null
          updated_at?: string | null
          year_month: string
        }
        Update: {
          calculated_at?: string | null
          cash_balance?: number | null
          coach_settlement_outflow?: number | null
          created_at?: string | null
          cumulative_inflow?: number | null
          cumulative_outflow?: number | null
          id?: string
          l1_commission_outflow?: number | null
          l2_commission_outflow?: number | null
          net_cashflow?: number | null
          partner_package_amount?: number | null
          partner_package_inflow?: number | null
          pending_coach_settlement?: number | null
          pending_commission?: number | null
          single_camp_amount?: number | null
          single_camp_inflow?: number | null
          total_cash_inflow?: number | null
          total_cash_outflow?: number | null
          total_commission_outflow?: number | null
          total_pending_payment?: number | null
          updated_at?: string | null
          year_month?: string
        }
        Relationships: []
      }
      bloom_monthly_profit_summary: {
        Row: {
          calculated_at: string | null
          coach_cost_expense: number | null
          confirmed_partner_count: number | null
          confirmed_partner_revenue: number | null
          confirmed_single_count: number | null
          confirmed_single_revenue: number | null
          created_at: string | null
          cumulative_confirmed: number | null
          cumulative_presale: number | null
          id: string
          l1_commission_expense: number | null
          l2_commission_expense: number | null
          monthly_profit: number | null
          presale_partner_amount: number | null
          presale_partner_count: number | null
          presale_single_amount: number | null
          presale_single_count: number | null
          profit_rate: number | null
          total_commission_expense: number | null
          total_confirmed_revenue: number | null
          total_expense: number | null
          total_presale_amount: number | null
          updated_at: string | null
          year_month: string
        }
        ComputedFields: never
        Insert: {
          calculated_at?: string | null
          coach_cost_expense?: number | null
          confirmed_partner_count?: number | null
          confirmed_partner_revenue?: number | null
          confirmed_single_count?: number | null
          confirmed_single_revenue?: number | null
          created_at?: string | null
          cumulative_confirmed?: number | null
          cumulative_presale?: number | null
          id?: string
          l1_commission_expense?: number | null
          l2_commission_expense?: number | null
          monthly_profit?: number | null
          presale_partner_amount?: number | null
          presale_partner_count?: number | null
          presale_single_amount?: number | null
          presale_single_count?: number | null
          profit_rate?: number | null
          total_commission_expense?: number | null
          total_confirmed_revenue?: number | null
          total_expense?: number | null
          total_presale_amount?: number | null
          updated_at?: string | null
          year_month: string
        }
        Update: {
          calculated_at?: string | null
          coach_cost_expense?: number | null
          confirmed_partner_count?: number | null
          confirmed_partner_revenue?: number | null
          confirmed_single_count?: number | null
          confirmed_single_revenue?: number | null
          created_at?: string | null
          cumulative_confirmed?: number | null
          cumulative_presale?: number | null
          id?: string
          l1_commission_expense?: number | null
          l2_commission_expense?: number | null
          monthly_profit?: number | null
          presale_partner_amount?: number | null
          presale_partner_count?: number | null
          presale_single_amount?: number | null
          presale_single_count?: number | null
          profit_rate?: number | null
          total_commission_expense?: number | null
          total_confirmed_revenue?: number | null
          total_expense?: number | null
          total_presale_amount?: number | null
          updated_at?: string | null
          year_month?: string
        }
        Relationships: []
      }
      bloom_partner_orders: {
        Row: {
          completed_at: string | null
          created_at: string | null
          delivery_status: string | null
          emotion_assignment_id: string | null
          emotion_camp_id: string | null
          emotion_completed_at: string | null
          emotion_settlement_id: string | null
          emotion_status: string | null
          id: string
          identity_assignment_id: string | null
          identity_camp_id: string | null
          identity_completed_at: string | null
          identity_settlement_id: string | null
          identity_status: string | null
          life_assignment_id: string | null
          life_camp_id: string | null
          life_completed_at: string | null
          life_settlement_id: string | null
          life_status: string | null
          order_amount: number
          partner_id: string | null
          purchase_id: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string | null
          delivery_status?: string | null
          emotion_assignment_id?: string | null
          emotion_camp_id?: string | null
          emotion_completed_at?: string | null
          emotion_settlement_id?: string | null
          emotion_status?: string | null
          id?: string
          identity_assignment_id?: string | null
          identity_camp_id?: string | null
          identity_completed_at?: string | null
          identity_settlement_id?: string | null
          identity_status?: string | null
          life_assignment_id?: string | null
          life_camp_id?: string | null
          life_completed_at?: string | null
          life_settlement_id?: string | null
          life_status?: string | null
          order_amount?: number
          partner_id?: string | null
          purchase_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string | null
          delivery_status?: string | null
          emotion_assignment_id?: string | null
          emotion_camp_id?: string | null
          emotion_completed_at?: string | null
          emotion_settlement_id?: string | null
          emotion_status?: string | null
          id?: string
          identity_assignment_id?: string | null
          identity_camp_id?: string | null
          identity_completed_at?: string | null
          identity_settlement_id?: string | null
          identity_status?: string | null
          life_assignment_id?: string | null
          life_camp_id?: string | null
          life_completed_at?: string | null
          life_settlement_id?: string | null
          life_status?: string | null
          order_amount?: number
          partner_id?: string | null
          purchase_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bloom_partner_orders_emotion_assignment_id_fkey"
            columns: ["emotion_assignment_id"]
            isOneToOne: false
            referencedRelation: "camp_coach_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloom_partner_orders_emotion_camp_id_fkey"
            columns: ["emotion_camp_id"]
            isOneToOne: false
            referencedRelation: "training_camps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloom_partner_orders_emotion_settlement_id_fkey"
            columns: ["emotion_settlement_id"]
            isOneToOne: false
            referencedRelation: "coach_settlements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloom_partner_orders_identity_assignment_id_fkey"
            columns: ["identity_assignment_id"]
            isOneToOne: false
            referencedRelation: "camp_coach_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloom_partner_orders_identity_camp_id_fkey"
            columns: ["identity_camp_id"]
            isOneToOne: false
            referencedRelation: "training_camps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloom_partner_orders_identity_settlement_id_fkey"
            columns: ["identity_settlement_id"]
            isOneToOne: false
            referencedRelation: "coach_settlements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloom_partner_orders_life_assignment_id_fkey"
            columns: ["life_assignment_id"]
            isOneToOne: false
            referencedRelation: "camp_coach_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloom_partner_orders_life_camp_id_fkey"
            columns: ["life_camp_id"]
            isOneToOne: false
            referencedRelation: "training_camps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloom_partner_orders_life_settlement_id_fkey"
            columns: ["life_settlement_id"]
            isOneToOne: false
            referencedRelation: "coach_settlements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloom_partner_orders_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloom_partner_orders_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      bloom_partner_profit: {
        Row: {
          created_at: string | null
          emotion_coach_cost: number | null
          finalized_at: string | null
          id: string
          identity_coach_cost: number | null
          l1_commission: number | null
          l2_commission: number | null
          life_coach_cost: number | null
          order_amount: number
          order_id: string
          profit: number | null
          profit_rate: number | null
          status: string | null
          total_coach_cost: number | null
          total_commission: number | null
          total_cost: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          emotion_coach_cost?: number | null
          finalized_at?: string | null
          id?: string
          identity_coach_cost?: number | null
          l1_commission?: number | null
          l2_commission?: number | null
          life_coach_cost?: number | null
          order_amount?: number
          order_id: string
          profit?: number | null
          profit_rate?: number | null
          status?: string | null
          total_coach_cost?: number | null
          total_commission?: number | null
          total_cost?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          emotion_coach_cost?: number | null
          finalized_at?: string | null
          id?: string
          identity_coach_cost?: number | null
          l1_commission?: number | null
          l2_commission?: number | null
          life_coach_cost?: number | null
          order_amount?: number
          order_id?: string
          profit?: number | null
          profit_rate?: number | null
          status?: string | null
          total_coach_cost?: number | null
          total_commission?: number | null
          total_cost?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bloom_partner_profit_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "bloom_partner_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      breathing_sessions: {
        Row: {
          created_at: string | null
          duration: number
          id: string
          pattern_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          duration: number
          id?: string
          pattern_type: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          duration?: number
          id?: string
          pattern_type?: string
          user_id?: string
        }
        Relationships: []
      }
      briefing_tags: {
        Row: {
          briefing_id: string
          created_at: string
          id: string
          tag_id: string
        }
        ComputedFields: never
        Insert: {
          briefing_id: string
          created_at?: string
          id?: string
          tag_id: string
        }
        Update: {
          briefing_id?: string
          created_at?: string
          id?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "briefing_tags_briefing_id_fkey"
            columns: ["briefing_id"]
            isOneToOne: false
            referencedRelation: "briefings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "briefing_tags_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "tags"
            referencedColumns: ["id"]
          },
        ]
      }
      briefings: {
        Row: {
          action: string | null
          conversation_id: string
          created_at: string
          emotion_intensity: number | null
          emotion_theme: string
          growth_story: string | null
          id: string
          insight: string | null
          intensity_keywords: string[] | null
          intensity_reasoning: string | null
          stage_1_content: string | null
          stage_2_content: string | null
          stage_3_content: string | null
          stage_4_content: string | null
        }
        ComputedFields: never
        Insert: {
          action?: string | null
          conversation_id: string
          created_at?: string
          emotion_intensity?: number | null
          emotion_theme: string
          growth_story?: string | null
          id?: string
          insight?: string | null
          intensity_keywords?: string[] | null
          intensity_reasoning?: string | null
          stage_1_content?: string | null
          stage_2_content?: string | null
          stage_3_content?: string | null
          stage_4_content?: string | null
        }
        Update: {
          action?: string | null
          conversation_id?: string
          created_at?: string
          emotion_intensity?: number | null
          emotion_theme?: string
          growth_story?: string | null
          id?: string
          insight?: string | null
          intensity_keywords?: string[] | null
          intensity_reasoning?: string | null
          stage_1_content?: string | null
          stage_2_content?: string | null
          stage_3_content?: string | null
          stage_4_content?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "briefings_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      cache_store: {
        Row: {
          created_at: string | null
          expires_at: string
          key: string
          updated_at: string | null
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          expires_at: string
          key: string
          updated_at?: string | null
          value: string
        }
        Update: {
          created_at?: string | null
          expires_at?: string
          key?: string
          updated_at?: string | null
          value?: string
        }
        Relationships: []
      }
      camp_coach_assignments: {
        Row: {
          assigned_at: string | null
          assigned_by: string | null
          camp_id: string
          coach_id: string
          completed_at: string | null
          created_at: string | null
          id: string
          notes: string | null
          product_line: string
          purchase_id: string | null
          status: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string | null
          assigned_by?: string | null
          camp_id: string
          coach_id: string
          completed_at?: string | null
          created_at?: string | null
          id?: string
          notes?: string | null
          product_line?: string
          purchase_id?: string | null
          status?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          assigned_at?: string | null
          assigned_by?: string | null
          camp_id?: string
          coach_id?: string
          completed_at?: string | null
          created_at?: string | null
          id?: string
          notes?: string | null
          product_line?: string
          purchase_id?: string | null
          status?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "camp_coach_assignments_camp_id_fkey"
            columns: ["camp_id"]
            isOneToOne: false
            referencedRelation: "training_camps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "camp_coach_assignments_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "camp_coach_assignments_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "camp_coach_assignments_purchase_id_fkey"
            columns: ["purchase_id"]
            isOneToOne: false
            referencedRelation: "user_camp_purchases"
            referencedColumns: ["id"]
          },
        ]
      }
      camp_daily_progress: {
        Row: {
          camp_id: string
          checked_in_at: string | null
          checkin_type: string | null
          created_at: string | null
          declaration_completed: boolean | null
          declaration_completed_at: string | null
          emotion_logs_count: number | null
          has_shared_to_community: boolean | null
          human_coach_completed: boolean | null
          human_coach_completed_at: string | null
          id: string
          is_checked_in: boolean | null
          last_emotion_log_at: string | null
          progress_date: string
          recommended_videos: Json | null
          reflection_briefing_id: string | null
          reflection_completed: boolean | null
          reflection_completed_at: string | null
          shared_at: string | null
          updated_at: string | null
          user_id: string
          validation_passed: boolean | null
          video_learning_completed: boolean | null
          videos_watched_count: number | null
        }
        ComputedFields: never
        Insert: {
          camp_id: string
          checked_in_at?: string | null
          checkin_type?: string | null
          created_at?: string | null
          declaration_completed?: boolean | null
          declaration_completed_at?: string | null
          emotion_logs_count?: number | null
          has_shared_to_community?: boolean | null
          human_coach_completed?: boolean | null
          human_coach_completed_at?: string | null
          id?: string
          is_checked_in?: boolean | null
          last_emotion_log_at?: string | null
          progress_date: string
          recommended_videos?: Json | null
          reflection_briefing_id?: string | null
          reflection_completed?: boolean | null
          reflection_completed_at?: string | null
          shared_at?: string | null
          updated_at?: string | null
          user_id: string
          validation_passed?: boolean | null
          video_learning_completed?: boolean | null
          videos_watched_count?: number | null
        }
        Update: {
          camp_id?: string
          checked_in_at?: string | null
          checkin_type?: string | null
          created_at?: string | null
          declaration_completed?: boolean | null
          declaration_completed_at?: string | null
          emotion_logs_count?: number | null
          has_shared_to_community?: boolean | null
          human_coach_completed?: boolean | null
          human_coach_completed_at?: string | null
          id?: string
          is_checked_in?: boolean | null
          last_emotion_log_at?: string | null
          progress_date?: string
          recommended_videos?: Json | null
          reflection_briefing_id?: string | null
          reflection_completed?: boolean | null
          reflection_completed_at?: string | null
          shared_at?: string | null
          updated_at?: string | null
          user_id?: string
          validation_passed?: boolean | null
          video_learning_completed?: boolean | null
          videos_watched_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "camp_daily_progress_camp_id_fkey"
            columns: ["camp_id"]
            isOneToOne: false
            referencedRelation: "training_camps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "camp_daily_progress_reflection_briefing_id_fkey"
            columns: ["reflection_briefing_id"]
            isOneToOne: false
            referencedRelation: "briefings"
            referencedColumns: ["id"]
          },
        ]
      }
      camp_daily_tasks: {
        Row: {
          camp_id: string
          completed_at: string | null
          created_at: string | null
          display_order: number | null
          id: string
          is_completed: boolean | null
          progress_date: string
          task_description: string | null
          task_title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          camp_id: string
          completed_at?: string | null
          created_at?: string | null
          display_order?: number | null
          id?: string
          is_completed?: boolean | null
          progress_date: string
          task_description?: string | null
          task_title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          camp_id?: string
          completed_at?: string | null
          created_at?: string | null
          display_order?: number | null
          id?: string
          is_completed?: boolean | null
          progress_date?: string
          task_description?: string | null
          task_title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "camp_daily_tasks_camp_id_fkey"
            columns: ["camp_id"]
            isOneToOne: false
            referencedRelation: "training_camps"
            referencedColumns: ["id"]
          },
        ]
      }
      camp_delivery_reviews: {
        Row: {
          assignment_id: string
          camp_id: string
          coach_id: string
          coach_replied_at: string | null
          coach_reply: string | null
          comment: string | null
          created_at: string | null
          id: string
          is_anonymous: boolean | null
          is_visible: boolean | null
          quick_tags: string[] | null
          rating_communication: number | null
          rating_helpfulness: number | null
          rating_overall: number
          rating_professionalism: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assignment_id: string
          camp_id: string
          coach_id: string
          coach_replied_at?: string | null
          coach_reply?: string | null
          comment?: string | null
          created_at?: string | null
          id?: string
          is_anonymous?: boolean | null
          is_visible?: boolean | null
          quick_tags?: string[] | null
          rating_communication?: number | null
          rating_helpfulness?: number | null
          rating_overall: number
          rating_professionalism?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          assignment_id?: string
          camp_id?: string
          coach_id?: string
          coach_replied_at?: string | null
          coach_reply?: string | null
          comment?: string | null
          created_at?: string | null
          id?: string
          is_anonymous?: boolean | null
          is_visible?: boolean | null
          quick_tags?: string[] | null
          rating_communication?: number | null
          rating_helpfulness?: number | null
          rating_overall?: number
          rating_professionalism?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "camp_delivery_reviews_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "camp_coach_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "camp_delivery_reviews_camp_id_fkey"
            columns: ["camp_id"]
            isOneToOne: false
            referencedRelation: "training_camps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "camp_delivery_reviews_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "camp_delivery_reviews_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches_public"
            referencedColumns: ["id"]
          },
        ]
      }
      camp_entitlements: {
        Row: {
          camp_type: string
          created_at: string | null
          feature_key: string
          id: string
          is_free: boolean | null
        }
        ComputedFields: never
        Insert: {
          camp_type: string
          created_at?: string | null
          feature_key: string
          id?: string
          is_free?: boolean | null
        }
        Update: {
          camp_type?: string
          created_at?: string | null
          feature_key?: string
          id?: string
          is_free?: boolean | null
        }
        Relationships: []
      }
      camp_invite_referrals: {
        Row: {
          camp_id: string | null
          camp_type: string
          created_at: string
          id: string
          inviter_user_id: string
          joined_at: string | null
          notification_sent: boolean | null
          notification_sent_at: string | null
          referred_user_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          camp_id?: string | null
          camp_type?: string
          created_at?: string
          id?: string
          inviter_user_id: string
          joined_at?: string | null
          notification_sent?: boolean | null
          notification_sent_at?: string | null
          referred_user_id: string
          status?: string
        }
        Update: {
          camp_id?: string | null
          camp_type?: string
          created_at?: string
          id?: string
          inviter_user_id?: string
          joined_at?: string | null
          notification_sent?: boolean | null
          notification_sent_at?: string | null
          referred_user_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "camp_invite_referrals_camp_id_fkey"
            columns: ["camp_id"]
            isOneToOne: false
            referencedRelation: "training_camps"
            referencedColumns: ["id"]
          },
        ]
      }
      camp_summaries: {
        Row: {
          achievements_unlocked: string[] | null
          ai_coach_message: string | null
          awakening_growth: number | null
          behavior_growth: number | null
          belief_growth: number | null
          biggest_breakthrough: string | null
          camp_id: string | null
          daily_scores: Json | null
          emotion_growth: number | null
          end_awakening: number | null
          focus_areas: string[] | null
          generated_at: string | null
          id: string
          start_awakening: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achievements_unlocked?: string[] | null
          ai_coach_message?: string | null
          awakening_growth?: number | null
          behavior_growth?: number | null
          belief_growth?: number | null
          biggest_breakthrough?: string | null
          camp_id?: string | null
          daily_scores?: Json | null
          emotion_growth?: number | null
          end_awakening?: number | null
          focus_areas?: string[] | null
          generated_at?: string | null
          id?: string
          start_awakening?: number | null
          user_id: string
        }
        Update: {
          achievements_unlocked?: string[] | null
          ai_coach_message?: string | null
          awakening_growth?: number | null
          behavior_growth?: number | null
          belief_growth?: number | null
          biggest_breakthrough?: string | null
          camp_id?: string | null
          daily_scores?: Json | null
          emotion_growth?: number | null
          end_awakening?: number | null
          focus_areas?: string[] | null
          generated_at?: string | null
          id?: string
          start_awakening?: number | null
          user_id?: string
        }
        Relationships: []
      }
      camp_templates: {
        Row: {
          benefits: Json | null
          camp_name: string
          camp_subtitle: string | null
          camp_type: string
          category: string | null
          created_at: string | null
          daily_practice: Json | null
          description: string | null
          display_order: number | null
          duration_days: number
          gradient: string | null
          icon: string | null
          id: string
          is_active: boolean | null
          learning_formats: Json | null
          original_price: number | null
          prerequisites: Json | null
          price: number | null
          price_note: string | null
          research_stats: Json | null
          stages: Json | null
          target_audience: Json | null
          theme_color: string | null
          updated_at: string | null
          weekly_activities: Json | null
        }
        ComputedFields: never
        Insert: {
          benefits?: Json | null
          camp_name: string
          camp_subtitle?: string | null
          camp_type: string
          category?: string | null
          created_at?: string | null
          daily_practice?: Json | null
          description?: string | null
          display_order?: number | null
          duration_days: number
          gradient?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          learning_formats?: Json | null
          original_price?: number | null
          prerequisites?: Json | null
          price?: number | null
          price_note?: string | null
          research_stats?: Json | null
          stages?: Json | null
          target_audience?: Json | null
          theme_color?: string | null
          updated_at?: string | null
          weekly_activities?: Json | null
        }
        Update: {
          benefits?: Json | null
          camp_name?: string
          camp_subtitle?: string | null
          camp_type?: string
          category?: string | null
          created_at?: string | null
          daily_practice?: Json | null
          description?: string | null
          display_order?: number | null
          duration_days?: number
          gradient?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          learning_formats?: Json | null
          original_price?: number | null
          prerequisites?: Json | null
          price?: number | null
          price_note?: string | null
          research_stats?: Json | null
          stages?: Json | null
          target_audience?: Json | null
          theme_color?: string | null
          updated_at?: string | null
          weekly_activities?: Json | null
        }
        Relationships: []
      }
      camp_video_tasks: {
        Row: {
          camp_id: string
          created_at: string | null
          id: string
          is_completed: boolean | null
          match_score: number | null
          progress_date: string
          reason: string | null
          user_id: string
          video_id: string
          watched_at: string | null
        }
        ComputedFields: never
        Insert: {
          camp_id: string
          created_at?: string | null
          id?: string
          is_completed?: boolean | null
          match_score?: number | null
          progress_date: string
          reason?: string | null
          user_id: string
          video_id: string
          watched_at?: string | null
        }
        Update: {
          camp_id?: string
          created_at?: string | null
          id?: string
          is_completed?: boolean | null
          match_score?: number | null
          progress_date?: string
          reason?: string | null
          user_id?: string
          video_id?: string
          watched_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "camp_video_tasks_camp_id_fkey"
            columns: ["camp_id"]
            isOneToOne: false
            referencedRelation: "training_camps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "camp_video_tasks_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "video_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      campaigns: {
        Row: {
          created_at: string
          custom_funnel_steps: Json | null
          end_date: string | null
          id: string
          landing_page_url: string | null
          landing_product: string | null
          media_channel: string | null
          name: string
          partner_id: string | null
          promotion_cost: number | null
          start_date: string | null
          status: string
          target_audience: string | null
          traffic_source: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          custom_funnel_steps?: Json | null
          end_date?: string | null
          id?: string
          landing_page_url?: string | null
          landing_product?: string | null
          media_channel?: string | null
          name: string
          partner_id?: string | null
          promotion_cost?: number | null
          start_date?: string | null
          status?: string
          target_audience?: string | null
          traffic_source?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          custom_funnel_steps?: Json | null
          end_date?: string | null
          id?: string
          landing_page_url?: string | null
          landing_product?: string | null
          media_channel?: string | null
          name?: string
          partner_id?: string | null
          promotion_cost?: number | null
          start_date?: string | null
          status?: string
          target_audience?: string | null
          traffic_source?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaigns_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaigns_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      coach_call_signals: {
        Row: {
          call_id: string | null
          created_at: string | null
          from_user_id: string
          id: string
          signal_data: NonNullable<Json>
          signal_type: string
          to_user_id: string
        }
        ComputedFields: never
        Insert: {
          call_id?: string | null
          created_at?: string | null
          from_user_id: string
          id?: string
          signal_data: NonNullable<Json>
          signal_type: string
          to_user_id: string
        }
        Update: {
          call_id?: string | null
          created_at?: string | null
          from_user_id?: string
          id?: string
          signal_data?: NonNullable<Json>
          signal_type?: string
          to_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "coach_call_signals_call_id_fkey"
            columns: ["call_id"]
            isOneToOne: false
            referencedRelation: "coach_calls"
            referencedColumns: ["id"]
          },
        ]
      }
      coach_calls: {
        Row: {
          appointment_id: string | null
          call_status: string
          callee_id: string
          caller_id: string
          caller_type: string
          connected_at: string | null
          created_at: string | null
          duration_seconds: number | null
          end_reason: string | null
          ended_at: string | null
          id: string
          quality_rating: number | null
          started_at: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_id?: string | null
          call_status?: string
          callee_id: string
          caller_id: string
          caller_type: string
          connected_at?: string | null
          created_at?: string | null
          duration_seconds?: number | null
          end_reason?: string | null
          ended_at?: string | null
          id?: string
          quality_rating?: number | null
          started_at?: string | null
        }
        Update: {
          appointment_id?: string | null
          call_status?: string
          callee_id?: string
          caller_id?: string
          caller_type?: string
          connected_at?: string | null
          created_at?: string | null
          duration_seconds?: number | null
          end_reason?: string | null
          ended_at?: string | null
          id?: string
          quality_rating?: number | null
          started_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coach_calls_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "coaching_appointments"
            referencedColumns: ["id"]
          },
        ]
      }
      coach_certifications: {
        Row: {
          admin_note: string | null
          cert_name: string
          cert_number: string | null
          cert_type: string
          coach_id: string
          created_at: string | null
          description: string | null
          expiry_date: string | null
          id: string
          image_url: string | null
          issue_date: string | null
          issuing_authority: string | null
          verification_status: string | null
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          cert_name: string
          cert_number?: string | null
          cert_type: string
          coach_id: string
          created_at?: string | null
          description?: string | null
          expiry_date?: string | null
          id?: string
          image_url?: string | null
          issue_date?: string | null
          issuing_authority?: string | null
          verification_status?: string | null
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          admin_note?: string | null
          cert_name?: string
          cert_number?: string | null
          cert_type?: string
          coach_id?: string
          created_at?: string | null
          description?: string | null
          expiry_date?: string | null
          id?: string
          image_url?: string | null
          issue_date?: string | null
          issuing_authority?: string | null
          verification_status?: string | null
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coach_certifications_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coach_certifications_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches_public"
            referencedColumns: ["id"]
          },
        ]
      }
      coach_claim_conflicts: {
        Row: {
          created_at: string
          existing_coach_id: string | null
          id: string
          pending_coach_id: string | null
          resolved: boolean
          resolved_action: string | null
          resolved_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          existing_coach_id?: string | null
          id?: string
          pending_coach_id?: string | null
          resolved?: boolean
          resolved_action?: string | null
          resolved_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          existing_coach_id?: string | null
          id?: string
          pending_coach_id?: string | null
          resolved?: boolean
          resolved_action?: string | null
          resolved_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "coach_claim_conflicts_existing_coach_id_fkey"
            columns: ["existing_coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coach_claim_conflicts_existing_coach_id_fkey"
            columns: ["existing_coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coach_claim_conflicts_pending_coach_id_fkey"
            columns: ["pending_coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coach_claim_conflicts_pending_coach_id_fkey"
            columns: ["pending_coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches_public"
            referencedColumns: ["id"]
          },
        ]
      }
      coach_invitations: {
        Row: {
          created_at: string
          created_by: string | null
          default_certifications: Json | null
          default_service_name: string | null
          expires_at: string
          id: string
          invitee_name: string | null
          note: string | null
          status: string
          token: string
          used_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          default_certifications?: Json | null
          default_service_name?: string | null
          expires_at?: string
          id?: string
          invitee_name?: string | null
          note?: string | null
          status?: string
          token?: string
          used_count?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          default_certifications?: Json | null
          default_service_name?: string | null
          expires_at?: string
          id?: string
          invitee_name?: string | null
          note?: string | null
          status?: string
          token?: string
          used_count?: number
        }
        Relationships: []
      }
      coach_price_tiers: {
        Row: {
          created_at: string | null
          description: string | null
          display_order: number | null
          duration_minutes: number | null
          id: string
          is_active: boolean | null
          price: number
          tier_level: number
          tier_name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          duration_minutes?: number | null
          id?: string
          is_active?: boolean | null
          price: number
          tier_level: number
          tier_name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          duration_minutes?: number | null
          id?: string
          is_active?: boolean | null
          price?: number
          tier_level?: number
          tier_name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      coach_prompt_versions: {
        Row: {
          change_note: string | null
          coach_template_id: string
          created_at: string | null
          created_by: string | null
          id: string
          stage_prompts: Json | null
          system_prompt: string
          version_number: number
        }
        ComputedFields: never
        Insert: {
          change_note?: string | null
          coach_template_id: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          stage_prompts?: Json | null
          system_prompt: string
          version_number: number
        }
        Update: {
          change_note?: string | null
          coach_template_id?: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          stage_prompts?: Json | null
          system_prompt?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "coach_prompt_versions_coach_template_id_fkey"
            columns: ["coach_template_id"]
            isOneToOne: false
            referencedRelation: "coach_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      coach_services: {
        Row: {
          advance_booking_days: number | null
          cancel_hours_before: number | null
          coach_id: string
          created_at: string | null
          description: string | null
          display_order: number | null
          duration_minutes: number
          id: string
          is_active: boolean | null
          price: number
          service_name: string
        }
        ComputedFields: never
        Insert: {
          advance_booking_days?: number | null
          cancel_hours_before?: number | null
          coach_id: string
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          duration_minutes?: number
          id?: string
          is_active?: boolean | null
          price: number
          service_name: string
        }
        Update: {
          advance_booking_days?: number | null
          cancel_hours_before?: number | null
          coach_id?: string
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          duration_minutes?: number
          id?: string
          is_active?: boolean | null
          price?: number
          service_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "coach_services_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coach_services_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches_public"
            referencedColumns: ["id"]
          },
        ]
      }
      coach_settlement_rules: {
        Row: {
          base_commission_rate: number
          confirm_days: number
          created_at: string | null
          id: string
          is_active: boolean | null
          rating_2_threshold: number
          rating_3_multiplier: number
          rating_4_multiplier: number
          rating_5_multiplier: number
          rule_name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          base_commission_rate?: number
          confirm_days?: number
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          rating_2_threshold?: number
          rating_3_multiplier?: number
          rating_4_multiplier?: number
          rating_5_multiplier?: number
          rule_name?: string
          updated_at?: string | null
        }
        Update: {
          base_commission_rate?: number
          confirm_days?: number
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          rating_2_threshold?: number
          rating_3_multiplier?: number
          rating_4_multiplier?: number
          rating_5_multiplier?: number
          rule_name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      coach_settlements: {
        Row: {
          admin_note: string | null
          appointment_id: string
          base_rate: number
          camp_id: string | null
          camp_review_id: string | null
          cancel_reason: string | null
          cancelled_at: string | null
          coach_id: string
          confirm_at: string | null
          confirmed_at: string | null
          created_at: string | null
          final_rate: number
          id: string
          order_amount: number
          paid_at: string | null
          product_line: string
          rating_at_settlement: number | null
          rating_multiplier: number
          review_id: string | null
          settlement_amount: number
          settlement_type: string
          status: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          appointment_id: string
          base_rate: number
          camp_id?: string | null
          camp_review_id?: string | null
          cancel_reason?: string | null
          cancelled_at?: string | null
          coach_id: string
          confirm_at?: string | null
          confirmed_at?: string | null
          created_at?: string | null
          final_rate: number
          id?: string
          order_amount: number
          paid_at?: string | null
          product_line?: string
          rating_at_settlement?: number | null
          rating_multiplier: number
          review_id?: string | null
          settlement_amount: number
          settlement_type?: string
          status?: string
          updated_at?: string | null
        }
        Update: {
          admin_note?: string | null
          appointment_id?: string
          base_rate?: number
          camp_id?: string | null
          camp_review_id?: string | null
          cancel_reason?: string | null
          cancelled_at?: string | null
          coach_id?: string
          confirm_at?: string | null
          confirmed_at?: string | null
          created_at?: string | null
          final_rate?: number
          id?: string
          order_amount?: number
          paid_at?: string | null
          product_line?: string
          rating_at_settlement?: number | null
          rating_multiplier?: number
          review_id?: string | null
          settlement_amount?: number
          settlement_type?: string
          status?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coach_settlements_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "coaching_appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coach_settlements_camp_id_fkey"
            columns: ["camp_id"]
            isOneToOne: false
            referencedRelation: "training_camps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coach_settlements_camp_review_id_fkey"
            columns: ["camp_review_id"]
            isOneToOne: false
            referencedRelation: "camp_delivery_reviews"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coach_settlements_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coach_settlements_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coach_settlements_review_id_fkey"
            columns: ["review_id"]
            isOneToOne: false
            referencedRelation: "appointment_reviews"
            referencedColumns: ["id"]
          },
        ]
      }
      coach_templates: {
        Row: {
          briefing_table_name: string | null
          briefing_tool_config: Json | null
          coach_key: string
          created_at: string | null
          created_by_partner_id: string | null
          description: string | null
          disable_option_buttons: boolean | null
          display_order: number | null
          edge_function_name: string | null
          emoji: string
          enable_briefing_share: boolean | null
          enable_community: boolean | null
          enable_daily_reminder: boolean | null
          enable_emotion_alert: boolean | null
          enable_intensity_tracking: boolean | null
          enable_notifications: boolean | null
          enable_onboarding: boolean | null
          enable_scenarios: boolean | null
          enable_training_camp: boolean | null
          enable_voice_control: boolean | null
          gradient: string | null
          history_label: string | null
          history_label_short: string | null
          history_route: string
          id: string
          is_active: boolean | null
          is_partner_coach: boolean
          is_prompt_locked: boolean | null
          is_system: boolean | null
          more_info_route: string | null
          page_route: string
          partner_coach_status: string
          placeholder: string | null
          primary_color: string | null
          prompt_locked_at: string | null
          prompt_locked_by: string | null
          scenarios: Json | null
          stage_prompts: Json | null
          steps: Json | null
          steps_emoji: string | null
          steps_title: string | null
          subtitle: string | null
          system_prompt: string | null
          theme_config: Json | null
          title: string
          training_camp_type: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          briefing_table_name?: string | null
          briefing_tool_config?: Json | null
          coach_key: string
          created_at?: string | null
          created_by_partner_id?: string | null
          description?: string | null
          disable_option_buttons?: boolean | null
          display_order?: number | null
          edge_function_name?: string | null
          emoji?: string
          enable_briefing_share?: boolean | null
          enable_community?: boolean | null
          enable_daily_reminder?: boolean | null
          enable_emotion_alert?: boolean | null
          enable_intensity_tracking?: boolean | null
          enable_notifications?: boolean | null
          enable_onboarding?: boolean | null
          enable_scenarios?: boolean | null
          enable_training_camp?: boolean | null
          enable_voice_control?: boolean | null
          gradient?: string | null
          history_label?: string | null
          history_label_short?: string | null
          history_route: string
          id?: string
          is_active?: boolean | null
          is_partner_coach?: boolean
          is_prompt_locked?: boolean | null
          is_system?: boolean | null
          more_info_route?: string | null
          page_route: string
          partner_coach_status?: string
          placeholder?: string | null
          primary_color?: string | null
          prompt_locked_at?: string | null
          prompt_locked_by?: string | null
          scenarios?: Json | null
          stage_prompts?: Json | null
          steps?: Json | null
          steps_emoji?: string | null
          steps_title?: string | null
          subtitle?: string | null
          system_prompt?: string | null
          theme_config?: Json | null
          title: string
          training_camp_type?: string | null
          updated_at?: string | null
        }
        Update: {
          briefing_table_name?: string | null
          briefing_tool_config?: Json | null
          coach_key?: string
          created_at?: string | null
          created_by_partner_id?: string | null
          description?: string | null
          disable_option_buttons?: boolean | null
          display_order?: number | null
          edge_function_name?: string | null
          emoji?: string
          enable_briefing_share?: boolean | null
          enable_community?: boolean | null
          enable_daily_reminder?: boolean | null
          enable_emotion_alert?: boolean | null
          enable_intensity_tracking?: boolean | null
          enable_notifications?: boolean | null
          enable_onboarding?: boolean | null
          enable_scenarios?: boolean | null
          enable_training_camp?: boolean | null
          enable_voice_control?: boolean | null
          gradient?: string | null
          history_label?: string | null
          history_label_short?: string | null
          history_route?: string
          id?: string
          is_active?: boolean | null
          is_partner_coach?: boolean
          is_prompt_locked?: boolean | null
          is_system?: boolean | null
          more_info_route?: string | null
          page_route?: string
          partner_coach_status?: string
          placeholder?: string | null
          primary_color?: string | null
          prompt_locked_at?: string | null
          prompt_locked_by?: string | null
          scenarios?: Json | null
          stage_prompts?: Json | null
          steps?: Json | null
          steps_emoji?: string | null
          steps_title?: string | null
          subtitle?: string | null
          system_prompt?: string | null
          theme_config?: Json | null
          title?: string
          training_camp_type?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coach_templates_created_by_partner_id_fkey"
            columns: ["created_by_partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coach_templates_created_by_partner_id_fkey"
            columns: ["created_by_partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      coach_time_slots: {
        Row: {
          appointment_id: string | null
          coach_id: string
          created_at: string | null
          end_time: string
          id: string
          slot_date: string
          start_time: string
          status: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_id?: string | null
          coach_id: string
          created_at?: string | null
          end_time: string
          id?: string
          slot_date: string
          start_time: string
          status?: string | null
        }
        Update: {
          appointment_id?: string | null
          coach_id?: string
          created_at?: string | null
          end_time?: string
          id?: string
          slot_date?: string
          start_time?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coach_time_slots_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coach_time_slots_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches_public"
            referencedColumns: ["id"]
          },
        ]
      }
      coach_voice_clones: {
        Row: {
          coach_name: string
          created_at: string
          description: string | null
          display_order: number
          doubao_voice_type: string | null
          elevenlabs_voice_id: string
          gender: string
          id: string
          is_active: boolean
          sample_preview_url: string | null
          sample_storage_path: string | null
          source: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          coach_name: string
          created_at?: string
          description?: string | null
          display_order?: number
          doubao_voice_type?: string | null
          elevenlabs_voice_id: string
          gender: string
          id?: string
          is_active?: boolean
          sample_preview_url?: string | null
          sample_storage_path?: string | null
          source?: string
          updated_at?: string
        }
        Update: {
          coach_name?: string
          created_at?: string
          description?: string | null
          display_order?: number
          doubao_voice_type?: string | null
          elevenlabs_voice_id?: string
          gender?: string
          id?: string
          is_active?: boolean
          sample_preview_url?: string | null
          sample_storage_path?: string | null
          source?: string
          updated_at?: string
        }
        Relationships: []
      }
      coach_voice_generations: {
        Row: {
          audio_storage_path: string
          coach_name: string
          created_at: string
          created_by_label: string | null
          duration_seconds: number | null
          hook_type: string
          id: string
          template_key: string
          text_content: string
          voice_clone_id: string
        }
        ComputedFields: never
        Insert: {
          audio_storage_path: string
          coach_name: string
          created_at?: string
          created_by_label?: string | null
          duration_seconds?: number | null
          hook_type: string
          id?: string
          template_key: string
          text_content: string
          voice_clone_id: string
        }
        Update: {
          audio_storage_path?: string
          coach_name?: string
          created_at?: string
          created_by_label?: string | null
          duration_seconds?: number | null
          hook_type?: string
          id?: string
          template_key?: string
          text_content?: string
          voice_clone_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "coach_voice_generations_voice_clone_id_fkey"
            columns: ["voice_clone_id"]
            isOneToOne: false
            referencedRelation: "coach_voice_clones"
            referencedColumns: ["id"]
          },
        ]
      }
      coaching_appointments: {
        Row: {
          amount_paid: number
          appointment_date: string
          cancel_reason: string | null
          cancelled_at: string | null
          coach_id: string
          coach_notes: string | null
          created_at: string | null
          duration_minutes: number
          end_time: string
          id: string
          meeting_link: string | null
          meeting_type: string | null
          order_id: string | null
          payment_status: string | null
          reviewed_at: string | null
          room_id: string | null
          service_id: string | null
          service_name: string | null
          slot_id: string | null
          start_time: string
          status: string | null
          updated_at: string | null
          user_id: string
          user_notes: string | null
        }
        ComputedFields: never
        Insert: {
          amount_paid: number
          appointment_date: string
          cancel_reason?: string | null
          cancelled_at?: string | null
          coach_id: string
          coach_notes?: string | null
          created_at?: string | null
          duration_minutes: number
          end_time: string
          id?: string
          meeting_link?: string | null
          meeting_type?: string | null
          order_id?: string | null
          payment_status?: string | null
          reviewed_at?: string | null
          room_id?: string | null
          service_id?: string | null
          service_name?: string | null
          slot_id?: string | null
          start_time: string
          status?: string | null
          updated_at?: string | null
          user_id: string
          user_notes?: string | null
        }
        Update: {
          amount_paid?: number
          appointment_date?: string
          cancel_reason?: string | null
          cancelled_at?: string | null
          coach_id?: string
          coach_notes?: string | null
          created_at?: string | null
          duration_minutes?: number
          end_time?: string
          id?: string
          meeting_link?: string | null
          meeting_type?: string | null
          order_id?: string | null
          payment_status?: string | null
          reviewed_at?: string | null
          room_id?: string | null
          service_id?: string | null
          service_name?: string | null
          slot_id?: string | null
          start_time?: string
          status?: string | null
          updated_at?: string | null
          user_id?: string
          user_notes?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coaching_appointments_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coaching_appointments_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "human_coaches_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coaching_appointments_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "coach_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coaching_appointments_slot_id_fkey"
            columns: ["slot_id"]
            isOneToOne: false
            referencedRelation: "coach_time_slots"
            referencedColumns: ["id"]
          },
        ]
      }
      coaching_prepaid_balance: {
        Row: {
          balance: number
          created_at: string | null
          id: string
          total_recharged: number
          total_spent: number
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          balance?: number
          created_at?: string | null
          id?: string
          total_recharged?: number
          total_spent?: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          balance?: number
          created_at?: string | null
          id?: string
          total_recharged?: number
          total_spent?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      coaching_prepaid_packages: {
        Row: {
          bonus_amount: number | null
          created_at: string | null
          description: string | null
          display_order: number | null
          id: string
          is_active: boolean | null
          package_key: string
          package_name: string
          price: number
          total_value: number
        }
        ComputedFields: never
        Insert: {
          bonus_amount?: number | null
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          package_key: string
          package_name: string
          price: number
          total_value: number
        }
        Update: {
          bonus_amount?: number | null
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          package_key?: string
          package_name?: string
          price?: number
          total_value?: number
        }
        Relationships: []
      }
      coaching_prepaid_transactions: {
        Row: {
          amount: number
          balance_after: number
          created_at: string | null
          description: string | null
          id: string
          related_appointment_id: string | null
          related_order_no: string | null
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          balance_after: number
          created_at?: string | null
          description?: string | null
          id?: string
          related_appointment_id?: string | null
          related_order_no?: string | null
          type: string
          user_id: string
        }
        Update: {
          amount?: number
          balance_after?: number
          created_at?: string | null
          description?: string | null
          id?: string
          related_appointment_id?: string | null
          related_order_no?: string | null
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "coaching_prepaid_transactions_related_appointment_id_fkey"
            columns: ["related_appointment_id"]
            isOneToOne: false
            referencedRelation: "coaching_appointments"
            referencedColumns: ["id"]
          },
        ]
      }
      communication_briefing_tags: {
        Row: {
          communication_briefing_id: string
          created_at: string | null
          id: string
          tag_id: string
        }
        ComputedFields: never
        Insert: {
          communication_briefing_id: string
          created_at?: string | null
          id?: string
          tag_id: string
        }
        Update: {
          communication_briefing_id?: string
          created_at?: string | null
          id?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "communication_briefing_tags_communication_briefing_id_fkey"
            columns: ["communication_briefing_id"]
            isOneToOne: false
            referencedRelation: "communication_briefings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communication_briefing_tags_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "communication_tags"
            referencedColumns: ["id"]
          },
        ]
      }
      communication_briefings: {
        Row: {
          act_content: string | null
          action_completed: boolean | null
          avoid_script: string | null
          communication_difficulty: number | null
          communication_theme: string
          conversation_id: string | null
          created_at: string | null
          difficulty_keywords: string[] | null
          growth_insight: string | null
          id: string
          influence_content: string | null
          micro_action: string | null
          outcome_feedback_at: string | null
          outcome_rating: number | null
          perspective_shift: string | null
          recommended_script: string | null
          scenario_analysis: string | null
          scenario_type: string | null
          see_content: string | null
          strategy: string | null
          target_type: string | null
          understand_content: string | null
        }
        ComputedFields: never
        Insert: {
          act_content?: string | null
          action_completed?: boolean | null
          avoid_script?: string | null
          communication_difficulty?: number | null
          communication_theme: string
          conversation_id?: string | null
          created_at?: string | null
          difficulty_keywords?: string[] | null
          growth_insight?: string | null
          id?: string
          influence_content?: string | null
          micro_action?: string | null
          outcome_feedback_at?: string | null
          outcome_rating?: number | null
          perspective_shift?: string | null
          recommended_script?: string | null
          scenario_analysis?: string | null
          scenario_type?: string | null
          see_content?: string | null
          strategy?: string | null
          target_type?: string | null
          understand_content?: string | null
        }
        Update: {
          act_content?: string | null
          action_completed?: boolean | null
          avoid_script?: string | null
          communication_difficulty?: number | null
          communication_theme?: string
          conversation_id?: string | null
          created_at?: string | null
          difficulty_keywords?: string[] | null
          growth_insight?: string | null
          id?: string
          influence_content?: string | null
          micro_action?: string | null
          outcome_feedback_at?: string | null
          outcome_rating?: number | null
          perspective_shift?: string | null
          recommended_script?: string | null
          scenario_analysis?: string | null
          scenario_type?: string | null
          see_content?: string | null
          strategy?: string | null
          target_type?: string | null
          understand_content?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "communication_briefings_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      communication_coaching_sessions: {
        Row: {
          act_content: Json | null
          briefing_requested: boolean | null
          conversation_id: string | null
          created_at: string | null
          current_stage: number | null
          id: string
          influence_content: Json | null
          messages: Json | null
          scenario_description: string | null
          see_content: Json | null
          stage_selections: Json | null
          status: string | null
          understand_content: Json | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          act_content?: Json | null
          briefing_requested?: boolean | null
          conversation_id?: string | null
          created_at?: string | null
          current_stage?: number | null
          id?: string
          influence_content?: Json | null
          messages?: Json | null
          scenario_description?: string | null
          see_content?: Json | null
          stage_selections?: Json | null
          status?: string | null
          understand_content?: Json | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          act_content?: Json | null
          briefing_requested?: boolean | null
          conversation_id?: string | null
          created_at?: string | null
          current_stage?: number | null
          id?: string
          influence_content?: Json | null
          messages?: Json | null
          scenario_description?: string | null
          see_content?: Json | null
          stage_selections?: Json | null
          status?: string | null
          understand_content?: Json | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "communication_coaching_sessions_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      communication_pattern_assessments: {
        Row: {
          ai_analysis: Json | null
          answers: Json | null
          boundary_score: number
          conflict_score: number
          created_at: string
          empathy_score: number
          expression_score: number
          id: string
          invite_code: string | null
          linked_assessment_id: string | null
          listening_score: number
          perspective: string
          primary_pattern: string | null
          secondary_pattern: string | null
          understanding_score: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_analysis?: Json | null
          answers?: Json | null
          boundary_score?: number
          conflict_score?: number
          created_at?: string
          empathy_score?: number
          expression_score?: number
          id?: string
          invite_code?: string | null
          linked_assessment_id?: string | null
          listening_score?: number
          perspective: string
          primary_pattern?: string | null
          secondary_pattern?: string | null
          understanding_score?: number
          user_id: string
        }
        Update: {
          ai_analysis?: Json | null
          answers?: Json | null
          boundary_score?: number
          conflict_score?: number
          created_at?: string
          empathy_score?: number
          expression_score?: number
          id?: string
          invite_code?: string | null
          linked_assessment_id?: string | null
          listening_score?: number
          perspective?: string
          primary_pattern?: string | null
          secondary_pattern?: string | null
          understanding_score?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "communication_pattern_assessments_linked_assessment_id_fkey"
            columns: ["linked_assessment_id"]
            isOneToOne: false
            referencedRelation: "communication_pattern_assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      communication_tags: {
        Row: {
          color: string | null
          created_at: string | null
          id: string
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string | null
          id?: string
          name: string
          user_id: string
        }
        Update: {
          color?: string | null
          created_at?: string | null
          id?: string
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      community_help_requests: {
        Row: {
          ai_match_result: Json | null
          category: string
          created_at: string
          description: string | null
          id: string
          location_hint: string | null
          matched_user_id: string | null
          resolved_at: string | null
          status: string
          title: string
          updated_at: string
          urgency: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_match_result?: Json | null
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          location_hint?: string | null
          matched_user_id?: string | null
          resolved_at?: string | null
          status?: string
          title: string
          updated_at?: string
          urgency?: string
          user_id: string
        }
        Update: {
          ai_match_result?: Json | null
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          location_hint?: string | null
          matched_user_id?: string | null
          resolved_at?: string | null
          status?: string
          title?: string
          updated_at?: string
          urgency?: string
          user_id?: string
        }
        Relationships: []
      }
      community_help_responses: {
        Row: {
          created_at: string
          id: string
          is_accepted: boolean | null
          message: string
          request_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_accepted?: boolean | null
          message: string
          request_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_accepted?: boolean | null
          message?: string
          request_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_help_responses_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "community_help_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      community_posts: {
        Row: {
          achievement_id: string | null
          action: string | null
          badges: Json | null
          briefing_id: string | null
          camp_day: number | null
          camp_id: string | null
          comments_count: number | null
          content: string | null
          created_at: string | null
          emotion_intensity: number | null
          emotion_theme: string | null
          id: string
          image_urls: string[] | null
          insight: string | null
          is_anonymous: boolean | null
          is_pinned: boolean
          likes_count: number | null
          pinned_at: string | null
          post_type: string
          shares_count: number | null
          title: string | null
          updated_at: string | null
          user_id: string
          visibility: string | null
        }
        ComputedFields: never
        Insert: {
          achievement_id?: string | null
          action?: string | null
          badges?: Json | null
          briefing_id?: string | null
          camp_day?: number | null
          camp_id?: string | null
          comments_count?: number | null
          content?: string | null
          created_at?: string | null
          emotion_intensity?: number | null
          emotion_theme?: string | null
          id?: string
          image_urls?: string[] | null
          insight?: string | null
          is_anonymous?: boolean | null
          is_pinned?: boolean
          likes_count?: number | null
          pinned_at?: string | null
          post_type: string
          shares_count?: number | null
          title?: string | null
          updated_at?: string | null
          user_id: string
          visibility?: string | null
        }
        Update: {
          achievement_id?: string | null
          action?: string | null
          badges?: Json | null
          briefing_id?: string | null
          camp_day?: number | null
          camp_id?: string | null
          comments_count?: number | null
          content?: string | null
          created_at?: string | null
          emotion_intensity?: number | null
          emotion_theme?: string | null
          id?: string
          image_urls?: string[] | null
          insight?: string | null
          is_anonymous?: boolean | null
          is_pinned?: boolean
          likes_count?: number | null
          pinned_at?: string | null
          post_type?: string
          shares_count?: number | null
          title?: string | null
          updated_at?: string | null
          user_id?: string
          visibility?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "community_posts_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "user_achievements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_posts_briefing_id_fkey"
            columns: ["briefing_id"]
            isOneToOne: false
            referencedRelation: "briefings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_posts_camp_id_fkey"
            columns: ["camp_id"]
            isOneToOne: false
            referencedRelation: "training_camps"
            referencedColumns: ["id"]
          },
        ]
      }
      community_user_skills: {
        Row: {
          created_at: string
          description: string | null
          id: string
          skill_tag: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          skill_tag: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          skill_tag?: string
          user_id?: string
        }
        Relationships: []
      }
      competitiveness_assessments: {
        Row: {
          ai_analysis: string | null
          answers: NonNullable<Json>
          category_scores: NonNullable<Json>
          claim_code: string | null
          created_at: string | null
          follow_up_insights: Json | null
          id: string
          level: string
          strongest_category: string
          total_score: number
          user_id: string
          weakest_category: string
        }
        ComputedFields: never
        Insert: {
          ai_analysis?: string | null
          answers?: NonNullable<Json>
          category_scores: NonNullable<Json>
          claim_code?: string | null
          created_at?: string | null
          follow_up_insights?: Json | null
          id?: string
          level: string
          strongest_category: string
          total_score: number
          user_id: string
          weakest_category: string
        }
        Update: {
          ai_analysis?: string | null
          answers?: NonNullable<Json>
          category_scores?: NonNullable<Json>
          claim_code?: string | null
          created_at?: string | null
          follow_up_insights?: Json | null
          id?: string
          level?: string
          strongest_category?: string
          total_score?: number
          user_id?: string
          weakest_category?: string
        }
        Relationships: [
          {
            foreignKeyName: "competitiveness_assessments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "competitiveness_assessments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_logs: {
        Row: {
          contact_id: string
          content: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          content: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          contact_id?: string
          content?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_logs_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts: {
        Row: {
          created_at: string
          id: string
          intimacy_level: number
          last_contact: string
          name: string
          notes: string | null
          relationship: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          intimacy_level: number
          last_contact?: string
          name: string
          notes?: string | null
          relationship: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          intimacy_level?: number
          last_contact?: string
          name?: string
          notes?: string | null
          relationship?: string
          user_id?: string
        }
        Relationships: []
      }
      conversations: {
        Row: {
          coach_type: string | null
          created_at: string
          id: string
          metadata: Json | null
          title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          coach_type?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          coach_type?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      conversion_events: {
        Row: {
          campaign_id: string | null
          created_at: string | null
          event_type: string
          feature_key: string
          id: string
          metadata: Json | null
          user_id: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_id?: string | null
          created_at?: string | null
          event_type: string
          feature_key: string
          id?: string
          metadata?: Json | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Update: {
          campaign_id?: string | null
          created_at?: string | null
          event_type?: string
          feature_key?: string
          id?: string
          metadata?: Json | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversion_events_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      cost_alert_settings: {
        Row: {
          alert_type: string
          created_at: string | null
          id: string
          is_active: boolean | null
          notify_email: string | null
          notify_wecom: boolean | null
          threshold_cny: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          alert_type: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          notify_email?: string | null
          notify_wecom?: boolean | null
          threshold_cny: number
          updated_at?: string | null
        }
        Update: {
          alert_type?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          notify_email?: string | null
          notify_wecom?: boolean | null
          threshold_cny?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      cost_alerts: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          actual_cost_cny: number | null
          alert_message: string | null
          alert_type: string
          correction_id: string | null
          correction_status: string | null
          created_at: string | null
          id: string
          is_acknowledged: boolean | null
          metadata: Json | null
          threshold_cny: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          actual_cost_cny?: number | null
          alert_message?: string | null
          alert_type: string
          correction_id?: string | null
          correction_status?: string | null
          created_at?: string | null
          id?: string
          is_acknowledged?: boolean | null
          metadata?: Json | null
          threshold_cny?: number | null
          user_id?: string | null
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          actual_cost_cny?: number | null
          alert_message?: string | null
          alert_type?: string
          correction_id?: string | null
          correction_status?: string | null
          created_at?: string | null
          id?: string
          is_acknowledged?: boolean | null
          metadata?: Json | null
          threshold_cny?: number | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cost_alerts_correction_id_fkey"
            columns: ["correction_id"]
            isOneToOne: false
            referencedRelation: "billing_corrections"
            referencedColumns: ["id"]
          },
        ]
      }
      custom_carousel_cards: {
        Row: {
          action_data: Json | null
          action_text: string | null
          action_type: string | null
          background_type: string | null
          background_value: string | null
          created_at: string | null
          description: string | null
          display_order: number | null
          emoji: string | null
          has_reminder: boolean | null
          id: string
          image_position: string | null
          image_url: string | null
          is_active: boolean | null
          last_reminder_shown: string | null
          reminder_message: string | null
          reminder_time: string | null
          subtitle: string | null
          text_color: string | null
          title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_data?: Json | null
          action_text?: string | null
          action_type?: string | null
          background_type?: string | null
          background_value?: string | null
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          emoji?: string | null
          has_reminder?: boolean | null
          id?: string
          image_position?: string | null
          image_url?: string | null
          is_active?: boolean | null
          last_reminder_shown?: string | null
          reminder_message?: string | null
          reminder_time?: string | null
          subtitle?: string | null
          text_color?: string | null
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          action_data?: Json | null
          action_text?: string | null
          action_type?: string | null
          background_type?: string | null
          background_value?: string | null
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          emoji?: string | null
          has_reminder?: boolean | null
          id?: string
          image_position?: string | null
          image_url?: string | null
          is_active?: boolean | null
          last_reminder_shown?: string | null
          reminder_message?: string | null
          reminder_time?: string | null
          subtitle?: string | null
          text_color?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      customer_service_config: {
        Row: {
          config_key: string
          config_value: NonNullable<Json>
          description: string | null
          id: string
          updated_at: string | null
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          config_key: string
          config_value: NonNullable<Json>
          description?: string | null
          id?: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          config_key?: string
          config_value?: NonNullable<Json>
          description?: string | null
          id?: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: []
      }
      customer_ticket_messages: {
        Row: {
          attachments: Json | null
          content: string
          created_at: string
          id: string
          read_by_admin: boolean
          read_by_user: boolean
          sender_id: string | null
          sender_type: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          attachments?: Json | null
          content: string
          created_at?: string
          id?: string
          read_by_admin?: boolean
          read_by_user?: boolean
          sender_id?: string | null
          sender_type: string
          ticket_id: string
        }
        Update: {
          attachments?: Json | null
          content?: string
          created_at?: string
          id?: string
          read_by_admin?: boolean
          read_by_user?: boolean
          sender_id?: string | null
          sender_type?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "customer_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_tickets: {
        Row: {
          assigned_to: string | null
          category: string | null
          contact_info: string | null
          created_at: string
          description: string
          id: string
          last_message_at: string | null
          priority: string
          resolution: string | null
          resolved_at: string | null
          resolved_by: string | null
          status: string
          subject: string
          ticket_no: string
          ticket_type: string
          unread_admin_count: number
          unread_user_count: number
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          category?: string | null
          contact_info?: string | null
          created_at?: string
          description: string
          id?: string
          last_message_at?: string | null
          priority?: string
          resolution?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          subject: string
          ticket_no: string
          ticket_type?: string
          unread_admin_count?: number
          unread_user_count?: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          assigned_to?: string | null
          category?: string | null
          contact_info?: string | null
          created_at?: string
          description?: string
          id?: string
          last_message_at?: string | null
          priority?: string
          resolution?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          subject?: string
          ticket_no?: string
          ticket_type?: string
          unread_admin_count?: number
          unread_user_count?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      daily_challenges: {
        Row: {
          ai_insight_source: string | null
          challenge_description: string | null
          challenge_title: string
          challenge_type: string
          completed_at: string | null
          completion_reflection: string | null
          created_at: string | null
          difficulty: string | null
          id: string
          is_ai_generated: boolean | null
          is_completed: boolean | null
          journal_entry_id: string | null
          linked_belief: string | null
          linked_focus_area: string | null
          points_reward: number | null
          recommendation_reason: string | null
          source: string | null
          target_date: string
          target_poor_type: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_insight_source?: string | null
          challenge_description?: string | null
          challenge_title: string
          challenge_type: string
          completed_at?: string | null
          completion_reflection?: string | null
          created_at?: string | null
          difficulty?: string | null
          id?: string
          is_ai_generated?: boolean | null
          is_completed?: boolean | null
          journal_entry_id?: string | null
          linked_belief?: string | null
          linked_focus_area?: string | null
          points_reward?: number | null
          recommendation_reason?: string | null
          source?: string | null
          target_date: string
          target_poor_type?: string | null
          user_id: string
        }
        Update: {
          ai_insight_source?: string | null
          challenge_description?: string | null
          challenge_title?: string
          challenge_type?: string
          completed_at?: string | null
          completion_reflection?: string | null
          created_at?: string | null
          difficulty?: string | null
          id?: string
          is_ai_generated?: boolean | null
          is_completed?: boolean | null
          journal_entry_id?: string | null
          linked_belief?: string | null
          linked_focus_area?: string | null
          points_reward?: number | null
          recommendation_reason?: string | null
          source?: string | null
          target_date?: string
          target_poor_type?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_challenges_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "wealth_journal_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_habit_checkins: {
        Row: {
          ai_encouragement: string | null
          checkin_date: string
          created_at: string
          habit_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_encouragement?: string | null
          checkin_date?: string
          created_at?: string
          habit_id: string
          id?: string
          user_id: string
        }
        Update: {
          ai_encouragement?: string | null
          checkin_date?: string
          created_at?: string
          habit_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_habit_checkins_habit_id_fkey"
            columns: ["habit_id"]
            isOneToOne: false
            referencedRelation: "daily_habits"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_habits: {
        Row: {
          created_at: string
          display_order: number | null
          emoji: string | null
          id: string
          is_active: boolean | null
          target_days_per_week: number | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number | null
          emoji?: string | null
          id?: string
          is_active?: boolean | null
          target_days_per_week?: number | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_order?: number | null
          emoji?: string | null
          id?: string
          is_active?: boolean | null
          target_days_per_week?: number | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      daily_todo_summaries: {
        Row: {
          ai_summary: string | null
          completed_count: number | null
          completion_rate: number | null
          created_at: string | null
          date: string
          id: string
          insights: string | null
          overdue_items: Json | null
          total_count: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_summary?: string | null
          completed_count?: number | null
          completion_rate?: number | null
          created_at?: string | null
          date?: string
          id?: string
          insights?: string | null
          overdue_items?: Json | null
          total_count?: number | null
          user_id: string
        }
        Update: {
          ai_summary?: string | null
          completed_count?: number | null
          completion_rate?: number | null
          created_at?: string | null
          date?: string
          id?: string
          insights?: string | null
          overdue_items?: Json | null
          total_count?: number | null
          user_id?: string
        }
        Relationships: []
      }
      daily_todos: {
        Row: {
          call_id: string | null
          completed: boolean | null
          completed_at: string | null
          created_at: string | null
          date: string
          description: string | null
          estimated_time: number | null
          id: string
          priority: string | null
          source: string | null
          title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          call_id?: string | null
          completed?: boolean | null
          completed_at?: string | null
          created_at?: string | null
          date?: string
          description?: string | null
          estimated_time?: number | null
          id?: string
          priority?: string | null
          source?: string | null
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          call_id?: string | null
          completed?: boolean | null
          completed_at?: string | null
          created_at?: string | null
          date?: string
          description?: string | null
          estimated_time?: number | null
          id?: string
          priority?: string | null
          source?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_todos_call_id_fkey"
            columns: ["call_id"]
            isOneToOne: false
            referencedRelation: "ai_coach_calls"
            referencedColumns: ["id"]
          },
        ]
      }
      decision_logs: {
        Row: {
          ai_analysis: Json | null
          chosen_option: string | null
          concerns: string | null
          created_at: string
          decision_question: string
          id: string
          is_resolved: boolean | null
          option_a: string | null
          option_b: string | null
          outcome_note: string | null
          resolved_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_analysis?: Json | null
          chosen_option?: string | null
          concerns?: string | null
          created_at?: string
          decision_question: string
          id?: string
          is_resolved?: boolean | null
          option_a?: string | null
          option_b?: string | null
          outcome_note?: string | null
          resolved_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_analysis?: Json | null
          chosen_option?: string | null
          concerns?: string | null
          created_at?: string
          decision_question?: string
          id?: string
          is_resolved?: boolean | null
          option_a?: string | null
          option_b?: string | null
          outcome_note?: string | null
          resolved_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      declaration_favorites: {
        Row: {
          created_at: string
          custom_background: string | null
          declaration: string
          id: string
          theme: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          custom_background?: string | null
          declaration: string
          id?: string
          theme?: string
          user_id: string
        }
        Update: {
          created_at?: string
          custom_background?: string | null
          declaration?: string
          id?: string
          theme?: string
          user_id?: string
        }
        Relationships: []
      }
      drama_scripts: {
        Row: {
          conflict_intensity: string | null
          conversion_style: string | null
          created_at: string
          creator_id: string
          episode_number: number
          genre: string | null
          id: string
          mode: string
          parent_script_id: string | null
          script_data: NonNullable<Json>
          selected_products: NonNullable<Json>
          series_id: string
          style: string | null
          synopsis: string | null
          target_audience: string | null
          theme: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          conflict_intensity?: string | null
          conversion_style?: string | null
          created_at?: string
          creator_id: string
          episode_number?: number
          genre?: string | null
          id?: string
          mode?: string
          parent_script_id?: string | null
          script_data: NonNullable<Json>
          selected_products?: NonNullable<Json>
          series_id?: string
          style?: string | null
          synopsis?: string | null
          target_audience?: string | null
          theme: string
          title: string
          updated_at?: string
        }
        Update: {
          conflict_intensity?: string | null
          conversion_style?: string | null
          created_at?: string
          creator_id?: string
          episode_number?: number
          genre?: string | null
          id?: string
          mode?: string
          parent_script_id?: string | null
          script_data?: NonNullable<Json>
          selected_products?: NonNullable<Json>
          series_id?: string
          style?: string | null
          synopsis?: string | null
          target_audience?: string | null
          theme?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "drama_scripts_parent_script_id_fkey"
            columns: ["parent_script_id"]
            isOneToOne: false
            referencedRelation: "drama_scripts"
            referencedColumns: ["id"]
          },
        ]
      }
      elder_mood_logs: {
        Row: {
          child_user_id: string
          created_at: string
          feature_used: string
          id: string
          intensity: number | null
          mood_label: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          child_user_id: string
          created_at?: string
          feature_used: string
          id?: string
          intensity?: number | null
          mood_label: string
          session_id: string
        }
        Update: {
          child_user_id?: string
          created_at?: string
          feature_used?: string
          id?: string
          intensity?: number | null
          mood_label?: string
          session_id?: string
        }
        Relationships: []
      }
      elder_mood_records: {
        Row: {
          created_at: string | null
          id: string
          mood: string
          note: string | null
          recorded_date: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          mood: string
          note?: string | null
          recorded_date?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          mood?: string
          note?: string | null
          recorded_date?: string | null
          user_id?: string
        }
        Relationships: []
      }
      elder_reminders: {
        Row: {
          created_at: string | null
          id: string
          is_enabled: boolean | null
          reminder_time: string
          reminder_type: string
          title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_enabled?: boolean | null
          reminder_time: string
          reminder_type?: string
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_enabled?: boolean | null
          reminder_time?: string
          reminder_type?: string
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      emergency_alert_logs: {
        Row: {
          alert_level: string
          alert_source: string
          alert_type: string
          contact_id: string | null
          contact_name: string
          created_at: string
          details: string | null
          error_message: string | null
          id: string
          message: string
          send_status: string
        }
        ComputedFields: never
        Insert: {
          alert_level: string
          alert_source: string
          alert_type: string
          contact_id?: string | null
          contact_name: string
          created_at?: string
          details?: string | null
          error_message?: string | null
          id?: string
          message: string
          send_status?: string
        }
        Update: {
          alert_level?: string
          alert_source?: string
          alert_type?: string
          contact_id?: string | null
          contact_name?: string
          created_at?: string
          details?: string | null
          error_message?: string | null
          id?: string
          message?: string
          send_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "emergency_alert_logs_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "emergency_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      emergency_contacts: {
        Row: {
          alert_levels: string[]
          alert_types: string[] | null
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          updated_at: string
          wecom_webhook_url: string
        }
        ComputedFields: never
        Insert: {
          alert_levels?: string[]
          alert_types?: string[] | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
          wecom_webhook_url: string
        }
        Update: {
          alert_levels?: string[]
          alert_types?: string[] | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
          wecom_webhook_url?: string
        }
        Relationships: []
      }
      emotion_coach_preferences: {
        Row: {
          category: string
          created_at: string | null
          custom_option: string
          frequency: number | null
          id: string
          stage: number
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string | null
          custom_option: string
          frequency?: number | null
          id?: string
          stage: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string | null
          custom_option?: string
          frequency?: number | null
          id?: string
          stage?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      emotion_coaching_sessions: {
        Row: {
          conversation_id: string | null
          created_at: string | null
          current_stage: number | null
          event_summary: string | null
          id: string
          key_insight: string | null
          messages: Json | null
          metadata: Json | null
          session_summary: string | null
          source: string | null
          stage_1_insight: string | null
          stage_2_insight: string | null
          stage_3_insight: string | null
          stage_4_insight: string | null
          status: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          conversation_id?: string | null
          created_at?: string | null
          current_stage?: number | null
          event_summary?: string | null
          id?: string
          key_insight?: string | null
          messages?: Json | null
          metadata?: Json | null
          session_summary?: string | null
          source?: string | null
          stage_1_insight?: string | null
          stage_2_insight?: string | null
          stage_3_insight?: string | null
          stage_4_insight?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          conversation_id?: string | null
          created_at?: string | null
          current_stage?: number | null
          event_summary?: string | null
          id?: string
          key_insight?: string | null
          messages?: Json | null
          metadata?: Json | null
          session_summary?: string | null
          source?: string | null
          stage_1_insight?: string | null
          stage_2_insight?: string | null
          stage_3_insight?: string | null
          stage_4_insight?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "emotion_coaching_sessions_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      emotion_goals: {
        Row: {
          baseline_weekly_count: number | null
          created_at: string
          description: string | null
          end_date: string
          goal_category: string | null
          goal_type: string
          id: string
          intensity_baseline: number | null
          intensity_max: number | null
          intensity_min: number | null
          intensity_target_days: number | null
          is_active: boolean
          start_date: string
          target_count: number
          target_reduction_percent: number | null
          target_tag_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          baseline_weekly_count?: number | null
          created_at?: string
          description?: string | null
          end_date: string
          goal_category?: string | null
          goal_type: string
          id?: string
          intensity_baseline?: number | null
          intensity_max?: number | null
          intensity_min?: number | null
          intensity_target_days?: number | null
          is_active?: boolean
          start_date: string
          target_count: number
          target_reduction_percent?: number | null
          target_tag_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          baseline_weekly_count?: number | null
          created_at?: string
          description?: string | null
          end_date?: string
          goal_category?: string | null
          goal_type?: string
          id?: string
          intensity_baseline?: number | null
          intensity_max?: number | null
          intensity_min?: number | null
          intensity_target_days?: number | null
          is_active?: boolean
          start_date?: string
          target_count?: number
          target_reduction_percent?: number | null
          target_tag_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "emotion_goals_target_tag_id_fkey"
            columns: ["target_tag_id"]
            isOneToOne: false
            referencedRelation: "tags"
            referencedColumns: ["id"]
          },
        ]
      }
      emotion_health_assessments: {
        Row: {
          ai_analysis: Json | null
          answers: NonNullable<Json>
          anxiety_index: number
          avoidance_score: number
          blocked_dimension: string
          claim_code: string | null
          created_at: string | null
          energy_index: number
          exhaustion_score: number
          id: string
          is_paid: boolean | null
          order_id: string | null
          paid_at: string | null
          primary_pattern: string
          recommended_path: string
          secondary_pattern: string | null
          stress_index: number
          suppression_score: number
          tension_score: number
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_analysis?: Json | null
          answers: NonNullable<Json>
          anxiety_index: number
          avoidance_score: number
          blocked_dimension: string
          claim_code?: string | null
          created_at?: string | null
          energy_index: number
          exhaustion_score: number
          id?: string
          is_paid?: boolean | null
          order_id?: string | null
          paid_at?: string | null
          primary_pattern: string
          recommended_path: string
          secondary_pattern?: string | null
          stress_index: number
          suppression_score: number
          tension_score: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          ai_analysis?: Json | null
          answers?: NonNullable<Json>
          anxiety_index?: number
          avoidance_score?: number
          blocked_dimension?: string
          claim_code?: string | null
          created_at?: string | null
          energy_index?: number
          exhaustion_score?: number
          id?: string
          is_paid?: boolean | null
          order_id?: string | null
          paid_at?: string | null
          primary_pattern?: string
          recommended_path?: string
          secondary_pattern?: string | null
          stress_index?: number
          suppression_score?: number
          tension_score?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "emotion_health_assessments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      emotion_quick_logs: {
        Row: {
          created_at: string
          emotion_intensity: number
          id: string
          note: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emotion_intensity: number
          id?: string
          note?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          emotion_intensity?: number
          id?: string
          note?: string | null
          user_id?: string
        }
        Relationships: []
      }
      energy_logs: {
        Row: {
          emotional_energy: number | null
          id: string
          logged_at: string | null
          mental_energy: number | null
          notes: string | null
          physical_energy: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          emotional_energy?: number | null
          id?: string
          logged_at?: string | null
          mental_energy?: number | null
          notes?: string | null
          physical_energy?: number | null
          user_id: string
        }
        Update: {
          emotional_energy?: number | null
          id?: string
          logged_at?: string | null
          mental_energy?: number | null
          notes?: string | null
          physical_energy?: number | null
          user_id?: string
        }
        Relationships: []
      }
      energy_studio_tools: {
        Row: {
          category: string
          created_at: string | null
          description: string
          detailed_description: string | null
          display_order: number | null
          gradient: string | null
          icon_name: string
          id: string
          is_available: boolean | null
          is_system: boolean | null
          title: string
          tool_id: string
          updated_at: string | null
          usage_scenarios: Json | null
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string | null
          description: string
          detailed_description?: string | null
          display_order?: number | null
          gradient?: string | null
          icon_name?: string
          id?: string
          is_available?: boolean | null
          is_system?: boolean | null
          title: string
          tool_id: string
          updated_at?: string | null
          usage_scenarios?: Json | null
        }
        Update: {
          category?: string
          created_at?: string | null
          description?: string
          detailed_description?: string | null
          display_order?: number | null
          gradient?: string | null
          icon_name?: string
          id?: string
          is_available?: boolean | null
          is_system?: boolean | null
          title?: string
          tool_id?: string
          updated_at?: string | null
          usage_scenarios?: Json | null
        }
        Relationships: []
      }
      exercise_logs: {
        Row: {
          calories: number | null
          distance: number | null
          duration: number
          exercise_type: string
          id: string
          logged_at: string | null
          notes: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          calories?: number | null
          distance?: number | null
          duration: number
          exercise_type: string
          id?: string
          logged_at?: string | null
          notes?: string | null
          user_id: string
        }
        Update: {
          calories?: number | null
          distance?: number | null
          duration?: number
          exercise_type?: string
          id?: string
          logged_at?: string | null
          notes?: string | null
          user_id?: string
        }
        Relationships: []
      }
      family_album_shares: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          nickname: string | null
          share_token: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          nickname?: string | null
          share_token?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          nickname?: string | null
          share_token?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      family_photos: {
        Row: {
          caption: string | null
          created_at: string | null
          id: string
          photo_url: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string | null
          id?: string
          photo_url: string
          user_id: string
        }
        Update: {
          caption?: string | null
          created_at?: string | null
          id?: string
          photo_url?: string
          user_id?: string
        }
        Relationships: []
      }
      feature_cost_rules: {
        Row: {
          created_at: string | null
          default_cost: number
          description: string | null
          display_order: number | null
          feature_name: string
          feature_type: string
          id: string
          is_active: boolean | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          default_cost?: number
          description?: string | null
          display_order?: number | null
          feature_name: string
          feature_type: string
          id?: string
          is_active?: boolean | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          default_cost?: number
          description?: string | null
          display_order?: number | null
          feature_name?: string
          feature_type?: string
          id?: string
          is_active?: boolean | null
          updated_at?: string | null
        }
        Relationships: []
      }
      feature_definitions: {
        Row: {
          category: string
          created_at: string | null
          description: string | null
          display_order: number | null
          feature_key: string
          feature_name: string
          id: string
          is_active: boolean | null
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          feature_key: string
          feature_name: string
          id?: string
          is_active?: boolean | null
        }
        Update: {
          category?: string
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          feature_key?: string
          feature_name?: string
          id?: string
          is_active?: boolean | null
        }
        Relationships: []
      }
      feature_items: {
        Row: {
          category: string
          created_at: string | null
          description: string | null
          display_order: number | null
          id: string
          is_active: boolean | null
          item_key: string
          item_name: string
          sub_category: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          item_key: string
          item_name: string
          sub_category?: string | null
          updated_at?: string | null
        }
        Update: {
          category?: string
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          item_key?: string
          item_name?: string
          sub_category?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      finance_records: {
        Row: {
          amount: number
          category: string
          created_at: string
          id: string
          note: string | null
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category: string
          created_at?: string
          id?: string
          note?: string | null
          type: string
          user_id: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          id?: string
          note?: string | null
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      follow_reminder_tracking: {
        Row: {
          action: string
          created_at: string | null
          id: string
          trigger_key: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string | null
          id?: string
          trigger_key: string
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string | null
          id?: string
          trigger_key?: string
          user_id?: string
        }
        Relationships: []
      }
      goal_templates: {
        Row: {
          camp_duration_days: number | null
          created_at: string
          daily_task_template: Json | null
          description: string | null
          goal_category: string | null
          goal_type: string
          id: string
          intensity_max: number | null
          intensity_min: number | null
          intensity_target_days: number | null
          is_training_camp: boolean | null
          last_used_at: string | null
          milestone_rewards: Json | null
          target_count: number
          target_reduction_percent: number | null
          target_tag_id: string | null
          target_tag_name: string | null
          template_category: string | null
          template_description: string | null
          template_icon: string | null
          template_name: string
          updated_at: string
          use_count: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          camp_duration_days?: number | null
          created_at?: string
          daily_task_template?: Json | null
          description?: string | null
          goal_category?: string | null
          goal_type: string
          id?: string
          intensity_max?: number | null
          intensity_min?: number | null
          intensity_target_days?: number | null
          is_training_camp?: boolean | null
          last_used_at?: string | null
          milestone_rewards?: Json | null
          target_count?: number
          target_reduction_percent?: number | null
          target_tag_id?: string | null
          target_tag_name?: string | null
          template_category?: string | null
          template_description?: string | null
          template_icon?: string | null
          template_name: string
          updated_at?: string
          use_count?: number | null
          user_id: string
        }
        Update: {
          camp_duration_days?: number | null
          created_at?: string
          daily_task_template?: Json | null
          description?: string | null
          goal_category?: string | null
          goal_type?: string
          id?: string
          intensity_max?: number | null
          intensity_min?: number | null
          intensity_target_days?: number | null
          is_training_camp?: boolean | null
          last_used_at?: string | null
          milestone_rewards?: Json | null
          target_count?: number
          target_reduction_percent?: number | null
          target_tag_id?: string | null
          target_tag_name?: string | null
          template_category?: string | null
          template_description?: string | null
          template_icon?: string | null
          template_name?: string
          updated_at?: string
          use_count?: number | null
          user_id?: string
        }
        Relationships: []
      }
      gratitude_call_records: {
        Row: {
          call_date: string | null
          call_id: string | null
          call_time_slot: string
          created_at: string | null
          gratitude_content: string | null
          id: string
          recorded_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          call_date?: string | null
          call_id?: string | null
          call_time_slot: string
          created_at?: string | null
          gratitude_content?: string | null
          id?: string
          recorded_at?: string | null
          user_id: string
        }
        Update: {
          call_date?: string | null
          call_id?: string | null
          call_time_slot?: string
          created_at?: string | null
          gratitude_content?: string | null
          id?: string
          recorded_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gratitude_call_records_call_id_fkey"
            columns: ["call_id"]
            isOneToOne: false
            referencedRelation: "ai_coach_calls"
            referencedColumns: ["id"]
          },
        ]
      }
      gratitude_coach_briefings: {
        Row: {
          conversation_id: string | null
          created_at: string | null
          daily_declaration: string | null
          event_summary: string | null
          gratitude_items: Json | null
          id: string
          insight: string | null
          stage_1_content: string | null
          stage_2_content: string | null
          stage_3_content: string | null
          stage_4_content: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversation_id?: string | null
          created_at?: string | null
          daily_declaration?: string | null
          event_summary?: string | null
          gratitude_items?: Json | null
          id?: string
          insight?: string | null
          stage_1_content?: string | null
          stage_2_content?: string | null
          stage_3_content?: string | null
          stage_4_content?: string | null
          user_id: string
        }
        Update: {
          conversation_id?: string | null
          created_at?: string | null
          daily_declaration?: string | null
          event_summary?: string | null
          gratitude_items?: Json | null
          id?: string
          insight?: string | null
          stage_1_content?: string | null
          stage_2_content?: string | null
          stage_3_content?: string | null
          stage_4_content?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gratitude_coach_briefings_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      gratitude_coaching_sessions: {
        Row: {
          conversation_id: string | null
          created_at: string | null
          current_stage: number | null
          id: string
          messages: Json | null
          stage_1_insight: string | null
          stage_2_insight: string | null
          stage_3_insight: string | null
          stage_4_insight: string | null
          status: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversation_id?: string | null
          created_at?: string | null
          current_stage?: number | null
          id?: string
          messages?: Json | null
          stage_1_insight?: string | null
          stage_2_insight?: string | null
          stage_3_insight?: string | null
          stage_4_insight?: string | null
          status?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          conversation_id?: string | null
          created_at?: string | null
          current_stage?: number | null
          id?: string
          messages?: Json | null
          stage_1_insight?: string | null
          stage_2_insight?: string | null
          stage_3_insight?: string | null
          stage_4_insight?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gratitude_coaching_sessions_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      gratitude_entries: {
        Row: {
          ai_analyzed: boolean | null
          category: string | null
          content: string
          created_at: string | null
          date: string | null
          id: string
          themes: string[] | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_analyzed?: boolean | null
          category?: string | null
          content: string
          created_at?: string | null
          date?: string | null
          id?: string
          themes?: string[] | null
          user_id: string
        }
        Update: {
          ai_analyzed?: boolean | null
          category?: string | null
          content?: string
          created_at?: string | null
          date?: string | null
          id?: string
          themes?: string[] | null
          user_id?: string
        }
        Relationships: []
      }
      gratitude_reports: {
        Row: {
          analysis_content: string | null
          created_at: string | null
          end_date: string
          highlights: Json | null
          id: string
          report_type: string
          start_date: string
          theme_stats: Json | null
          total_entries: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analysis_content?: string | null
          created_at?: string | null
          end_date: string
          highlights?: Json | null
          id?: string
          report_type: string
          start_date: string
          theme_stats?: Json | null
          total_entries?: number | null
          user_id: string
        }
        Update: {
          analysis_content?: string | null
          created_at?: string | null
          end_date?: string
          highlights?: Json | null
          id?: string
          report_type?: string
          start_date?: string
          theme_stats?: Json | null
          total_entries?: number | null
          user_id?: string
        }
        Relationships: []
      }
      gratitude_theme_definitions: {
        Row: {
          color: string
          created_at: string | null
          description: string | null
          display_order: number | null
          emoji: string
          id: string
          keywords: string[] | null
          name: string
        }
        ComputedFields: never
        Insert: {
          color: string
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          emoji: string
          id: string
          keywords?: string[] | null
          name: string
        }
        Update: {
          color?: string
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          emoji?: string
          id?: string
          keywords?: string[] | null
          name?: string
        }
        Relationships: []
      }
      habit_logs: {
        Row: {
          completed: boolean | null
          created_at: string | null
          habit_id: string
          id: string
          logged_at: string | null
          notes: string | null
        }
        ComputedFields: never
        Insert: {
          completed?: boolean | null
          created_at?: string | null
          habit_id: string
          id?: string
          logged_at?: string | null
          notes?: string | null
        }
        Update: {
          completed?: boolean | null
          created_at?: string | null
          habit_id?: string
          id?: string
          logged_at?: string | null
          notes?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "habit_logs_habit_id_fkey"
            columns: ["habit_id"]
            isOneToOne: false
            referencedRelation: "habits"
            referencedColumns: ["id"]
          },
        ]
      }
      habits: {
        Row: {
          category: string | null
          created_at: string | null
          id: string
          is_active: boolean | null
          name: string
          target_frequency: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          target_frequency?: string | null
          user_id: string
        }
        Update: {
          category?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          target_frequency?: string | null
          user_id?: string
        }
        Relationships: []
      }
      health_store_products: {
        Row: {
          bloom_commission_enabled: boolean
          bloom_commission_rate: number
          category: string | null
          contact_info: string | null
          created_at: string
          description: string | null
          detail_images: string[] | null
          display_order: number | null
          external_url: string | null
          id: string
          image_url: string | null
          is_available: boolean | null
          mini_program_path: string | null
          original_price: number | null
          partner_id: string | null
          price: number
          product_name: string
          sales_count: number
          shipping_info: string | null
          stock: number
          tags: string[] | null
          youjin_commission_enabled: boolean
          youjin_commission_rate: number
        }
        ComputedFields: never
        Insert: {
          bloom_commission_enabled?: boolean
          bloom_commission_rate?: number
          category?: string | null
          contact_info?: string | null
          created_at?: string
          description?: string | null
          detail_images?: string[] | null
          display_order?: number | null
          external_url?: string | null
          id?: string
          image_url?: string | null
          is_available?: boolean | null
          mini_program_path?: string | null
          original_price?: number | null
          partner_id?: string | null
          price: number
          product_name: string
          sales_count?: number
          shipping_info?: string | null
          stock?: number
          tags?: string[] | null
          youjin_commission_enabled?: boolean
          youjin_commission_rate?: number
        }
        Update: {
          bloom_commission_enabled?: boolean
          bloom_commission_rate?: number
          category?: string | null
          contact_info?: string | null
          created_at?: string
          description?: string | null
          detail_images?: string[] | null
          display_order?: number | null
          external_url?: string | null
          id?: string
          image_url?: string | null
          is_available?: boolean | null
          mini_program_path?: string | null
          original_price?: number | null
          partner_id?: string | null
          price?: number
          product_name?: string
          sales_count?: number
          shipping_info?: string | null
          stock?: number
          tags?: string[] | null
          youjin_commission_enabled?: boolean
          youjin_commission_rate?: number
        }
        Relationships: [
          {
            foreignKeyName: "health_store_products_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "health_store_products_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      human_coaches: {
        Row: {
          admin_note: string | null
          available_balance: number | null
          avatar_url: string | null
          badge_type: string | null
          bio: string | null
          case_studies: Json | null
          claim_country_code: string | null
          claim_phone: string | null
          created_at: string | null
          display_order: number | null
          education: string | null
          experience_years: number | null
          experience_years_bucket: string | null
          id: string
          intro_video_url: string | null
          is_accepting_new: boolean | null
          is_verified: boolean | null
          name: string
          pending_balance: number | null
          phone: string | null
          positive_rate: number | null
          preferred_tier_id: string | null
          preferred_tier_reason: string | null
          price_tier_id: string | null
          price_tier_set_at: string | null
          price_tier_set_by: string | null
          proxy_verified_at: string | null
          rating: number | null
          rating_communication: number | null
          rating_helpfulness: number | null
          rating_professionalism: number | null
          rejected_reason: string | null
          specialties: string[] | null
          status: string | null
          submitted_by_user_id: string | null
          suggested_tier_id: string | null
          title: string | null
          total_earnings: number | null
          total_reviews: number | null
          total_sessions: number | null
          training_background: string | null
          trust_level: number | null
          updated_at: string | null
          user_id: string | null
          verified_at: string | null
          withdrawn_amount: number | null
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          available_balance?: number | null
          avatar_url?: string | null
          badge_type?: string | null
          bio?: string | null
          case_studies?: Json | null
          claim_country_code?: string | null
          claim_phone?: string | null
          created_at?: string | null
          display_order?: number | null
          education?: string | null
          experience_years?: number | null
          experience_years_bucket?: string | null
          id?: string
          intro_video_url?: string | null
          is_accepting_new?: boolean | null
          is_verified?: boolean | null
          name: string
          pending_balance?: number | null
          phone?: string | null
          positive_rate?: number | null
          preferred_tier_id?: string | null
          preferred_tier_reason?: string | null
          price_tier_id?: string | null
          price_tier_set_at?: string | null
          price_tier_set_by?: string | null
          proxy_verified_at?: string | null
          rating?: number | null
          rating_communication?: number | null
          rating_helpfulness?: number | null
          rating_professionalism?: number | null
          rejected_reason?: string | null
          specialties?: string[] | null
          status?: string | null
          submitted_by_user_id?: string | null
          suggested_tier_id?: string | null
          title?: string | null
          total_earnings?: number | null
          total_reviews?: number | null
          total_sessions?: number | null
          training_background?: string | null
          trust_level?: number | null
          updated_at?: string | null
          user_id?: string | null
          verified_at?: string | null
          withdrawn_amount?: number | null
        }
        Update: {
          admin_note?: string | null
          available_balance?: number | null
          avatar_url?: string | null
          badge_type?: string | null
          bio?: string | null
          case_studies?: Json | null
          claim_country_code?: string | null
          claim_phone?: string | null
          created_at?: string | null
          display_order?: number | null
          education?: string | null
          experience_years?: number | null
          experience_years_bucket?: string | null
          id?: string
          intro_video_url?: string | null
          is_accepting_new?: boolean | null
          is_verified?: boolean | null
          name?: string
          pending_balance?: number | null
          phone?: string | null
          positive_rate?: number | null
          preferred_tier_id?: string | null
          preferred_tier_reason?: string | null
          price_tier_id?: string | null
          price_tier_set_at?: string | null
          price_tier_set_by?: string | null
          proxy_verified_at?: string | null
          rating?: number | null
          rating_communication?: number | null
          rating_helpfulness?: number | null
          rating_professionalism?: number | null
          rejected_reason?: string | null
          specialties?: string[] | null
          status?: string | null
          submitted_by_user_id?: string | null
          suggested_tier_id?: string | null
          title?: string | null
          total_earnings?: number | null
          total_reviews?: number | null
          total_sessions?: number | null
          training_background?: string | null
          trust_level?: number | null
          updated_at?: string | null
          user_id?: string | null
          verified_at?: string | null
          withdrawn_amount?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "human_coaches_preferred_tier_id_fkey"
            columns: ["preferred_tier_id"]
            isOneToOne: false
            referencedRelation: "coach_price_tiers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "human_coaches_price_tier_id_fkey"
            columns: ["price_tier_id"]
            isOneToOne: false
            referencedRelation: "coach_price_tiers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "human_coaches_suggested_tier_id_fkey"
            columns: ["suggested_tier_id"]
            isOneToOne: false
            referencedRelation: "coach_price_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      mama_energy_logs: {
        Row: {
          created_at: string
          energy_body: number
          energy_connection: number
          energy_emotion: number
          energy_patience: number
          energy_self: number
          id: string
          log_date: string
          note: string | null
          total_score: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          energy_body?: number
          energy_connection?: number
          energy_emotion?: number
          energy_patience?: number
          energy_self?: number
          id?: string
          log_date?: string
          note?: string | null
          total_score?: never
          user_id: string
        }
        Update: {
          created_at?: string
          energy_body?: number
          energy_connection?: number
          energy_emotion?: number
          energy_patience?: number
          energy_self?: number
          id?: string
          log_date?: string
          note?: string | null
          total_score?: never
          user_id?: string
        }
        Relationships: []
      }
      marketing_gift_pool: {
        Row: {
          created_at: string
          description: string
          display_order: number
          gift_display_name: string
          gift_key: string
          id: string
          is_active: boolean
          label: string
          product_id: string | null
          product_name: string
          report_name: string | null
          route: string | null
          source_type: string
          topic_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          display_order?: number
          gift_display_name: string
          gift_key: string
          id?: string
          is_active?: boolean
          label: string
          product_id?: string | null
          product_name: string
          report_name?: string | null
          route?: string | null
          source_type?: string
          topic_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          display_order?: number
          gift_display_name?: string
          gift_key?: string
          id?: string
          is_active?: boolean
          label?: string
          product_id?: string | null
          product_name?: string
          report_name?: string | null
          route?: string | null
          source_type?: string
          topic_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      marketing_product_pool: {
        Row: {
          category: string
          created_at: string
          description: string
          display_order: number
          id: string
          is_active: boolean
          label: string
          price: number | null
          product_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          description?: string
          display_order?: number
          id?: string
          is_active?: boolean
          label: string
          price?: number | null
          product_key: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string
          display_order?: number
          id?: string
          is_active?: boolean
          label?: string
          price?: number | null
          product_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      marriage_assessment_history: {
        Row: {
          answers: Json | null
          assessment_title: string
          assessment_type: string
          created_at: string
          id: string
          max_score: number | null
          result_markdown: string | null
          score: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: Json | null
          assessment_title: string
          assessment_type: string
          created_at?: string
          id?: string
          max_score?: number | null
          result_markdown?: string | null
          score?: number | null
          user_id: string
        }
        Update: {
          answers?: Json | null
          assessment_title?: string
          assessment_type?: string
          created_at?: string
          id?: string
          max_score?: number | null
          result_markdown?: string | null
          score?: number | null
          user_id?: string
        }
        Relationships: []
      }
      marriage_diary_entries: {
        Row: {
          ai_result: string | null
          created_at: string
          duration_seconds: number | null
          id: string
          source: string
          user_id: string
          user_input: string | null
        }
        ComputedFields: never
        Insert: {
          ai_result?: string | null
          created_at?: string
          duration_seconds?: number | null
          id?: string
          source: string
          user_id: string
          user_input?: string | null
        }
        Update: {
          ai_result?: string | null
          created_at?: string
          duration_seconds?: number | null
          id?: string
          source?: string
          user_id?: string
          user_input?: string | null
        }
        Relationships: []
      }
      meditation_sessions: {
        Row: {
          background_sound: string | null
          created_at: string | null
          duration: number
          id: string
          notes: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          background_sound?: string | null
          created_at?: string | null
          duration: number
          id?: string
          notes?: string | null
          user_id: string
        }
        Update: {
          background_sound?: string | null
          created_at?: string | null
          duration?: number
          id?: string
          notes?: string | null
          user_id?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          role: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      midlife_awakening_assessments: {
        Row: {
          action_power: number
          ai_analysis: Json | null
          answers: NonNullable<Json>
          claim_code: string | null
          created_at: string
          dimensions: NonNullable<Json>
          id: string
          internal_friction_risk: number
          is_paid: boolean
          mission_clarity: number
          order_id: string | null
          personality_type: string
          regret_risk: number
          support_warmth: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_power?: number
          ai_analysis?: Json | null
          answers?: NonNullable<Json>
          claim_code?: string | null
          created_at?: string
          dimensions?: NonNullable<Json>
          id?: string
          internal_friction_risk?: number
          is_paid?: boolean
          mission_clarity?: number
          order_id?: string | null
          personality_type: string
          regret_risk?: number
          support_warmth?: number
          user_id: string
        }
        Update: {
          action_power?: number
          ai_analysis?: Json | null
          answers?: NonNullable<Json>
          claim_code?: string | null
          created_at?: string
          dimensions?: NonNullable<Json>
          id?: string
          internal_friction_risk?: number
          is_paid?: boolean
          mission_clarity?: number
          order_id?: string | null
          personality_type?: string
          regret_risk?: number
          support_warmth?: number
          user_id?: string
        }
        Relationships: []
      }
      monitor_api_errors: {
        Row: {
          created_at: string
          diagnosed_at: string | null
          diagnosis: string | null
          error_type: string
          fix_suggestion: string | null
          id: string
          message: string
          method: string
          model_name: string | null
          page: string | null
          platform: Database["public"]["Enums"]["monitor_platform"]
          response_body: string | null
          response_time: number | null
          status: string
          status_code: number | null
          url: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          diagnosed_at?: string | null
          diagnosis?: string | null
          error_type: string
          fix_suggestion?: string | null
          id?: string
          message: string
          method: string
          model_name?: string | null
          page?: string | null
          platform?: Database["public"]["Enums"]["monitor_platform"]
          response_body?: string | null
          response_time?: number | null
          status?: string
          status_code?: number | null
          url: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          diagnosed_at?: string | null
          diagnosis?: string | null
          error_type?: string
          fix_suggestion?: string | null
          id?: string
          message?: string
          method?: string
          model_name?: string | null
          page?: string | null
          platform?: Database["public"]["Enums"]["monitor_platform"]
          response_body?: string | null
          response_time?: number | null
          status?: string
          status_code?: number | null
          url?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      monitor_auth_events: {
        Row: {
          auth_method: string
          created_at: string
          email: string | null
          error_code: string | null
          error_message: string | null
          event_type: string
          extra: Json | null
          id: string
          ip_address: string | null
          phone: string | null
          platform: string | null
          referer: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          auth_method: string
          created_at?: string
          email?: string | null
          error_code?: string | null
          error_message?: string | null
          event_type: string
          extra?: Json | null
          id?: string
          ip_address?: string | null
          phone?: string | null
          platform?: string | null
          referer?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          auth_method?: string
          created_at?: string
          email?: string | null
          error_code?: string | null
          error_message?: string | null
          event_type?: string
          extra?: Json | null
          id?: string
          ip_address?: string | null
          phone?: string | null
          platform?: string | null
          referer?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      monitor_frontend_errors: {
        Row: {
          created_at: string
          diagnosed_at: string | null
          diagnosis: string | null
          error_type: string
          extra: Json | null
          fix_suggestion: string | null
          id: string
          message: string
          page: string | null
          platform: Database["public"]["Enums"]["monitor_platform"]
          request_info: string | null
          resource_url: string | null
          stack: string | null
          status: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          diagnosed_at?: string | null
          diagnosis?: string | null
          error_type: string
          extra?: Json | null
          fix_suggestion?: string | null
          id?: string
          message: string
          page?: string | null
          platform?: Database["public"]["Enums"]["monitor_platform"]
          request_info?: string | null
          resource_url?: string | null
          stack?: string | null
          status?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          diagnosed_at?: string | null
          diagnosis?: string | null
          error_type?: string
          extra?: Json | null
          fix_suggestion?: string | null
          id?: string
          message?: string
          page?: string | null
          platform?: Database["public"]["Enums"]["monitor_platform"]
          request_info?: string | null
          resource_url?: string | null
          stack?: string | null
          status?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      monitor_og_health: {
        Row: {
          created_at: string
          extra: Json | null
          id: string
          image_url: string | null
          issue_type: string
          message: string
          page_key: string
          page_path: string | null
          platform: string | null
          severity: string
          status: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          extra?: Json | null
          id?: string
          image_url?: string | null
          issue_type: string
          message: string
          page_key: string
          page_path?: string | null
          platform?: string | null
          severity?: string
          status?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          extra?: Json | null
          id?: string
          image_url?: string | null
          issue_type?: string
          message?: string
          page_key?: string
          page_path?: string | null
          platform?: string | null
          severity?: string
          status?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      monitor_risk_content: {
        Row: {
          action_taken: string | null
          alert_sent: boolean | null
          alert_sent_at: string | null
          content_preview: string | null
          content_source: string
          content_text: string
          created_at: string
          detection_method: string | null
          id: string
          page: string | null
          platform: string | null
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          risk_keywords: string[] | null
          risk_level: string
          risk_score: number | null
          risk_type: string
          source_detail: string | null
          source_id: string | null
          status: string
          updated_at: string
          user_display_name: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action_taken?: string | null
          alert_sent?: boolean | null
          alert_sent_at?: string | null
          content_preview?: string | null
          content_source: string
          content_text: string
          created_at?: string
          detection_method?: string | null
          id?: string
          page?: string | null
          platform?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          risk_keywords?: string[] | null
          risk_level?: string
          risk_score?: number | null
          risk_type: string
          source_detail?: string | null
          source_id?: string | null
          status?: string
          updated_at?: string
          user_display_name?: string | null
          user_id?: string | null
        }
        Update: {
          action_taken?: string | null
          alert_sent?: boolean | null
          alert_sent_at?: string | null
          content_preview?: string | null
          content_source?: string
          content_text?: string
          created_at?: string
          detection_method?: string | null
          id?: string
          page?: string | null
          platform?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          risk_keywords?: string[] | null
          risk_level?: string
          risk_score?: number | null
          risk_type?: string
          source_detail?: string | null
          source_id?: string | null
          status?: string
          updated_at?: string
          user_display_name?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      monitor_stability_records: {
        Row: {
          created_at: string
          error_type: string | null
          id: string
          method: string
          page: string | null
          platform: Database["public"]["Enums"]["monitor_platform"]
          request_path: string
          source: string | null
          status_code: number | null
          success: boolean
          third_party_name: string | null
          total_duration: number
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_type?: string | null
          id?: string
          method: string
          page?: string | null
          platform?: Database["public"]["Enums"]["monitor_platform"]
          request_path: string
          source?: string | null
          status_code?: number | null
          success: boolean
          third_party_name?: string | null
          total_duration: number
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          error_type?: string | null
          id?: string
          method?: string
          page?: string | null
          platform?: Database["public"]["Enums"]["monitor_platform"]
          request_path?: string
          source?: string | null
          status_code?: number | null
          success?: boolean
          third_party_name?: string | null
          total_duration?: number
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      monitor_user_anomalies: {
        Row: {
          anomaly_type: string
          created_at: string
          extra: Json | null
          id: string
          ip_address: string | null
          message: string
          page: string | null
          platform: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          severity: string
          status: string
          title: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          anomaly_type: string
          created_at?: string
          extra?: Json | null
          id?: string
          ip_address?: string | null
          message: string
          page?: string | null
          platform?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          severity?: string
          status?: string
          title: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          anomaly_type?: string
          created_at?: string
          extra?: Json | null
          id?: string
          ip_address?: string | null
          message?: string
          page?: string | null
          platform?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          severity?: string
          status?: string
          title?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      monitor_ux_anomalies: {
        Row: {
          anomaly_type: string
          created_at: string
          duration: number | null
          extra: Json | null
          fail_count: number | null
          id: string
          message: string
          page: string | null
          platform: Database["public"]["Enums"]["monitor_platform"]
          retry_count: number | null
          scene: string
          scene_label: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          anomaly_type: string
          created_at?: string
          duration?: number | null
          extra?: Json | null
          fail_count?: number | null
          id?: string
          message: string
          page?: string | null
          platform?: Database["public"]["Enums"]["monitor_platform"]
          retry_count?: number | null
          scene: string
          scene_label: string
          user_id?: string | null
        }
        Update: {
          anomaly_type?: string
          created_at?: string
          duration?: number | null
          extra?: Json | null
          fail_count?: number | null
          id?: string
          message?: string
          page?: string | null
          platform?: Database["public"]["Enums"]["monitor_platform"]
          retry_count?: number | null
          scene?: string
          scene_label?: string
          user_id?: string | null
        }
        Relationships: []
      }
      og_configurations: {
        Row: {
          category_id: string | null
          created_at: string | null
          description: string | null
          id: string
          image_height: number | null
          image_url: string | null
          image_width: number | null
          is_active: boolean | null
          og_title: string | null
          page_key: string
          site_name: string | null
          title: string | null
          updated_at: string | null
          updated_by: string | null
          url: string | null
          wechat_thumb_url: string | null
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          image_height?: number | null
          image_url?: string | null
          image_width?: number | null
          is_active?: boolean | null
          og_title?: string | null
          page_key: string
          site_name?: string | null
          title?: string | null
          updated_at?: string | null
          updated_by?: string | null
          url?: string | null
          wechat_thumb_url?: string | null
        }
        Update: {
          category_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          image_height?: number | null
          image_url?: string | null
          image_width?: number | null
          is_active?: boolean | null
          og_title?: string | null
          page_key?: string
          site_name?: string | null
          title?: string | null
          updated_at?: string | null
          updated_by?: string | null
          url?: string | null
          wechat_thumb_url?: string | null
        }
        Relationships: []
      }
      orders: {
        Row: {
          amount: number
          buyer_address: string | null
          buyer_name: string | null
          buyer_phone: string | null
          created_at: string | null
          expired_at: string | null
          id: string
          id_card_name: string | null
          id_card_number: string | null
          order_no: string
          order_type: string | null
          package_key: string
          package_name: string
          paid_at: string | null
          pay_type: string | null
          product_name: string | null
          qr_code_url: string | null
          quota_credited_at: string | null
          shipping_note: string | null
          shipping_status: string | null
          status: string | null
          trade_no: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          buyer_address?: string | null
          buyer_name?: string | null
          buyer_phone?: string | null
          created_at?: string | null
          expired_at?: string | null
          id?: string
          id_card_name?: string | null
          id_card_number?: string | null
          order_no: string
          order_type?: string | null
          package_key: string
          package_name: string
          paid_at?: string | null
          pay_type?: string | null
          product_name?: string | null
          qr_code_url?: string | null
          quota_credited_at?: string | null
          shipping_note?: string | null
          shipping_status?: string | null
          status?: string | null
          trade_no?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          amount?: number
          buyer_address?: string | null
          buyer_name?: string | null
          buyer_phone?: string | null
          created_at?: string | null
          expired_at?: string | null
          id?: string
          id_card_name?: string | null
          id_card_number?: string | null
          order_no?: string
          order_type?: string | null
          package_key?: string
          package_name?: string
          paid_at?: string | null
          pay_type?: string | null
          product_name?: string | null
          qr_code_url?: string | null
          quota_credited_at?: string | null
          shipping_note?: string | null
          shipping_status?: string | null
          status?: string | null
          trade_no?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      package_feature_settings: {
        Row: {
          cost_per_use: number | null
          created_at: string | null
          feature_id: string
          free_quota: number | null
          free_quota_period: string | null
          id: string
          is_enabled: boolean | null
          max_duration_minutes: number | null
          package_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          cost_per_use?: number | null
          created_at?: string | null
          feature_id: string
          free_quota?: number | null
          free_quota_period?: string | null
          id?: string
          is_enabled?: boolean | null
          max_duration_minutes?: number | null
          package_id: string
          updated_at?: string | null
        }
        Update: {
          cost_per_use?: number | null
          created_at?: string | null
          feature_id?: string
          free_quota?: number | null
          free_quota_period?: string | null
          id?: string
          is_enabled?: boolean | null
          max_duration_minutes?: number | null
          package_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "package_feature_settings_feature_id_fkey"
            columns: ["feature_id"]
            isOneToOne: false
            referencedRelation: "feature_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "package_feature_settings_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "packages"
            referencedColumns: ["id"]
          },
        ]
      }
      package_features: {
        Row: {
          access_level: string | null
          access_value: string | null
          created_at: string | null
          feature_id: string | null
          id: string
          package_id: string | null
        }
        ComputedFields: never
        Insert: {
          access_level?: string | null
          access_value?: string | null
          created_at?: string | null
          feature_id?: string | null
          id?: string
          package_id?: string | null
        }
        Update: {
          access_level?: string | null
          access_value?: string | null
          created_at?: string | null
          feature_id?: string | null
          id?: string
          package_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "package_features_feature_id_fkey"
            columns: ["feature_id"]
            isOneToOne: false
            referencedRelation: "feature_definitions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "package_features_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "packages"
            referencedColumns: ["id"]
          },
        ]
      }
      package_free_quotas: {
        Row: {
          created_at: string | null
          feature_type: string
          free_quota: number
          id: string
          package_id: string | null
          period: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          feature_type: string
          free_quota?: number
          id?: string
          package_id?: string | null
          period?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          feature_type?: string
          free_quota?: number
          id?: string
          package_id?: string | null
          period?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "package_free_quotas_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "packages"
            referencedColumns: ["id"]
          },
        ]
      }
      packages: {
        Row: {
          ai_quota: number | null
          created_at: string | null
          description: string | null
          display_order: number | null
          duration_days: number | null
          id: string
          is_active: boolean | null
          original_price: number | null
          package_key: string
          package_name: string
          price: number | null
          product_line: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          ai_quota?: number | null
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          duration_days?: number | null
          id?: string
          is_active?: boolean | null
          original_price?: number | null
          package_key: string
          package_name: string
          price?: number | null
          product_line: string
          updated_at?: string | null
        }
        Update: {
          ai_quota?: number | null
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          duration_days?: number | null
          id?: string
          is_active?: boolean | null
          original_price?: number | null
          package_key?: string
          package_name?: string
          price?: number | null
          product_line?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      page_tour_progress: {
        Row: {
          completed_at: string | null
          created_at: string | null
          id: string
          page_key: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string | null
          id?: string
          page_key: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string | null
          id?: string
          page_key?: string
          user_id?: string
        }
        Relationships: []
      }
      panic_sessions: {
        Row: {
          breathing_completed: boolean | null
          created_at: string | null
          cycles_completed: number | null
          duration_seconds: number | null
          ended_at: string | null
          id: string
          outcome: string | null
          reminders_viewed: number | null
          started_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          breathing_completed?: boolean | null
          created_at?: string | null
          cycles_completed?: number | null
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          outcome?: string | null
          reminders_viewed?: number | null
          started_at?: string
          user_id: string
        }
        Update: {
          breathing_completed?: boolean | null
          created_at?: string | null
          cycles_completed?: number | null
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          outcome?: string | null
          reminders_viewed?: number | null
          started_at?: string
          user_id?: string
        }
        Relationships: []
      }
      parent_ability_assessments: {
        Row: {
          ai_insight: Json | null
          answers: Json | null
          created_at: string
          follow_up_answers: Json | null
          id: string
          insight_max: number
          insight_score: number
          repair_max: number
          repair_score: number
          result_title: string
          result_type: string
          stability_max: number
          stability_score: number
          sub_dimension_scores: Json | null
          total_max: number
          total_score: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_insight?: Json | null
          answers?: Json | null
          created_at?: string
          follow_up_answers?: Json | null
          id?: string
          insight_max?: number
          insight_score?: number
          repair_max?: number
          repair_score?: number
          result_title: string
          result_type: string
          stability_max?: number
          stability_score?: number
          sub_dimension_scores?: Json | null
          total_max: number
          total_score: number
          user_id: string
        }
        Update: {
          ai_insight?: Json | null
          answers?: Json | null
          created_at?: string
          follow_up_answers?: Json | null
          id?: string
          insight_max?: number
          insight_score?: number
          repair_max?: number
          repair_score?: number
          result_title?: string
          result_type?: string
          stability_max?: number
          stability_score?: number
          sub_dimension_scores?: Json | null
          total_max?: number
          total_score?: number
          user_id?: string
        }
        Relationships: []
      }
      parent_coaching_sessions: {
        Row: {
          briefing_id: string | null
          briefing_requested: boolean | null
          camp_id: string | null
          child_type: string | null
          conversation_id: string | null
          created_at: string | null
          current_stage: number | null
          event_description: string | null
          feel_it: Json | null
          id: string
          key_insight: string | null
          messages: Json | null
          micro_action: string | null
          problem_type: string | null
          see_it: Json | null
          sense_it: Json | null
          session_summary: string | null
          stage_selections: Json | null
          status: string | null
          summary: string | null
          teen_context: Json | null
          transform_it: Json | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          briefing_id?: string | null
          briefing_requested?: boolean | null
          camp_id?: string | null
          child_type?: string | null
          conversation_id?: string | null
          created_at?: string | null
          current_stage?: number | null
          event_description?: string | null
          feel_it?: Json | null
          id?: string
          key_insight?: string | null
          messages?: Json | null
          micro_action?: string | null
          problem_type?: string | null
          see_it?: Json | null
          sense_it?: Json | null
          session_summary?: string | null
          stage_selections?: Json | null
          status?: string | null
          summary?: string | null
          teen_context?: Json | null
          transform_it?: Json | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          briefing_id?: string | null
          briefing_requested?: boolean | null
          camp_id?: string | null
          child_type?: string | null
          conversation_id?: string | null
          created_at?: string | null
          current_stage?: number | null
          event_description?: string | null
          feel_it?: Json | null
          id?: string
          key_insight?: string | null
          messages?: Json | null
          micro_action?: string | null
          problem_type?: string | null
          see_it?: Json | null
          sense_it?: Json | null
          session_summary?: string | null
          stage_selections?: Json | null
          status?: string | null
          summary?: string | null
          teen_context?: Json | null
          transform_it?: Json | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "parent_coaching_sessions_briefing_id_fkey"
            columns: ["briefing_id"]
            isOneToOne: false
            referencedRelation: "briefings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_coaching_sessions_camp_id_fkey"
            columns: ["camp_id"]
            isOneToOne: false
            referencedRelation: "training_camps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_coaching_sessions_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      parent_problem_profile: {
        Row: {
          created_at: string | null
          id: string
          intake_answers: Json | null
          intake_completed_at: string | null
          primary_problem_type: string
          secondary_problem_types: Json | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          intake_answers?: Json | null
          intake_completed_at?: string | null
          primary_problem_type: string
          secondary_problem_types?: Json | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          intake_answers?: Json | null
          intake_completed_at?: string | null
          primary_problem_type?: string
          secondary_problem_types?: Json | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "parent_problem_profile_primary_problem_type_fkey"
            columns: ["primary_problem_type"]
            isOneToOne: false
            referencedRelation: "parent_problem_types"
            referencedColumns: ["type_key"]
          },
        ]
      }
      parent_problem_types: {
        Row: {
          coaching_direction: Json | null
          created_at: string | null
          description: string | null
          display_order: number | null
          id: string
          intake_questions: Json | null
          is_active: boolean | null
          parent_common_emotions: Json | null
          parent_pain_points: Json | null
          stage_prompts: Json | null
          system_prompt_modifier: string | null
          teen_context_focus: Json | null
          type_color: string | null
          type_icon: string | null
          type_key: string
          type_name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          coaching_direction?: Json | null
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          id?: string
          intake_questions?: Json | null
          is_active?: boolean | null
          parent_common_emotions?: Json | null
          parent_pain_points?: Json | null
          stage_prompts?: Json | null
          system_prompt_modifier?: string | null
          teen_context_focus?: Json | null
          type_color?: string | null
          type_icon?: string | null
          type_key: string
          type_name: string
          updated_at?: string | null
        }
        Update: {
          coaching_direction?: Json | null
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          id?: string
          intake_questions?: Json | null
          is_active?: boolean | null
          parent_common_emotions?: Json | null
          parent_pain_points?: Json | null
          stage_prompts?: Json | null
          system_prompt_modifier?: string | null
          teen_context_focus?: Json | null
          type_color?: string | null
          type_icon?: string | null
          type_key?: string
          type_name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      parent_session_tags: {
        Row: {
          created_at: string | null
          id: string
          session_id: string
          tag_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          session_id: string
          tag_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          session_id?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "parent_session_tags_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "parent_coaching_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_session_tags_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "parent_tags"
            referencedColumns: ["id"]
          },
        ]
      }
      parent_tags: {
        Row: {
          color: string | null
          created_at: string | null
          id: string
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string | null
          id?: string
          name: string
          user_id: string
        }
        Update: {
          color?: string | null
          created_at?: string | null
          id?: string
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      parent_teen_bindings: {
        Row: {
          binding_code: string
          bound_at: string | null
          code_expires_at: string
          created_at: string | null
          id: string
          parent_user_id: string
          status: string | null
          teen_nickname: string | null
          teen_user_id: string | null
          unbound_at: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          binding_code: string
          bound_at?: string | null
          code_expires_at: string
          created_at?: string | null
          id?: string
          parent_user_id: string
          status?: string | null
          teen_nickname?: string | null
          teen_user_id?: string | null
          unbound_at?: string | null
          updated_at?: string | null
        }
        Update: {
          binding_code?: string
          bound_at?: string | null
          code_expires_at?: string
          created_at?: string | null
          id?: string
          parent_user_id?: string
          status?: string | null
          teen_nickname?: string | null
          teen_user_id?: string | null
          unbound_at?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      partner_admin_bindings: {
        Row: {
          created_at: string
          id: string
          partner_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          partner_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          partner_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_admin_bindings_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_admin_bindings_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_assessment_results: {
        Row: {
          ai_insight: string | null
          answers: NonNullable<Json>
          claim_code: string | null
          created_at: string
          dimension_scores: NonNullable<Json>
          id: string
          primary_pattern: string | null
          template_id: string
          total_score: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_insight?: string | null
          answers?: NonNullable<Json>
          claim_code?: string | null
          created_at?: string
          dimension_scores?: NonNullable<Json>
          id?: string
          primary_pattern?: string | null
          template_id: string
          total_score?: number
          user_id: string
        }
        Update: {
          ai_insight?: string | null
          answers?: NonNullable<Json>
          claim_code?: string | null
          created_at?: string
          dimension_scores?: NonNullable<Json>
          id?: string
          primary_pattern?: string | null
          template_id?: string
          total_score?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_assessment_results_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "partner_assessment_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_assessment_templates: {
        Row: {
          ai_insight_prompt: string | null
          assessment_key: string
          coach_options: Json | null
          coach_prompt: string | null
          coach_type: string | null
          created_at: string
          created_by_partner_id: string
          description: string | null
          dimensions: NonNullable<Json>
          emoji: string | null
          gradient: string | null
          id: string
          is_active: boolean
          max_score: number
          package_key: string | null
          page_route: string | null
          qr_image_url: string | null
          qr_title: string | null
          question_count: number
          questions: NonNullable<Json>
          recommended_camp_types: Json | null
          require_auth: boolean
          require_payment: boolean
          result_patterns: NonNullable<Json>
          result_renderer: string
          score_options: Json | null
          scoring_logic: string | null
          scoring_type: string
          source_type: string | null
          subtitle: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_insight_prompt?: string | null
          assessment_key: string
          coach_options?: Json | null
          coach_prompt?: string | null
          coach_type?: string | null
          created_at?: string
          created_by_partner_id: string
          description?: string | null
          dimensions?: NonNullable<Json>
          emoji?: string | null
          gradient?: string | null
          id?: string
          is_active?: boolean
          max_score?: number
          package_key?: string | null
          page_route?: string | null
          qr_image_url?: string | null
          qr_title?: string | null
          question_count?: number
          questions?: NonNullable<Json>
          recommended_camp_types?: Json | null
          require_auth?: boolean
          require_payment?: boolean
          result_patterns?: NonNullable<Json>
          result_renderer?: string
          score_options?: Json | null
          scoring_logic?: string | null
          scoring_type?: string
          source_type?: string | null
          subtitle?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          ai_insight_prompt?: string | null
          assessment_key?: string
          coach_options?: Json | null
          coach_prompt?: string | null
          coach_type?: string | null
          created_at?: string
          created_by_partner_id?: string
          description?: string | null
          dimensions?: NonNullable<Json>
          emoji?: string | null
          gradient?: string | null
          id?: string
          is_active?: boolean
          max_score?: number
          package_key?: string | null
          page_route?: string | null
          qr_image_url?: string | null
          qr_title?: string | null
          question_count?: number
          questions?: NonNullable<Json>
          recommended_camp_types?: Json | null
          require_auth?: boolean
          require_payment?: boolean
          result_patterns?: NonNullable<Json>
          result_renderer?: string
          score_options?: Json | null
          scoring_logic?: string | null
          scoring_type?: string
          source_type?: string | null
          subtitle?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_assessment_templates_created_by_partner_id_fkey"
            columns: ["created_by_partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_assessment_templates_created_by_partner_id_fkey"
            columns: ["created_by_partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_benefits: {
        Row: {
          benefit_description: string | null
          benefit_icon: string | null
          benefit_name: string
          benefit_value: number | null
          created_at: string | null
          display_order: number | null
          id: string
          is_active: boolean | null
        }
        ComputedFields: never
        Insert: {
          benefit_description?: string | null
          benefit_icon?: string | null
          benefit_name: string
          benefit_value?: number | null
          created_at?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
        }
        Update: {
          benefit_description?: string | null
          benefit_icon?: string | null
          benefit_name?: string
          benefit_value?: number | null
          created_at?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
        }
        Relationships: []
      }
      partner_commissions: {
        Row: {
          commission_amount: number
          commission_level: number
          commission_rate: number
          confirm_at: string | null
          confirmed_at: string | null
          created_at: string
          id: string
          order_amount: number
          order_id: string
          order_type: string
          partner_id: string
          product_line: string | null
          source_user_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          commission_amount: number
          commission_level: number
          commission_rate: number
          confirm_at?: string | null
          confirmed_at?: string | null
          created_at?: string
          id?: string
          order_amount: number
          order_id: string
          order_type: string
          partner_id: string
          product_line?: string | null
          source_user_id: string
          status?: string
        }
        Update: {
          commission_amount?: number
          commission_level?: number
          commission_rate?: number
          confirm_at?: string | null
          confirmed_at?: string | null
          created_at?: string
          id?: string
          order_amount?: number
          order_id?: string
          order_type?: string
          partner_id?: string
          product_line?: string | null
          source_user_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_commissions_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_commissions_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_experience_items: {
        Row: {
          category: string
          color_theme: string | null
          created_at: string
          description: string | null
          display_order: number | null
          features: string[] | null
          icon: string | null
          id: string
          is_active: boolean | null
          item_key: string
          name: string
          package_key: string
          value: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          color_theme?: string | null
          created_at?: string
          description?: string | null
          display_order?: number | null
          features?: string[] | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          item_key: string
          name: string
          package_key: string
          value?: string | null
        }
        Update: {
          category?: string
          color_theme?: string | null
          created_at?: string
          description?: string | null
          display_order?: number | null
          features?: string[] | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          item_key?: string
          name?: string
          package_key?: string
          value?: string | null
        }
        Relationships: []
      }
      partner_followup_reminders: {
        Row: {
          created_at: string | null
          id: string
          inactive_days: number
          is_read: boolean | null
          partner_id: string
          reminder_type: string | null
          student_name: string | null
          student_user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          inactive_days: number
          is_read?: boolean | null
          partner_id: string
          reminder_type?: string | null
          student_name?: string | null
          student_user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          inactive_days?: number
          is_read?: boolean | null
          partner_id?: string
          reminder_type?: string | null
          student_name?: string | null
          student_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_followup_reminders_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_followup_reminders_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_followup_settings: {
        Row: {
          created_at: string | null
          id: string
          inactive_days_threshold: number | null
          is_enabled: boolean | null
          partner_id: string
          product_rules: Json | null
          reminder_channels: string[] | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          inactive_days_threshold?: number | null
          is_enabled?: boolean | null
          partner_id: string
          product_rules?: Json | null
          reminder_channels?: string[] | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          inactive_days_threshold?: number | null
          is_enabled?: boolean | null
          partner_id?: string
          product_rules?: Json | null
          reminder_channels?: string[] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_followup_settings_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: true
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_followup_settings_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: true
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_invitations: {
        Row: {
          claimed_at: string | null
          claimed_by: string | null
          claimed_source: string | null
          created_at: string
          created_by: string | null
          expires_at: string | null
          id: string
          invite_code: string
          invitee_name: string | null
          invitee_phone: string | null
          invitee_phone_country_code: string | null
          notes: string | null
          order_amount: number
          partner_type: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string | null
          claimed_by?: string | null
          claimed_source?: string | null
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          invite_code: string
          invitee_name?: string | null
          invitee_phone?: string | null
          invitee_phone_country_code?: string | null
          notes?: string | null
          order_amount?: number
          partner_type?: string
          status?: string
          updated_at?: string
        }
        Update: {
          claimed_at?: string | null
          claimed_by?: string | null
          claimed_source?: string | null
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          invite_code?: string
          invitee_name?: string | null
          invitee_phone?: string | null
          invitee_phone_country_code?: string | null
          notes?: string | null
          order_amount?: number
          partner_type?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      partner_landing_pages: {
        Row: {
          ai_conversation: Json | null
          channel: string | null
          content_a: Json | null
          content_b: Json | null
          created_at: string
          design: Json | null
          id: string
          landing_url: string | null
          level: string
          matched_product: string | null
          pain_points: string[] | null
          partner_id: string
          published_at: string | null
          selected_version: string | null
          status: string
          target_audience: string | null
          topics: string[] | null
          updated_at: string
          volume: string | null
        }
        ComputedFields: never
        Insert: {
          ai_conversation?: Json | null
          channel?: string | null
          content_a?: Json | null
          content_b?: Json | null
          created_at?: string
          design?: Json | null
          id?: string
          landing_url?: string | null
          level: string
          matched_product?: string | null
          pain_points?: string[] | null
          partner_id: string
          published_at?: string | null
          selected_version?: string | null
          status?: string
          target_audience?: string | null
          topics?: string[] | null
          updated_at?: string
          volume?: string | null
        }
        Update: {
          ai_conversation?: Json | null
          channel?: string | null
          content_a?: Json | null
          content_b?: Json | null
          created_at?: string
          design?: Json | null
          id?: string
          landing_url?: string | null
          level?: string
          matched_product?: string | null
          pain_points?: string[] | null
          partner_id?: string
          published_at?: string | null
          selected_version?: string | null
          status?: string
          target_audience?: string | null
          topics?: string[] | null
          updated_at?: string
          volume?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_landing_pages_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_landing_pages_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_level_rules: {
        Row: {
          benefits: Json | null
          commission_rate_l1: number
          commission_rate_l2: number
          created_at: string | null
          description: string | null
          display_order: number | null
          gradient: string | null
          icon: string | null
          id: string
          is_active: boolean | null
          level_name: string
          min_prepurchase: number
          partner_type: string
          price: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          benefits?: Json | null
          commission_rate_l1: number
          commission_rate_l2?: number
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          gradient?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          level_name: string
          min_prepurchase: number
          partner_type: string
          price?: number | null
          updated_at?: string | null
        }
        Update: {
          benefits?: Json | null
          commission_rate_l1?: number
          commission_rate_l2?: number
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          gradient?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          level_name?: string
          min_prepurchase?: number
          partner_type?: string
          price?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      partner_marketing_copies: {
        Row: {
          content: string
          copy_type: string
          created_at: string | null
          created_by: string | null
          id: string
          is_favorite: boolean | null
          metadata: Json | null
          partner_id: string
          title: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          copy_type: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_favorite?: boolean | null
          metadata?: Json | null
          partner_id: string
          title?: string | null
        }
        Update: {
          content?: string
          copy_type?: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_favorite?: boolean | null
          metadata?: Json | null
          partner_id?: string
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_marketing_copies_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_marketing_copies_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_posters: {
        Row: {
          call_to_action: string
          created_at: string
          entry_type: string
          headline: string
          id: string
          partner_id: string
          scan_count: number
          selling_points: string[]
          subtitle: string
          template_key: string
          updated_at: string
          urgency_text: string | null
        }
        ComputedFields: never
        Insert: {
          call_to_action: string
          created_at?: string
          entry_type?: string
          headline: string
          id?: string
          partner_id: string
          scan_count?: number
          selling_points: string[]
          subtitle: string
          template_key: string
          updated_at?: string
          urgency_text?: string | null
        }
        Update: {
          call_to_action?: string
          created_at?: string
          entry_type?: string
          headline?: string
          id?: string
          partner_id?: string
          scan_count?: number
          selling_points?: string[]
          subtitle?: string
          template_key?: string
          updated_at?: string
          urgency_text?: string | null
        }
        Relationships: []
      }
      partner_product_commissions: {
        Row: {
          commission_rate_l1: number
          commission_rate_l2: number
          created_at: string | null
          id: string
          is_enabled: boolean
          package_key: string
          partner_level_rule_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          commission_rate_l1?: number
          commission_rate_l2?: number
          created_at?: string | null
          id?: string
          is_enabled?: boolean
          package_key: string
          partner_level_rule_id: string
          updated_at?: string | null
        }
        Update: {
          commission_rate_l1?: number
          commission_rate_l2?: number
          created_at?: string | null
          id?: string
          is_enabled?: boolean
          package_key?: string
          partner_level_rule_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_product_commissions_partner_level_rule_id_fkey"
            columns: ["partner_level_rule_id"]
            isOneToOne: false
            referencedRelation: "partner_level_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_products: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          landing_page_url: string | null
          partner_id: string
          price: number
          product_key: string
          product_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          landing_page_url?: string | null
          partner_id: string
          price?: number
          product_key: string
          product_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          landing_page_url?: string | null
          partner_id?: string
          price?: number
          product_key?: string
          product_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_products_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_products_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_promotions: {
        Row: {
          created_at: string | null
          current_participants: number | null
          description: string | null
          ends_at: string
          id: string
          max_participants: number | null
          original_price: number | null
          partner_id: string
          promo_code: string | null
          promo_price: number
          promotion_type: string
          starts_at: string
          status: string | null
          target_product_id: string | null
          target_product_type: string | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          current_participants?: number | null
          description?: string | null
          ends_at: string
          id?: string
          max_participants?: number | null
          original_price?: number | null
          partner_id: string
          promo_code?: string | null
          promo_price: number
          promotion_type?: string
          starts_at: string
          status?: string | null
          target_product_id?: string | null
          target_product_type?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          current_participants?: number | null
          description?: string | null
          ends_at?: string
          id?: string
          max_participants?: number | null
          original_price?: number | null
          partner_id?: string
          promo_code?: string | null
          promo_price?: number
          promotion_type?: string
          starts_at?: string
          status?: string | null
          target_product_id?: string | null
          target_product_type?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_promotions_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_promotions_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_referrals: {
        Row: {
          conversion_status: string | null
          converted_at: string | null
          created_at: string
          has_joined_group: boolean | null
          id: string
          joined_camp_at: string | null
          joined_camp_id: string | null
          joined_group_at: string | null
          level: number
          parent_referral_id: string | null
          partner_id: string
          referred_user_id: string
        }
        ComputedFields: never
        Insert: {
          conversion_status?: string | null
          converted_at?: string | null
          created_at?: string
          has_joined_group?: boolean | null
          id?: string
          joined_camp_at?: string | null
          joined_camp_id?: string | null
          joined_group_at?: string | null
          level?: number
          parent_referral_id?: string | null
          partner_id: string
          referred_user_id: string
        }
        Update: {
          conversion_status?: string | null
          converted_at?: string | null
          created_at?: string
          has_joined_group?: boolean | null
          id?: string
          joined_camp_at?: string | null
          joined_camp_id?: string | null
          joined_group_at?: string | null
          level?: number
          parent_referral_id?: string | null
          partner_id?: string
          referred_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_referrals_joined_camp_id_fkey"
            columns: ["joined_camp_id"]
            isOneToOne: false
            referencedRelation: "training_camps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_referrals_parent_referral_id_fkey"
            columns: ["parent_referral_id"]
            isOneToOne: false
            referencedRelation: "partner_referrals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_referrals_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_referrals_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_shared_metrics: {
        Row: {
          created_at: string | null
          id: string
          metric_date: string
          metric_type: string
          metric_value: number
          notes: string | null
          partner_id: string
          recorded_by: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          metric_date: string
          metric_type: string
          metric_value?: number
          notes?: string | null
          partner_id: string
          recorded_by?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          metric_date?: string
          metric_type?: string
          metric_value?: number
          notes?: string | null
          partner_id?: string
          recorded_by?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_shared_metrics_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_shared_metrics_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_student_followups: {
        Row: {
          created_at: string | null
          created_by: string | null
          follow_up_type: string | null
          id: string
          note: string
          partner_id: string
          referred_user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          follow_up_type?: string | null
          id?: string
          note: string
          partner_id: string
          referred_user_id: string
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          follow_up_type?: string | null
          id?: string
          note?: string
          partner_id?: string
          referred_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_student_followups_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_student_followups_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_student_tags: {
        Row: {
          created_at: string | null
          id: string
          partner_id: string
          referred_user_id: string
          tag: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          partner_id: string
          referred_user_id: string
          tag: string
        }
        Update: {
          created_at?: string | null
          id?: string
          partner_id?: string
          referred_user_id?: string
          tag?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_student_tags_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_student_tags_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_training_resources: {
        Row: {
          category: string
          content: string | null
          content_type: string | null
          created_at: string | null
          display_order: number | null
          id: string
          is_published: boolean | null
          tags: string[] | null
          title: string
          updated_at: string | null
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          content?: string | null
          content_type?: string | null
          created_at?: string | null
          display_order?: number | null
          id?: string
          is_published?: boolean | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
          view_count?: number | null
        }
        Update: {
          category?: string
          content?: string | null
          content_type?: string | null
          created_at?: string | null
          display_order?: number | null
          id?: string
          is_published?: boolean | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          view_count?: number | null
        }
        Relationships: []
      }
      partner_withdrawals: {
        Row: {
          admin_note: string | null
          amount: number
          created_at: string
          id: string
          partner_id: string
          payment_info: NonNullable<Json>
          payment_method: string
          processed_at: string | null
          processed_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          amount: number
          created_at?: string
          id?: string
          partner_id: string
          payment_info: NonNullable<Json>
          payment_method: string
          processed_at?: string | null
          processed_by?: string | null
          status?: string
        }
        Update: {
          admin_note?: string | null
          amount?: number
          created_at?: string
          id?: string
          partner_id?: string
          payment_info?: NonNullable<Json>
          payment_method?: string
          processed_at?: string | null
          processed_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_withdrawals_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_withdrawals_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      partners: {
        Row: {
          available_balance: number
          commission_rate_l1: number
          commission_rate_l2: number
          company_name: string | null
          contact_person: string | null
          contact_phone: string | null
          cooperation_note: string | null
          created_at: string
          custom_commission_rate_l1: number | null
          custom_commission_rate_l2: number | null
          custom_product_packages: Json | null
          default_entry_price: number | null
          default_entry_type: string | null
          default_product_type: string | null
          default_quota_amount: number | null
          display_order: number | null
          id: string
          partner_code: string
          partner_expires_at: string | null
          partner_level: string | null
          partner_type: string | null
          pending_balance: number
          prepurchase_count: number | null
          prepurchase_expires_at: string | null
          selected_experience_packages: string[] | null
          settlement_cycle: string | null
          source: string
          source_admin_id: string | null
          source_note: string | null
          source_order_id: string | null
          status: string
          total_earnings: number
          total_l2_referrals: number
          total_referrals: number
          traffic_source: string | null
          updated_at: string
          user_id: string | null
          wecom_group_name: string | null
          wecom_group_qrcode_url: string | null
          withdrawn_amount: number
        }
        ComputedFields: never
        Insert: {
          available_balance?: number
          commission_rate_l1?: number
          commission_rate_l2?: number
          company_name?: string | null
          contact_person?: string | null
          contact_phone?: string | null
          cooperation_note?: string | null
          created_at?: string
          custom_commission_rate_l1?: number | null
          custom_commission_rate_l2?: number | null
          custom_product_packages?: Json | null
          default_entry_price?: number | null
          default_entry_type?: string | null
          default_product_type?: string | null
          default_quota_amount?: number | null
          display_order?: number | null
          id?: string
          partner_code: string
          partner_expires_at?: string | null
          partner_level?: string | null
          partner_type?: string | null
          pending_balance?: number
          prepurchase_count?: number | null
          prepurchase_expires_at?: string | null
          selected_experience_packages?: string[] | null
          settlement_cycle?: string | null
          source?: string
          source_admin_id?: string | null
          source_note?: string | null
          source_order_id?: string | null
          status?: string
          total_earnings?: number
          total_l2_referrals?: number
          total_referrals?: number
          traffic_source?: string | null
          updated_at?: string
          user_id?: string | null
          wecom_group_name?: string | null
          wecom_group_qrcode_url?: string | null
          withdrawn_amount?: number
        }
        Update: {
          available_balance?: number
          commission_rate_l1?: number
          commission_rate_l2?: number
          company_name?: string | null
          contact_person?: string | null
          contact_phone?: string | null
          cooperation_note?: string | null
          created_at?: string
          custom_commission_rate_l1?: number | null
          custom_commission_rate_l2?: number | null
          custom_product_packages?: Json | null
          default_entry_price?: number | null
          default_entry_type?: string | null
          default_product_type?: string | null
          default_quota_amount?: number | null
          display_order?: number | null
          id?: string
          partner_code?: string
          partner_expires_at?: string | null
          partner_level?: string | null
          partner_type?: string | null
          pending_balance?: number
          prepurchase_count?: number | null
          prepurchase_expires_at?: string | null
          selected_experience_packages?: string[] | null
          settlement_cycle?: string | null
          source?: string
          source_admin_id?: string | null
          source_note?: string | null
          source_order_id?: string | null
          status?: string
          total_earnings?: number
          total_l2_referrals?: number
          total_referrals?: number
          traffic_source?: string | null
          updated_at?: string
          user_id?: string | null
          wecom_group_name?: string | null
          wecom_group_qrcode_url?: string | null
          withdrawn_amount?: number
        }
        Relationships: []
      }
      payment_flow_events: {
        Row: {
          created_at: string
          error_message: string | null
          event_type: string
          flow_id: string
          id: string
          metadata: Json | null
          page_url: string | null
          referrer_url: string | null
          target_url: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          event_type: string
          flow_id: string
          id?: string
          metadata?: Json | null
          page_url?: string | null
          referrer_url?: string | null
          target_url?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          error_message?: string | null
          event_type?: string
          flow_id?: string
          id?: string
          metadata?: Json | null
          page_url?: string | null
          referrer_url?: string | null
          target_url?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      pdf_generation_logs: {
        Row: {
          admin_id: string
          created_at: string
          error_message: string | null
          filename: string
          handbook_type: string
          id: string
          record_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          admin_id: string
          created_at?: string
          error_message?: string | null
          filename: string
          handbook_type: string
          id?: string
          record_id: string
          status?: string
        }
        Update: {
          admin_id?: string
          created_at?: string
          error_message?: string | null
          filename?: string
          handbook_type?: string
          id?: string
          record_id?: string
          status?: string
        }
        Relationships: []
      }
      post_comments: {
        Row: {
          content: string
          created_at: string | null
          id: string
          is_anonymous: boolean | null
          likes_count: number | null
          parent_id: string | null
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          is_anonymous?: boolean | null
          likes_count?: number | null
          parent_id?: string | null
          post_id: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          is_anonymous?: boolean | null
          likes_count?: number | null
          parent_id?: string | null
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "post_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "post_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "community_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_likes: {
        Row: {
          created_at: string | null
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_likes_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "community_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_reports: {
        Row: {
          created_at: string
          description: string | null
          id: string
          post_id: string
          reason: string
          reporter_id: string
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          post_id: string
          reason: string
          reporter_id: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          post_id?: string
          reason?: string
          reporter_id?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_reports_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "community_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      poster_scan_logs: {
        Row: {
          id: string
          ip_hash: string | null
          partner_id: string
          poster_id: string
          referrer: string | null
          scanned_at: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          ip_hash?: string | null
          partner_id: string
          poster_id: string
          referrer?: string | null
          scanned_at?: string
          user_agent?: string | null
        }
        Update: {
          id?: string
          ip_hash?: string | null
          partner_id?: string
          poster_id?: string
          referrer?: string | null
          scanned_at?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          ai_call_enabled: boolean | null
          ai_call_preferences: Json | null
          auth_provider: string | null
          avatar_url: string | null
          bio: string | null
          camp_checkin_requirement: string | null
          camp_evening_reminder_time: string | null
          camp_late_warning_enabled: boolean | null
          camp_makeup_allowed: boolean | null
          camp_makeup_days_limit: number | null
          camp_morning_reminder_time: string | null
          carousel_auto_play: boolean | null
          carousel_interval: number | null
          carousel_modules: Json | null
          cloned_voice_id: string | null
          companion_type: string | null
          conversation_style: string | null
          created_at: string
          deleted_at: string | null
          disabled_at: string | null
          disabled_reason: string | null
          display_name: string | null
          gratitude_reminder_slots: Json | null
          has_seen_onboarding: boolean | null
          id: string
          intensity_reminder_enabled: boolean | null
          intensity_reminder_time: string | null
          is_disabled: boolean | null
          last_intensity_reminder_shown: string | null
          last_reminder_shown: string | null
          last_seen_at: string | null
          mood_status: string | null
          must_change_password: boolean | null
          notification_frequency: string | null
          phone: string | null
          phone_bind_prompted: boolean | null
          phone_country_code: string | null
          preferred_coach: string | null
          preferred_encouragement_style: string | null
          profile_completed: boolean | null
          profile_completed_at: string | null
          reminder_auto_dismiss_seconds: number | null
          reminder_enabled: boolean | null
          reminder_time: string | null
          smart_notification_enabled: boolean | null
          timezone: string | null
          todo_reminder_slots: Json | null
          updated_at: string
          voice_clone_status: string | null
          voice_gender: string | null
          voice_rate: number | null
          wechat_appid: string | null
          wechat_bind_prompted: boolean | null
          wechat_bind_prompted_at: string | null
          wechat_enabled: boolean | null
          wechat_proxy_enabled: boolean | null
          wechat_proxy_url: string | null
          wechat_template_ids: Json | null
          wecom_agent_id: string | null
          wecom_bot_enabled: boolean | null
          wecom_corp_id: string | null
          wecom_enabled: boolean | null
          wecom_mention_all: boolean | null
        }
        ComputedFields: never
        Insert: {
          ai_call_enabled?: boolean | null
          ai_call_preferences?: Json | null
          auth_provider?: string | null
          avatar_url?: string | null
          bio?: string | null
          camp_checkin_requirement?: string | null
          camp_evening_reminder_time?: string | null
          camp_late_warning_enabled?: boolean | null
          camp_makeup_allowed?: boolean | null
          camp_makeup_days_limit?: number | null
          camp_morning_reminder_time?: string | null
          carousel_auto_play?: boolean | null
          carousel_interval?: number | null
          carousel_modules?: Json | null
          cloned_voice_id?: string | null
          companion_type?: string | null
          conversation_style?: string | null
          created_at?: string
          deleted_at?: string | null
          disabled_at?: string | null
          disabled_reason?: string | null
          display_name?: string | null
          gratitude_reminder_slots?: Json | null
          has_seen_onboarding?: boolean | null
          id: string
          intensity_reminder_enabled?: boolean | null
          intensity_reminder_time?: string | null
          is_disabled?: boolean | null
          last_intensity_reminder_shown?: string | null
          last_reminder_shown?: string | null
          last_seen_at?: string | null
          mood_status?: string | null
          must_change_password?: boolean | null
          notification_frequency?: string | null
          phone?: string | null
          phone_bind_prompted?: boolean | null
          phone_country_code?: string | null
          preferred_coach?: string | null
          preferred_encouragement_style?: string | null
          profile_completed?: boolean | null
          profile_completed_at?: string | null
          reminder_auto_dismiss_seconds?: number | null
          reminder_enabled?: boolean | null
          reminder_time?: string | null
          smart_notification_enabled?: boolean | null
          timezone?: string | null
          todo_reminder_slots?: Json | null
          updated_at?: string
          voice_clone_status?: string | null
          voice_gender?: string | null
          voice_rate?: number | null
          wechat_appid?: string | null
          wechat_bind_prompted?: boolean | null
          wechat_bind_prompted_at?: string | null
          wechat_enabled?: boolean | null
          wechat_proxy_enabled?: boolean | null
          wechat_proxy_url?: string | null
          wechat_template_ids?: Json | null
          wecom_agent_id?: string | null
          wecom_bot_enabled?: boolean | null
          wecom_corp_id?: string | null
          wecom_enabled?: boolean | null
          wecom_mention_all?: boolean | null
        }
        Update: {
          ai_call_enabled?: boolean | null
          ai_call_preferences?: Json | null
          auth_provider?: string | null
          avatar_url?: string | null
          bio?: string | null
          camp_checkin_requirement?: string | null
          camp_evening_reminder_time?: string | null
          camp_late_warning_enabled?: boolean | null
          camp_makeup_allowed?: boolean | null
          camp_makeup_days_limit?: number | null
          camp_morning_reminder_time?: string | null
          carousel_auto_play?: boolean | null
          carousel_interval?: number | null
          carousel_modules?: Json | null
          cloned_voice_id?: string | null
          companion_type?: string | null
          conversation_style?: string | null
          created_at?: string
          deleted_at?: string | null
          disabled_at?: string | null
          disabled_reason?: string | null
          display_name?: string | null
          gratitude_reminder_slots?: Json | null
          has_seen_onboarding?: boolean | null
          id?: string
          intensity_reminder_enabled?: boolean | null
          intensity_reminder_time?: string | null
          is_disabled?: boolean | null
          last_intensity_reminder_shown?: string | null
          last_reminder_shown?: string | null
          last_seen_at?: string | null
          mood_status?: string | null
          must_change_password?: boolean | null
          notification_frequency?: string | null
          phone?: string | null
          phone_bind_prompted?: boolean | null
          phone_country_code?: string | null
          preferred_coach?: string | null
          preferred_encouragement_style?: string | null
          profile_completed?: boolean | null
          profile_completed_at?: string | null
          reminder_auto_dismiss_seconds?: number | null
          reminder_enabled?: boolean | null
          reminder_time?: string | null
          smart_notification_enabled?: boolean | null
          timezone?: string | null
          todo_reminder_slots?: Json | null
          updated_at?: string
          voice_clone_status?: string | null
          voice_gender?: string | null
          voice_rate?: number | null
          wechat_appid?: string | null
          wechat_bind_prompted?: boolean | null
          wechat_bind_prompted_at?: string | null
          wechat_enabled?: boolean | null
          wechat_proxy_enabled?: boolean | null
          wechat_proxy_url?: string | null
          wechat_template_ids?: Json | null
          wecom_agent_id?: string | null
          wecom_bot_enabled?: boolean | null
          wecom_corp_id?: string | null
          wecom_enabled?: boolean | null
          wecom_mention_all?: boolean | null
        }
        Relationships: []
      }
      promo_pages: {
        Row: {
          bundle_price: number
          created_at: string | null
          id: string
          is_active: boolean | null
          original_price: number
          products: Json | null
          selling_points: Json | null
          slug: string
          subtitle: string | null
          target_audience: string | null
          testimonials: Json | null
          theme: Json | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          bundle_price?: number
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          original_price?: number
          products?: Json | null
          selling_points?: Json | null
          slug: string
          subtitle?: string | null
          target_audience?: string | null
          testimonials?: Json | null
          theme?: Json | null
          title: string
          updated_at?: string | null
        }
        Update: {
          bundle_price?: number
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          original_price?: number
          products?: Json | null
          selling_points?: Json | null
          slug?: string
          subtitle?: string | null
          target_audience?: string | null
          testimonials?: Json | null
          theme?: Json | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      prompt_change_logs: {
        Row: {
          change_note: string | null
          change_type: string
          changed_at: string | null
          changed_by: string | null
          coach_template_id: string
          id: string
          new_stage_prompts: Json | null
          new_system_prompt: string | null
          old_stage_prompts: Json | null
          old_system_prompt: string | null
        }
        ComputedFields: never
        Insert: {
          change_note?: string | null
          change_type: string
          changed_at?: string | null
          changed_by?: string | null
          coach_template_id: string
          id?: string
          new_stage_prompts?: Json | null
          new_system_prompt?: string | null
          old_stage_prompts?: Json | null
          old_system_prompt?: string | null
        }
        Update: {
          change_note?: string | null
          change_type?: string
          changed_at?: string | null
          changed_by?: string | null
          coach_template_id?: string
          id?: string
          new_stage_prompts?: Json | null
          new_system_prompt?: string | null
          old_stage_prompts?: Json | null
          old_system_prompt?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "prompt_change_logs_coach_template_id_fkey"
            columns: ["coach_template_id"]
            isOneToOne: false
            referencedRelation: "coach_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      quota_transactions: {
        Row: {
          amount: number
          balance_after: number | null
          created_at: string | null
          description: string | null
          id: string
          reference_id: string | null
          source: string | null
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          balance_after?: number | null
          created_at?: string | null
          description?: string | null
          id?: string
          reference_id?: string | null
          source?: string | null
          type: string
          user_id: string
        }
        Update: {
          amount?: number
          balance_after?: number | null
          created_at?: string | null
          description?: string | null
          id?: string
          reference_id?: string | null
          source?: string | null
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      review_quick_tags: {
        Row: {
          display_order: number | null
          id: string
          is_active: boolean | null
          tag_name: string
          tag_type: string | null
        }
        ComputedFields: never
        Insert: {
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          tag_name: string
          tag_type?: string | null
        }
        Update: {
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          tag_name?: string
          tag_type?: string | null
        }
        Relationships: []
      }
      scenario_strategy_analytics: {
        Row: {
          briefing_generated: boolean | null
          completed_naturally: boolean | null
          conversation_duration_seconds: number | null
          conversation_id: string | null
          created_at: string
          ended_at: string | null
          id: string
          message_count: number | null
          scenario_id: string
          scenario_title: string
          started_at: string
          strategy_mode: string | null
          updated_at: string
          user_id: string
          user_satisfaction: number | null
        }
        ComputedFields: never
        Insert: {
          briefing_generated?: boolean | null
          completed_naturally?: boolean | null
          conversation_duration_seconds?: number | null
          conversation_id?: string | null
          created_at?: string
          ended_at?: string | null
          id?: string
          message_count?: number | null
          scenario_id: string
          scenario_title: string
          started_at?: string
          strategy_mode?: string | null
          updated_at?: string
          user_id: string
          user_satisfaction?: number | null
        }
        Update: {
          briefing_generated?: boolean | null
          completed_naturally?: boolean | null
          conversation_duration_seconds?: number | null
          conversation_id?: string | null
          created_at?: string
          ended_at?: string | null
          id?: string
          message_count?: number | null
          scenario_id?: string
          scenario_title?: string
          started_at?: string
          strategy_mode?: string | null
          updated_at?: string
          user_id?: string
          user_satisfaction?: number | null
        }
        Relationships: []
      }
      scl90_assessments: {
        Row: {
          ai_analysis: Json | null
          answers: NonNullable<Json>
          anxiety_score: number
          camp_conversion_clicked_at: string | null
          camp_conversion_joined_at: string | null
          created_at: string | null
          depression_score: number
          gsi: number
          hostility_score: number
          id: string
          interpersonal_score: number
          is_paid: boolean | null
          obsessive_score: number
          order_id: string | null
          other_score: number
          paid_at: string | null
          paranoid_score: number
          phobic_score: number
          positive_count: number
          positive_score_avg: number
          previous_assessment_id: string | null
          primary_symptom: string | null
          psychoticism_score: number
          secondary_symptom: string | null
          severity_level: string
          somatization_score: number
          total_score: number
          updated_at: string | null
          user_id: string
          version: number | null
        }
        ComputedFields: never
        Insert: {
          ai_analysis?: Json | null
          answers: NonNullable<Json>
          anxiety_score: number
          camp_conversion_clicked_at?: string | null
          camp_conversion_joined_at?: string | null
          created_at?: string | null
          depression_score: number
          gsi: number
          hostility_score: number
          id?: string
          interpersonal_score: number
          is_paid?: boolean | null
          obsessive_score: number
          order_id?: string | null
          other_score: number
          paid_at?: string | null
          paranoid_score: number
          phobic_score: number
          positive_count: number
          positive_score_avg: number
          previous_assessment_id?: string | null
          primary_symptom?: string | null
          psychoticism_score: number
          secondary_symptom?: string | null
          severity_level: string
          somatization_score: number
          total_score: number
          updated_at?: string | null
          user_id: string
          version?: number | null
        }
        Update: {
          ai_analysis?: Json | null
          answers?: NonNullable<Json>
          anxiety_score?: number
          camp_conversion_clicked_at?: string | null
          camp_conversion_joined_at?: string | null
          created_at?: string | null
          depression_score?: number
          gsi?: number
          hostility_score?: number
          id?: string
          interpersonal_score?: number
          is_paid?: boolean | null
          obsessive_score?: number
          order_id?: string | null
          other_score?: number
          paid_at?: string | null
          paranoid_score?: number
          phobic_score?: number
          positive_count?: number
          positive_score_avg?: number
          previous_assessment_id?: string | null
          primary_symptom?: string | null
          psychoticism_score?: number
          secondary_symptom?: string | null
          severity_level?: string
          somatization_score?: number
          total_score?: number
          updated_at?: string | null
          user_id?: string
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "scl90_assessments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scl90_assessments_previous_assessment_id_fkey"
            columns: ["previous_assessment_id"]
            isOneToOne: false
            referencedRelation: "scl90_assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      sleep_logs: {
        Row: {
          created_at: string | null
          id: string
          logged_at: string | null
          notes: string | null
          quality_score: number | null
          sleep_time: string
          user_id: string
          wake_time: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          logged_at?: string | null
          notes?: string | null
          quality_score?: number | null
          sleep_time: string
          user_id: string
          wake_time: string
        }
        Update: {
          created_at?: string | null
          id?: string
          logged_at?: string | null
          notes?: string | null
          quality_score?: number | null
          sleep_time?: string
          user_id?: string
          wake_time?: string
        }
        Relationships: []
      }
      smart_notifications: {
        Row: {
          action_data: Json | null
          action_text: string | null
          action_type: string | null
          coach_type: string | null
          context: Json | null
          created_at: string
          dismissed_at: string | null
          icon: string | null
          id: string
          is_dismissed: boolean
          is_read: boolean
          message: string
          notification_type: string
          priority: number
          read_at: string | null
          scenario: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_data?: Json | null
          action_text?: string | null
          action_type?: string | null
          coach_type?: string | null
          context?: Json | null
          created_at?: string
          dismissed_at?: string | null
          icon?: string | null
          id?: string
          is_dismissed?: boolean
          is_read?: boolean
          message: string
          notification_type: string
          priority?: number
          read_at?: string | null
          scenario: string
          title: string
          user_id: string
        }
        Update: {
          action_data?: Json | null
          action_text?: string | null
          action_type?: string | null
          coach_type?: string | null
          context?: Json | null
          created_at?: string
          dismissed_at?: string | null
          icon?: string | null
          id?: string
          is_dismissed?: boolean
          is_read?: boolean
          message?: string
          notification_type?: string
          priority?: number
          read_at?: string | null
          scenario?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      sms_verification_codes: {
        Row: {
          code: string
          created_at: string | null
          expires_at: string
          id: string
          phone_number: string
          purpose: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string | null
          expires_at: string
          id?: string
          phone_number: string
          purpose?: string
          verified_at?: string | null
        }
        Update: {
          code?: string
          created_at?: string | null
          expires_at?: string
          id?: string
          phone_number?: string
          purpose?: string
          verified_at?: string | null
        }
        Relationships: []
      }
      store_orders: {
        Row: {
          buyer_address: string | null
          buyer_id: string
          buyer_name: string | null
          buyer_phone: string | null
          completed_at: string | null
          created_at: string
          id: string
          id_card_name: string | null
          id_card_number: string | null
          order_no: string
          paid_at: string | null
          partner_id: string | null
          payment_order_id: string | null
          price: number
          product_id: string | null
          product_name: string
          quantity: number
          shipped_at: string | null
          status: string
          tracking_number: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          buyer_address?: string | null
          buyer_id: string
          buyer_name?: string | null
          buyer_phone?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          id_card_name?: string | null
          id_card_number?: string | null
          order_no: string
          paid_at?: string | null
          partner_id?: string | null
          payment_order_id?: string | null
          price: number
          product_id?: string | null
          product_name: string
          quantity?: number
          shipped_at?: string | null
          status?: string
          tracking_number?: string | null
          updated_at?: string
        }
        Update: {
          buyer_address?: string | null
          buyer_id?: string
          buyer_name?: string | null
          buyer_phone?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          id_card_name?: string | null
          id_card_number?: string | null
          order_no?: string
          paid_at?: string | null
          partner_id?: string | null
          payment_order_id?: string | null
          price?: number
          product_id?: string | null
          product_name?: string
          quantity?: number
          shipped_at?: string | null
          status?: string
          tracking_number?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "store_orders_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "store_orders_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "store_orders_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "health_store_products"
            referencedColumns: ["id"]
          },
        ]
      }
      stress_meditations: {
        Row: {
          audio_url: string | null
          camp_type: string
          created_at: string
          day_number: number
          description: string | null
          duration_seconds: number
          id: string
          script: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          camp_type?: string
          created_at?: string
          day_number: number
          description?: string | null
          duration_seconds?: number
          id?: string
          script: string
          title: string
          updated_at?: string
        }
        Update: {
          audio_url?: string | null
          camp_type?: string
          created_at?: string
          day_number?: number
          description?: string | null
          duration_seconds?: number
          id?: string
          script?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          combo_amount: number | null
          combo_name: string | null
          created_at: string
          end_date: string | null
          id: string
          mysql_combo_id: string | null
          mysql_order_id: string | null
          package_id: string | null
          start_date: string
          status: string
          subscription_type: string
          total_quota: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          combo_amount?: number | null
          combo_name?: string | null
          created_at?: string
          end_date?: string | null
          id?: string
          mysql_combo_id?: string | null
          mysql_order_id?: string | null
          package_id?: string | null
          start_date?: string
          status?: string
          subscription_type: string
          total_quota?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          combo_amount?: number | null
          combo_name?: string | null
          created_at?: string
          end_date?: string | null
          id?: string
          mysql_combo_id?: string | null
          mysql_order_id?: string | null
          package_id?: string | null
          start_date?: string
          status?: string
          subscription_type?: string
          total_quota?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "packages"
            referencedColumns: ["id"]
          },
        ]
      }
      support_conversations: {
        Row: {
          created_at: string
          feedback_id: string | null
          id: string
          last_intent: string | null
          last_message_at: string | null
          last_user_message: string | null
          messages: Json | null
          session_id: string
          ticket_id: string | null
          title: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          feedback_id?: string | null
          id?: string
          last_intent?: string | null
          last_message_at?: string | null
          last_user_message?: string | null
          messages?: Json | null
          session_id: string
          ticket_id?: string | null
          title?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          feedback_id?: string | null
          id?: string
          last_intent?: string | null
          last_message_at?: string | null
          last_user_message?: string | null
          messages?: Json | null
          session_id?: string
          ticket_id?: string | null
          title?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "support_conversations_feedback_id_fkey"
            columns: ["feedback_id"]
            isOneToOne: false
            referencedRelation: "user_feedback"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_conversations_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "customer_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      support_knowledge_base: {
        Row: {
          camp_type: string | null
          category: string
          coach_key: string | null
          content: string
          created_at: string
          created_by: string | null
          display_order: number | null
          doc_type: string | null
          id: string
          is_active: boolean | null
          keywords: string[] | null
          package_key: string | null
          partner_level: string | null
          title: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          camp_type?: string | null
          category: string
          coach_key?: string | null
          content: string
          created_at?: string
          created_by?: string | null
          display_order?: number | null
          doc_type?: string | null
          id?: string
          is_active?: boolean | null
          keywords?: string[] | null
          package_key?: string | null
          partner_level?: string | null
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          camp_type?: string | null
          category?: string
          coach_key?: string | null
          content?: string
          created_at?: string
          created_by?: string | null
          display_order?: number | null
          doc_type?: string | null
          id?: string
          is_active?: boolean | null
          keywords?: string[] | null
          package_key?: string | null
          partner_level?: string | null
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      synergy_activation_codes: {
        Row: {
          batch_name: string | null
          code: string
          created_at: string
          expires_at: string | null
          id: string
          is_used: boolean
          redeemed_at: string | null
          redeemed_by: string | null
          source_channel: string | null
        }
        ComputedFields: never
        Insert: {
          batch_name?: string | null
          code: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_used?: boolean
          redeemed_at?: string | null
          redeemed_by?: string | null
          source_channel?: string | null
        }
        Update: {
          batch_name?: string | null
          code?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_used?: boolean
          redeemed_at?: string | null
          redeemed_by?: string | null
          source_channel?: string | null
        }
        Relationships: []
      }
      tags: {
        Row: {
          color: string | null
          created_at: string
          id: string
          last_sentiment_check: string | null
          name: string
          sentiment: string | null
          sentiment_confidence: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          id?: string
          last_sentiment_check?: string | null
          name: string
          sentiment?: string | null
          sentiment_confidence?: number | null
          user_id: string
        }
        Update: {
          color?: string | null
          created_at?: string
          id?: string
          last_sentiment_check?: string | null
          name?: string
          sentiment?: string | null
          sentiment_confidence?: number | null
          user_id?: string
        }
        Relationships: []
      }
      tasks: {
        Row: {
          completed: boolean | null
          created_at: string
          estimated_time: number | null
          id: string
          priority: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean | null
          created_at?: string
          estimated_time?: number | null
          id?: string
          priority: string
          title: string
          user_id: string
        }
        Update: {
          completed?: boolean | null
          created_at?: string
          estimated_time?: number | null
          id?: string
          priority?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      team_coaching_enrollments: {
        Row: {
          amount_paid: number | null
          attendance_note: string | null
          attended: boolean | null
          enrolled_at: string | null
          id: string
          order_no: string | null
          payment_status: string | null
          session_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number | null
          attendance_note?: string | null
          attended?: boolean | null
          enrolled_at?: string | null
          id?: string
          order_no?: string | null
          payment_status?: string | null
          session_id: string
          user_id: string
        }
        Update: {
          amount_paid?: number | null
          attendance_note?: string | null
          attended?: boolean | null
          enrolled_at?: string | null
          id?: string
          order_no?: string | null
          payment_status?: string | null
          session_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_coaching_enrollments_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "team_coaching_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      team_coaching_sessions: {
        Row: {
          content: string | null
          cover_image_url: string | null
          created_at: string | null
          current_count: number | null
          description: string | null
          duration_minutes: number | null
          end_time: string
          id: string
          is_free: boolean | null
          location_info: string | null
          location_type: string | null
          max_participants: number
          partner_id: string
          price: number | null
          session_date: string
          start_time: string
          status: string | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          cover_image_url?: string | null
          created_at?: string | null
          current_count?: number | null
          description?: string | null
          duration_minutes?: number | null
          end_time: string
          id?: string
          is_free?: boolean | null
          location_info?: string | null
          location_type?: string | null
          max_participants: number
          partner_id: string
          price?: number | null
          session_date: string
          start_time: string
          status?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          content?: string | null
          cover_image_url?: string | null
          created_at?: string | null
          current_count?: number | null
          description?: string | null
          duration_minutes?: number | null
          end_time?: string
          id?: string
          is_free?: boolean | null
          location_info?: string | null
          location_type?: string | null
          max_participants?: number
          partner_id?: string
          price?: number | null
          session_date?: string
          start_time?: string
          status?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_coaching_sessions_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_coaching_sessions_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners_public"
            referencedColumns: ["id"]
          },
        ]
      }
      teen_access_tokens: {
        Row: {
          access_token: string
          created_at: string | null
          id: string
          is_active: boolean | null
          last_used_at: string | null
          parent_user_id: string
          teen_nickname: string | null
          usage_count: number | null
        }
        ComputedFields: never
        Insert: {
          access_token: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          last_used_at?: string | null
          parent_user_id: string
          teen_nickname?: string | null
          usage_count?: number | null
        }
        Update: {
          access_token?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          last_used_at?: string | null
          parent_user_id?: string
          teen_nickname?: string | null
          usage_count?: number | null
        }
        Relationships: []
      }
      teen_coaching_contexts: {
        Row: {
          additional_context: Json | null
          binding_id: string
          communication_opportunity: string | null
          created_at: string | null
          id: string
          inferred_situation: string | null
          inferred_teen_feeling: string | null
          is_used: boolean | null
          parent_session_id: string | null
          parent_willing_change: string | null
          problem_type: string | null
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          additional_context?: Json | null
          binding_id: string
          communication_opportunity?: string | null
          created_at?: string | null
          id?: string
          inferred_situation?: string | null
          inferred_teen_feeling?: string | null
          is_used?: boolean | null
          parent_session_id?: string | null
          parent_willing_change?: string | null
          problem_type?: string | null
          used_at?: string | null
        }
        Update: {
          additional_context?: Json | null
          binding_id?: string
          communication_opportunity?: string | null
          created_at?: string | null
          id?: string
          inferred_situation?: string | null
          inferred_teen_feeling?: string | null
          is_used?: boolean | null
          parent_session_id?: string | null
          parent_willing_change?: string | null
          problem_type?: string | null
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "teen_coaching_contexts_binding_id_fkey"
            columns: ["binding_id"]
            isOneToOne: false
            referencedRelation: "parent_teen_bindings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teen_coaching_contexts_parent_session_id_fkey"
            columns: ["parent_session_id"]
            isOneToOne: false
            referencedRelation: "parent_coaching_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teen_coaching_contexts_problem_type_fkey"
            columns: ["problem_type"]
            isOneToOne: false
            referencedRelation: "parent_problem_types"
            referencedColumns: ["type_key"]
          },
        ]
      }
      teen_usage_logs: {
        Row: {
          binding_id: string | null
          created_at: string | null
          id: string
          mood_indicator: string | null
          session_duration_seconds: number | null
          teen_user_id: string
        }
        ComputedFields: never
        Insert: {
          binding_id?: string | null
          created_at?: string | null
          id?: string
          mood_indicator?: string | null
          session_duration_seconds?: number | null
          teen_user_id: string
        }
        Update: {
          binding_id?: string | null
          created_at?: string | null
          id?: string
          mood_indicator?: string | null
          session_duration_seconds?: number | null
          teen_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "teen_usage_logs_binding_id_fkey"
            columns: ["binding_id"]
            isOneToOne: false
            referencedRelation: "parent_teen_bindings"
            referencedColumns: ["id"]
          },
        ]
      }
      training_camps: {
        Row: {
          camp_name: string
          camp_type: string
          check_in_dates: Json | null
          completed_days: number | null
          created_at: string
          current_day: number | null
          duration_days: number
          end_date: string
          id: string
          milestone_14_reached: boolean | null
          milestone_21_completed: boolean | null
          milestone_7_reached: boolean | null
          start_date: string
          status: string | null
          template_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          camp_name?: string
          camp_type?: string
          check_in_dates?: Json | null
          completed_days?: number | null
          created_at?: string
          current_day?: number | null
          duration_days?: number
          end_date: string
          id?: string
          milestone_14_reached?: boolean | null
          milestone_21_completed?: boolean | null
          milestone_7_reached?: boolean | null
          start_date: string
          status?: string | null
          template_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          camp_name?: string
          camp_type?: string
          check_in_dates?: Json | null
          completed_days?: number | null
          created_at?: string
          current_day?: number | null
          duration_days?: number
          end_date?: string
          id?: string
          milestone_14_reached?: boolean | null
          milestone_21_completed?: boolean | null
          milestone_7_reached?: boolean | null
          start_date?: string
          status?: string | null
          template_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      usage_records: {
        Row: {
          amount: number
          conversation_id: string | null
          created_at: string
          id: string
          metadata: Json | null
          record_type: string
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          conversation_id?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          record_type: string
          source: string
          user_id: string
        }
        Update: {
          amount?: number
          conversation_id?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          record_type?: string
          source?: string
          user_id?: string
        }
        Relationships: []
      }
      user_accounts: {
        Row: {
          created_at: string
          id: string
          last_sync_at: string | null
          mysql_user_id: string | null
          mysql_uuid: string | null
          quota_expires_at: string | null
          remaining_quota: number | null
          sync_source: string | null
          total_quota: number
          updated_at: string
          used_quota: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_sync_at?: string | null
          mysql_user_id?: string | null
          mysql_uuid?: string | null
          quota_expires_at?: string | null
          remaining_quota?: never
          sync_source?: string | null
          total_quota?: number
          updated_at?: string
          used_quota?: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_sync_at?: string | null
          mysql_user_id?: string | null
          mysql_uuid?: string | null
          quota_expires_at?: string | null
          remaining_quota?: never
          sync_source?: string | null
          total_quota?: number
          updated_at?: string
          used_quota?: number
          user_id?: string
        }
        Relationships: []
      }
      user_achievements: {
        Row: {
          achievement_description: string | null
          achievement_name: string
          achievement_type: string
          earned_at: string
          icon: string | null
          id: string
          related_goal_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achievement_description?: string | null
          achievement_name: string
          achievement_type: string
          earned_at?: string
          icon?: string | null
          id?: string
          related_goal_id?: string | null
          user_id: string
        }
        Update: {
          achievement_description?: string | null
          achievement_name?: string
          achievement_type?: string
          earned_at?: string
          icon?: string | null
          id?: string
          related_goal_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_achievements_related_goal_id_fkey"
            columns: ["related_goal_id"]
            isOneToOne: false
            referencedRelation: "emotion_goals"
            referencedColumns: ["id"]
          },
        ]
      }
      user_action_witness: {
        Row: {
          action_type: string
          ai_witness: string
          camp_id: string | null
          created_at: string
          difficulty_rating: number | null
          id: string
          journal_id: string | null
          original_action: string
          transition_label: string | null
          user_id: string
          user_reflection: string | null
        }
        ComputedFields: never
        Insert: {
          action_type?: string
          ai_witness: string
          camp_id?: string | null
          created_at?: string
          difficulty_rating?: number | null
          id?: string
          journal_id?: string | null
          original_action: string
          transition_label?: string | null
          user_id: string
          user_reflection?: string | null
        }
        Update: {
          action_type?: string
          ai_witness?: string
          camp_id?: string | null
          created_at?: string
          difficulty_rating?: number | null
          id?: string
          journal_id?: string | null
          original_action?: string
          transition_label?: string | null
          user_id?: string
          user_reflection?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_action_witness_camp_id_fkey"
            columns: ["camp_id"]
            isOneToOne: false
            referencedRelation: "training_camps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_action_witness_journal_id_fkey"
            columns: ["journal_id"]
            isOneToOne: false
            referencedRelation: "wealth_journal_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      user_awakening_progress: {
        Row: {
          baseline_awakening: number | null
          baseline_behavior: number | null
          baseline_belief: number | null
          baseline_created_at: string | null
          baseline_dominant_type: string | null
          baseline_emotion: number | null
          baseline_reaction_pattern: string | null
          became_partner_at: string | null
          camp_completed_at: string | null
          consecutive_days: number | null
          created_at: string | null
          current_awakening: number | null
          current_level: number | null
          id: string
          total_challenges_completed: number | null
          total_giving_actions: number | null
          total_points: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          baseline_awakening?: number | null
          baseline_behavior?: number | null
          baseline_belief?: number | null
          baseline_created_at?: string | null
          baseline_dominant_type?: string | null
          baseline_emotion?: number | null
          baseline_reaction_pattern?: string | null
          became_partner_at?: string | null
          camp_completed_at?: string | null
          consecutive_days?: number | null
          created_at?: string | null
          current_awakening?: number | null
          current_level?: number | null
          id?: string
          total_challenges_completed?: number | null
          total_giving_actions?: number | null
          total_points?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          baseline_awakening?: number | null
          baseline_behavior?: number | null
          baseline_belief?: number | null
          baseline_created_at?: string | null
          baseline_dominant_type?: string | null
          baseline_emotion?: number | null
          baseline_reaction_pattern?: string | null
          became_partner_at?: string | null
          camp_completed_at?: string | null
          consecutive_days?: number | null
          created_at?: string | null
          current_awakening?: number | null
          current_level?: number | null
          id?: string
          total_challenges_completed?: number | null
          total_giving_actions?: number | null
          total_points?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_behavior_analysis: {
        Row: {
          active_goals_count: number
          analysis_date: string
          avg_emotion_intensity: number | null
          checkin_count: number
          created_at: string
          days_since_last_checkin: number | null
          dominant_emotions: string[] | null
          emotion_trend: string | null
          goals_at_risk: number
          goals_on_track: number
          growth_indicators: Json | null
          id: string
          last_checkin_at: string | null
          needs_care: boolean
          needs_encouragement: boolean
          needs_reminder: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active_goals_count?: number
          analysis_date?: string
          avg_emotion_intensity?: number | null
          checkin_count?: number
          created_at?: string
          days_since_last_checkin?: number | null
          dominant_emotions?: string[] | null
          emotion_trend?: string | null
          goals_at_risk?: number
          goals_on_track?: number
          growth_indicators?: Json | null
          id?: string
          last_checkin_at?: string | null
          needs_care?: boolean
          needs_encouragement?: boolean
          needs_reminder?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          active_goals_count?: number
          analysis_date?: string
          avg_emotion_intensity?: number | null
          checkin_count?: number
          created_at?: string
          days_since_last_checkin?: number | null
          dominant_emotions?: string[] | null
          emotion_trend?: string | null
          goals_at_risk?: number
          goals_on_track?: number
          growth_indicators?: Json | null
          id?: string
          last_checkin_at?: string | null
          needs_care?: boolean
          needs_encouragement?: boolean
          needs_reminder?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_behavior_signals: {
        Row: {
          created_at: string
          event_type: string
          id: string
          metadata: NonNullable<Json>
          path: string
          referrer: string | null
          session_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type?: string
          id?: string
          metadata?: NonNullable<Json>
          path: string
          referrer?: string | null
          session_id: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          metadata?: NonNullable<Json>
          path?: string
          referrer?: string | null
          session_id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      user_camp_purchases: {
        Row: {
          camp_name: string
          camp_type: string
          created_at: string | null
          expires_at: string | null
          id: string
          payment_method: string | null
          payment_status: string | null
          purchase_price: number
          purchased_at: string | null
          transaction_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          camp_name: string
          camp_type: string
          created_at?: string | null
          expires_at?: string | null
          id?: string
          payment_method?: string | null
          payment_status?: string | null
          purchase_price: number
          purchased_at?: string | null
          transaction_id?: string | null
          user_id: string
        }
        Update: {
          camp_name?: string
          camp_type?: string
          created_at?: string | null
          expires_at?: string | null
          id?: string
          payment_method?: string | null
          payment_status?: string | null
          purchase_price?: number
          purchased_at?: string | null
          transaction_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_coach_memory: {
        Row: {
          coach_type: string | null
          content: string
          created_at: string | null
          id: string
          importance_score: number | null
          last_mentioned_at: string | null
          layer: string | null
          memory_type: string
          mentioned_count: number | null
          source_session_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          coach_type?: string | null
          content: string
          created_at?: string | null
          id?: string
          importance_score?: number | null
          last_mentioned_at?: string | null
          layer?: string | null
          memory_type: string
          mentioned_count?: number | null
          source_session_id?: string | null
          user_id: string
        }
        Update: {
          coach_type?: string | null
          content?: string
          created_at?: string | null
          id?: string
          importance_score?: number | null
          last_mentioned_at?: string | null
          layer?: string | null
          memory_type?: string
          mentioned_count?: number | null
          source_session_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_favorite_beliefs: {
        Row: {
          belief_text: string
          camp_id: string | null
          created_at: string
          display_order: number | null
          id: string
          is_reminder: boolean | null
          source_day: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          belief_text: string
          camp_id?: string | null
          created_at?: string
          display_order?: number | null
          id?: string
          is_reminder?: boolean | null
          source_day?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          belief_text?: string
          camp_id?: string | null
          created_at?: string
          display_order?: number | null
          id?: string
          is_reminder?: boolean | null
          source_day?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_favorite_beliefs_camp_id_fkey"
            columns: ["camp_id"]
            isOneToOne: false
            referencedRelation: "training_camps"
            referencedColumns: ["id"]
          },
        ]
      }
      user_feature_usage: {
        Row: {
          created_at: string
          feature_key: string
          id: string
          updated_at: string
          usage_count: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          feature_key: string
          id?: string
          updated_at?: string
          usage_count?: number
          user_id: string
        }
        Update: {
          created_at?: string
          feature_key?: string
          id?: string
          updated_at?: string
          usage_count?: number
          user_id?: string
        }
        Relationships: []
      }
      user_feedback: {
        Row: {
          admin_note: string | null
          category: string | null
          contact_info: string | null
          content: string
          created_at: string
          feedback_type: string
          id: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          category?: string | null
          contact_info?: string | null
          content: string
          created_at?: string
          feedback_type?: string
          id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          admin_note?: string | null
          category?: string | null
          contact_info?: string | null
          content?: string
          created_at?: string
          feedback_type?: string
          id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      user_follows: {
        Row: {
          created_at: string
          follower_id: string
          following_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          follower_id: string
          following_id: string
          id?: string
        }
        Update: {
          created_at?: string
          follower_id?: string
          following_id?: string
          id?: string
        }
        Relationships: []
      }
      user_free_quota_usage: {
        Row: {
          created_at: string | null
          feature_type: string
          id: string
          period_start: string | null
          updated_at: string | null
          used_count: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          feature_type: string
          id?: string
          period_start?: string | null
          updated_at?: string | null
          used_count?: number | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          feature_type?: string
          id?: string
          period_start?: string | null
          updated_at?: string | null
          used_count?: number | null
          user_id?: string
        }
        Relationships: []
      }
      user_identities: {
        Row: {
          bound_at: string
          created_at: string
          id: string
          is_primary: boolean
          password_hash: string | null
          provider: string
          provider_uid: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bound_at?: string
          created_at?: string
          id?: string
          is_primary?: boolean
          password_hash?: string | null
          provider: string
          provider_uid: string
          updated_at?: string
          user_id: string
        }
        Update: {
          bound_at?: string
          created_at?: string
          id?: string
          is_primary?: boolean
          password_hash?: string | null
          provider?: string
          provider_uid?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_integration_secrets: {
        Row: {
          created_at: string | null
          id: string
          updated_at: string | null
          user_id: string
          wechat_appid: string | null
          wechat_appsecret: string | null
          wechat_encoding_aes_key: string | null
          wechat_proxy_auth_token: string | null
          wechat_token: string | null
          wecom_bot_encoding_aes_key: string | null
          wecom_bot_token: string | null
          wecom_corp_secret: string | null
          wecom_webhook_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          updated_at?: string | null
          user_id: string
          wechat_appid?: string | null
          wechat_appsecret?: string | null
          wechat_encoding_aes_key?: string | null
          wechat_proxy_auth_token?: string | null
          wechat_token?: string | null
          wecom_bot_encoding_aes_key?: string | null
          wecom_bot_token?: string | null
          wecom_corp_secret?: string | null
          wecom_webhook_url?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          updated_at?: string | null
          user_id?: string
          wechat_appid?: string | null
          wechat_appsecret?: string | null
          wechat_encoding_aes_key?: string | null
          wechat_proxy_auth_token?: string | null
          wechat_token?: string | null
          wecom_bot_encoding_aes_key?: string | null
          wecom_bot_token?: string | null
          wecom_corp_secret?: string | null
          wecom_webhook_url?: string | null
        }
        Relationships: []
      }
      user_quick_menu_config: {
        Row: {
          created_at: string
          custom_slot_1: NonNullable<Json>
          custom_slot_2: NonNullable<Json>
          custom_slot_3: Json | null
          home_page_path: string
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          custom_slot_1?: NonNullable<Json>
          custom_slot_2?: NonNullable<Json>
          custom_slot_3?: Json | null
          home_page_path?: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          custom_slot_1?: NonNullable<Json>
          custom_slot_2?: NonNullable<Json>
          custom_slot_3?: Json | null
          home_page_path?: string
          id?: string
          updated_at?: string
          user_id?: string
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
        ComputedFields: never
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
      user_shipping_addresses: {
        Row: {
          city: string
          created_at: string | null
          detail: string
          district: string
          id: string
          is_default: boolean | null
          name: string
          phone: string
          province: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          city: string
          created_at?: string | null
          detail: string
          district: string
          id?: string
          is_default?: boolean | null
          name: string
          phone: string
          province: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          city?: string
          created_at?: string | null
          detail?: string
          district?: string
          id?: string
          is_default?: boolean | null
          name?: string
          phone?: string
          province?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_tool_usage: {
        Row: {
          id: string
          tool_id: string
          used_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          tool_id: string
          used_at?: string
          user_id: string
        }
        Update: {
          id?: string
          tool_id?: string
          used_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_training_weights: {
        Row: {
          adjustment_reason: string | null
          behavior_weight: number | null
          belief_weight: number | null
          camp_id: string | null
          created_at: string | null
          emotion_weight: number | null
          focus_areas: Json | null
          id: string
          user_id: string
          week_number: number
        }
        ComputedFields: never
        Insert: {
          adjustment_reason?: string | null
          behavior_weight?: number | null
          belief_weight?: number | null
          camp_id?: string | null
          created_at?: string | null
          emotion_weight?: number | null
          focus_areas?: Json | null
          id?: string
          user_id: string
          week_number: number
        }
        Update: {
          adjustment_reason?: string | null
          behavior_weight?: number | null
          belief_weight?: number | null
          camp_id?: string | null
          created_at?: string | null
          emotion_weight?: number | null
          focus_areas?: Json | null
          id?: string
          user_id?: string
          week_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "user_training_weights_camp_id_fkey"
            columns: ["camp_id"]
            isOneToOne: false
            referencedRelation: "training_camps"
            referencedColumns: ["id"]
          },
        ]
      }
      user_values: {
        Row: {
          created_at: string | null
          id: string
          priority: number | null
          user_id: string
          value_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          priority?: number | null
          user_id: string
          value_name: string
        }
        Update: {
          created_at?: string | null
          id?: string
          priority?: number | null
          user_id?: string
          value_name?: string
        }
        Relationships: []
      }
      user_voice_clones: {
        Row: {
          created_at: string | null
          elevenlabs_voice_id: string
          id: string
          sample_storage_path: string | null
          updated_at: string | null
          user_id: string
          voice_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          elevenlabs_voice_id: string
          id?: string
          sample_storage_path?: string | null
          updated_at?: string | null
          user_id: string
          voice_name?: string | null
        }
        Update: {
          created_at?: string | null
          elevenlabs_voice_id?: string
          id?: string
          sample_storage_path?: string | null
          updated_at?: string | null
          user_id?: string
          voice_name?: string | null
        }
        Relationships: []
      }
      user_voice_recordings: {
        Row: {
          created_at: string | null
          duration_seconds: number | null
          emotion_type: string | null
          id: string
          is_ai_generated: boolean | null
          reminder_index: number
          storage_path: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          duration_seconds?: number | null
          emotion_type?: string | null
          id?: string
          is_ai_generated?: boolean | null
          reminder_index: number
          storage_path: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          duration_seconds?: number | null
          emotion_type?: string | null
          id?: string
          is_ai_generated?: boolean | null
          reminder_index?: number
          storage_path?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_wealth_profile: {
        Row: {
          assessment_id: string | null
          coach_strategy: Json | null
          created_at: string
          current_week: number | null
          dominant_belief: string | null
          dominant_emotion: string | null
          dominant_poor: string | null
          health_score: number | null
          id: string
          last_updated_from_journal: string | null
          profile_snapshots: Json | null
          reaction_pattern: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assessment_id?: string | null
          coach_strategy?: Json | null
          created_at?: string
          current_week?: number | null
          dominant_belief?: string | null
          dominant_emotion?: string | null
          dominant_poor?: string | null
          health_score?: number | null
          id?: string
          last_updated_from_journal?: string | null
          profile_snapshots?: Json | null
          reaction_pattern?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          assessment_id?: string | null
          coach_strategy?: Json | null
          created_at?: string
          current_week?: number | null
          dominant_belief?: string | null
          dominant_emotion?: string | null
          dominant_poor?: string | null
          health_score?: number | null
          id?: string
          last_updated_from_journal?: string | null
          profile_snapshots?: Json | null
          reaction_pattern?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      vibrant_life_sage_briefings: {
        Row: {
          action: string | null
          conversation_id: string | null
          created_at: string | null
          id: string
          insight: string | null
          reasoning: string | null
          recommended_coach_type: string | null
          summary: string | null
          user_id: string
          user_issue_summary: string | null
        }
        ComputedFields: never
        Insert: {
          action?: string | null
          conversation_id?: string | null
          created_at?: string | null
          id?: string
          insight?: string | null
          reasoning?: string | null
          recommended_coach_type?: string | null
          summary?: string | null
          user_id: string
          user_issue_summary?: string | null
        }
        Update: {
          action?: string | null
          conversation_id?: string | null
          created_at?: string | null
          id?: string
          insight?: string | null
          reasoning?: string | null
          recommended_coach_type?: string | null
          summary?: string | null
          user_id?: string
          user_issue_summary?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vibrant_life_sage_briefings_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      video_courses: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          id: string
          keywords: string[] | null
          source: string | null
          tags: string[] | null
          title: string
          video_url: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          keywords?: string[] | null
          source?: string | null
          tags?: string[] | null
          title: string
          video_url: string
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          keywords?: string[] | null
          source?: string | null
          tags?: string[] | null
          title?: string
          video_url?: string
        }
        Relationships: []
      }
      video_favorites: {
        Row: {
          created_at: string | null
          id: string
          notes: string | null
          user_id: string
          video_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          notes?: string | null
          user_id: string
          video_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          notes?: string | null
          user_id?: string
          video_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_favorites_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "video_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      video_watch_history: {
        Row: {
          completed: boolean | null
          id: string
          user_id: string
          video_id: string
          watch_duration: number | null
          watched_at: string | null
        }
        ComputedFields: never
        Insert: {
          completed?: boolean | null
          id?: string
          user_id: string
          video_id: string
          watch_duration?: number | null
          watched_at?: string | null
        }
        Update: {
          completed?: boolean | null
          id?: string
          user_id?: string
          video_id?: string
          watch_duration?: number | null
          watched_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "video_watch_history_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "video_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      vision_items: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          id: string
          image_url: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          title: string
          user_id: string
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      voice_chat_sessions: {
        Row: {
          api_cost_cny: number | null
          api_cost_usd: number | null
          billed_minutes: number
          coach_key: string
          created_at: string | null
          duration_seconds: number
          id: string
          input_tokens: number | null
          output_tokens: number | null
          total_cost: number
          transcript_summary: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          api_cost_cny?: number | null
          api_cost_usd?: number | null
          billed_minutes?: number
          coach_key: string
          created_at?: string | null
          duration_seconds?: number
          id?: string
          input_tokens?: number | null
          output_tokens?: number | null
          total_cost?: number
          transcript_summary?: string | null
          user_id: string
        }
        Update: {
          api_cost_cny?: number | null
          api_cost_usd?: number | null
          billed_minutes?: number
          coach_key?: string
          created_at?: string | null
          duration_seconds?: number
          id?: string
          input_tokens?: number | null
          output_tokens?: number | null
          total_cost?: number
          transcript_summary?: string | null
          user_id?: string
        }
        Relationships: []
      }
      wealth_assessment_activation_codes: {
        Row: {
          batch_name: string | null
          code: string
          created_at: string
          expires_at: string | null
          id: string
          is_used: boolean
          redeemed_at: string | null
          redeemed_by: string | null
          source_channel: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          batch_name?: string | null
          code: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_used?: boolean
          redeemed_at?: string | null
          redeemed_by?: string | null
          source_channel?: string | null
          updated_at?: string
        }
        Update: {
          batch_name?: string | null
          code?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_used?: boolean
          redeemed_at?: string | null
          redeemed_by?: string | null
          source_channel?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      wealth_block_assessments: {
        Row: {
          answers: NonNullable<Json>
          behavior_score: number
          belief_score: number
          created_at: string | null
          dominant_block: string
          dominant_poor: string | null
          emotion_score: number
          eye_score: number | null
          hand_score: number | null
          heart_score: number | null
          id: string
          mouth_score: number | null
          previous_assessment_id: string | null
          reaction_pattern: string
          updated_at: string | null
          user_id: string
          version: number | null
        }
        ComputedFields: never
        Insert: {
          answers: NonNullable<Json>
          behavior_score: number
          belief_score: number
          created_at?: string | null
          dominant_block: string
          dominant_poor?: string | null
          emotion_score: number
          eye_score?: number | null
          hand_score?: number | null
          heart_score?: number | null
          id?: string
          mouth_score?: number | null
          previous_assessment_id?: string | null
          reaction_pattern: string
          updated_at?: string | null
          user_id: string
          version?: number | null
        }
        Update: {
          answers?: NonNullable<Json>
          behavior_score?: number
          belief_score?: number
          created_at?: string | null
          dominant_block?: string
          dominant_poor?: string | null
          emotion_score?: number
          eye_score?: number | null
          hand_score?: number | null
          heart_score?: number | null
          id?: string
          mouth_score?: number | null
          previous_assessment_id?: string | null
          reaction_pattern?: string
          updated_at?: string | null
          user_id?: string
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "wealth_block_assessments_previous_assessment_id_fkey"
            columns: ["previous_assessment_id"]
            isOneToOne: false
            referencedRelation: "assessment_changes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wealth_block_assessments_previous_assessment_id_fkey"
            columns: ["previous_assessment_id"]
            isOneToOne: false
            referencedRelation: "wealth_block_assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      wealth_camp_activation_codes: {
        Row: {
          batch_name: string | null
          code: string
          created_at: string
          expires_at: string | null
          id: string
          is_used: boolean
          redeemed_at: string | null
          redeemed_by: string | null
          source_channel: string | null
        }
        ComputedFields: never
        Insert: {
          batch_name?: string | null
          code: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_used?: boolean
          redeemed_at?: string | null
          redeemed_by?: string | null
          source_channel?: string | null
        }
        Update: {
          batch_name?: string | null
          code?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_used?: boolean
          redeemed_at?: string | null
          redeemed_by?: string | null
          source_channel?: string | null
        }
        Relationships: []
      }
      wealth_coach_4_questions_briefings: {
        Row: {
          actions_avoided: string[] | null
          actions_performed: string[] | null
          belief_insight: string | null
          created_at: string
          emotion_feeling: string | null
          id: string
          session_id: string | null
          smallest_progress: string | null
          summary: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actions_avoided?: string[] | null
          actions_performed?: string[] | null
          belief_insight?: string | null
          created_at?: string
          emotion_feeling?: string | null
          id?: string
          session_id?: string | null
          smallest_progress?: string | null
          summary?: string | null
          user_id: string
        }
        Update: {
          actions_avoided?: string[] | null
          actions_performed?: string[] | null
          belief_insight?: string | null
          created_at?: string
          emotion_feeling?: string | null
          id?: string
          session_id?: string | null
          smallest_progress?: string | null
          summary?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wealth_coach_4_questions_briefings_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "wealth_coach_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      wealth_coach_sessions: {
        Row: {
          created_at: string
          current_stage: number | null
          id: string
          is_completed: boolean | null
          messages: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_stage?: number | null
          id?: string
          is_completed?: boolean | null
          messages?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_stage?: number | null
          id?: string
          is_completed?: boolean | null
          messages?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      wealth_journal_entries: {
        Row: {
          action_completed_at: string | null
          action_completion: boolean | null
          action_difficulty: number | null
          action_reflection: string | null
          action_suggestion: string | null
          ai_insight: Json | null
          behavior_block: string | null
          behavior_score: number | null
          behavior_type: string | null
          belief_block: string | null
          belief_score: number | null
          belief_source: string | null
          belief_type: string | null
          briefing_content: Json | null
          camp_id: string | null
          created_at: string
          day_number: number
          emotion_block: string | null
          emotion_need: string | null
          emotion_score: number | null
          emotion_type: string | null
          giving_action: string | null
          id: string
          meditation_completed: boolean | null
          meditation_reflection: string | null
          new_belief: string | null
          old_belief: string | null
          personal_awakening: Json | null
          responsibility_items: string[] | null
          session_id: string | null
          share_completed: boolean | null
          shared_at: string | null
          smallest_progress: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_completed_at?: string | null
          action_completion?: boolean | null
          action_difficulty?: number | null
          action_reflection?: string | null
          action_suggestion?: string | null
          ai_insight?: Json | null
          behavior_block?: string | null
          behavior_score?: number | null
          behavior_type?: string | null
          belief_block?: string | null
          belief_score?: number | null
          belief_source?: string | null
          belief_type?: string | null
          briefing_content?: Json | null
          camp_id?: string | null
          created_at?: string
          day_number: number
          emotion_block?: string | null
          emotion_need?: string | null
          emotion_score?: number | null
          emotion_type?: string | null
          giving_action?: string | null
          id?: string
          meditation_completed?: boolean | null
          meditation_reflection?: string | null
          new_belief?: string | null
          old_belief?: string | null
          personal_awakening?: Json | null
          responsibility_items?: string[] | null
          session_id?: string | null
          share_completed?: boolean | null
          shared_at?: string | null
          smallest_progress?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          action_completed_at?: string | null
          action_completion?: boolean | null
          action_difficulty?: number | null
          action_reflection?: string | null
          action_suggestion?: string | null
          ai_insight?: Json | null
          behavior_block?: string | null
          behavior_score?: number | null
          behavior_type?: string | null
          belief_block?: string | null
          belief_score?: number | null
          belief_source?: string | null
          belief_type?: string | null
          briefing_content?: Json | null
          camp_id?: string | null
          created_at?: string
          day_number?: number
          emotion_block?: string | null
          emotion_need?: string | null
          emotion_score?: number | null
          emotion_type?: string | null
          giving_action?: string | null
          id?: string
          meditation_completed?: boolean | null
          meditation_reflection?: string | null
          new_belief?: string | null
          old_belief?: string | null
          personal_awakening?: Json | null
          responsibility_items?: string[] | null
          session_id?: string | null
          share_completed?: boolean | null
          shared_at?: string | null
          smallest_progress?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wealth_journal_entries_camp_id_fkey"
            columns: ["camp_id"]
            isOneToOne: false
            referencedRelation: "training_camps"
            referencedColumns: ["id"]
          },
        ]
      }
      wealth_meditations: {
        Row: {
          audio_url: string
          created_at: string
          day_number: number
          description: string | null
          duration_seconds: number
          id: string
          reflection_prompts: Json | null
          title: string
          transcript: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audio_url: string
          created_at?: string
          day_number: number
          description?: string | null
          duration_seconds?: number
          id?: string
          reflection_prompts?: Json | null
          title: string
          transcript?: string | null
          updated_at?: string
        }
        Update: {
          audio_url?: string
          created_at?: string
          day_number?: number
          description?: string | null
          duration_seconds?: number
          id?: string
          reflection_prompts?: Json | null
          title?: string
          transcript?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      wechat_articles: {
        Row: {
          article_images: Json | null
          content_html: string | null
          cover_image_url: string | null
          created_at: string
          digest: string | null
          id: string
          publish_error: string | null
          published_at: string | null
          scheduled_for: string | null
          status: string
          story_theme: string | null
          target_product: string | null
          target_url: string | null
          title: string
          updated_at: string
          wechat_media_id: string | null
          wechat_publish_id: string | null
        }
        ComputedFields: never
        Insert: {
          article_images?: Json | null
          content_html?: string | null
          cover_image_url?: string | null
          created_at?: string
          digest?: string | null
          id?: string
          publish_error?: string | null
          published_at?: string | null
          scheduled_for?: string | null
          status?: string
          story_theme?: string | null
          target_product?: string | null
          target_url?: string | null
          title: string
          updated_at?: string
          wechat_media_id?: string | null
          wechat_publish_id?: string | null
        }
        Update: {
          article_images?: Json | null
          content_html?: string | null
          cover_image_url?: string | null
          created_at?: string
          digest?: string | null
          id?: string
          publish_error?: string | null
          published_at?: string | null
          scheduled_for?: string | null
          status?: string
          story_theme?: string | null
          target_product?: string | null
          target_url?: string | null
          title?: string
          updated_at?: string
          wechat_media_id?: string | null
          wechat_publish_id?: string | null
        }
        Relationships: []
      }
      wechat_broadcast_jobs: {
        Row: {
          completed_at: string | null
          created_at: string
          created_by: string
          custom_message: string | null
          custom_title: string | null
          custom_url: string | null
          fail_count: number
          id: string
          last_error: string | null
          processed_count: number
          scenario: string
          started_at: string | null
          status: string
          success_count: number
          target_mode: string
          target_openids: string[] | null
          target_user_ids: string[] | null
          total_count: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          created_by: string
          custom_message?: string | null
          custom_title?: string | null
          custom_url?: string | null
          fail_count?: number
          id?: string
          last_error?: string | null
          processed_count?: number
          scenario?: string
          started_at?: string | null
          status?: string
          success_count?: number
          target_mode?: string
          target_openids?: string[] | null
          target_user_ids?: string[] | null
          total_count?: number
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          created_by?: string
          custom_message?: string | null
          custom_title?: string | null
          custom_url?: string | null
          fail_count?: number
          id?: string
          last_error?: string | null
          processed_count?: number
          scenario?: string
          started_at?: string | null
          status?: string
          success_count?: number
          target_mode?: string
          target_openids?: string[] | null
          target_user_ids?: string[] | null
          total_count?: number
          updated_at?: string
        }
        Relationships: []
      }
      wechat_login_scenes: {
        Row: {
          confirmed_at: string | null
          created_at: string
          expires_at: string
          id: string
          mode: string
          openid: string | null
          scanned_at: string | null
          scene_str: string
          status: string
          user_email: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          confirmed_at?: string | null
          created_at?: string
          expires_at: string
          id?: string
          mode?: string
          openid?: string | null
          scanned_at?: string | null
          scene_str: string
          status?: string
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          confirmed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          mode?: string
          openid?: string | null
          scanned_at?: string | null
          scene_str?: string
          status?: string
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      wechat_template_messages: {
        Row: {
          data: NonNullable<Json>
          error_message: string | null
          id: string
          msgid: string | null
          openid: string
          scenario: string
          sent_at: string | null
          status: string | null
          template_id: string
          url: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          data: NonNullable<Json>
          error_message?: string | null
          id?: string
          msgid?: string | null
          openid: string
          scenario: string
          sent_at?: string | null
          status?: string | null
          template_id: string
          url?: string | null
          user_id: string
        }
        Update: {
          data?: NonNullable<Json>
          error_message?: string | null
          id?: string
          msgid?: string | null
          openid?: string
          scenario?: string
          sent_at?: string | null
          status?: string | null
          template_id?: string
          url?: string | null
          user_id?: string
        }
        Relationships: []
      }
      wechat_user_mappings: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          id: string
          is_registered: boolean | null
          nickname: string | null
          openid: string
          phone_number: string | null
          registered_at: string | null
          subscribe_status: boolean | null
          subscribe_time: string | null
          system_user_id: string
          unionid: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          id?: string
          is_registered?: boolean | null
          nickname?: string | null
          openid: string
          phone_number?: string | null
          registered_at?: string | null
          subscribe_status?: boolean | null
          subscribe_time?: string | null
          system_user_id: string
          unionid?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          id?: string
          is_registered?: boolean | null
          nickname?: string | null
          openid?: string
          phone_number?: string | null
          registered_at?: string | null
          subscribe_status?: boolean | null
          subscribe_time?: string | null
          system_user_id?: string
          unionid?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      wecom_bot_config: {
        Row: {
          created_at: string
          created_by: string | null
          enabled: boolean
          encoding_aes_key: string
          id: string
          token: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          enabled?: boolean
          encoding_aes_key: string
          id?: string
          token: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          enabled?: boolean
          encoding_aes_key?: string
          id?: string
          token?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      wecom_messages: {
        Row: {
          content: string | null
          create_time: number | null
          created_at: string | null
          from_user: string | null
          id: string
          msg_id: string | null
          msg_type: string
          processed: boolean | null
          response_content: string | null
          response_sent: boolean | null
          to_user: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          create_time?: number | null
          created_at?: string | null
          from_user?: string | null
          id?: string
          msg_id?: string | null
          msg_type: string
          processed?: boolean | null
          response_content?: string | null
          response_sent?: boolean | null
          to_user?: string | null
          user_id?: string | null
        }
        Update: {
          content?: string | null
          create_time?: number | null
          created_at?: string | null
          from_user?: string | null
          id?: string
          msg_id?: string | null
          msg_type?: string
          processed?: boolean | null
          response_content?: string | null
          response_sent?: boolean | null
          to_user?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "wecom_messages_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wecom_messages_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_public"
            referencedColumns: ["id"]
          },
        ]
      }
      wecom_user_mappings: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
          system_user_id: string
          updated_at: string
          wecom_user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          id?: string
          system_user_id: string
          updated_at?: string
          wecom_user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          system_user_id?: string
          updated_at?: string
          wecom_user_id?: string
        }
        Relationships: []
      }
      xhs_auto_comments: {
        Row: {
          comment_text: string
          created_at: string
          error_message: string | null
          id: string
          sent_at: string | null
          status: string
          target_note_id: string
          target_title: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment_text: string
          created_at?: string
          error_message?: string | null
          id?: string
          sent_at?: string | null
          status?: string
          target_note_id: string
          target_title?: string | null
          user_id: string
        }
        Update: {
          comment_text?: string
          created_at?: string
          error_message?: string | null
          id?: string
          sent_at?: string | null
          status?: string
          target_note_id?: string
          target_title?: string | null
          user_id?: string
        }
        Relationships: []
      }
      xhs_content_tasks: {
        Row: {
          ai_content: string | null
          ai_image_prompts: Json | null
          ai_tags: string[] | null
          ai_title: string | null
          created_at: string
          error_message: string | null
          id: string
          image_urls: string[] | null
          published_at: string | null
          published_note_id: string | null
          schedule_at: string | null
          status: string
          target_audience: string | null
          topic: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_content?: string | null
          ai_image_prompts?: Json | null
          ai_tags?: string[] | null
          ai_title?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          image_urls?: string[] | null
          published_at?: string | null
          published_note_id?: string | null
          schedule_at?: string | null
          status?: string
          target_audience?: string | null
          topic: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_content?: string | null
          ai_image_prompts?: Json | null
          ai_tags?: string[] | null
          ai_title?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          image_urls?: string[] | null
          published_at?: string | null
          published_note_id?: string | null
          schedule_at?: string | null
          status?: string
          target_audience?: string | null
          topic?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      xhs_performance_tracking: {
        Row: {
          collects: number | null
          comments: number | null
          content_task_id: string | null
          id: string
          likes: number | null
          note_id: string
          tracked_at: string
        }
        ComputedFields: never
        Insert: {
          collects?: number | null
          comments?: number | null
          content_task_id?: string | null
          id?: string
          likes?: number | null
          note_id: string
          tracked_at?: string
        }
        Update: {
          collects?: number | null
          comments?: number | null
          content_task_id?: string | null
          id?: string
          likes?: number | null
          note_id?: string
          tracked_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "xhs_performance_tracking_content_task_id_fkey"
            columns: ["content_task_id"]
            isOneToOne: false
            referencedRelation: "xhs_content_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      xhs_saved_notes: {
        Row: {
          ai_analysis: string | null
          author: string | null
          collects: number | null
          comments: number | null
          content: string | null
          cover_url: string | null
          created_at: string
          id: string
          likes: number | null
          note_id: string
          note_url: string | null
          tags: string[] | null
          title: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_analysis?: string | null
          author?: string | null
          collects?: number | null
          comments?: number | null
          content?: string | null
          cover_url?: string | null
          created_at?: string
          id?: string
          likes?: number | null
          note_id: string
          note_url?: string | null
          tags?: string[] | null
          title?: string | null
          user_id: string
        }
        Update: {
          ai_analysis?: string | null
          author?: string | null
          collects?: number | null
          comments?: number | null
          content?: string | null
          cover_url?: string | null
          created_at?: string
          id?: string
          likes?: number | null
          note_id?: string
          note_url?: string | null
          tags?: string[] | null
          title?: string | null
          user_id?: string
        }
        Relationships: []
      }
      xhs_search_cache: {
        Row: {
          cached_at: string
          expires_at: string
          id: string
          keyword: string
          results: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          cached_at?: string
          expires_at?: string
          id?: string
          keyword: string
          results?: NonNullable<Json>
        }
        Update: {
          cached_at?: string
          expires_at?: string
          id?: string
          keyword?: string
          results?: NonNullable<Json>
        }
        Relationships: []
      }
      xiaojin_mood_logs: {
        Row: {
          created_at: string
          feature_used: string
          id: string
          intensity: number | null
          mood_label: string
          parent_user_id: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          feature_used: string
          id?: string
          intensity?: number | null
          mood_label: string
          parent_user_id: string
          session_id: string
        }
        Update: {
          created_at?: string
          feature_used?: string
          id?: string
          intensity?: number | null
          mood_label?: string
          parent_user_id?: string
          session_id?: string
        }
        Relationships: []
      }
      youjin_conversations: {
        Row: {
          created_at: string
          id: string
          intent_type: string | null
          messages: NonNullable<Json>
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          intent_type?: string | null
          messages?: NonNullable<Json>
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          intent_type?: string | null
          messages?: NonNullable<Json>
          user_id?: string | null
        }
        Relationships: []
      }
      youjin_todos: {
        Row: {
          created_at: string
          id: string
          reminder_at: string | null
          status: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          reminder_at?: string | null
          status?: string
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          reminder_at?: string | null
          status?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      youjin_user_preferences: {
        Row: {
          created_at: string
          history: NonNullable<Json>
          id: string
          location: string | null
          preferences: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          history?: NonNullable<Json>
          id?: string
          location?: string | null
          preferences?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          history?: NonNullable<Json>
          id?: string
          location?: string | null
          preferences?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      assessment_changes: {
        Row: {
          behavior_change_pct: number | null
          behavior_score: number | null
          belief_change_pct: number | null
          belief_score: number | null
          created_at: string | null
          emotion_change_pct: number | null
          emotion_score: number | null
          id: string | null
          prev_behavior_score: number | null
          prev_belief_score: number | null
          prev_emotion_score: number | null
          previous_assessment_id: string | null
          user_id: string | null
          version: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "wealth_block_assessments_previous_assessment_id_fkey"
            columns: ["previous_assessment_id"]
            isOneToOne: false
            referencedRelation: "assessment_changes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wealth_block_assessments_previous_assessment_id_fkey"
            columns: ["previous_assessment_id"]
            isOneToOne: false
            referencedRelation: "wealth_block_assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      human_coaches_public: {
        Row: {
          avatar_url: string | null
          badge_type: string | null
          bio: string | null
          case_studies: Json | null
          created_at: string | null
          display_order: number | null
          education: string | null
          experience_years: number | null
          id: string | null
          intro_video_url: string | null
          is_accepting_new: boolean | null
          is_verified: boolean | null
          name: string | null
          positive_rate: number | null
          price_tier_id: string | null
          price_tier_set_at: string | null
          rating: number | null
          rating_communication: number | null
          rating_helpfulness: number | null
          rating_professionalism: number | null
          specialties: string[] | null
          status: string | null
          title: string | null
          total_reviews: number | null
          total_sessions: number | null
          training_background: string | null
          trust_level: number | null
          updated_at: string | null
          user_id: string | null
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          badge_type?: string | null
          bio?: string | null
          case_studies?: Json | null
          created_at?: string | null
          display_order?: number | null
          education?: string | null
          experience_years?: number | null
          id?: string | null
          intro_video_url?: string | null
          is_accepting_new?: boolean | null
          is_verified?: boolean | null
          name?: string | null
          positive_rate?: number | null
          price_tier_id?: string | null
          price_tier_set_at?: string | null
          rating?: number | null
          rating_communication?: number | null
          rating_helpfulness?: number | null
          rating_professionalism?: number | null
          specialties?: string[] | null
          status?: string | null
          title?: string | null
          total_reviews?: number | null
          total_sessions?: number | null
          training_background?: string | null
          trust_level?: number | null
          updated_at?: string | null
          user_id?: string | null
          verified_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          badge_type?: string | null
          bio?: string | null
          case_studies?: Json | null
          created_at?: string | null
          display_order?: number | null
          education?: string | null
          experience_years?: number | null
          id?: string | null
          intro_video_url?: string | null
          is_accepting_new?: boolean | null
          is_verified?: boolean | null
          name?: string | null
          positive_rate?: number | null
          price_tier_id?: string | null
          price_tier_set_at?: string | null
          rating?: number | null
          rating_communication?: number | null
          rating_helpfulness?: number | null
          rating_professionalism?: number | null
          specialties?: string[] | null
          status?: string | null
          title?: string | null
          total_reviews?: number | null
          total_sessions?: number | null
          training_background?: string | null
          trust_level?: number | null
          updated_at?: string | null
          user_id?: string | null
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "human_coaches_price_tier_id_fkey"
            columns: ["price_tier_id"]
            isOneToOne: false
            referencedRelation: "coach_price_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      partners_public: {
        Row: {
          company_name: string | null
          contact_person: string | null
          default_entry_price: number | null
          default_entry_type: string | null
          default_product_type: string | null
          default_quota_amount: number | null
          id: string | null
          partner_code: string | null
          partner_expires_at: string | null
          partner_level: string | null
          partner_type: string | null
          selected_experience_packages: string[] | null
          status: string | null
          wecom_group_name: string | null
          wecom_group_qrcode_url: string | null
        }
        ComputedFields: never
        Insert: {
          company_name?: string | null
          contact_person?: string | null
          default_entry_price?: number | null
          default_entry_type?: string | null
          default_product_type?: string | null
          default_quota_amount?: number | null
          id?: string | null
          partner_code?: string | null
          partner_expires_at?: string | null
          partner_level?: string | null
          partner_type?: string | null
          selected_experience_packages?: string[] | null
          status?: string | null
          wecom_group_name?: string | null
          wecom_group_qrcode_url?: string | null
        }
        Update: {
          company_name?: string | null
          contact_person?: string | null
          default_entry_price?: number | null
          default_entry_type?: string | null
          default_product_type?: string | null
          default_quota_amount?: number | null
          id?: string | null
          partner_code?: string | null
          partner_expires_at?: string | null
          partner_level?: string | null
          partner_type?: string | null
          selected_experience_packages?: string[] | null
          status?: string | null
          wecom_group_name?: string | null
          wecom_group_qrcode_url?: string | null
        }
        Relationships: []
      }
      profiles_public: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          display_name: string | null
          id: string | null
          preferred_coach: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          display_name?: string | null
          id?: string | null
          preferred_coach?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          display_name?: string | null
          id?: string | null
          preferred_coach?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      add_coach_pending_balance: {
        Args: { p_amount: number; p_coach_id: string }
        Returns: undefined
      }
      add_coaching_balance: {
        Args: {
          p_bonus_amount?: number
          p_description?: string
          p_order_no?: string
          p_paid_amount: number
          p_user_id: string
        }
        Returns: {
          message: string
          new_balance: number
          success: boolean
        }[]
      }
      add_partner_pending_balance: {
        Args: { p_amount: number; p_partner_id: string }
        Returns: undefined
      }
      add_user_quota: {
        Args: { p_amount: number; p_user_id: string }
        Returns: {
          message: string
          new_remaining_quota: number
          success: boolean
        }[]
      }
      admin_apply_quota_recharge: {
        Args: {
          p_admin_user_id: string
          p_expiry_days?: number
          p_notes?: string
          p_package_type?: string
          p_quantity: number
          p_request_id: string
          p_target_user_id: string
        }
        Returns: {
          already_processed: boolean
          error_message: string
          new_remaining_quota: number
          new_total_quota: number
          status: string
        }[]
      }
      admin_get_quota_recharge_status: {
        Args: { p_request_id: string }
        Returns: {
          error_message: string
          found: boolean
          new_remaining_quota: number
          new_total_quota: number
          status: string
        }[]
      }
      approve_coach_application: {
        Args: {
          p_certification_ids: string[]
          p_coach_id: string
          p_final_tier_id: string
        }
        Returns: undefined
      }
      check_and_lock_broadcast: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      check_phone_exists: {
        Args: { p_country_code?: string; p_phone: string }
        Returns: boolean
      }
      cleanup_expired_wechat_login_scenes: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      confirm_coach_settlement: {
        Args: { p_amount: number; p_coach_id: string }
        Returns: undefined
      }
      confirm_partner_commission: {
        Args: { p_amount: number; p_partner_id: string }
        Returns: undefined
      }
      decrement_session_count: {
        Args: { p_session_id: string }
        Returns: undefined
      }
      deduct_coaching_balance: {
        Args: {
          p_amount: number
          p_appointment_id?: string
          p_description?: string
          p_user_id: string
        }
        Returns: {
          bonus_deducted: number
          message: string
          new_balance: number
          paid_deducted: number
          success: boolean
        }[]
      }
      deduct_user_quota: {
        Args: { p_amount?: number; p_user_id: string }
        Returns: {
          remaining_quota: number
        }[]
      }
      generate_assessment_claim_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_competitiveness_claim_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_emotion_health_claim_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_midlife_awakening_claim_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_partner_id_for_user: { Args: { p_user_id: string }; Returns: string }
      get_user_permissions: {
        Args: { p_user_id: string }
        Returns: {
          access_level: string
          access_value: string
          category: string
          feature_key: string
          feature_name: string
          package_name: string
        }[]
      }
      get_voice_max_duration: {
        Args: { p_feature_key: string; p_user_id: string }
        Returns: number
      }
      get_zhile_orders: {
        Args: Record<PropertyKey, never>
        Returns: {
          amount: number
          buyer_address: string
          buyer_name: string
          buyer_phone: string
          created_at: string
          id: string
          id_card_name: string
          id_card_number: string
          order_no: string
          paid_at: string
          pay_type: string
          product_name: string
          shipping_note: string
          shipping_status: string
          source: string
          status: string
          user_id: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_coach_invitation_count: {
        Args: { p_invitation_id: string }
        Returns: undefined
      }
      increment_session_count: {
        Args: { p_session_id: string }
        Returns: undefined
      }
      increment_teen_token_usage: {
        Args: { p_token: string }
        Returns: undefined
      }
      insert_family_photo_via_token: {
        Args: { p_caption?: string; p_photo_url: string; p_token: string }
        Returns: string
      }
      is_following: {
        Args: { follower: string; following: string }
        Returns: boolean
      }
      lookup_coach_invitation: {
        Args: { p_token: string }
        Returns: {
          default_certifications: Json
          default_service_name: string
          expires_at: string
          id: string
          invitee_name: string
          note: string
          status: string
          token: string
        }[]
      }
      lookup_partner_invitation: {
        Args: { p_invite_code: string }
        Returns: {
          invite_code: string
          invitee_name: string
          order_amount: number
          status: string
        }[]
      }
      refund_coaching_balance: {
        Args: {
          p_appointment_id?: string
          p_bonus_amount?: number
          p_description?: string
          p_paid_amount: number
          p_user_id: string
        }
        Returns: {
          message: string
          new_balance: number
          success: boolean
        }[]
      }
      reject_coach_application: {
        Args: { p_coach_id: string; p_reason: string }
        Returns: undefined
      }
      resolve_family_album_share: {
        Args: { p_token: string }
        Returns: {
          nickname: string
          target_user_id: string
        }[]
      }
      validate_teen_token: {
        Args: { p_token: string }
        Returns: {
          parent_user_id: string
          teen_nickname: string
          usage_count: number
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "user" | "content_admin" | "partner_admin"
      monitor_platform:
        | "web"
        | "mobile_browser"
        | "wechat"
        | "mini_program"
        | "unknown"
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
      app_role: ["admin", "user", "content_admin", "partner_admin"],
      monitor_platform: [
        "web",
        "mobile_browser",
        "wechat",
        "mini_program",
        "unknown",
      ],
    },
  },
} as const
