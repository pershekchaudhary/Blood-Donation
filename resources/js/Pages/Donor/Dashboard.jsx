import { Head, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import StatCard from '@/Components/StatCard';

export default function Dashboard({
    bloodGroup,
    lastDonationDisplay,
    nextEligibleDisplay,
    isAvailable,
    requests,
    history,
}) {
    const [requestReplies, setRequestReplies] = useState({});
    const [available, setAvailable] = useState(isAvailable);

    useEffect(() => {
        setAvailable(isAvailable);
    }, [isAvailable]);

    const setReply = (id, reply) => {
        setRequestReplies((current) => ({ ...current, [id]: reply }));
    };

    const toggleAvailability = (event) => {
        const next = event.target.checked;
        setAvailable(next);
        router.patch(
            route('donor.availability.update'),
            { is_available: next },
            { preserveScroll: true },
        );
    };

    return (
        <AppLayout>
            <Head title="Donor dashboard" />
            <h1 className="mb-5 text-[26px] font-bold">Welcome back</h1>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <StatCard label="Blood group" value={bloodGroup || '—'} />
                <StatCard label="Last donation" value={lastDonationDisplay} />
                <StatCard label="Next eligible" value={nextEligibleDisplay} />
                <div className="rounded-[10px] border border-[#E4E2DD] bg-white p-5">
                    <div className="text-[13px] text-[#5B6068]">Availability</div>
                    <label className="mt-4 flex items-center gap-2 text-sm font-medium text-[#1F2328]">
                        <input
                            type="checkbox"
                            className="h-4 w-4 rounded border-[#9AA0A6] text-[#B3261E] focus:ring-[#B3261E]"
                            checked={available}
                            onChange={toggleAvailability}
                        />
                        I am available to donate
                    </label>
                </div>
            </div>

            <section className="mt-6 overflow-hidden rounded-[10px] border border-[#E4E2DD] bg-white">
                <h2 className="px-5 pb-2 pt-4 text-base font-semibold">Requests for you</h2>
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="border-b border-[#E4E2DD] text-[12px] uppercase tracking-wide text-[#5B6068]">
                            <th className="px-5 py-3 font-medium">Blood</th>
                            <th className="px-5 py-3 font-medium">Hospital</th>
                            <th className="px-5 py-3 font-medium">Urgency</th>
                            <th className="px-5 py-3 font-medium">Reply</th>
                        </tr>
                    </thead>
                    <tbody>
                        {requests.map((request) => {
                            const reply = requestReplies[request.id];

                            return (
                                <tr key={request.id} className="border-b border-[#E4E2DD] last:border-0">
                                    <td className="px-5 py-4 font-medium">{request.blood}</td>
                                    <td className="px-5 py-4">{request.hospital}</td>
                                    <td className="px-5 py-4">
                                        <span className="rounded-full bg-[#FBE4E2] px-2.5 py-1 text-xs font-medium text-[#B3261E]">
                                            {request.urgency}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4">
                                        {reply ? (
                                            <span className="text-sm font-medium text-[#1F2328]">{reply}</span>
                                        ) : (
                                            <div className="flex flex-wrap gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => setReply(request.id, 'Accepted')}
                                                    className="rounded-lg bg-[#B3261E] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#9c2019]"
                                                >
                                                    Accept
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setReply(request.id, 'Rejected')}
                                                    className="rounded-lg border border-[#B3261E] px-3 py-1.5 text-sm font-semibold text-[#B3261E] hover:bg-[#FBE4E2]"
                                                >
                                                    Reject
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setReply(request.id, 'Available later')}
                                                    className="rounded-lg border border-[#B3261E] px-3 py-1.5 text-sm font-semibold text-[#B3261E] hover:bg-[#FBE4E2]"
                                                >
                                                    Available later
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </section>

            <section className="mt-6 overflow-hidden rounded-[10px] border border-[#E4E2DD] bg-white">
                <h2 className="px-5 pb-2 pt-4 text-base font-semibold">Donation history</h2>
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="border-b border-[#E4E2DD] text-[12px] uppercase tracking-wide text-[#5B6068]">
                            <th className="px-5 py-3 font-medium">Date</th>
                            <th className="px-5 py-3 font-medium">Hospital</th>
                            <th className="px-5 py-3 font-medium">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {history.map((row) => (
                            <tr key={row.id}>
                                <td className="px-5 py-4">{row.date}</td>
                                <td className="px-5 py-4">{row.hospital}</td>
                                <td className="px-5 py-4">
                                    <span className="rounded-full bg-[#E6F4EA] px-2.5 py-1 text-xs font-medium text-[#137333]">
                                        {row.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </AppLayout>
    );
}
