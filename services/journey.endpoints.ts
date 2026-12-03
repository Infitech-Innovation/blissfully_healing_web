import { api } from "@/lib/axios";
import type { HealingJourneyResponse } from "@/types/journey.definations";

export const getHealingJourney = async (): Promise<HealingJourneyResponse> => {
  const response = await api.get<HealingJourneyResponse>(
    "/auth/healing-journey/",
  );
  return response.data;
};
