import { createClient } from '@supabase/supabase-js'

// Get these from your Supabase project's API settings
const supabaseUrl = 'https://ktrinnuymcxwdoyyeuo.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZrdHJpbm51eW1jeHdkb3l5ZXVvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4ODQxNzEsImV4cCI6MjA3NDQ2MDE3MX0.5TynyukCznNk_LYF9L9j20by00FCLf57mdUzBMw6uyg'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)