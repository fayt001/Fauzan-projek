import React from 'react';

type DashboardTableProps = {
    vacancies: any[];
    statusColors: { [key: string]: string };
    showView: (view: string) => void;
    showDetailPermintaan: (id: number) => void;
};

export default function DashboardTable({ vacancies, statusColors, showView, showDetailPermintaan }: DashboardTableProps) {
    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800">Ringkasan Permintaan Aktif</h3>
                <button onClick={() => showView('permintaan')} className="text-sm font-medium text-blue-600 hover:underline">Lihat Semua</button>
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Posisi</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kandidat Diajukan</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"></th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {vacancies.slice(0, 3).map(v => (
                            <tr key={v.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{v.position}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{v.candidates_submitted}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    <span className={`bg-${statusColors[v.status]}-100 text-${statusColors[v.status]}-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full`}>{v.status}</span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button onClick={() => showDetailPermintaan(v.id)} className="text-blue-600 hover:text-blue-900">Lihat Detail</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}