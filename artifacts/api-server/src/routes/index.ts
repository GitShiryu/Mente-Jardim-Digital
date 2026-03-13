import { Router, type IRouter } from "express";
import healthRouter from "./health";
import productsRouter from "./products";
import blogRouter from "./blog";
import leadsRouter from "./leads";
import ordersRouter from "./orders";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/products", productsRouter);
router.use("/blog", blogRouter);
router.use("/leads", leadsRouter);
router.use("/orders", ordersRouter);
router.use("/admin", adminRouter);

export default router;
