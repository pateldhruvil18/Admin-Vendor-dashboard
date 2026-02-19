import { createRootRoute, Outlet } from '@tanstack/react-router';
// import { TanStackRouterDevtools } from '@tanstack/router-devtools';
import { Toaster } from '@/components/ui/sonner';
import Layout from '@/components/Layout';

export const Route = createRootRoute({
    component: () => (
        <Layout>
            <Outlet />
            <Toaster position="bottom-right" />
            {/* <TanStackRouterDevtools /> */}
        </Layout>
    ),
});
