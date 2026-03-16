import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../app';
import { reset } from '../store/todoStore';

beforeEach(() => {
  reset();
});

describe('GET /todos', () => {
  it('returns empty array when no todos', async () => {
    const res = await request(app).get('/todos');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('returns all todos', async () => {
    await request(app).post('/todos').send({ title: 'First' });
    await request(app).post('/todos').send({ title: 'Second' });

    const res = await request(app).get('/todos');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
    expect(res.body[0].title).toBe('First');
    expect(res.body[1].title).toBe('Second');
  });
});

describe('GET /todos/:id', () => {
  it('returns a todo by id', async () => {
    const created = await request(app).post('/todos').send({ title: 'My Todo' });
    const id = created.body.id;

    const res = await request(app).get(`/todos/${id}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(id);
    expect(res.body.title).toBe('My Todo');
  });

  it('returns 404 for unknown id', async () => {
    const res = await request(app).get('/todos/nonexistent-id');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'Todo not found' });
  });
});

describe('POST /todos', () => {
  it('creates a new todo', async () => {
    const res = await request(app).post('/todos').send({ title: 'New Todo' });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe('New Todo');
    expect(res.body.completed).toBe(false);
    expect(res.body.id).toBeDefined();
    expect(res.body.createdAt).toBeDefined();
  });

  it('returns 400 when title is missing', async () => {
    const res = await request(app).post('/todos').send({});
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'title is required' });
  });

  it('returns 400 when title is not a string', async () => {
    const res = await request(app).post('/todos').send({ title: 42 });
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'title is required' });
  });
});

describe('PUT /todos/:id', () => {
  it('updates a todo title', async () => {
    const created = await request(app).post('/todos').send({ title: 'Old Title' });
    const id = created.body.id;

    const res = await request(app).put(`/todos/${id}`).send({ title: 'New Title' });
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(id);
    expect(res.body.title).toBe('New Title');
  });

  it('updates a todo completed status', async () => {
    const created = await request(app).post('/todos').send({ title: 'Task' });
    const id = created.body.id;

    const res = await request(app).put(`/todos/${id}`).send({ completed: true });
    expect(res.status).toBe(200);
    expect(res.body.completed).toBe(true);
  });

  it('returns 404 for unknown id', async () => {
    const res = await request(app).put('/todos/nonexistent-id').send({ title: 'X' });
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'Todo not found' });
  });
});

describe('DELETE /todos/:id', () => {
  it('deletes a todo', async () => {
    const created = await request(app).post('/todos').send({ title: 'To Delete' });
    const id = created.body.id;

    const res = await request(app).delete(`/todos/${id}`);
    expect(res.status).toBe(204);

    const check = await request(app).get(`/todos/${id}`);
    expect(check.status).toBe(404);
  });

  it('returns 404 for unknown id', async () => {
    const res = await request(app).delete('/todos/nonexistent-id');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'Todo not found' });
  });
});
