-- 1. Enable RLS on the multi-tenant operational tables
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Lead" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Deal" ENABLE ROW LEVEL SECURITY;

-- 2. Force RLS (prevents bypass even if the database user is the table owner)
ALTER TABLE "User" FORCE ROW LEVEL SECURITY;
ALTER TABLE "Lead" FORCE ROW LEVEL SECURITY;
ALTER TABLE "Deal" FORCE ROW LEVEL SECURITY;

-- 3. Create the Isolation Policies
-- This tells Postgres to check the 'app.current_tenant' session variable
CREATE POLICY tenant_isolation_user ON "User"
  FOR ALL
  USING ("tenantId" = current_setting('app.current_tenant', TRUE));

CREATE POLICY tenant_isolation_lead ON "Lead"
  FOR ALL
  USING ("tenantId" = current_setting('app.current_tenant', TRUE));

CREATE POLICY tenant_isolation_deal ON "Deal"
  FOR ALL
  USING ("tenantId" = current_setting('app.current_tenant', TRUE));
