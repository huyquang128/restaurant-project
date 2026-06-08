import { PATH_ADMIN, PATH_AUTH } from '@/routes/paths';
import { Navigate, Outlet } from 'react-router';

interface ProtectedProps {
    allowRoles?: string[];
}
function ProtectedRoute({ allowRoles }: ProtectedProps) {
    // const isAuthenticated = !!localStorage.getItem('accessToken');
    // const userRole = localStorage.getItem('userRole');

    const isAuthenticated = !!localStorage.getItem('accessToken');
    const userRole = localStorage.getItem('userRole');

    //chưa đăng nhập -> login
    if (!isAuthenticated) {
        return <Navigate to={PATH_AUTH.login} />;
    }

    // đăng nhập sai quyền -> báo lỗi không có quyền truy cập
    if (allowRoles && (!userRole || !allowRoles.includes(userRole))) {
        return <Navigate to={PATH_ADMIN.unathorized} />;
    }

    // hợp lệ đi tiếp route con
    return <Outlet />;
}

export default ProtectedRoute;
