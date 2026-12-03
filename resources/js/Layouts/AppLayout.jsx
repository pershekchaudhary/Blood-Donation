import { Link, usePage } from '@inertiajs/react';

const navCls = (active) =>
    `text-sm ${active ? 'font-semibold text-[#B3261E]' : 'text-[#1F2328] hover:text-[#B3261E]'}`;

export default function AppLayout({ children }) {
    const { auth, flash } = usePage().props;
    const role = auth.user?.role;
    const isDonor = role === 'donor';

    return (
        <div className="min-h-screen bg-[#FAFAF8] text-[#1F2328]">
            <header className="flex h-[60px] items-center gap-6 border-b border-[#E4E2DD] bg-white px-8">
                <Link href={route('dashboard')} className="mr-auto text-lg font-bold text-[#B3261E]">
                    SBDERS
                </Link>
                <Link
                    href={route('dashboard')}
                    className={navCls(
                        route().current('donor.dashboard')
                            || route().current('requester.dashboard')
                            || route().current('hospital.dashboard')
                            || route().current('admin.dashboard'),
                    )}
                >
                    Dashboard
                </Link>
                {isDonor && (
                    <>
                        <Link
                            href={route('donor.search')}
                            className={navCls(route().current('donor.search'))}
                        >
                            Search Donors
                        </Link>
                        <Link
                            href={route('donor.requests')}
                            className={navCls(route().current('donor.requests'))}
                        >
                            My Requests
                        </Link>
                    </>
                )}
                <Link href={route('profile.edit')} className={navCls(route().current('profile.edit'))}>
                    Profile
                </Link>
                <Link href={route('logout')} method="post" as="button" className={navCls(false)}>
                    Logout
                </Link>
            </header>
            <main className="mx-auto max-w-[1100px] p-8">
                {flash?.error && (
                    <div role="alert" className="mb-4 rounded-lg bg-[#FBE4E2] px-4 py-3 text-sm text-[#8C1D18]">
                        {flash.error}
                    </div>
                )}
                {!isDonor && (
                    <p className="mb-1 text-sm text-[#5B6068]">Signed in as {auth.user.email}</p>
                )}
                {children}
            </main>
        </div>
    );
}
