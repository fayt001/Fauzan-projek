import React from 'react';

type KpiCardsProps = {
    vacancies: any[];
    candidates: { [key: number]: any[] };
};

export default function KpiCards({ vacancies, candidates }: KpiCardsProps) {
    const totalCandidates = Object.values(candidates).flat().length;
    const candidatesInInterview = Object.values(candidates).flat().filter(c => c.status === 'Wawancara').length;
    const candidatesWithOffer = Object.values(candidates).flat().filter(c => c.status === 'Penawaran').length;

    return (
        <div className="grid grid-cols-4 gap-3 mb-6">
            <div className="kpi-card bg-white p-3 rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-gray-600 text-xs font-medium">Permintaan Aktif</h3>
                <span className="text-xl font-bold mt-0.5 block">{vacancies.length}</span>
            </div>
            <div className="kpi-card bg-white p-3 rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-gray-600 text-xs font-medium">Kandidat Diajukan</h3>
                <span className="text-xl font-bold mt-0.5 block">{totalCandidates}</span>
            </div>
            <div className="kpi-card bg-white p-3 rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-gray-600 text-xs font-medium">Proses Wawancara</h3>
                <span className="text-xl font-bold mt-0.5 block">{candidatesInInterview}</span>
            </div>
            <div className="kpi-card bg-white p-3 rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-gray-600 text-xs font-medium">Penawaran Dikirim</h3>
                <span className="text-xl font-bold mt-0.5 block">{candidatesWithOffer}</span>
            </div>
        </div>
    );
}