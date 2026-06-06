import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { adminUsers, products } from "./schema";
import bcrypt from "bcryptjs";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool);

async function seed() {
  const passwordHash = await bcrypt.hash("admin123", 12);

  await db
    .insert(adminUsers)
    .values({
      email: "admin@laboulangerie.com",
      passwordHash,
      name: "Admin",
    })
    .onConflictDoNothing();

  await db
    .insert(products)
    .values([
      {
        name: "Classic Butter Croissant",
        description: "Our signature croissant — 81 layers of pure French butter pastry, golden and flaky.",
        price: 3.5,
        available: true,
      },
      {
        name: "Almond Croissant",
        description: "A twice-baked croissant filled with rich almond frangipane and topped with flaked almonds.",
        price: 4.0,
        available: true,
      },
      {
        name: "Chocolate Croissant (Pain au Chocolat)",
        description: "Two dark chocolate batons wrapped in buttery laminated dough. A Parisian classic.",
        price: 3.75,
        available: true,
      },
      {
        name: "Ham & Cheese Croissant",
        description: "Filled with smoked ham and Gruyère cheese, baked until melted and golden.",
        price: 4.5,
        available: true,
      },
      {
        name: "Pistachio Croissant",
        description: "Filled with pistachio cream and topped with crushed pistachios and icing sugar.",
        price: 4.25,
        available: true,
      },
    ])
    .onConflictDoNothing();

  console.log("Seed complete.");
  await pool.end();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
