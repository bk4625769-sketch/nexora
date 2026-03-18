import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export * from "./models/chat";

export const generatedDescriptions = pgTable("generated_descriptions", {
  id: serial("id").primaryKey(),
  productName: text("product_name").notNull(),
  platform: text("platform").notNull(),
  features: text("features").notNull(),
  tone: text("tone").notNull(),
  targetAudience: text("target_audience"),
  lengthPreference: text("length_preference"),
  description: text("description").notNull(),
  imageUrl: text("image_url"),
  generatedImageUrl: text("generated_image_url"),
  language: text("language").default("English").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertDescriptionSchema = createInsertSchema(generatedDescriptions).omit({ 
  id: true, 
  createdAt: true 
});

export type GeneratedDescription = typeof generatedDescriptions.$inferSelect;
export type InsertDescription = z.infer<typeof insertDescriptionSchema>;

export const generateRequestSchema = z.object({
  productName: z.string().min(1, "Product name is required"),
  platform: z.enum(["Amazon", "Shopify", "Instagram", "Facebook", "Etsy", "eBay", "SEO Blog", "Email", "Yahoo"]),
  features: z.string().min(10, "Please list at least a few features"),
  tone: z.enum(["Professional", "Friendly", "Luxury", "Urgent", "Witty", "Persuasive"]),
  targetAudience: z.string().optional(),
  lengthPreference: z.enum(["Short", "Medium", "Long"]).default("Medium"),
  keywords: z.string().optional(),
  language: z.enum(["English", "Japanese"]).default("English"),
  imageUrl: z.string().optional(),
  shouldGenerateImage: z.boolean().default(false),
});

export type GenerateRequest = z.infer<typeof generateRequestSchema>;
