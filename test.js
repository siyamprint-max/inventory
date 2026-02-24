const url = "https://esasomzkvtpovkivfqdv.supabase.co/rest/v1/projects?select=id,status,created_at";
const apikey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzYXNvbXprdnRwb3ZraXZmcWR2Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2OTgzNjA5MiwiZXhwIjoyMDg1NDEyMDkyfQ.OQgVnt1KH6UFB2PgFwMGvVOHBNlZu-aXy_V8nViE6wU";

fetch(url, {
    headers: {
        "apikey": apikey,
        "Authorization": `Bearer ${apikey}`
    }
}).then(r => r.json()).then(data => {
    const statuses = {};
    for (const d of data) {
        statuses[d.status] = (statuses[d.status] || 0) + 1;
    }
    console.log("All counts:", statuses);
    console.log("Dashboard 'Pending' count (pending, ongoing, paused):", data.filter(d => ["pending", "ongoing", "paused"].includes(d.status)).length);
    console.log("List 'Pending' count (just pending):", data.filter(d => d.status === "pending").length);
}).catch(console.error);
