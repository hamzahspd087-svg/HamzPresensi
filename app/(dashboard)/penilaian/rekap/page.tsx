'use client';

import React, { useState, useMemo } from 'react';
import { useData } from '@/lib/data-context';

export default function RekapPenilaianPage() {
  const { data, activeSemester } = useData();
  const [selectedKelas, setSelectedKelas] = useState('');
  const [selectedTP, setSelectedTP] = useState('');

  const filteredSiswa = useMemo(() => {
    if (!selectedKelas) return [];
    return data.siswa.filter(s => s.kelasId === selectedKelas);
  }, [data.siswa, selectedKelas]);

  const rekapData = useMemo(() => {
    if (!selectedKelas || !selectedTP || !activeSemester) return [];

    return filteredSiswa.map(siswa => {
      const formatifSiswa = data.penilaianFormatif.filter(f => 
        f.siswaId === siswa.id && 
        f.semesterId === activeSemester.id &&
        f.tpId === selectedTP
      );

      const sumatifSiswa = data.penilaianSumatif.filter(s => 
        s.siswaId === siswa.id && 
        s.semesterId === activeSemester.id &&
        s.tpId === selectedTP
      );

      return {
        ...siswa,
        formatif: formatifSiswa,
        sumatif: sumatifSiswa
      };
    });
  }, [filteredSiswa, data.penilaianFormatif, data.penilaianSumatif, selectedKelas, selectedTP, activeSemester]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Rekap Penilaian</h1>
      </div>

      <div className="bg-white/80 backdrop-blur shadow-lg rounded-2xl p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Kelas</label>
            <select
              value={selectedKelas}
              onChange={(e) => setSelectedKelas(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">-- Pilih Kelas --</option>
              {data.kelas.map(k => (
                <option key={k.id} value={k.id}>{k.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tujuan Pembelajaran</label>
            <select
              value={selectedTP}
              onChange={(e) => setSelectedTP(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              disabled={!selectedKelas}
            >
              <option value="">-- Pilih TP --</option>
              {data.tujuanPembelajaran.map(tp => (
                <option key={tp.id} value={tp.id}>{tp.name}</option>
              ))}
            </select>
          </div>
        </div>

        {selectedKelas && selectedTP && (
          <div className="overflow-x-auto pb-4">
            <table className="w-full text-sm text-left text-gray-500 min-w-max">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                <tr>
                  <th className="px-6 py-3">Nama Siswa</th>
                  <th className="px-6 py-3">Nilai Formatif</th>
                  <th className="px-6 py-3">Nilai Sumatif</th>
                  <th className="px-6 py-3">Remedial</th>
                </tr>
              </thead>
              <tbody>
                {rekapData.map((row) => (
                  <tr key={row.id} className="bg-white border-b hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                      {row.name}
                    </td>
                    <td className="px-6 py-4">
                      {row.formatif.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {row.formatif.map(f => (
                            <span key={f.id} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {f.nilai} ({f.teknik})
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-gray-400 italic">Belum ada nilai</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {row.sumatif.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {row.sumatif.map(s => (
                            <span key={s.id} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              {s.nilai} ({s.teknik})
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-gray-400 italic">Belum ada nilai</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {row.sumatif.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {row.sumatif.map(s => (
                            s.nilaiRemedial ? (
                              <span key={s.id} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                {s.nilaiRemedial} ({s.teknik})
                              </span>
                            ) : null
                          ))}
                        </div>
                      ) : (
                        <span className="text-gray-400 italic">-</span>
                      )}
                    </td>
                  </tr>
                ))}
                {rekapData.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                      Tidak ada data siswa untuk kelas ini.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
