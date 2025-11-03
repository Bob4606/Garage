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
      bookings: {
        Row: {
          booking_number: string
          booking_type: string
          car_id: string | null
          created_at: string | null
          customer_email: string
          customer_name: string
          customer_phone: string | null
          customization_details: Json | null
          deposit_amount: number | null
          duration_days: number | null
          id: string
          preferred_date: string | null
          receipt_generated_at: string | null
          special_requests: string | null
          status: string | null
          total_amount: number | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          booking_number: string
          booking_type: string
          car_id?: string | null
          created_at?: string | null
          customer_email: string
          customer_name: string
          customer_phone?: string | null
          customization_details?: Json | null
          deposit_amount?: number | null
          duration_days?: number | null
          id?: string
          preferred_date?: string | null
          receipt_generated_at?: string | null
          special_requests?: string | null
          status?: string | null
          total_amount?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          booking_number?: string
          booking_type?: string
          car_id?: string | null
          created_at?: string | null
          customer_email?: string
          customer_name?: string
          customer_phone?: string | null
          customization_details?: Json | null
          deposit_amount?: number | null
          duration_days?: number | null
          id?: string
          preferred_date?: string | null
          receipt_generated_at?: string | null
          special_requests?: string | null
          status?: string | null
          total_amount?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bookings_car_id_fkey"
            columns: ["car_id"]
            isOneToOne: false
            referencedRelation: "cars"
            referencedColumns: ["id"]
          },
        ]
      }
      car_spare_parts: {
        Row: {
          car_id: string | null
          compatibility_notes: string | null
          created_at: string | null
          id: string
          installation_complexity: string | null
          spare_part_id: string | null
        }
        Insert: {
          car_id?: string | null
          compatibility_notes?: string | null
          created_at?: string | null
          id?: string
          installation_complexity?: string | null
          spare_part_id?: string | null
        }
        Update: {
          car_id?: string | null
          compatibility_notes?: string | null
          created_at?: string | null
          id?: string
          installation_complexity?: string | null
          spare_part_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "car_spare_parts_car_id_fkey"
            columns: ["car_id"]
            isOneToOne: false
            referencedRelation: "cars"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "car_spare_parts_spare_part_id_fkey"
            columns: ["spare_part_id"]
            isOneToOne: false
            referencedRelation: "spare_parts"
            referencedColumns: ["id"]
          },
        ]
      }
      cars: {
        Row: {
          acceleration: string | null
          available_colors: Json | null
          available_trims: Json | null
          available_wheels: Json | null
          base_price: number
          category: string | null
          celebrity_owners: Json | null
          created_at: string | null
          customization_options: Json | null
          cylinders: number | null
          description: string | null
          displacement: number | null
          drivetrain: string | null
          engine_specs: string | null
          engine_type: string | null
          featured: boolean | null
          fuel_type: string | null
          gallery_images: Json | null
          height_mm: number | null
          heritage_story: string | null
          horsepower: number | null
          id: string
          image_urls: Json | null
          length_mm: number | null
          limited_edition: boolean | null
          model_name: string
          production_year_end: number | null
          production_year_start: number | null
          rarity_level: string | null
          stock_quantity: number | null
          top_speed: number | null
          torque: number | null
          transmission: string | null
          units_produced: number | null
          updated_at: string | null
          video_url: string | null
          weight_kg: number | null
          width_mm: number | null
          year: number
        }
        Insert: {
          acceleration?: string | null
          available_colors?: Json | null
          available_trims?: Json | null
          available_wheels?: Json | null
          base_price: number
          category?: string | null
          celebrity_owners?: Json | null
          created_at?: string | null
          customization_options?: Json | null
          cylinders?: number | null
          description?: string | null
          displacement?: number | null
          drivetrain?: string | null
          engine_specs?: string | null
          engine_type?: string | null
          featured?: boolean | null
          fuel_type?: string | null
          gallery_images?: Json | null
          height_mm?: number | null
          heritage_story?: string | null
          horsepower?: number | null
          id?: string
          image_urls?: Json | null
          length_mm?: number | null
          limited_edition?: boolean | null
          model_name: string
          production_year_end?: number | null
          production_year_start?: number | null
          rarity_level?: string | null
          stock_quantity?: number | null
          top_speed?: number | null
          torque?: number | null
          transmission?: string | null
          units_produced?: number | null
          updated_at?: string | null
          video_url?: string | null
          weight_kg?: number | null
          width_mm?: number | null
          year: number
        }
        Update: {
          acceleration?: string | null
          available_colors?: Json | null
          available_trims?: Json | null
          available_wheels?: Json | null
          base_price?: number
          category?: string | null
          celebrity_owners?: Json | null
          created_at?: string | null
          customization_options?: Json | null
          cylinders?: number | null
          description?: string | null
          displacement?: number | null
          drivetrain?: string | null
          engine_specs?: string | null
          engine_type?: string | null
          featured?: boolean | null
          fuel_type?: string | null
          gallery_images?: Json | null
          height_mm?: number | null
          heritage_story?: string | null
          horsepower?: number | null
          id?: string
          image_urls?: Json | null
          length_mm?: number | null
          limited_edition?: boolean | null
          model_name?: string
          production_year_end?: number | null
          production_year_start?: number | null
          rarity_level?: string | null
          stock_quantity?: number | null
          top_speed?: number | null
          torque?: number | null
          transmission?: string | null
          units_produced?: number | null
          updated_at?: string | null
          video_url?: string | null
          weight_kg?: number | null
          width_mm?: number | null
          year?: number
        }
        Relationships: []
      }
      inquiries: {
        Row: {
          car_id: string | null
          created_at: string | null
          email: string
          id: string
          message: string
          name: string
          phone: string | null
          status: string | null
          user_id: string | null
        }
        Insert: {
          car_id?: string | null
          created_at?: string | null
          email: string
          id?: string
          message: string
          name: string
          phone?: string | null
          status?: string | null
          user_id?: string | null
        }
        Update: {
          car_id?: string | null
          created_at?: string | null
          email?: string
          id?: string
          message?: string
          name?: string
          phone?: string | null
          status?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inquiries_car_id_fkey"
            columns: ["car_id"]
            isOneToOne: false
            referencedRelation: "cars"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inquiries_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string | null
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      saved_builds: {
        Row: {
          build_name: string
          car_id: string
          configuration: Json
          created_at: string | null
          id: string
          total_price: number
          updated_at: string | null
          user_id: string
        }
        Insert: {
          build_name: string
          car_id: string
          configuration: Json
          created_at?: string | null
          id?: string
          total_price: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          build_name?: string
          car_id?: string
          configuration?: Json
          created_at?: string | null
          id?: string
          total_price?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_builds_car_id_fkey"
            columns: ["car_id"]
            isOneToOne: false
            referencedRelation: "cars"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "saved_builds_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      spare_parts: {
        Row: {
          base_price: number
          category: string
          created_at: string | null
          description: string | null
          id: string
          image_url: string | null
          is_premium_variant: boolean | null
          manufacturer: string | null
          part_name: string
          part_number: string
          premium_price: number | null
          specifications: Json | null
          stock_quantity: number | null
          stock_status: string | null
          updated_at: string | null
          warranty_months: number | null
        }
        Insert: {
          base_price: number
          category: string
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_premium_variant?: boolean | null
          manufacturer?: string | null
          part_name: string
          part_number: string
          premium_price?: number | null
          specifications?: Json | null
          stock_quantity?: number | null
          stock_status?: string | null
          updated_at?: string | null
          warranty_months?: number | null
        }
        Update: {
          base_price?: number
          category?: string
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_premium_variant?: boolean | null
          manufacturer?: string | null
          part_name?: string
          part_number?: string
          premium_price?: number | null
          specifications?: Json | null
          stock_quantity?: number | null
          stock_status?: string | null
          updated_at?: string | null
          warranty_months?: number | null
        }
        Relationships: []
      }
      test_drives: {
        Row: {
          car_id: string
          created_at: string | null
          id: string
          notes: string | null
          preferred_date: string
          status: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          car_id: string
          created_at?: string | null
          id?: string
          notes?: string | null
          preferred_date: string
          status?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          car_id?: string
          created_at?: string | null
          id?: string
          notes?: string | null
          preferred_date?: string
          status?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "test_drives_car_id_fkey"
            columns: ["car_id"]
            isOneToOne: false
            referencedRelation: "cars"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "test_drives_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      generate_booking_number: { Args: never; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "customer"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      app_role: ["admin", "customer"],
    },
  },
} as const
