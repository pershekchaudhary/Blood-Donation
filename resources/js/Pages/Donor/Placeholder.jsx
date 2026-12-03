import { Head } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Placeholder({ title, message }) {
    return (
        <AppLayout>
            <Head title={title} />
            <h1 className="text-[26px] font-bold">{message}</h1>
        </AppLayout>
    );
}
