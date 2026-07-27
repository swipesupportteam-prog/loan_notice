-- ==========================================================
-- V2 PROJECT UPGRADE SCHEMA MIGRATION
-- ==========================================================

-- 1. Customers Table Additions
ALTER TABLE customers 
ADD COLUMN IF NOT EXISTS reference_number TEXT UNIQUE,
ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'NEW';

-- 2. Generated Documents Additions
ALTER TABLE generated_documents
ADD COLUMN IF NOT EXISTS template_id UUID REFERENCES pdf_templates(id),
ADD COLUMN IF NOT EXISTS storage_path TEXT,
ADD COLUMN IF NOT EXISTS reference_number TEXT,
ADD COLUMN IF NOT EXISTS pdf_url TEXT;

-- 3. Activity Logs System
CREATE TABLE IF NOT EXISTS activity_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID, -- Optional: Which admin performed it
    action TEXT NOT NULL,
    description TEXT,
    ip_address TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Customer Status Logs
CREATE TABLE IF NOT EXISTS customer_status_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    old_status TEXT,
    new_status TEXT NOT NULL,
    changed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Blocked Entities (IP / Customer Blocklist)
CREATE TABLE IF NOT EXISTS blocked_entities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    type TEXT NOT NULL, -- 'IP', 'EMAIL', 'PHONE'
    value TEXT NOT NULL,
    reason TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Template Versioning
CREATE TABLE IF NOT EXISTS template_versions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    template_id UUID REFERENCES pdf_templates(id) ON DELETE CASCADE,
    version_number INTEGER NOT NULL,
    file_path TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. Email Logs
CREATE TABLE IF NOT EXISTS email_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    status TEXT NOT NULL, -- 'SENT', 'FAILED', 'DELIVERED'
    sent_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ==========================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================================

-- Activity Logs
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow authenticated full access to activity_logs" ON activity_logs
    FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow public insert to activity_logs" ON activity_logs
    FOR INSERT TO public WITH CHECK (true); -- Useful for logging frontend actions before auth

-- Customer Status Logs
ALTER TABLE customer_status_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow authenticated full access to customer_status_logs" ON customer_status_logs
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Blocked Entities
ALTER TABLE blocked_entities ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow authenticated full access to blocked_entities" ON blocked_entities
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Template Versions
ALTER TABLE template_versions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow authenticated full access to template_versions" ON template_versions
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Email Logs
ALTER TABLE email_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow authenticated full access to email_logs" ON email_logs
    FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow public insert to email_logs" ON email_logs
    FOR INSERT TO public WITH CHECK (true);
