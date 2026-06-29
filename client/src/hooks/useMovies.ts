import { useQuery } from "@tanstack/react-query";
import { moviesApi } from "@/lib/api";

export const useHero = () =>
  useQuery({ queryKey: ["hero"], queryFn: moviesApi.hero, staleTime: 1000 * 60 * 30 });

export const useCategories = () =>
  useQuery({ queryKey: ["categories"], queryFn: moviesApi.categories, staleTime: 1000 * 60 * 15 });

export const useMovieDetail = (id: string) =>
  useQuery({ queryKey: ["movie", id], queryFn: () => moviesApi.getById(id), enabled: !!id });

export const useSearch = (q: string, page = 1) =>
  useQuery({
    queryKey: ["search", q, page],
    queryFn: () => moviesApi.search(q, page),
    enabled: q.length > 2,
    staleTime: 1000 * 60 * 5,
  });