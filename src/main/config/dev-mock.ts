import MockAdapter from 'axios-mock-adapter';
import api from '@/infra/http/axios/api';

// Mock somente em desenvolvimento
export function setupMocks() {
  const mock = new MockAdapter(api, { delayResponse: 2000 });

  mock.onPost('/login').reply((config) => {
    const { email, password } = JSON.parse(config.data);
    if (email === 'dr@prescreva.me' && password === '123456') {
      return [200, { accessToken: 'mock-token-123', name: 'Dr. Ernando' }];
    }
    return [401, { error: 'Invalid credentials' }];
  });

  mock.onPost('/register').reply((config) => {
  const { name, email, password } = JSON.parse(config.data);
  if (name && email && password) return [200, {}];
  return [400, { error: 'Invalid payload' }];
});


  return mock;
}