import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function BackEndLayout({ header, children }) {
    return <AuthenticatedLayout header={header}>{children}</AuthenticatedLayout>;
}
