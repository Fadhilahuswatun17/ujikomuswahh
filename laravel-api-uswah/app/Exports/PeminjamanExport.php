<?php

namespace App\Exports;

use App\Models\Peminjaman;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class PeminjamanExport implements FromCollection, WithHeadings
{
    protected $from;
    protected $to;

    public function __construct($from, $to)
    {
        $this->from = $from;
        $this->to = $to;
    }

    public function collection()
    {
        return Peminjaman::with(['siswa', 'buku'])
            ->when($this->from && $this->to, function ($query) {
                $query->whereBetween('tgl_pinjam', [$this->from, $this->to]);
            })
            ->get()
            ->map(function ($peminjaman) {
               return [
                'Nama Siswa' => $peminjaman->siswa->nama ?? '-',
                'Judul Buku' => $peminjaman->buku->judul ?? '-',
                'Tanggal Pinjam' => $peminjaman->tgl_pinjam,
                'Tanggal Kembali' => $peminjaman->tgl_kembali,
                'Status' => $peminjaman->status,
            ];

            });
    }

    public function headings(): array
    {
        return [
            'Nama Siswa',
            'Judul Buku',
            'Tanggal Pinjam',
            'Tanggal Kembali',
            'Status',
        ];
    }
}
