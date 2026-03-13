import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { ordersTable, productsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { CreateOrderBody, GetOrderParams } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/", async (_req, res) => {
  try {
    const orders = await db.select().from(ordersTable).orderBy(ordersTable.createdAt);
    const mapped = orders.map((o) => ({
      ...o,
      amount: Number(o.amount),
      createdAt: o.createdAt.toISOString(),
    }));
    res.json(mapped);
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const body = CreateOrderBody.parse(req.body);
    const [product] = await db
      .select()
      .from(productsTable)
      .where(eq(productsTable.id, body.productId));

    if (!product) return res.status(404).json({ error: "Product not found" });

    const [order] = await db
      .insert(ordersTable)
      .values({
        customerName: body.customerName,
        customerEmail: body.customerEmail,
        productId: body.productId,
        productTitle: product.title,
        amount: product.price,
        status: "completed",
      })
      .returning();

    res.status(201).json({ ...order, amount: Number(order.amount), createdAt: order.createdAt.toISOString() });
  } catch (err) {
    res.status(400).json({ error: "Invalid input" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = GetOrderParams.parse({ id: Number(req.params.id) });
    const [order] = await db.select().from(ordersTable).where(eq(ordersTable.id, id));
    if (!order) return res.status(404).json({ error: "Order not found" });
    res.json({ ...order, amount: Number(order.amount), createdAt: order.createdAt.toISOString() });
  } catch (err) {
    res.status(404).json({ error: "Order not found" });
  }
});

export default router;
