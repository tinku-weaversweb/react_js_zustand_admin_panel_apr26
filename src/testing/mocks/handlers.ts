import { http, HttpResponse } from 'msw';

export const handlers = [
  http.post('/api/auth/login', () => {
    return HttpResponse.json({
      token: 'mock-jwt-token-123',
      user: { id: '1', email: 'test@example.com', name: 'Test User', role: 'admin' },
    });
  }),
];
