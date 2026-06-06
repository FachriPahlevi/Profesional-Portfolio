import type { PortfolioResponse } from "@/types/portfolio";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:3001";

export async function getPortfolio(): Promise<PortfolioResponse | undefined> {
  try {
    const response = await fetch(`${API_BASE_URL}/portfolio`, {
      next: { revalidate: 120 },
    });

    if (!response.ok) {
      return undefined;
    }

    return (await response.json()) as PortfolioResponse;
  } catch {
    return undefined;
  }
}
