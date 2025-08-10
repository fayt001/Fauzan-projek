import React from 'react';

type PermintaanListProps = {
    vacancies: any[];
    statusColors: { [key: string]: string };
    showDetailPermintaan: (id: number) => void;
};

export default function PermintaanList({ vacancies, statusColors, showDetailPermintaan }: PermintaanListProps) {
    return (
        <div className="space-y-4">
            {vacancies.map(v => (
                <div key={v.id} className="vacancy-card bg-white p-4 rounded-xl border border-gray-200 flex items-center justify-between shadow-sm">
                    <div>
                        <h4 className="font-bold text-lg text-gray-800">{v.position}</h4>
                        <div className="flex items-center text-sm text-gray-500 mt-1 space-x-4">
                            <span>Level: <span className="font-semibold text-gray-700">{v.level}</span></span>
                            <span>Kandidat: <span className="font-semibold text-gray-700">{v.candidates_submitted}</span></span>
                            <span>Status: <span className={`bg-${statusColors[v.status]}-100 text-${statusColors[v.status]}-800 text-xs font-medium px-2 py-0.5 rounded-full`}>{v.status}</span></span>
                        </div>
                    </div>
                    <button onClick={() => showDetailPermintaan(v.id)} className="bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
                        Kelola
                    </button>
                </div>
            ))}
        </div>
    );
}