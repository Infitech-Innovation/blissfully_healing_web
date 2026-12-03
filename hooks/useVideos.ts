import type { VideoListResponse } from "@/types/videos.definations";
import { useQuery } from "@tanstack/react-query";
import { fetchVideosList } from "@/services/videos.endpoints";

export const videosKeys = {
  all: ["videos"] as const,
  lists: () => [...videosKeys.all, "list"] as const,
  list: (page: number) => [...videosKeys.lists(), page] as const,
};

export function useVideosListQuery(page = 1) {
  return useQuery<VideoListResponse, Error>({
    queryKey: videosKeys.list(page),
    queryFn: () => fetchVideosList(page),
    placeholderData: (previousData) => previousData,
    staleTime: 5 * 60 * 1000,
  });
}

export const useGetVideos = useVideosListQuery;