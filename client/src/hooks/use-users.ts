import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { z } from "zod";

export function useHelpers() {
  return useQuery({
    queryKey: [api.users.listHelpers.path],
    queryFn: async () => {
      const res = await fetch(api.users.listHelpers.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch helpers");
      return api.users.listHelpers.responses[200].parse(await res.json());
    },
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: z.infer<typeof api.users.updateProfile.input>) => {
      const res = await fetch(api.users.updateProfile.path, {
        method: api.users.updateProfile.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) {
        if (res.status === 400) {
          const error = await res.json();
          throw new Error(error.message || "Validation failed");
        }
        throw new Error("Failed to update profile");
      }
      return api.users.updateProfile.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      // Invalidate both the current user context and helpers list
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      queryClient.invalidateQueries({ queryKey: [api.users.listHelpers.path] });
    },
  });
}
