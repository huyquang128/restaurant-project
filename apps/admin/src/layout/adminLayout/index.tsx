import { Outlet } from "react-router";

function AdminLayout() {
  return (
    <div>
      header
      <Outlet />
      footer
    </div>
  );
}

export default AdminLayout;
