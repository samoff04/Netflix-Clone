import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { continueApi } from "@/lib/api";
import { useProfileStore } from "@/store/profileStore";

export const useContinue = () => {
  const { activeProfile } = useProfileStore();
  const qc = useQueryClient();
  const pid = activeProfile?.id;

  const { data: continueList = [] } = useQuery({
    queryKey: ["continue", pid],
    queryFn: () => continueApi.get(pid!),
    enabled: !!pid,
  });

  const update = useMutation({
    mutationFn: (d: { imdb_id: string; title: string; poster: string; year: string; progress: number; duration: number }) =>
      continueApi.upsert({ profile_id: pid!, ...d }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["continue", pid] }),
  });

  return { continueList, updateProgress: update.mutate };
};