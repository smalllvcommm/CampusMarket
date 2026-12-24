import { createBrowserRouter, Navigate } from 'react-router-dom';
import Home from '../pages/Home.tsx';
import Login from '../pages/auth/Login.tsx';
import Register from '../pages/auth/Register.tsx';
import Admin from '../pages/Admin.tsx';

// 创建路由实例
export const router = createBrowserRouter([
    {
        path: '/',
        element: <Home />
    },
    {
        path: '/login',
        element: <Login />
    },
    {
        path: '/register',
        element: <Register />
    },
    {
        path: '/admin',
        element: <Admin />
    },
    {
        path: '*',
        element: <Navigate to="/" replace />
    }
]);