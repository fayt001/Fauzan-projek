import React, { useState } from 'react';
import { Home, Briefcase, BarChart2, CheckCircle, Bell, LogOut, X } from 'lucide-react';

// Main App component combining all parts of the dashboard
function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentJobTitle, setCurrentJobTitle] = useState('');

  // Function to call the Gemini API
  const handleGenerateQuestions = async (jobTitle: React.SetStateAction<string>) => {
    setIsLoading(true);
    setCurrentJobTitle(jobTitle);
    setIsModalOpen(true);

    const prompt = `Buat 5 pertanyaan wawancara teknis dan 5 pertanyaan perilaku untuk posisi ${jobTitle}. Format sebagai daftar yang mudah dibaca.`;
    
    // API call setup
    let chatHistory = [];
    chatHistory.push({ role: "user", parts: [{ text: prompt }] });
    const payload = { contents: chatHistory };
    const apiKey = "";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

    let responseText = '';
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (result.candidates && result.candidates.length > 0 &&
          result.candidates[0].content && result.candidates[0].content.parts &&
          result.candidates[0].content.parts.length > 0) {
        responseText = result.candidates[0].content.parts[0].text;
      } else {
        responseText = 'Maaf, tidak dapat menghasilkan pertanyaan saat ini.';
      }
    } catch (error) {
      console.error("Error calling Gemini API:", error);
      responseText = 'Terjadi kesalahan saat berkomunikasi dengan API.';
    } finally {
      setModalContent(responseText);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-slate-900 text-white flex flex-col">
        <div className="p-4 flex items-center justify-center border-b border-slate-700">
          <h1 className="text-xl font-bold">TalentGO</h1>
        </div>
        <nav className="flex-1 px-2 py-4 space-y-1">
          {/* Active navigation item */}
          <a href="#" className="flex items-center px-4 py-2 text-white bg-slate-800 rounded-md">
            <Home className="w-5 h-5 mr-3" />
            Dashboard
          </a>
          {/* Inactive navigation item */}
          <a href="#" className="flex items-center px-4 py-2 text-white hover:bg-slate-800 rounded-md">
            <Briefcase className="w-5 h-5 mr-3" />
            Permintaan
          </a>
        </nav>
        <div className="p-2 border-t border-slate-700">
          {/* Footer navigation item */}
          <a href="#" className="flex items-center px-4 py-2 text-white hover:bg-slate-800 rounded-md">
            <LogOut className="w-5 h-5 mr-3" />
            Keluar
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar/Header */}
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-white px-6">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-xl font-bold text-gray-800">Selamat Datang, PT Inovasi Digital!</h1>
              <p className="text-sm text-gray-600">Berikut adalah ringkasan aktivitas rekrutmen Anda.</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Bell className="h-6 w-6 text-gray-600" />
            <div className="text-right">
              <p className="text-sm text-black font-medium">Budi Santoso</p>
              <p className="text-xs text-gray-500">Hiring Manager</p>
            </div>
            <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold text-gray-700">BS</div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            {/* Stats Cards */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              {/* Card 1 */}
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center justify-between">
                <div>
                  <h3 className="text-gray-600 text-sm font-medium">Permintaan Aktif</h3>
                  <span className="text-2xl font-bold mt-1 block">3</span>
                </div>
                <Briefcase className="h-6 w-6 text-blue-500" />
              </div>
              {/* Card 2 */}
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center justify-between">
                <div>
                  <h3 className="text-gray-600 text-sm font-medium">Kandidat Diajukan</h3>
                  <span className="text-2xl font-bold mt-1 block">8</span>
                </div>
                <BarChart2 className="h-6 w-6 text-blue-500" />
              </div>
              {/* Card 3 */}
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center justify-between">
                <div>
                  <h3 className="text-gray-600 text-sm font-medium">Proses Wawancara</h3>
                  <span className="text-2xl font-bold mt-1 block">2</span>
                </div>
                <BarChart2 className="h-6 w-6 text-blue-500" />
              </div>
              {/* Card 4 */}
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center justify-between">
                <div>
                  <h3 className="text-gray-600 text-sm font-medium">Penawaran Dikirim</h3>
                  <span className="text-2xl font-bold mt-1 block">1</span>
                </div>
                <CheckCircle className="h-6 w-6 text-blue-500" />
              </div>
            </div>

            {/* Active Requests Table */}
            <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Ringkasan Permintaan Aktif</h2>
                <a href="#" className="text-blue-600 hover:text-blue-900 text-sm">Lihat Semua</a>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead>
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">POSISI</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">KANDIDAT DIAJUKAN</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">STATUS</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"></th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Senior Backend Developer</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">4</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Review Kandidat</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => handleGenerateQuestions('Senior Backend Developer')}
                          className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                        >
                          Lihat Detail
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">UI/UX Designer</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">3</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">Menjadwalkan Wawancara</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => handleGenerateQuestions('UI/UX Designer')}
                          className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                        >
                          Lihat Detail
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">QA Engineer</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">1</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Penawaran Dikirim</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => handleGenerateQuestions('QA Engineer')}
                          className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                        >
                          Lihat Detail
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-lg mx-4 max-h-[80vh] flex flex-col">
            <div className="flex justify-between items-center mb-4 border-b pb-2">
              <h3 className="text-xl font-semibold">
                Pertanyaan Wawancara untuk {currentJobTitle}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-gray-800">
                <X size={24} />
              </button>
            </div>
            <div className="overflow-y-auto flex-1 p-2">
              {isLoading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
                  <span className="ml-3">Memuat...</span>
                </div>
              ) : (
                <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: modalContent.replace(/\n/g, '<br/>') }}></div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
