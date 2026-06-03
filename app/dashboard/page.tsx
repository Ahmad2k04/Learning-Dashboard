import { createClient } from "@/lib/supabase";

export default async function DashboardPage() {
  const supabase = createClient();

  const { data } = await supabase.from("courses").select("*");

  return (
    <div style={{ color: "white", padding: "20px" }}>
      <h1>Dashboard</h1>

      {data?.map((course: any) => (
        <div key={course.id}>
          <h2>{course.title}</h2>
          <p>{course.progress}% Complete</p>
        </div>
      ))}
    </div>
  );
}