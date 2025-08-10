import React from 'react';

// 1. Definisikan tipe untuk status yang valid
type CandidateStatus = 'Review' | 'Tertarik' | 'Wawancara' | 'Penawaran' | 'Tidak Sesuai';

type CandidateDetailProps = {
    // 2. Gunakan tipe baru untuk properti `status` di dalam objek `candidate`
    candidate: {
        id: number;
        unique_id: string;
        status: CandidateStatus;
        experience: string;
        skills: string;
        education: string;
    };
    vacancyId: number;
    showDetailPermintaan: (id: number) => void;
    updateCandidateStatus: (vacancyId: number, candidateId: number, newStatus: string) => void;
};

export default function CandidateDetail({ candidate, vacancyId, showDetailPermintaan, updateCandidateStatus }: CandidateDetailProps) {
    // 3. Objek `statusColors` sekarang memiliki tipe yang jelas
    const statusColors: Record<CandidateStatus, string> = {
        'Review': 'blue',
        'Tertarik': 'yellow',
        'Wawancara': 'yellow',
        'Penawaran': 'yellow',
        'Tidak Sesuai': 'red',
    };

    // Tidak akan ada lagi error karena TypeScript tahu `candidate.status` adalah kunci yang valid
    const statusColor = statusColors[candidate.status] || 'blue';

    return (
        <div>
            <div className="flex items-center mb-6">
                <button onClick={() => showDetailPermintaan(vacancyId)} className="text-blue-600 hover:text-blue-800 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Kembali ke Daftar Kandidat
                </button>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
                <div className="text-center mb-6">
                    <h3 className="text-3xl font-bold text-gray-800">Blind CV: {candidate.unique_id}</h3>
                    <p className="text-gray-500 mt-1">Informasi pribadi disembunyikan untuk menjaga kerahasiaan data.</p>
                </div>
                <div className="space-y-6">
                    <div>
                        <h4 className="text-sm font-semibold uppercase text-gray-400 tracking-wider">Ringkasan Pengalaman</h4>
                        <p className="text-gray-700 mt-2 border-l-4 border-blue-500 pl-4">{candidate.experience}</p>
                    </div>
                    <div>
                        <h4 className="text-sm font-semibold uppercase text-gray-400 tracking-wider">Pendidikan</h4>
                        <p className="text-gray-700 mt-2">{candidate.education}</p>
                    </div>
                    <div>
                        <h4 className="text-sm font-semibold uppercase text-gray-400 tracking-wider">Keahlian Utama</h4>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {candidate.skills.split(',').map((skill: string, index: number) => (
                                <span key={index} className="bg-blue-100 text-blue-800 text-base font-medium px-3 py-1 rounded-full">{skill.trim()}</span>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="mt-10 pt-6 border-t border-gray-200 flex items-center justify-center space-x-4">
                    <button onClick={() => updateCandidateStatus(vacancyId, candidate.id, 'Tidak Sesuai')} className="bg-gray-200 text-gray-800 font-bold py-3 px-6 rounded-lg hover:bg-gray-300 transition-colors">
                        Tidak Sesuai
                    </button>
                    <button onClick={() => updateCandidateStatus(vacancyId, candidate.id, 'Tertarik')} className="bg-yellow-400 text-yellow-900 font-bold py-3 px-6 rounded-lg hover:bg-yellow-500 transition-colors">
                        Tertarik, Jadwalkan Wawancara
                    </button>
                </div>
            </div>
        </div>
    );
}