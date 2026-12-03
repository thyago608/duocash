import { getDashboardData } from "@/db/queries";
import { Dashboard } from "@/components/dashboard/dashboard";

export default async function DashboardPage() {
  const { months, withdrawals } = await getDashboardData();
  const currentDate = new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", year: "numeric", month: "numeric" }).formatToParts(new Date());
  const year = currentDate.find((part) => part.type === "year")?.value;
  const month = Number(currentDate.find((part) => part.type === "month")?.value);
  const currentSlug = `${["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"][month - 1]}-${year}`;

  return <Dashboard months={months} withdrawals={withdrawals} initialSlug={currentSlug} />;
}
