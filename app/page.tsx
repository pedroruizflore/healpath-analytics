import { facilities, recentIntakes } from '@/lib/mock-data';

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-slate-50 p-8 font-sans">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Healthcare Operations Dashboard</h1>
        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold border border-green-200">
          HIPAA COMPLIANT ENV
        </span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {facilities.map((f) => (
          <div key={f.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <p className="text-sm text-slate-500 mb-1">{f.name}</p>
            <h3 className="text-2xl font-bold text-indigo-600">{f.occupancy}% Census</h3>
            <div className="w-full bg-slate-100 h-2 rounded-full mt-3">
              <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${f.occupancy}%` }}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="font-semibold text-slate-800">Recent Patient Intakes</h2>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-sm uppercase">
            <tr>
              <th className="px-6 py-4">Patient ID</th>
              <th className="px-6 py-4">Facility</th>
              <th className="px-6 py-4">Admission</th>
              <th className="px-6 py-4">Payer</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {recentIntakes.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-700">{p.id}</td>
                <td className="px-6 py-4 text-slate-600">{p.facility}</td>
                <td className="px-6 py-4 text-slate-600">{p.admissionDate}</td>
                <td className="px-6 py-4">
                  <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-xs">{p.payer}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}