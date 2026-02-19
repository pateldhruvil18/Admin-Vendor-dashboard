
import { createFileRoute } from '@tanstack/react-router';
import VendorDetailsPage from '@/features/vendors/components/VendorDetailsPage';

export const Route = createFileRoute('/vendors/$vendorId')({
    component: VendorDetailsPage,
});
