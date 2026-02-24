import { createClient } from "@supabase/supabase-js";
import 'dotenv/config.js'; // To load .env

// Verify these env vars are in .env:
// NEXT_PUBLIC_SUPABASE_URL
// NEXT_PUBLIC_SUPABASE_ANON_KEY

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkProjects() {
    console.log("Fetching projects counts...");
    const { data: allProjects, error } = await supabase.from('projects').select('id, status');
    if (error) {
        console.error("Error fetching projects:", error);
        return;
    }

    const statusCounts = {};
    for (const p of allProjects) {
        statusCounts[p.status] = (statusCounts[p.status] || 0) + 1;
    }

    console.log("Total Projects:", allProjects.length);
    console.log("Status Counts:", statusCounts);

    const pendingStatuses = ["pending", "ongoing", "paused"];
    const pendingCount = allProjects.filter(p => pendingStatuses.includes(p.status)).length;
    console.log("Count of 'pending', 'ongoing', 'paused':", pendingCount);
}

checkProjects();
