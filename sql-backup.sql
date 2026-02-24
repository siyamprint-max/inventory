-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.customers (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL,
  mobile text NOT NULL,
  email text,
  address text,
  details text,
  added_by text,
  referred_by text,
  status text DEFAULT 'active'::text CHECK (status = ANY (ARRAY['active'::text, 'inactive'::text])),
  tag text DEFAULT 'normal'::text CHECK (tag = ANY (ARRAY['special'::text, 'normal'::text])),
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT customers_pkey PRIMARY KEY (id)
);
CREATE TABLE public.payments (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL,
  amount numeric NOT NULL,
  payment_date date DEFAULT CURRENT_DATE,
  note text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT payments_pkey PRIMARY KEY (id),
  CONSTRAINT payments_project_id_fkey FOREIGN KEY (project_id) REFERENCES public.projects(id)
);
CREATE TABLE public.profiles (
  id uuid NOT NULL,
  name text,
  email text,
  avatar_url text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT profiles_pkey PRIMARY KEY (id),
  CONSTRAINT profiles_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id)
);
CREATE TABLE public.project_items (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL,
  title text NOT NULL,
  details text,
  quantity numeric DEFAULT 1,
  rate numeric DEFAULT 0,
  amount numeric DEFAULT 0,
  sort_order integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT project_items_pkey PRIMARY KEY (id),
  CONSTRAINT project_items_project_id_fkey FOREIGN KEY (project_id) REFERENCES public.projects(id)
);
CREATE TABLE public.projects (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  customer_id uuid,
  title text NOT NULL,
  details text,
  start_date date,
  end_date date,
  total_cost numeric DEFAULT 0,
  paid_amount numeric DEFAULT 0,
  pending_amount numeric DEFAULT (total_cost - paid_amount),
  project_by text,
  client_received_by text,
  priority text DEFAULT 'mid'::text CHECK (priority = ANY (ARRAY['high'::text, 'mid'::text, 'low'::text])),
  status text DEFAULT 'pending'::text CHECK (status = ANY (ARRAY['ongoing'::text, 'pending'::text, 'completed'::text, 'cancelled'::text, 'paused'::text, 'delivered'::text])),
  invoice_no integer NOT NULL DEFAULT nextval('projects_invoice_no_seq'::regclass),
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT projects_pkey PRIMARY KEY (id),
  CONSTRAINT projects_customer_id_fkey FOREIGN KEY (customer_id) REFERENCES public.customers(id)
);
CREATE TABLE public.settings (
  key text NOT NULL,
  value text,
  CONSTRAINT settings_pkey PRIMARY KEY (key)
);