import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { productsTable, blogPostsTable, leadsTable, ordersTable } from "@workspace/db/schema";
import { sql } from "drizzle-orm";

const router: IRouter = Router();

router.get("/stats", async (_req, res) => {
  try {
    const [
      products,
      posts,
      leads,
      orders,
    ] = await Promise.all([
      db.select().from(productsTable),
      db.select().from(blogPostsTable),
      db.select().from(leadsTable).orderBy(leadsTable.createdAt),
      db.select().from(ordersTable).orderBy(ordersTable.createdAt),
    ]);

    const totalRevenue = orders.reduce((sum, o) => sum + Number(o.amount), 0);

    const recentOrders = orders
      .slice(-5)
      .reverse()
      .map((o) => ({
        ...o,
        amount: Number(o.amount),
        createdAt: o.createdAt.toISOString(),
      }));

    const recentLeads = leads
      .slice(-5)
      .reverse()
      .map((l) => ({
        ...l,
        createdAt: l.createdAt.toISOString(),
      }));

    res.json({
      totalProducts: products.length,
      totalPosts: posts.length,
      totalLeads: leads.length,
      totalOrders: orders.length,
      totalRevenue,
      recentOrders,
      recentLeads,
    });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
