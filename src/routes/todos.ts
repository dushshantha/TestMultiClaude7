import { Router, Request, Response } from 'express';
import * as store from '../store/todoStore';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  res.json(store.getAll());
});

router.get('/:id', (req: Request, res: Response) => {
  const todo = store.getById(req.params.id);
  if (!todo) {
    res.status(404).json({ error: 'Todo not found' });
    return;
  }
  res.json(todo);
});

router.post('/', (req: Request, res: Response) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string') {
    res.status(400).json({ error: 'title is required' });
    return;
  }
  const todo = store.create(title);
  res.status(201).json(todo);
});

router.put('/:id', (req: Request, res: Response) => {
  const todo = store.update(req.params.id, req.body);
  if (!todo) {
    res.status(404).json({ error: 'Todo not found' });
    return;
  }
  res.json(todo);
});

router.delete('/:id', (req: Request, res: Response) => {
  const deleted = store.remove(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: 'Todo not found' });
    return;
  }
  res.status(204).send();
});

export default router;
