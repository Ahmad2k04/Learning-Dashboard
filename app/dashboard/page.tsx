
import { createClient } from "@/lib/supabase-server";

export default async function Page() {
  const supabase = await createClient();

  const { data } = await supabase.from("courses").select("*");

  return (
    <div style={{ color: "white", padding: "20px" }}>
      <h1>Dashboard Data</h1>

      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}