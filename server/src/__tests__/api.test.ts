import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import app from '../app.js';
import { connectDB, disconnectDB } from '../config/db.js';
import { seedDatabase } from '../scripts/seed.js';

beforeAll(async () => {
  await connectDB();
  await seedDatabase(true);
});

afterAll(async () => {
  await disconnectDB();
});

describe('Backend API Integration Tests', () => {
  it('GET /api/health should return 200 with online status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('online');
    expect(res.body.portfolioOwner).toBe('Kunal Khyade');
  });

  it('GET /api/profile should return Kunal Khyade profile', async () => {
    const res = await request(app).get('/api/profile');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.profile.name).toBe('Kunal Khyade');
    expect(res.body.profile.tagline).toBe('Building Ideas Into Real-World Solutions.');
  });

  it('GET /api/projects should return published projects', async () => {
    const res = await request(app).get('/api/projects');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.projects)).toBe(true);
    expect(res.body.projects.length).toBeGreaterThan(0);
    expect(res.body.projects[0]).toHaveProperty('title');
    expect(res.body.projects[0]).toHaveProperty('problemSolved');
  });

  it('GET /api/skills should return categorized skills', async () => {
    const res = await request(app).get('/api/skills');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.skills)).toBe(true);
    expect(res.body.skills.some((s: any) => s.name === 'React.js')).toBe(true);
  });

  it('POST /api/contact should validate and store valid message', async () => {
    const payload = {
      name: 'Sarah Connor',
      email: 'sarah.connor@example.com',
      subject: 'Interview Opportunity for Kunal',
      message: 'Hello Kunal, we reviewed your projects and would love to schedule a technical conversation.',
    };
    const res = await request(app).post('/api/contact').send(payload);
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body).toHaveProperty('contactId');
  });

  it('POST /api/contact should reject invalid input with 400', async () => {
    const payload = {
      name: 'A', // too short
      email: 'invalid-email',
      subject: 'Hi',
      message: 'Short',
    };
    const res = await request(app).post('/api/contact').send(payload);
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('POST /api/projects without admin token should return 401', async () => {
    const res = await request(app).post('/api/projects').send({
      title: 'Hacked Project',
      description: 'Unauthorized creation',
      problemSolved: 'None',
      techStack: ['Node'],
      repoUrl: 'https://github.com',
    });
    expect(res.status).toBe(401);
  });
});
