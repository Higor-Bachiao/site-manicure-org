-- Disable email confirmation requirement in Supabase
-- This allows users to sign up without needing to verify their email
UPDATE auth.config 
SET email_confirm_required = false;

-- Also disable email change confirmation
UPDATE auth.config 
SET email_change_confirm_required = false;
