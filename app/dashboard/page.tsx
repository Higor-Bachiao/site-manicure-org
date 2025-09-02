import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Dashboard } from "@/components/dashboard"
import { InstallPrompt } from "@/components/install-prompt"

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  const user = {
    name: profile?.full_name || data.user.email?.split("@")[0] || "Usuário",
    email: data.user.email || "",
  }

  return (
    <>
      <Dashboard user={user} />
      <InstallPrompt />
    </>
  )
}
