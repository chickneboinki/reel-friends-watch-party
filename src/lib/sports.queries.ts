import { queryOptions } from "@tanstack/react-query";
import { recoverSportsFeed, requestSportsSchedule } from "./sports-feed";

export const sportsQueryOptions = () => queryOptions({
  queryKey: ["sports", "schedule"], queryFn: () => recoverSportsFeed(requestSportsSchedule()),
  staleTime: 60_000, refetchInterval: 60_000, retry: 1,
});