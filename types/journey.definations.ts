
export type JourneyCat = "retreat" | "course" | "circle" | "reflection";
export interface JourneyMilestone {
  id: string;
  date: string;
  title: string;
  subtitle: string;
  description: string;
  category: JourneyCat;
  focusMarker?: string; 
}

export interface ReflectionLog {
  id: string;
  date: string;
  prompt: string;
  excerpt: string;
  integrationPractice: string;
}

export interface HealingJourneyResponse {
  journeyTimeline: JourneyMilestone[];
  historicalReflections: ReflectionLog[];
}
