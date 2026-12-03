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
      admin_access: {
        Row: {
          identity: string
          role: string
        }
        ComputedFields: never
        Insert: {
          identity: string
          role?: string
        }
        Update: {
          identity?: string
          role?: string
        }
        Relationships: []
      }
      bank_settings: {
        Row: {
          account_name: string
          account_number: string
          bank_name: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_name: string
          account_number: string
          bank_name: string
          id?: string
          updated_at?: string
        }
        Update: {
          account_name?: string
          account_number?: string
          bank_name?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      login_attempts: {
        Row: {
          attempt_key: string
          failures: number
          locked_until: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempt_key: string
          failures?: number
          locked_until?: string | null
          updated_at?: string
        }
        Update: {
          attempt_key?: string
          failures?: number
          locked_until?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          color_code: string | null
          color_name: string | null
          created_at: string
          id: string
          image_url: string | null
          order_id: string
          product_id: string | null
          product_name: string
          profit_hidden: number
          qty: number
          selling_price: number
        }
        ComputedFields: never
        Insert: {
          color_code?: string | null
          color_name?: string | null
          created_at?: string
          id?: string
          image_url?: string | null
          order_id: string
          product_id?: string | null
          product_name: string
          profit_hidden: number
          qty: number
          selling_price: number
        }
        Update: {
          color_code?: string | null
          color_name?: string | null
          created_at?: string
          id?: string
          image_url?: string | null
          order_id?: string
          product_id?: string | null
          product_name?: string
          profit_hidden?: number
          qty?: number
          selling_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "public_products"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          address: string
          country: string
          created_at: string
          customer_email: string | null
          customer_name: string
          delivery_fee: number
          estimated_delivery: string | null
          fulfillment_status: string
          id: string
          order_ref: string | null
          paystack_ref: string | null
          phone: string
          region: string | null
          state: string | null
          status: string
          subtotal: number
          total: number
          town: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          address: string
          country?: string
          created_at?: string
          customer_email?: string | null
          customer_name: string
          delivery_fee?: number
          estimated_delivery?: string | null
          fulfillment_status?: string
          id?: string
          order_ref?: string | null
          paystack_ref?: string | null
          phone: string
          region?: string | null
          state?: string | null
          status?: string
          subtotal?: number
          total: number
          town?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          address?: string
          country?: string
          created_at?: string
          customer_email?: string | null
          customer_name?: string
          delivery_fee?: number
          estimated_delivery?: string | null
          fulfillment_status?: string
          id?: string
          order_ref?: string | null
          paystack_ref?: string | null
          phone?: string
          region?: string | null
          state?: string | null
          status?: string
          subtotal?: number
          total?: number
          town?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      product_private: {
        Row: {
          cost_confirmed: boolean
          cost_price_private: number
          delivery_cost: number
          product_id: string
          supplier_id: string | null
        }
        ComputedFields: never
        Insert: {
          cost_confirmed?: boolean
          cost_price_private: number
          delivery_cost?: number
          product_id: string
          supplier_id?: string | null
        }
        Update: {
          cost_confirmed?: boolean
          cost_price_private?: number
          delivery_cost?: number
          product_id?: string
          supplier_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_private_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: true
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_private_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: true
            referencedRelation: "public_products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_private_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category: string
          colors: NonNullable<Json>
          created_at: string
          description: string | null
          estimated_price: boolean
          hidden: boolean
          id: string
          image_url: string | null
          images: string[]
          name: string
          old_price: number | null
          rating: number
          selling_price: number
          sold_count: number
          stock: number
          supplier_name: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          colors?: NonNullable<Json>
          created_at?: string
          description?: string | null
          estimated_price?: boolean
          hidden?: boolean
          id?: string
          image_url?: string | null
          images?: string[]
          name: string
          old_price?: number | null
          rating?: number
          selling_price: number
          sold_count?: number
          stock?: number
          supplier_name?: string | null
        }
        Update: {
          category?: string
          colors?: NonNullable<Json>
          created_at?: string
          description?: string | null
          estimated_price?: boolean
          hidden?: boolean
          id?: string
          image_url?: string | null
          images?: string[]
          name?: string
          old_price?: number | null
          rating?: number
          selling_price?: number
          sold_count?: number
          stock?: number
          supplier_name?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          address: string | null
          created_at: string
          email: string | null
          full_name: string
          id: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      store_settings: {
        Row: {
          delivery_fees: NonNullable<Json>
          id: string
          shop_name: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          delivery_fees?: NonNullable<Json>
          id?: string
          shop_name?: string
          whatsapp?: string
        }
        Update: {
          delivery_fees?: NonNullable<Json>
          id?: string
          shop_name?: string
          whatsapp?: string
        }
        Relationships: []
      }
      suppliers: {
        Row: {
          business_name: string
          cost_price: number | null
          created_at: string
          id: string
          location: string | null
          supplies: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          business_name: string
          cost_price?: number | null
          created_at?: string
          id?: string
          location?: string | null
          supplies?: string | null
          whatsapp?: string | null
        }
        Update: {
          business_name?: string
          cost_price?: number | null
          created_at?: string
          id?: string
          location?: string | null
          supplies?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      support_messages: {
        Row: {
          created_at: string
          customer_name: string
          id: string
          message: string
          order_ref: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_name: string
          id?: string
          message: string
          order_ref?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          customer_name?: string
          id?: string
          message?: string
          order_ref?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_access: {
        Row: {
          blocked: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blocked?: boolean
          user_id: string
        }
        Update: {
          blocked?: boolean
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
          role?: Database["public"]["Enums"]["app_role"]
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
    }
    Views: {
      public_products: {
        Row: {
          category: string | null
          colors: Json | null
          created_at: string | null
          description: string | null
          id: string | null
          image_url: string | null
          images: string[] | null
          name: string | null
          old_price: number | null
          rating: number | null
          selling_price: number | null
          sold_count: number | null
          stock: number | null
          supplier_name: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          colors?: Json | null
          created_at?: string | null
          description?: string | null
          id?: string | null
          image_url?: string | null
          images?: string[] | null
          name?: string | null
          old_price?: number | null
          rating?: number | null
          selling_price?: number | null
          sold_count?: number | null
          stock?: number | null
          supplier_name?: string | null
        }
        Update: {
          category?: string | null
          colors?: Json | null
          created_at?: string | null
          description?: string | null
          id?: string | null
          image_url?: string | null
          images?: string[] | null
          name?: string | null
          old_price?: number | null
          rating?: number | null
          selling_price?: number | null
          sold_count?: number | null
          stock?: number | null
          supplier_name?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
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
