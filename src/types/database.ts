export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      tenants: {
        Row: {
          id: string
          name: string
          slug: string
          business_type: string
          subdomain: string | null
          custom_domain: string | null
          logo_url: string | null
          brand_colors: Json | null
          created_at: string
          updated_at: string
          deleted_at: string | null
        }
        Insert: {
          id?: string
          name: string
          slug: string
          business_type: string
          subdomain?: string | null
          custom_domain?: string | null
          logo_url?: string | null
          brand_colors?: Json | null
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          business_type?: string
          subdomain?: string | null
          custom_domain?: string | null
          logo_url?: string | null
          brand_colors?: Json | null
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
      }
      profiles: {
        Row: {
          id: string
          user_id: string
          tenant_id: string
          role: string
          full_name: string
          avatar_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          tenant_id: string
          role: string
          full_name: string
          avatar_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          tenant_id?: string
          role?: string
          full_name?: string
          avatar_url?: string | null
          created_at?: string
        }
      }
      categories: {
        Row: {
          id: string
          tenant_id: string
          name: string
          slug: string
          description: string | null
          image_url: string | null
          parent_id: string | null
          is_featured: boolean
          sort_order: number
          created_at: string
        }
        Insert: {
          id?: string
          tenant_id: string
          name: string
          slug: string
          description?: string | null
          image_url?: string | null
          parent_id?: string | null
          is_featured?: boolean
          sort_order?: number
          created_at?: string
        }
        Update: {
          id?: string
          tenant_id?: string
          name?: string
          slug?: string
          description?: string | null
          image_url?: string | null
          parent_id?: string | null
          is_featured?: boolean
          sort_order?: number
          created_at?: string
        }
      }
      products: {
        Row: {
          id: string
          tenant_id: string
          name: string
          slug: string
          description: string | null
          short_description: string | null
          sku: string | null
          barcode: string | null
          cost_price: number | null
          selling_price: number
          discount_percent: number | null
          tax_rate: number | null
          stock_quantity: number
          low_stock_threshold: number | null
          status: string
          is_featured: boolean
          is_new_arrival: boolean
          is_best_seller: boolean
          category_id: string | null
          brand: string | null
          images: Json
          weight: number | null
          dimensions: Json | null
          product_type: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          tenant_id: string
          name: string
          slug: string
          description?: string | null
          short_description?: string | null
          sku?: string | null
          barcode?: string | null
          cost_price?: number | null
          selling_price: number
          discount_percent?: number | null
          tax_rate?: number | null
          stock_quantity?: number
          low_stock_threshold?: number | null
          status?: string
          is_featured?: boolean
          is_new_arrival?: boolean
          is_best_seller?: boolean
          category_id?: string | null
          brand?: string | null
          images?: Json
          weight?: number | null
          dimensions?: Json | null
          product_type?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          tenant_id?: string
          name?: string
          slug?: string
          description?: string | null
          short_description?: string | null
          sku?: string | null
          barcode?: string | null
          cost_price?: number | null
          selling_price?: number
          discount_percent?: number | null
          tax_rate?: number | null
          stock_quantity?: number
          low_stock_threshold?: number | null
          status?: string
          is_featured?: boolean
          is_new_arrival?: boolean
          is_best_seller?: boolean
          category_id?: string | null
          brand?: string | null
          images?: Json
          weight?: number | null
          dimensions?: Json | null
          product_type?: string
          created_at?: string
          updated_at?: string
        }
      }
      product_variants: {
        Row: {
          id: string
          product_id: string
          name: string
          sku: string | null
          price: number | null
          stock: number
          attributes: Json
        }
        Insert: {
          id?: string
          product_id: string
          name: string
          sku?: string | null
          price?: number | null
          stock?: number
          attributes?: Json
        }
        Update: {
          id?: string
          product_id?: string
          name?: string
          sku?: string | null
          price?: number | null
          stock?: number
          attributes?: Json
        }
      }
      orders: {
        Row: {
          id: string
          tenant_id: string
          order_number: string
          customer_id: string | null
          status: string
          payment_status: string
          payment_method: string | null
          subtotal: number
          tax_total: number
          discount_total: number
          total: number
          notes: string | null
          delivery_address: Json | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          tenant_id: string
          order_number: string
          customer_id?: string | null
          status?: string
          payment_status?: string
          payment_method?: string | null
          subtotal?: number
          tax_total?: number
          discount_total?: number
          total?: number
          notes?: string | null
          delivery_address?: Json | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          tenant_id?: string
          order_number?: string
          customer_id?: string | null
          status?: string
          payment_status?: string
          payment_method?: string | null
          subtotal?: number
          tax_total?: number
          discount_total?: number
          total?: number
          notes?: string | null
          delivery_address?: Json | null
          created_at?: string
          updated_at?: string
        }
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          product_id: string
          variant_id: string | null
          quantity: number
          unit_price: number
          total_price: number
          special_instructions: string | null
        }
        Insert: {
          id?: string
          order_id: string
          product_id: string
          variant_id?: string | null
          quantity?: number
          unit_price: number
          total_price: number
          special_instructions?: string | null
        }
        Update: {
          id?: string
          order_id?: string
          product_id?: string
          variant_id?: string | null
          quantity?: number
          unit_price?: number
          total_price?: number
          special_instructions?: string | null
        }
      }
      customers: {
        Row: {
          id: string
          tenant_id: string
          email: string | null
          phone: string | null
          full_name: string
          loyalty_points: number
          notes: string | null
          tags: Json
          addresses: Json
          created_at: string
        }
        Insert: {
          id?: string
          tenant_id: string
          email?: string | null
          phone?: string | null
          full_name: string
          loyalty_points?: number
          notes?: string | null
          tags?: Json
          addresses?: Json
          created_at?: string
        }
        Update: {
          id?: string
          tenant_id?: string
          email?: string | null
          phone?: string | null
          full_name?: string
          loyalty_points?: number
          notes?: string | null
          tags?: Json
          addresses?: Json
          created_at?: string
        }
      }
      inventory_movements: {
        Row: {
          id: string
          product_id: string
          quantity_change: number
          type: string
          note: string | null
          created_at: string
        }
        Insert: {
          id?: string
          product_id: string
          quantity_change: number
          type: string
          note?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          product_id?: string
          quantity_change?: number
          type?: string
          note?: string | null
          created_at?: string
        }
      }
      suppliers: {
        Row: {
          id: string
          tenant_id: string
          name: string
          contact: string | null
          email: string | null
          phone: string | null
          address: string | null
        }
        Insert: {
          id?: string
          tenant_id: string
          name: string
          contact?: string | null
          email?: string | null
          phone?: string | null
          address?: string | null
        }
        Update: {
          id?: string
          tenant_id?: string
          name?: string
          contact?: string | null
          email?: string | null
          phone?: string | null
          address?: string | null
        }
      }
      pages: {
        Row: {
          id: string
          tenant_id: string
          title: string
          slug: string
          content: Json
          seo: Json | null
          is_published: boolean
          created_at: string
        }
        Insert: {
          id?: string
          tenant_id: string
          title: string
          slug: string
          content?: Json
          seo?: Json | null
          is_published?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          tenant_id?: string
          title?: string
          slug?: string
          content?: Json
          seo?: Json | null
          is_published?: boolean
          created_at?: string
        }
      }
      blogs: {
        Row: {
          id: string
          tenant_id: string
          title: string
          slug: string
          content: string
          excerpt: string | null
          featured_image: string | null
          seo: Json | null
          published_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          tenant_id: string
          title: string
          slug: string
          content: string
          excerpt?: string | null
          featured_image?: string | null
          seo?: Json | null
          published_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          tenant_id?: string
          title?: string
          slug?: string
          content?: string
          excerpt?: string | null
          featured_image?: string | null
          seo?: Json | null
          published_at?: string | null
          created_at?: string
        }
      }
      banners: {
        Row: {
          id: string
          tenant_id: string
          title: string
          image_url: string
          link_url: string | null
          position: string
          sort_order: number
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          tenant_id: string
          title: string
          image_url: string
          link_url?: string | null
          position?: string
          sort_order?: number
          is_active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          tenant_id?: string
          title?: string
          image_url?: string
          link_url?: string | null
          position?: string
          sort_order?: number
          is_active?: boolean
          created_at?: string
        }
      }
      announcements: {
        Row: {
          id: string
          tenant_id: string
          message: string
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          tenant_id: string
          message: string
          is_active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          tenant_id?: string
          message?: string
          is_active?: boolean
          created_at?: string
        }
      }
      testimonials: {
        Row: {
          id: string
          tenant_id: string
          customer_name: string
          content: string
          rating: number | null
          image_url: string | null
        }
        Insert: {
          id?: string
          tenant_id: string
          customer_name: string
          content: string
          rating?: number | null
          image_url?: string | null
        }
        Update: {
          id?: string
          tenant_id?: string
          customer_name?: string
          content?: string
          rating?: number | null
          image_url?: string | null
        }
      }
      settings: {
        Row: {
          id: string
          tenant_id: string
          key: string
          value: Json
          category: string
        }
        Insert: {
          id?: string
          tenant_id: string
          key: string
          value?: Json
          category: string
        }
        Update: {
          id?: string
          tenant_id?: string
          key?: string
          value?: Json
          category?: string
        }
      }
      invitations: {
        Row: {
          id: string
          tenant_id: string
          email: string
          role: string
          token: string
          expires_at: string
          created_at: string
        }
        Insert: {
          id?: string
          tenant_id: string
          email: string
          role: string
          token: string
          expires_at: string
          created_at?: string
        }
        Update: {
          id?: string
          tenant_id?: string
          email?: string
          role?: string
          token?: string
          expires_at?: string
          created_at?: string
        }
      }
      product_types: {
        Row: {
          id: string
          tenant_id: string
          name: string
          config: Json
        }
        Insert: {
          id?: string
          tenant_id: string
          name: string
          config?: Json
        }
        Update: {
          id?: string
          tenant_id?: string
          name?: string
          config?: Json
        }
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}
