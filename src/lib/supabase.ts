import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://cnjqxhapfljtzufgibug.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNuanF4aGFwZmxqdHp1ZmdpYnVnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2MTg3NDcsImV4cCI6MjA3OTE5NDc0N30.Vxfci9Ukj0ZdgSWeR_FJOulQR33mz3gBGthGcXRiaDc"
);
