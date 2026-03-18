import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import type { GenerateRequest, GeneratedDescription } from "@shared/schema";

export function useHistory() {
  return useQuery({
    queryKey: [api.description.list.path],
    queryFn: async () => {
      const res = await fetch(api.description.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch history");
      return api.description.list.responses[200].parse(await res.json());
    },
  });
}

export function useGenerateDescription() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: GenerateRequest) => {
      // Small artificial delay to show off the loading animation if response is too fast
      const startTime = Date.now();
      
      const res = await fetch(api.description.generate.path, {
        method: api.description.generate.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = await res.json();
          throw new Error(error.message || "Invalid request");
        }
        throw new Error("Failed to generate description");
      }

      // Ensure at least 800ms animation
      const elapsed = Date.now() - startTime;
      if (elapsed < 800) {
        await new Promise(r => setTimeout(r, 800 - elapsed));
      }

      return api.description.generate.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.description.list.path] });
      toast({
        title: "Success!",
        description: "Your product description has been generated.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
