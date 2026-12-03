import { useQuery } from "@tanstack/react-query";
import { getHealingJourney } from "@/services/journey.endpoints";
import type { HealingJourneyResponse } from "@/types/journey.definations";

export const healingJourneyKeys = {
  all: ["healing-journey"] as const,
};

export function useHealingJourney() {
  return useQuery<HealingJourneyResponse, Error>({
    queryKey: healingJourneyKeys.all,
    queryFn: getHealingJourney,
    staleTime: 5 * 60 * 1000,
  });
}
