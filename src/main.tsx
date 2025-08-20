import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { setupMocks } from '@/main/config/dev-mock';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { makeLogin } from '@/main/factories/pages/makeLogin';
import { makeRegister } from '@/main/factories/pages/makeRegister';
import { HttpClientProvider, useHttpClient } from '@/main/providers/HttpClientProvider';

if (import.meta.env.DEV) {
  setupMocks();
}

function LoginPage() {
  const httpClient = useHttpClient();
  return makeLogin(httpClient);
}

function RegisterPage() {
  const httpClient = useHttpClient();
  return makeRegister(httpClient);
}

const router = createBrowserRouter([
  { path: '/', element: <LoginPage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HttpClientProvider>
      <RouterProvider router={router} />
    </HttpClientProvider>
  </React.StrictMode>,
);