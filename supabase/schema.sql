-- Create the customers table
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL,
    ssn TEXT NOT NULL UNIQUE, -- Store encrypted
    phone TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL UNIQUE,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    zip_code TEXT NOT NULL,
    pdf_generated BOOLEAN DEFAULT FALSE,
    download_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create the pdf_templates table
CREATE TABLE pdf_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    template_name TEXT NOT NULL,
    template_file TEXT NOT NULL, -- Corresponds to the storage path
    active BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create the generated_documents table
CREATE TABLE generated_documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    file_path TEXT NOT NULL,
    preview_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Triggers for updated_at
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_customers_modtime
    BEFORE UPDATE ON customers
    FOR EACH ROW
    EXECUTE FUNCTION update_modified_column();

-- Setup Storage Buckets
-- Note: These commands work if running via Supabase dashboard / API
insert into storage.buckets (id, name, public) values ('templates', 'templates', false);
insert into storage.buckets (id, name, public) values ('generated-pdfs', 'generated-pdfs', false);

-- Enable RLS (Row Level Security)
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE pdf_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE generated_documents ENABLE ROW LEVEL SECURITY;

-- Note: Since we have an Admin dashboard, we will create policies that allow 
-- authenticated users (Admins) full access, and perhaps anonymous access to 
-- insert into `customers` from the landing page.

-- Policy for anonymous to INSERT customer
CREATE POLICY "Allow anonymous users to insert customers" ON customers
    FOR INSERT 
    TO public
    WITH CHECK (true);

-- Policy for anonymous to read specific generated documents if they have the ID
CREATE POLICY "Allow users to read their document by ID" ON generated_documents
    FOR SELECT
    TO public
    USING (true);

-- Allow authenticated users (Admins) all access
CREATE POLICY "Allow authenticated full access to customers" ON customers
    FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

CREATE POLICY "Allow authenticated full access to templates" ON pdf_templates
    FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

CREATE POLICY "Allow authenticated full access to documents" ON generated_documents
    FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- Create template_fields table for dynamic PDF mapping
CREATE TABLE template_fields (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    template_id UUID REFERENCES pdf_templates(id) ON DELETE CASCADE,
    field_name TEXT NOT NULL,
    page_number INTEGER DEFAULT 1,
    x_position NUMERIC NOT NULL,
    y_position NUMERIC NOT NULL,
    font_size NUMERIC DEFAULT 12,
    font_family TEXT DEFAULT 'Helvetica',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS for template_fields
ALTER TABLE template_fields ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow authenticated full access to template_fields" ON template_fields
    FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- Phase 3: Strict Duplicate Prevention & Rate Limiting

-- Add ssn_hash for exact lookup
ALTER TABLE customers ADD COLUMN ssn_hash TEXT UNIQUE;

CREATE TABLE duplicate_attempts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    attempted_ssn TEXT, 
    attempted_email TEXT,
    attempted_phone TEXT,
    ip_address TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE ip_rate_limits (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ip_address TEXT,
    request_time TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS for duplicate_attempts
ALTER TABLE duplicate_attempts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow authenticated full access to duplicate_attempts" ON duplicate_attempts
    FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- Allow anonymous to insert rate limits
ALTER TABLE ip_rate_limits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow anonymous to insert rate limits" ON ip_rate_limits
    FOR INSERT
    TO public
    WITH CHECK (true);
CREATE POLICY "Allow authenticated full access to ip_rate_limits" ON ip_rate_limits
    FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);


