import "dotenv/config";

export const PORT = Number(process.env.PORT) || 5555;
export const mongoDBURL = process.env.MONGODB_URL;

if (!mongoDBURL) {
  throw new Error("MONGODB_URL environment variable is required");
}
