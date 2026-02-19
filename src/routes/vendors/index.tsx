
import { createFileRoute } from '@tanstack/react-router';
import VendorListPage from '@/features/vendors/components/VendorListPage';

export const Route = createFileRoute('/vendors/')({
    component: VendorListPage,
});
