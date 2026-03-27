import express, { Request, Response } from 'express';
import todosRouter from './routes/todos';

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

app.use('/todos', todosRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
