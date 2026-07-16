import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://tmzxczanpdxddftxcqxj.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRtenhjemFucGR4ZGRmdHhjcXhqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQxNzY4MjYsImV4cCI6MjA5OTc1MjgyNn0.mptIE5Li0wjrSyObSrkRLhCf2wCChsIvO_i_1qwP_-s"
);
