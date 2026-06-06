import { PublicNavbar } from "@/components/layout/public-navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { HomePage } from "@/features/home/components/home-page";
import { getPortfolio } from "@/features/home/lib/get-portfolio";

export const revalidate = 120;

export default async function Home() {
  const initialPortfolio = await getPortfolio();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fbfaf8] text-[#202124]">
      <PublicNavbar />
      <HomePage initialPortfolio={initialPortfolio} />
      <SiteFooter />
    </main>
  );
}
