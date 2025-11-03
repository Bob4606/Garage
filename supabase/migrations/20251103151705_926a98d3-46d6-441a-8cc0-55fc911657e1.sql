-- Extend cars table with comprehensive luxury automotive data
ALTER TABLE public.cars
ADD COLUMN IF NOT EXISTS category text CHECK (category IN ('vintage', 'classic', 'modern_luxury', 'concept', 'latest')) DEFAULT 'modern_luxury',
ADD COLUMN IF NOT EXISTS rarity_level text CHECK (rarity_level IN ('common', 'rare', 'ultra_rare', 'one_of_one')) DEFAULT 'common',
ADD COLUMN IF NOT EXISTS engine_type text,
ADD COLUMN IF NOT EXISTS transmission text,
ADD COLUMN IF NOT EXISTS drivetrain text,
ADD COLUMN IF NOT EXISTS fuel_type text,
ADD COLUMN IF NOT EXISTS cylinders integer,
ADD COLUMN IF NOT EXISTS displacement numeric,
ADD COLUMN IF NOT EXISTS weight_kg numeric,
ADD COLUMN IF NOT EXISTS length_mm numeric,
ADD COLUMN IF NOT EXISTS width_mm numeric,
ADD COLUMN IF NOT EXISTS height_mm numeric,
ADD COLUMN IF NOT EXISTS production_year_start integer,
ADD COLUMN IF NOT EXISTS production_year_end integer,
ADD COLUMN IF NOT EXISTS limited_edition boolean DEFAULT false,
ADD COLUMN IF NOT EXISTS units_produced integer,
ADD COLUMN IF NOT EXISTS customization_options jsonb DEFAULT '[]'::jsonb,
ADD COLUMN IF NOT EXISTS gallery_images jsonb DEFAULT '[]'::jsonb,
ADD COLUMN IF NOT EXISTS video_url text,
ADD COLUMN IF NOT EXISTS heritage_story text,
ADD COLUMN IF NOT EXISTS celebrity_owners jsonb DEFAULT '[]'::jsonb;

-- Create spare parts table
CREATE TABLE IF NOT EXISTS public.spare_parts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  part_number text NOT NULL UNIQUE,
  part_name text NOT NULL,
  category text NOT NULL,
  description text,
  base_price numeric NOT NULL,
  premium_price numeric,
  stock_status text CHECK (stock_status IN ('in_stock', 'low_stock', 'out_of_stock', 'pre_order')) DEFAULT 'in_stock',
  stock_quantity integer DEFAULT 0,
  manufacturer text,
  warranty_months integer,
  is_premium_variant boolean DEFAULT false,
  image_url text,
  specifications jsonb DEFAULT '{}'::jsonb,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

ALTER TABLE public.spare_parts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view spare parts"
ON public.spare_parts FOR SELECT USING (true);

CREATE POLICY "Only admins can insert spare parts"
ON public.spare_parts FOR INSERT
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Only admins can update spare parts"
ON public.spare_parts FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Only admins can delete spare parts"
ON public.spare_parts FOR DELETE
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create car spare parts compatibility table
CREATE TABLE IF NOT EXISTS public.car_spare_parts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  car_id uuid REFERENCES public.cars(id) ON DELETE CASCADE,
  spare_part_id uuid REFERENCES public.spare_parts(id) ON DELETE CASCADE,
  compatibility_notes text,
  installation_complexity text CHECK (installation_complexity IN ('easy', 'moderate', 'complex', 'professional_only')),
  created_at timestamp with time zone DEFAULT now(),
  UNIQUE(car_id, spare_part_id)
);

ALTER TABLE public.car_spare_parts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view compatibility"
ON public.car_spare_parts FOR SELECT USING (true);

CREATE POLICY "Only admins can manage compatibility"
ON public.car_spare_parts FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create bookings table for reservations
CREATE TABLE IF NOT EXISTS public.bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_number text UNIQUE NOT NULL,
  user_id uuid REFERENCES auth.users(id),
  car_id uuid REFERENCES public.cars(id),
  booking_type text CHECK (booking_type IN ('custom_build', 'test_drive', 'rental', 'purchase')) NOT NULL,
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text,
  preferred_date timestamp with time zone,
  duration_days integer,
  customization_details jsonb DEFAULT '{}'::jsonb,
  total_amount numeric,
  deposit_amount numeric,
  status text CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')) DEFAULT 'pending',
  special_requests text,
  receipt_generated_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own bookings"
ON public.bookings FOR SELECT
USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Anyone can create bookings"
ON public.bookings FOR INSERT
WITH CHECK (true);

CREATE POLICY "Admins can view all bookings"
ON public.bookings FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update bookings"
ON public.bookings FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create trigger for updated_at on spare_parts
CREATE TRIGGER update_spare_parts_updated_at
BEFORE UPDATE ON public.spare_parts
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create trigger for updated_at on bookings
CREATE TRIGGER update_bookings_updated_at
BEFORE UPDATE ON public.bookings
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Function to generate unique booking numbers
CREATE OR REPLACE FUNCTION generate_booking_number()
RETURNS text
LANGUAGE plpgsql
AS $$
DECLARE
  new_number text;
  exists boolean;
BEGIN
  LOOP
    new_number := 'VV-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(FLOOR(RANDOM() * 10000)::text, 4, '0');
    SELECT EXISTS(SELECT 1 FROM public.bookings WHERE booking_number = new_number) INTO exists;
    EXIT WHEN NOT exists;
  END LOOP;
  RETURN new_number;
END;
$$;