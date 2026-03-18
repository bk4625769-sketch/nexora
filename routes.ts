import { z } from "zod";
import { insertDescriptionSchema, generatedDescriptions, generateRequestSchema } from "./schema";

export const api = {
  description: {
    generate: {
      method: "POST" as const,
      path: "/api/generate",
      input: generateRequestSchema,
      responses: {
        201: z.custom<typeof generatedDescriptions.$inferSelect>(),
        400: z.object({ message: z.string() }),
        500: z.object({ message: z.string() }),
      },
    },
    list: {
      method: "GET" as const,
      path: "/api/history",
      responses: {
        200: z.array(z.custom<typeof generatedDescriptions.$inferSelect>()),
      },
    },
  },
};
