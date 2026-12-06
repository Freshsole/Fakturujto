ALTER TABLE "suppliers" ADD COLUMN IF NOT EXISTS "bank_accounts" jsonb DEFAULT '[]'::jsonb NOT NULL;
