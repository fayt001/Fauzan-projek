import React from 'react';
import CandidateDetail from './candidatedetail';

type PermintaanDetailProps = {
    vacancies: any[];
    candidates: { [key: number]: any[] };
    statusColors: { [key: string]: string };
    showView: (view: string) => void;
    showDetailPermintaan: (id: number) => void;
    showCandidateDetail: (vacancyId: number, candidateId: number) => void;
    updateCandidateStatus: (vacancyId: number, candidateId: number, newStatus: string) => void;
    vacancyId: number;
    candidateId: number | null;
};

export default function PermintaanDetail({ vacancies, candidates, statusColors, showView, showDetailPermintaan, showCandidateDetail, updateCandidateStatus, vacancyId, candidateId }: PermintaanDetailProps) {
    const vacancy = vacancies.find(v => v.id === vacancyId);
    if (!vacancy) return null;

    if (candidateId) {
        const candidate = candidates[vacancyId]?.find(c => c.id === candidateId);
        if (candidate) {
            return <CandidateDetail candidate={candidate} vacancyId={vacancyId} showDetailPermintaan={showDetailPermintaan} updateCandidateStatus={updateCandidateStatus} />;
        }
    }

    return (
        <div>
            <div className="flex items-center mb-6">
                <button onClick={() => showView('permintaan')} className="text-blue-600 hover:text-blue-800 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Kembali ke Daftar Permintaan
                </button>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6 shadow-sm">
                <h3 className="text-2xl font-bold text-gray-800">{vacancy.position} <span className="text-lg font-medium text-gray-500">({vacancy.level})</span></h3>
                <p className="text-gray-600 mt-2">{vacancy.description}</p>
                <div className="mt-4">
                    <p className="text-sm font-semibold text-gray-800">Keahlian yang Dibutuhkan:</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                        {vacancy.skills.split(',').map((skill: string, index: React.Key | null | undefined) => (
                            <span key={index} className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{skill.trim()}</span>
                        ))}
                    </div>
                </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="p-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-800">Kandidat yang Diajukan</h3>
                </div>
                <div className="p-4 space-y-3">
                    {candidates[vacancyId]?.map(c => {
                        let statusColor = 'blue';
                        if (['Tertarik', 'Wawancara', 'Penawaran'].includes(c.status)) statusColor = 'yellow';
                        if (c.status === 'Tidak Sesuai') statusColor = 'red';
                        return (
                            <div key={c.id} className="bg-gray-50 p-4 rounded-lg flex items-center justify-between shadow-sm">
                                <div>
                                    <p className="font-bold text-gray-800">{c.unique_id}</p>
                                    <p className="text-sm text-gray-500">{c.skills.split(',').slice(0, 3).join(', ')}...</p>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <span className={`bg-${statusColor}-100 text-${statusColor}-800 text-xs font-medium px-2.5 py-0.5 rounded-full`}>{c.status}</span>
                                    <button onClick={() => showCandidateDetail(vacancyId, c.id)} className="text-sm font-medium text-blue-600 hover:underline">Lihat Blind CV</button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}