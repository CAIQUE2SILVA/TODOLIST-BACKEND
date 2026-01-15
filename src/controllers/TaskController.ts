import e, { Request, Response } from "express";
import TaskService from "../services/TaskService";

const taskService = new TaskService();
class TaskController {
  constructor() {}

  get(Req: Request, Res: Response) {
    const { status } = Req.query;
    if (status && (status === "completed" || status === "in_progress")) {
      const result = taskService.get(status);
      Res.json(result);
      Res.status(200);
    } else {
      Res.json({ error: "Status inválido" });
      Res.status(401);
    }
  }

  getById(Req: Request, Res: Response) {
    const { id_task } = Req.params;

    if (id_task) {
      const result = taskService.getById(id_task);
      Res.json(result);
      Res.status(200);
    } else {
      Res.json({ error: "ID inválido" });
      Res.status(401);
    }
  }

  add(Req: Request, Res: Response) {
    const { id, descricao, data, status } = Req.body;

    if (id && descricao && data && status) {
      if (status === "completed" || status === "in_progress") {
        const result = taskService.add(Req.body);
        Res.json(result);
        Res.status(201);
      } else {
        Res.json({ error: "Status inválido" });
        Res.status(401);
      }
    } else {
      Res.json({ error: "Dados incompletos" });
      Res.status(401);
    }
  }

  update(Req: Request, Res: Response) {
    const { id, descricao, data, status } = Req.body;
    const { id_task } = Req.params;

    if (id_task && id && descricao && data && status) {
      if (status !== "completed" ||  status !== "in_progress") {
        const result = taskService.update(Req.body, id_task);
        if(Object.keys(result).length !== 0){
        Res.json(result);
        Res.status(200);
        }else{
            Res.json({ error: "Tarefa não encontrada" });
            Res.status(404);
        }

      } else {
        Res.json({ error: "Status inválido" });
        Res.status(401);
      }
    } else {
      Res.json({ error: "Dados incompletos" });
      Res.status(401);
    }
  }

  delete(Req: Request, Res: Response) {
        const { id_task } = Req.params;

        if(id_task){
           const result = taskService.delete(id_task);
              Res.json(result);
              Res.status(200);
        } else{
            Res.json({ error: "ID inválido" });
            Res.status(401);
        }
  
}
}

export default TaskController;
