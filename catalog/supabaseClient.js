/* P&P Distribuidora — cliente de Supabase, compartido por el catálogo público y el panel de admin.
   Reemplazá SUPABASE_URL y SUPABASE_ANON_KEY por los valores reales del proyecto
   (Supabase Dashboard > Project Settings > API). La anon key es pública por diseño:
   la protección real la da Row Level Security (ver supabase/schema.sql), no el secreto de esta key.
   NUNCA pongas acá la service_role key. */
const SUPABASE_URL = "https://mlbucqbfoywsbcyrxtcs.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1sYnVjcWJmb3l3c2JjeXJ4dGNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY5MDExMjAsImV4cCI6MjEwMjQ3NzEyMH0.32tBNhZI4JMqd_2sfNHMynAaOlNa-0dlmuGpoEsUpqs";

window.pypSupabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
