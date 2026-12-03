import { dehydrate, QueryClient } from "@tanstack/react-query";
import HydrationProvider from "@/lib/hydration-provider";
import { coursekeys } from "@/hooks/useCourses";
import { getCourses } from "@/services/courses.endpoints";
import RemembrancePage from '@/features/public/temples/rememberance/RememberancePage'


export default async function page() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000,
      },
    },
  });

  await queryClient.prefetchQuery({
    queryKey: coursekeys.list(1),
    queryFn: () => getCourses(1),
  });

  return (
    <HydrationProvider state={dehydrate(queryClient)}>
      <RemembrancePage />
    </HydrationProvider>
  );
}
