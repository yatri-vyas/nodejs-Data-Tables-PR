import { Router } from "express";
import studentController from "../controllers/StudentController.js";
import validation from "../middlewares/validationMiddleware.js";

const StudentRouter = Router();

StudentRouter.get('/',studentController.getAllStudent);
StudentRouter.post('/',validation,studentController.createStudent);
StudentRouter.delete('/:id',studentController.deleteStudent);
StudentRouter.put('/:id',studentController.updateStudent);
StudentRouter.patch('/:id',studentController.updateOneDataOfStudent);

export default StudentRouter;