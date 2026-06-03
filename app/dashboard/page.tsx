import { createClient } from "@/lib/supabase-server";

export default async function Page() {
  const supabase = createClient(); // ❌ remove await

  const { data, error } = await supabase.from("courses").select("*");

  return (
    <div style={{ color: "white", padding: "20px" }}>
      <h1>Dashboard Data</h1>

      <pre>{JSON.stringify({ data, error }, null, 2)}</pre>
    </div>
  );
}