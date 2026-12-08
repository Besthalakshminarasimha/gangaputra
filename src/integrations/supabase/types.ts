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
      admin_carousel_updates: {
        Row: {
          content: string | null
          created_at: string
          description: string | null
          display_order: number | null
          id: string
          is_active: boolean | null
          media_type: string
          media_url: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          description?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          media_type: string
          media_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          content?: string | null
          created_at?: string
          description?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          media_type?: string
          media_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      agent_scheduled_tasks: {
        Row: {
          completed: boolean
          created_at: string
          description: string | null
          due_date: string | null
          email_recipient: string | null
          id: string
          source: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          created_at?: string
          description?: string | null
          due_date?: string | null
          email_recipient?: string | null
          id?: string
          source?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed?: boolean
          created_at?: string
          description?: string | null
          due_date?: string | null
          email_recipient?: string | null
          id?: string
          source?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      answers: {
        Row: {
          content: string
          created_at: string
          id: string
          question_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          question_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          question_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      autopilot_runs: {
        Row: {
          completed_at: string | null
          created_at: string
          error: string | null
          id: string
          logs: NonNullable<Json>
          mode: string
          objective: string
          plan: NonNullable<Json>
          started_at: string
          status: string
          summary: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          error?: string | null
          id?: string
          logs?: NonNullable<Json>
          mode?: string
          objective: string
          plan?: NonNullable<Json>
          started_at?: string
          status?: string
          summary?: string | null
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          error?: string | null
          id?: string
          logs?: NonNullable<Json>
          mode?: string
          objective?: string
          plan?: NonNullable<Json>
          started_at?: string
          status?: string
          summary?: string | null
          user_id?: string
        }
        Relationships: []
      }
      autopilot_templates: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          objective: string
          plan: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          objective: string
          plan?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          objective?: string
          plan?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      carousel_analytics: {
        Row: {
          created_at: string
          id: string
          update_id: string
          user_id: string | null
          view_type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          update_id: string
          user_id?: string | null
          view_type?: string
        }
        Update: {
          created_at?: string
          id?: string
          update_id?: string
          user_id?: string | null
          view_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "carousel_analytics_update_id_fkey"
            columns: ["update_id"]
            isOneToOne: false
            referencedRelation: "admin_carousel_updates"
            referencedColumns: ["id"]
          },
        ]
      }
      comet_agent_tasks: {
        Row: {
          citations: Json | null
          created_at: string
          error: string | null
          id: string
          objective: string
          result: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          citations?: Json | null
          created_at?: string
          error?: string | null
          id?: string
          objective: string
          result?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          citations?: Json | null
          created_at?: string
          error?: string | null
          id?: string
          objective?: string
          result?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      crop_cycles: {
        Row: {
          created_at: string
          cycle_name: string
          end_date: string | null
          id: string
          species: string | null
          start_date: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cycle_name: string
          end_date?: string | null
          id?: string
          species?: string | null
          start_date?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          cycle_name?: string
          end_date?: string | null
          id?: string
          species?: string | null
          start_date?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      crop_manuals: {
        Row: {
          content: string | null
          created_at: string
          description: string | null
          id: string
          image_urls: string[] | null
          name: string
          slug: string
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          description?: string | null
          id?: string
          image_urls?: string[] | null
          name: string
          slug: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string
          description?: string | null
          id?: string
          image_urls?: string[] | null
          name?: string
          slug?: string
          updated_at?: string
          video_url?: string | null
        }
        Relationships: []
      }
      daily_farm_logs: {
        Row: {
          created_at: string
          feed_quantity: number | null
          feed_type: string | null
          feeding_time: string | null
          id: string
          log_date: string
          mortality_count: number | null
          notes: string | null
          pond_id: string | null
          pond_observation: string | null
          symptoms: string | null
          updated_at: string
          user_id: string
          verification_status: string
          weather_observation: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          feed_quantity?: number | null
          feed_type?: string | null
          feeding_time?: string | null
          id?: string
          log_date?: string
          mortality_count?: number | null
          notes?: string | null
          pond_id?: string | null
          pond_observation?: string | null
          symptoms?: string | null
          updated_at?: string
          user_id: string
          verification_status?: string
          weather_observation?: string | null
        }
        Update: {
          created_at?: string
          feed_quantity?: number | null
          feed_type?: string | null
          feeding_time?: string | null
          id?: string
          log_date?: string
          mortality_count?: number | null
          notes?: string | null
          pond_id?: string | null
          pond_observation?: string | null
          symptoms?: string | null
          updated_at?: string
          user_id?: string
          verification_status?: string
          weather_observation?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "daily_farm_logs_pond_id_fkey"
            columns: ["pond_id"]
            isOneToOne: false
            referencedRelation: "ponds"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_updates: {
        Row: {
          created_at: string
          id: string
          is_active: boolean | null
          message: string
          target_audience: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          message: string
          target_audience?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          message?: string
          target_audience?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      diagnosis_history: {
        Row: {
          created_at: string
          diagnoses: NonNullable<Json>
          id: string
          image_url: string | null
          notes: string | null
          selected_diagnosis: string | null
          symptoms: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          diagnoses?: NonNullable<Json>
          id?: string
          image_url?: string | null
          notes?: string | null
          selected_diagnosis?: string | null
          symptoms?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          diagnoses?: NonNullable<Json>
          id?: string
          image_url?: string | null
          notes?: string | null
          selected_diagnosis?: string | null
          symptoms?: string | null
          user_id?: string
        }
        Relationships: []
      }
      diseases: {
        Row: {
          category: Database["public"]["Enums"]["disease_category"]
          created_at: string
          description: string | null
          id: string
          image_urls: string[] | null
          name: string
          prevention: string | null
          symptoms: string | null
          treatment: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: Database["public"]["Enums"]["disease_category"]
          created_at?: string
          description?: string | null
          id?: string
          image_urls?: string[] | null
          name: string
          prevention?: string | null
          symptoms?: string | null
          treatment?: string | null
          updated_at?: string
        }
        Update: {
          category?: Database["public"]["Enums"]["disease_category"]
          created_at?: string
          description?: string | null
          id?: string
          image_urls?: string[] | null
          name?: string
          prevention?: string | null
          symptoms?: string | null
          treatment?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      doctor_appointments: {
        Row: {
          appointment_date: string
          appointment_time: string
          created_at: string
          doctor_id: string
          id: string
          reason: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          appointment_date: string
          appointment_time: string
          created_at?: string
          doctor_id: string
          id?: string
          reason?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          appointment_date?: string
          appointment_time?: string
          created_at?: string
          doctor_id?: string
          id?: string
          reason?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "doctor_appointments_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      doctor_reviews: {
        Row: {
          appointment_id: string | null
          created_at: string
          doctor_id: string
          id: string
          rating: number
          review: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          appointment_id?: string | null
          created_at?: string
          doctor_id: string
          id?: string
          rating: number
          review?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          appointment_id?: string | null
          created_at?: string
          doctor_id?: string
          id?: string
          rating?: number
          review?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "doctor_reviews_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "doctor_appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doctor_reviews_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      doctors: {
        Row: {
          available_hours: string | null
          bio: string | null
          consultation_fee: number | null
          created_at: string
          email: string | null
          experience_years: number
          id: string
          image_url: string | null
          is_active: boolean | null
          languages: string[] | null
          location: string
          name: string
          phone: string | null
          qualification: string
          specialization: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          available_hours?: string | null
          bio?: string | null
          consultation_fee?: number | null
          created_at?: string
          email?: string | null
          experience_years?: number
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          languages?: string[] | null
          location: string
          name: string
          phone?: string | null
          qualification: string
          specialization: string
          updated_at?: string
        }
        Update: {
          available_hours?: string | null
          bio?: string | null
          consultation_fee?: number | null
          created_at?: string
          email?: string | null
          experience_years?: number
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          languages?: string[] | null
          location?: string
          name?: string
          phone?: string | null
          qualification?: string
          specialization?: string
          updated_at?: string
        }
        Relationships: []
      }
      farms: {
        Row: {
          created_at: string
          farm_name: string
          id: string
          location: string
          number_of_ponds: number
          passport_number: string | null
          passport_share_token: string
          updated_at: string
          user_id: string
          verification_status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          farm_name: string
          id?: string
          location: string
          number_of_ponds: number
          passport_number?: string | null
          passport_share_token?: string
          updated_at?: string
          user_id: string
          verification_status?: string
        }
        Update: {
          created_at?: string
          farm_name?: string
          id?: string
          location?: string
          number_of_ponds?: number
          passport_number?: string | null
          passport_share_token?: string
          updated_at?: string
          user_id?: string
          verification_status?: string
        }
        Relationships: []
      }
      fish_rates: {
        Row: {
          collected_by: string
          created_at: string
          date: string
          id: string
          location: string
          rate_per_kg: number
          source_name: string | null
          source_url: string | null
          species: string
          state: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          collected_by?: string
          created_at?: string
          date?: string
          id?: string
          location: string
          rate_per_kg: number
          source_name?: string | null
          source_url?: string | null
          species: string
          state: string
          updated_at?: string
        }
        Update: {
          collected_by?: string
          created_at?: string
          date?: string
          id?: string
          location?: string
          rate_per_kg?: number
          source_name?: string | null
          source_url?: string | null
          species?: string
          state?: string
          updated_at?: string
        }
        Relationships: []
      }
      hatcheries: {
        Row: {
          created_at: string
          email: string | null
          id: string
          is_active: boolean | null
          latitude: number | null
          location: string
          longitude: number | null
          name: string
          phone: string | null
          region: string
          species: string
          type: string
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean | null
          latitude?: number | null
          location: string
          longitude?: number | null
          name: string
          phone?: string | null
          region: string
          species: string
          type: string
          updated_at?: string
          website?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean | null
          latitude?: number | null
          location?: string
          longitude?: number | null
          name?: string
          phone?: string | null
          region?: string
          species?: string
          type?: string
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      health_reports: {
        Row: {
          created_at: string
          diagnoses: NonNullable<Json>
          doctors: NonNullable<Json>
          id: string
          image_url: string | null
          latitude: number | null
          longitude: number | null
          medicines: NonNullable<Json>
          share_token: string
          stores: NonNullable<Json>
          symptoms: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          diagnoses?: NonNullable<Json>
          doctors?: NonNullable<Json>
          id?: string
          image_url?: string | null
          latitude?: number | null
          longitude?: number | null
          medicines?: NonNullable<Json>
          share_token?: string
          stores?: NonNullable<Json>
          symptoms?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          diagnoses?: NonNullable<Json>
          doctors?: NonNullable<Json>
          id?: string
          image_url?: string | null
          latitude?: number | null
          longitude?: number | null
          medicines?: NonNullable<Json>
          share_token?: string
          stores?: NonNullable<Json>
          symptoms?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      job_applications: {
        Row: {
          applicant_id: string
          created_at: string
          id: string
          job_posting_id: string
          job_profile_id: string | null
          message: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          applicant_id: string
          created_at?: string
          id?: string
          job_posting_id: string
          job_profile_id?: string | null
          message?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          applicant_id?: string
          created_at?: string
          id?: string
          job_posting_id?: string
          job_profile_id?: string | null
          message?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_applications_job_posting_id_fkey"
            columns: ["job_posting_id"]
            isOneToOne: false
            referencedRelation: "job_postings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_applications_job_profile_id_fkey"
            columns: ["job_profile_id"]
            isOneToOne: false
            referencedRelation: "job_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      job_postings: {
        Row: {
          created_at: string
          description: string | null
          district: string
          employer_id: string
          id: string
          is_active: boolean | null
          job_type: string
          location: string
          salary_range: string | null
          skills_required: string[]
          state: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          district: string
          employer_id: string
          id?: string
          is_active?: boolean | null
          job_type?: string
          location: string
          salary_range?: string | null
          skills_required?: string[]
          state: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          district?: string
          employer_id?: string
          id?: string
          is_active?: boolean | null
          job_type?: string
          location?: string
          salary_range?: string | null
          skills_required?: string[]
          state?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      job_profiles: {
        Row: {
          age: number | null
          availability: string
          bio: string | null
          created_at: string
          district: string
          education: string | null
          email: string | null
          expected_salary: string | null
          experience_years: number
          full_name: string
          id: string
          is_active: boolean | null
          is_verified: boolean | null
          languages: string[] | null
          location: string
          phone: string
          profile_image_url: string | null
          skills: string[]
          state: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          age?: number | null
          availability?: string
          bio?: string | null
          created_at?: string
          district: string
          education?: string | null
          email?: string | null
          expected_salary?: string | null
          experience_years?: number
          full_name: string
          id?: string
          is_active?: boolean | null
          is_verified?: boolean | null
          languages?: string[] | null
          location: string
          phone: string
          profile_image_url?: string | null
          skills?: string[]
          state: string
          updated_at?: string
          user_id: string
        }
        Update: {
          age?: number | null
          availability?: string
          bio?: string | null
          created_at?: string
          district?: string
          education?: string | null
          email?: string | null
          expected_salary?: string | null
          experience_years?: number
          full_name?: string
          id?: string
          is_active?: boolean | null
          is_verified?: boolean | null
          languages?: string[] | null
          location?: string
          phone?: string
          profile_image_url?: string | null
          skills?: string[]
          state?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ledger_entries: {
        Row: {
          amount: number
          category: string
          created_at: string
          crop_cycle_id: string
          description: string | null
          entry_date: string
          entry_type: string
          id: string
          quantity_details: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category: string
          created_at?: string
          crop_cycle_id: string
          description?: string | null
          entry_date?: string
          entry_type: string
          id?: string
          quantity_details?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          crop_cycle_id?: string
          description?: string | null
          entry_date?: string
          entry_type?: string
          id?: string
          quantity_details?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ledger_entries_crop_cycle_id_fkey"
            columns: ["crop_cycle_id"]
            isOneToOne: false
            referencedRelation: "crop_cycles"
            referencedColumns: ["id"]
          },
        ]
      }
      loan_applications: {
        Row: {
          aadhaar_number: string | null
          admin_notes: string | null
          annual_revenue: number | null
          bank_account_number: string | null
          bank_id: string
          collateral_details: string | null
          created_at: string
          email: string | null
          existing_loans_amount: number | null
          farm_location: string
          farm_size_acres: number
          full_name: string
          id: string
          ifsc_code: string | null
          loan_amount_requested: number
          loan_purpose: string
          pan_number: string | null
          phone: string
          species_cultivated: string | null
          status: string
          updated_at: string
          user_id: string
          years_in_aquaculture: number | null
        }
        ComputedFields: never
        Insert: {
          aadhaar_number?: string | null
          admin_notes?: string | null
          annual_revenue?: number | null
          bank_account_number?: string | null
          bank_id: string
          collateral_details?: string | null
          created_at?: string
          email?: string | null
          existing_loans_amount?: number | null
          farm_location: string
          farm_size_acres: number
          full_name: string
          id?: string
          ifsc_code?: string | null
          loan_amount_requested: number
          loan_purpose: string
          pan_number?: string | null
          phone: string
          species_cultivated?: string | null
          status?: string
          updated_at?: string
          user_id: string
          years_in_aquaculture?: number | null
        }
        Update: {
          aadhaar_number?: string | null
          admin_notes?: string | null
          annual_revenue?: number | null
          bank_account_number?: string | null
          bank_id?: string
          collateral_details?: string | null
          created_at?: string
          email?: string | null
          existing_loans_amount?: number | null
          farm_location?: string
          farm_size_acres?: number
          full_name?: string
          id?: string
          ifsc_code?: string | null
          loan_amount_requested?: number
          loan_purpose?: string
          pan_number?: string | null
          phone?: string
          species_cultivated?: string | null
          status?: string
          updated_at?: string
          user_id?: string
          years_in_aquaculture?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "loan_applications_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "partner_banks"
            referencedColumns: ["id"]
          },
        ]
      }
      magazines: {
        Row: {
          content: string | null
          cover_image_url: string | null
          created_at: string
          description: string | null
          id: string
          pdf_url: string | null
          published_date: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          pdf_url?: string | null
          published_date?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          content?: string | null
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          pdf_url?: string | null
          published_date?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      medicines: {
        Row: {
          active_ingredient: string | null
          approved: boolean | null
          category: string
          created_at: string
          description: string | null
          dosage: string | null
          id: string
          image_url: string | null
          is_active: boolean | null
          manufacturer: string
          name: string
          price: number | null
          updated_at: string
          uses: string | null
        }
        ComputedFields: never
        Insert: {
          active_ingredient?: string | null
          approved?: boolean | null
          category: string
          created_at?: string
          description?: string | null
          dosage?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          manufacturer: string
          name: string
          price?: number | null
          updated_at?: string
          uses?: string | null
        }
        Update: {
          active_ingredient?: string | null
          approved?: boolean | null
          category?: string
          created_at?: string
          description?: string | null
          dosage?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          manufacturer?: string
          name?: string
          price?: number | null
          updated_at?: string
          uses?: string | null
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string
          created_at: string
          id: string
          is_read: boolean | null
          receiver_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          is_read?: boolean | null
          receiver_id: string
          sender_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_read?: boolean | null
          receiver_id?: string
          sender_id?: string
        }
        Relationships: []
      }
      notification_preferences: {
        Row: {
          created_at: string
          email_daily_updates: boolean | null
          email_price_alerts: boolean | null
          email_trade_alerts: boolean | null
          id: string
          push_daily_updates: boolean | null
          push_price_alerts: boolean | null
          push_trade_alerts: boolean | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_daily_updates?: boolean | null
          email_price_alerts?: boolean | null
          email_trade_alerts?: boolean | null
          id?: string
          push_daily_updates?: boolean | null
          push_price_alerts?: boolean | null
          push_trade_alerts?: boolean | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email_daily_updates?: boolean | null
          email_price_alerts?: boolean | null
          email_trade_alerts?: boolean | null
          id?: string
          push_daily_updates?: boolean | null
          push_price_alerts?: boolean | null
          push_trade_alerts?: boolean | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          data: Json | null
          id: string
          is_read: boolean | null
          message: string
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: Json | null
          id?: string
          is_read?: boolean | null
          message: string
          title: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          data?: Json | null
          id?: string
          is_read?: boolean | null
          message?: string
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      orders: {
        Row: {
          created_at: string
          id: string
          items: NonNullable<Json>
          notes: string | null
          phone: string | null
          shipping_address: string | null
          status: string
          total_amount: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          items: NonNullable<Json>
          notes?: string | null
          phone?: string | null
          shipping_address?: string | null
          status?: string
          total_amount: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          items?: NonNullable<Json>
          notes?: string | null
          phone?: string | null
          shipping_address?: string | null
          status?: string
          total_amount?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      partner_banks: {
        Row: {
          bank_name: string
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          description: string | null
          id: string
          interest_rate_max: number | null
          interest_rate_min: number | null
          is_active: boolean | null
          loan_types: string[] | null
          logo_url: string | null
          max_loan_amount: number | null
          min_loan_amount: number | null
          requirements: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bank_name: string
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          description?: string | null
          id?: string
          interest_rate_max?: number | null
          interest_rate_min?: number | null
          is_active?: boolean | null
          loan_types?: string[] | null
          logo_url?: string | null
          max_loan_amount?: number | null
          min_loan_amount?: number | null
          requirements?: string | null
          updated_at?: string
        }
        Update: {
          bank_name?: string
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          description?: string | null
          id?: string
          interest_rate_max?: number | null
          interest_rate_min?: number | null
          is_active?: boolean | null
          loan_types?: string[] | null
          logo_url?: string | null
          max_loan_amount?: number | null
          min_loan_amount?: number | null
          requirements?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      ponds: {
        Row: {
          area_acres: number | null
          created_at: string
          depth_meters: number | null
          farm_id: string
          id: string
          notes: string | null
          pond_name: string
          species: string | null
          status: string
          stocking_date: string | null
          stocking_quantity: number | null
          updated_at: string
          user_id: string
          verification_status: string
        }
        ComputedFields: never
        Insert: {
          area_acres?: number | null
          created_at?: string
          depth_meters?: number | null
          farm_id: string
          id?: string
          notes?: string | null
          pond_name: string
          species?: string | null
          status?: string
          stocking_date?: string | null
          stocking_quantity?: number | null
          updated_at?: string
          user_id: string
          verification_status?: string
        }
        Update: {
          area_acres?: number | null
          created_at?: string
          depth_meters?: number | null
          farm_id?: string
          id?: string
          notes?: string | null
          pond_name?: string
          species?: string | null
          status?: string
          stocking_date?: string | null
          stocking_quantity?: number | null
          updated_at?: string
          user_id?: string
          verification_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "ponds_farm_id_fkey"
            columns: ["farm_id"]
            isOneToOne: false
            referencedRelation: "farms"
            referencedColumns: ["id"]
          },
        ]
      }
      powermon_devices: {
        Row: {
          capacity: number
          created_at: string
          current_amps: number | null
          device_id: string
          id: string
          location: string
          status: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          capacity: number
          created_at?: string
          current_amps?: number | null
          device_id: string
          id?: string
          location: string
          status?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          capacity?: number
          created_at?: string
          current_amps?: number | null
          device_id?: string
          id?: string
          location?: string
          status?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          discount_price: number | null
          id: string
          image_urls: string[] | null
          in_stock: boolean | null
          name: string
          price: number
          specifications: Json | null
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          discount_price?: number | null
          id?: string
          image_urls?: string[] | null
          in_stock?: boolean | null
          name: string
          price: number
          specifications?: Json | null
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          discount_price?: number | null
          id?: string
          image_urls?: string[] | null
          in_stock?: boolean | null
          name?: string
          price?: number
          specifications?: Json | null
          updated_at?: string
          video_url?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      question_handshakes: {
        Row: {
          created_at: string
          id: string
          question_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          question_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          question_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "question_handshakes_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      question_saves: {
        Row: {
          created_at: string
          id: string
          question_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          question_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          question_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "question_saves_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      questions: {
        Row: {
          content: string
          created_at: string
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      refund_requests: {
        Row: {
          admin_notes: string | null
          amount: number
          created_at: string
          id: string
          order_id: string
          reason: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          amount: number
          created_at?: string
          id?: string
          order_id: string
          reason?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          amount?: number
          created_at?: string
          id?: string
          order_id?: string
          reason?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "refund_requests_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      sell_crop_requests: {
        Row: {
          address: string
          admin_notes: string | null
          count: number
          created_at: string
          crop_type: string
          district: string
          expected_price_per_kg: number | null
          id: string
          phone_number: string | null
          pickup_date: string
          preferred_contact_time: string | null
          quantity_tons: number
          state: string
          status: string
          total_value_estimate: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address: string
          admin_notes?: string | null
          count: number
          created_at?: string
          crop_type: string
          district: string
          expected_price_per_kg?: number | null
          id?: string
          phone_number?: string | null
          pickup_date: string
          preferred_contact_time?: string | null
          quantity_tons: number
          state: string
          status?: string
          total_value_estimate?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string
          admin_notes?: string | null
          count?: number
          created_at?: string
          crop_type?: string
          district?: string
          expected_price_per_kg?: number | null
          id?: string
          phone_number?: string | null
          pickup_date?: string
          preferred_contact_time?: string | null
          quantity_tons?: number
          state?: string
          status?: string
          total_value_estimate?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      service_requests: {
        Row: {
          created_at: string
          id: string
          status: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          status?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          status?: string | null
          user_id?: string
        }
        Relationships: []
      }
      shrimp_rates: {
        Row: {
          collected_by: string
          count_range: string
          created_at: string
          date: string
          id: string
          location: string
          rate_per_kg: number
          source_name: string | null
          source_url: string | null
          state: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          collected_by?: string
          count_range: string
          created_at?: string
          date?: string
          id?: string
          location?: string
          rate_per_kg: number
          source_name?: string | null
          source_url?: string | null
          state?: string
          updated_at?: string
        }
        Update: {
          collected_by?: string
          count_range?: string
          created_at?: string
          date?: string
          id?: string
          location?: string
          rate_per_kg?: number
          source_name?: string | null
          source_url?: string | null
          state?: string
          updated_at?: string
        }
        Relationships: []
      }
      site_content: {
        Row: {
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      skill_endorsements: {
        Row: {
          created_at: string
          endorser_id: string
          id: string
          job_profile_id: string
          skill: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          endorser_id: string
          id?: string
          job_profile_id: string
          skill: string
        }
        Update: {
          created_at?: string
          endorser_id?: string
          id?: string
          job_profile_id?: string
          skill?: string
        }
        Relationships: [
          {
            foreignKeyName: "skill_endorsements_job_profile_id_fkey"
            columns: ["job_profile_id"]
            isOneToOne: false
            referencedRelation: "job_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_bookmarks: {
        Row: {
          content_id: string
          content_type: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content_id: string
          content_type: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          content_id?: string
          content_type?: string
          created_at?: string
          id?: string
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
      water_quality_logs: {
        Row: {
          ammonia: number | null
          created_at: string
          dissolved_oxygen: number | null
          id: string
          nitrite: number | null
          notes: string | null
          ph: number | null
          pond_id: string
          recorded_at: string
          salinity: number | null
          source: string
          temperature: number | null
          updated_at: string
          user_id: string
          verification_status: string
        }
        ComputedFields: never
        Insert: {
          ammonia?: number | null
          created_at?: string
          dissolved_oxygen?: number | null
          id?: string
          nitrite?: number | null
          notes?: string | null
          ph?: number | null
          pond_id: string
          recorded_at?: string
          salinity?: number | null
          source?: string
          temperature?: number | null
          updated_at?: string
          user_id: string
          verification_status?: string
        }
        Update: {
          ammonia?: number | null
          created_at?: string
          dissolved_oxygen?: number | null
          id?: string
          nitrite?: number | null
          notes?: string | null
          ph?: number | null
          pond_id?: string
          recorded_at?: string
          salinity?: number | null
          source?: string
          temperature?: number | null
          updated_at?: string
          user_id?: string
          verification_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "water_quality_logs_pond_id_fkey"
            columns: ["pond_id"]
            isOneToOne: false
            referencedRelation: "ponds"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_farm_passport: { Args: { _number: string }; Returns: Json }
      get_public_community_answers: {
        Args: { _question_id: string }
        Returns: {
          author_name: string
          content: string
          created_at: string
          id: string
          question_id: string
        }[]
      }
      get_public_community_counts: {
        Args: Record<PropertyKey, never>
        Returns: {
          answer_count: number
          handshake_count: number
          question_id: string
        }[]
      }
      get_public_community_questions: {
        Args: Record<PropertyKey, never>
        Returns: {
          author_name: string
          content: string
          created_at: string
          id: string
          title: string
        }[]
      }
      get_public_doctor_reviews: {
        Args: Record<PropertyKey, never>
        Returns: {
          doctor_id: string
          id: string
          rating: number
          review: string
        }[]
      }
      get_public_skill_endorsement_counts: {
        Args: Record<PropertyKey, never>
        Returns: {
          endorsement_count: number
          job_profile_id: string
          skill: string
        }[]
      }
      get_shared_health_report: {
        Args: { _token: string }
        Returns: {
          created_at: string
          diagnoses: Json
          doctors: Json
          id: string
          image_url: string
          medicines: Json
          symptoms: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      content_category: "disease" | "magazine" | "crop_manual" | "product"
      disease_category: "shrimp" | "fish"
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
      app_role: ["admin", "moderator", "user"],
      content_category: ["disease", "magazine", "crop_manual", "product"],
      disease_category: ["shrimp", "fish"],
    },
  },
} as const
