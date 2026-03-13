import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { blogPostsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import {
  CreatePostBody,
  UpdatePostBody,
  GetPostParams,
  UpdatePostParams,
  DeletePostParams,
  ListPostsQueryParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/", async (req, res) => {
  try {
    const query = ListPostsQueryParams.parse(req.query);
    let posts = await db.select().from(blogPostsTable).orderBy(blogPostsTable.createdAt);

    if (query.category) {
      posts = posts.filter((p) => p.category === query.category);
    }
    if (query.published !== undefined) {
      posts = posts.filter((p) => p.published === query.published);
    }

    const mapped = posts.map((p) => ({
      ...p,
      createdAt: p.createdAt.toISOString(),
    }));
    res.json(mapped);
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const body = CreatePostBody.parse(req.body);
    const [post] = await db.insert(blogPostsTable).values(body).returning();
    res.status(201).json({ ...post, createdAt: post.createdAt.toISOString() });
  } catch (err) {
    res.status(400).json({ error: "Invalid input" });
  }
});

router.get("/:slug", async (req, res) => {
  try {
    const { slug } = GetPostParams.parse({ slug: req.params.slug });
    const [post] = await db.select().from(blogPostsTable).where(eq(blogPostsTable.slug, slug));
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json({ ...post, createdAt: post.createdAt.toISOString() });
  } catch (err) {
    res.status(404).json({ error: "Post not found" });
  }
});

router.put("/:slug", async (req, res) => {
  try {
    const { slug } = UpdatePostParams.parse({ slug: req.params.slug });
    const body = UpdatePostBody.parse(req.body);
    const [post] = await db
      .update(blogPostsTable)
      .set(body)
      .where(eq(blogPostsTable.slug, slug))
      .returning();
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json({ ...post, createdAt: post.createdAt.toISOString() });
  } catch (err) {
    res.status(400).json({ error: "Invalid input" });
  }
});

router.delete("/:slug", async (req, res) => {
  try {
    const { slug } = DeletePostParams.parse({ slug: req.params.slug });
    await db.delete(blogPostsTable).where(eq(blogPostsTable.slug, slug));
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
