import { Router } from "express";
import { myMiddleware } from "../middlewares/my-middleware";
import { ProductsControllers } from "../controllers/products-controller";


const productsRoutes = Router()

const productsControllers = new ProductsControllers();

productsRoutes.get("/", myMiddleware, productsControllers.index);
productsRoutes.post("/", myMiddleware, productsControllers.create);


export { productsRoutes }