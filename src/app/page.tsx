import { redirect } from "next/navigation";

export default function Home() {
  // Varsayılan dil olarak TR'yi servis edelim.
  redirect("/tr");
}
