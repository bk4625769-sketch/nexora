import { generatedDescriptions, type InsertDescription, type GeneratedDescription } from "@shared/schema";
import { db } from "./db";
import { desc } from "drizzle-orm";

export interface IStorage {
  createDescription(desc: InsertDescription): Promise<GeneratedDescription>;
  getDescriptions(): Promise<GeneratedDescription[]>;
}

export class DatabaseStorage implements IStorage {
  async createDescription(insertDesc: InsertDescription): Promise<GeneratedDescription> {
    const [desc] = await db
      .insert(generatedDescriptions)
      .values(insertDesc)
      .returning();
    return desc;
  }

  async getDescriptions(): Promise<GeneratedDescription[]> {
    return await db
      .select()
      .from(generatedDescriptions)
      .orderBy(desc(generatedDescriptions.createdAt));
  }
}

export const storage = new DatabaseStorage();
