import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Appeal } from '../backend';

export function useGetAllAppeals() {
  const { actor, isFetching } = useActor();

  return useQuery<Appeal[]>({
    queryKey: ['appeals'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAll();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitAppeal() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (text: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.submitAppeal(text);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appeals'] });
    },
  });
}
