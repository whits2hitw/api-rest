import { Request, Response } from "express"
import { AppError } from "../utils/app-error";
import { z } from "zod"

class ProductsControllers {
  /*
   * index - GET - Listar todos os registro
   * show - GET - Listar um único registro
   * create - POST - Criar um registro
   * update - PUT - Atualizar um registro
   * remove - DELETE - Deletar um registro 
   */

  index(req: Request, res: Response) {
    const { page, limit } = req.query;

    res.send(`Página ${page} de ${limit}`);
  }

  create(req: Request, res: Response) {


    const bodySchema = z.object({
      name: z
        .string({ required_error: "Name is required" })
        .trim()
        .min(6, { message: "Name must be 6 or more characters" }),
      price: z
        .number({ required_error: "Price is required" })
        .positive( { message: "Price must be positive" } ),
    })

    const { name, price } = bodySchema.parse(req.body)


    res.status(200).json({ name, price, user_id: req.user_id });
  }


}

export { ProductsControllers }