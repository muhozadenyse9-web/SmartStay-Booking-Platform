import { useQuery } from "@tanstack/react-query";
import api from "../services/api";

export const useListings = (placeId) => {
  return useQuery({
    queryKey: ["listings", placeId],
    queryFn: async () => {
      const res = await api.get("/searchPropertyByPlaceId", {
        params: { placeId }
      });
      return res.data;
    },
    staleTime: 1000 * 60 * 5
  });
};