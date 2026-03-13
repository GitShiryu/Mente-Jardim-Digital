import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { leadsTable } from "@workspace/db/schema";
import { CaptureLeadBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/", async (_req, res) => {
  try {
    const leads = await db.select().from(leadsTable).orderBy(leadsTable.createdAt);
    const mapped = leads.map((l) => ({
      ...l,
      createdAt: l.createdAt.toISOString(),
    }));
    res.json(mapped);
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const body = CaptureLeadBody.parse(req.body);
    const [lead] = await db.insert(leadsTable).values(body).returning();
    res.status(201).json({ ...lead, createdAt: lead.createdAt.toISOString() });
  } catch (err) {
    res.status(400).json({ error: "Invalid input" });
  }
});

export default router;
