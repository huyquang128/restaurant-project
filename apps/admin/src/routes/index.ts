import { createBrowserRouter, redirect } from 'react-router';
import AuthLayout from '@/layout/authLayout';
import { PATH_ADMIN, PATH_AUTH } from './paths';
import Login from '@/pages/login';
import ProtectedRoute from '@/components/ProtectedRoute';
import AdminLayout from '@/layout/adminLayout';
import Dashboard from '@/pages/dashboard';
import Unauthorized from '@/pages/unauthorized';

export const router = createBrowserRouter([
    // cụm public
    {
        Component: AuthLayout,
        children: [
            {
                path: PATH_AUTH.login,
                Component: Login,
            },
        ],
    },

    // cụm private
    {
        path: PATH_ADMIN.root,
        Component: ProtectedRoute,
        handle: {
            allowedRoles: ['ADMIN', 'MANAGER'],
        },
        children: [
            {
                Component: AdminLayout,
                children: [
                    {
                        index: true,
                        loader: () => redirect(PATH_ADMIN.dashboard),
                    },
                ],
            },

            {
                path: 'dashboard',
                Component: Dashboard,
            },
        ],
    },

    // trang lỗi không có quyền truy cập
    {
        path: PATH_ADMIN.root,
        Component: AdminLayout,
        children: [{ path: 'Unauthorized', Component: Unauthorized }],
    },

    //gõ sai ký tự chuyển về login
    {
        path: '*',
        loader: () => redirect(PATH_AUTH.login),
    },
]);
