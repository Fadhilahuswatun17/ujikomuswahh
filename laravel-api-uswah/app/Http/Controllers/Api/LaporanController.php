<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Peminjaman;
use Maatwebsite\Excel\Facades\Excel;
use App\Exports\PeminjamanExport;
use Barryvdh\DomPDF\Facade\Pdf;

class LaporanController extends Controller
{
    // ==========================
    // 📄 Menampilkan laporan dengan filter tanggal
    // ==========================
    public function index(Request $request)
    {
        // Ambil parameter tanggal dari request
        $from = $request->from;
        $to = $request->to;

        // Query peminjaman + relasi siswa dan buku
        $peminjaman = Peminjaman::with(['siswa', 'buku'])
            ->when($from && $to, function ($query) use ($from, $to) {
                // Pastikan nama kolom sesuai dengan tabel kamu
                // bisa 'tgl_pinjam' atau 'tgl_peminjaman'
                $query->whereBetween('tgl_pinjam', [$from, $to]);
            })
            ->get();

        // Kembalikan response JSON ke frontend
        return response()->json([
            'data' => $peminjaman
        ]);
    }

    // ==========================
    // 🧾 Export PDF
    // ==========================
  public function exportPDF(Request $request)
    {
        $from = $request->query('from');
        $to = $request->query('to');

        $peminjaman = Peminjaman::with(['siswa', 'buku'])
            ->when($from, fn($q) => $q->whereDate('tgl_pinjam', '>=', $from))
            ->when($to, fn($q) => $q->whereDate('tgl_pinjam', '<=', $to))
            ->get();

        // 🟢 Pastikan path view benar — lihat langkah di bawah
        $pdf = Pdf::loadView('laporan_pdf', compact('peminjaman'));

        // 🟢 Kembalikan sebagai file PDF download
        return $pdf->download('laporan_peminjaman.pdf');
    }

    // ==========================
    // 📊 Export Excel
    // ==========================
    public function exportExcel(Request $request)
    {
        $from = $request->from;
        $to = $request->to;

        return Excel::download(
            new PeminjamanExport($from, $to),
            'laporan-peminjaman.xlsx'
        );
    }
}
