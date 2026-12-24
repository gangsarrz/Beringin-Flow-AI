import { Router } from "express";
import { aiRouter } from "../modules/ai/ai.routes";
import { authRouter } from "../modules/auth/auth.routes";
import { categoriesRouter } from "../modules/categories/categories.routes";
import { menusRouter } from "../modules/menus/menus.routes";
import { ordersRouter } from "../modules/orders/orders.routes";
import { ownerRouter } from "../modules/owner/owner.routes";
import { receiptRouter } from "../modules/receipt/receipt.routes";
import { usersRouter } from "../modules/users/users.routes";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/orders", ordersRouter);
apiRouter.use("/menus", menusRouter);
apiRouter.use("/categories", categoriesRouter);
apiRouter.use("/owner", ownerRouter);
apiRouter.use("/receipt-settings", receiptRouter);
apiRouter.use("/ai", aiRouter);
apiRouter.use("/users", usersRouter);
