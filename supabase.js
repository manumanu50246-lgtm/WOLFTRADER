
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabaseUrl = "https://wbdlfqofxmuomoxerjam.supabase.co";

const supabaseKey = "sb_publishable_dmSrYiq0nPbmqYV1oe7xBw_V-a-6JqB";

export const supabase = createClient(supabaseUrl, supabaseKey);
