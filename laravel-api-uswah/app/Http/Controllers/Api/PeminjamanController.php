<?php

namespace App\Http\Controllers\Api;

use App\Models\Peminjaman;
use App\Models\Buku;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Resources\PeminjamanResource;
use Illuminate\Support\Facades\Validator;

class PeminjamanController extends Controller
{
    public function index()
    {
        $peminjamans = Peminjaman::with(['siswa', 'buku'])->latest()->paginate(10);

        $peminjamans->getCollection()->transform(function ($p) {
            if ($p->buku && $p->buku->image) {
                $p->buku->image = asset('storage/bukus/' . $p->buku->image);
            }
            return $p;
        });

        return new PeminjamanResource(true, 'List Data Peminjaman', $peminjamans);
    }

   public function store(Request $request)
{
    $validator = Validator::make($request->all(), [
        'siswa_id' => 'required|exists:siswas,id',
        'buku_id' => 'required|exists:bukus,id',
        'tgl_pinjam' => 'required|date',
        'tgl_kembali' => 'nullable|date|after_or_equal:tgl_pinjam',
        'status' => 'required|in:dipinjam,dikembalikan,terlambat',
    ]);

    if ($validator->fails()) {
        return response()->json([
            'success' => false,
            'errors' => $validator->errors()
        ], 422);
    }

    $buku = Buku::find($request->buku_id);

    if (!$buku || $buku->stok <= 0) {
        return response()->json([
            'success' => false,
            'message' => 'Stok buku habis'
        ], 422);
    }

    $peminjaman = Peminjaman::create([
        'siswa_id' => $request->siswa_id,
        'buku_id' => $request->buku_id,
        'tgl_pinjam' => Carbon::parse($request->tgl_pinjam)->format('Y-m-d'),
        'tgl_kembali' => $request->tgl_kembali ? Carbon::parse($request->tgl_kembali)->format('Y-m-d') : null,
        'status' => $request->status,
    ]);

    $buku->decrement('stok'); // lebih rapi daripada $buku->stok -= 1

    $peminjaman->load('buku');

    if ($peminjaman->buku && $peminjaman->buku->image) {
        $peminjaman->buku->image = asset('storage/bukus/' . $peminjaman->buku->image);
    }

    return new PeminjamanResource(true, 'Buku berhasil dipinjam!', $peminjaman);
}


    public function show($id)
    {
        $peminjaman = Peminjaman::with(['siswa', 'buku'])->find($id);

        if (!$peminjaman) {
            return response()->json(['success' => false, 'message' => 'Data tidak ditemukan'], 404);
        }

        if ($peminjaman->buku && $peminjaman->buku->image) {
            $peminjaman->buku->image = asset('storage/bukus/' . $peminjaman->buku->image);
        }

        return new PeminjamanResource(true, 'Detail Data Peminjaman', $peminjaman);
    }

    public function update(Request $request, $id)
    {
        $peminjaman = Peminjaman::find($id);

        if (!$peminjaman) {
            return response()->json(['success' => false, 'message' => 'Data tidak ditemukan'], 404);
        }

        $validator = Validator::make($request->all(), [
            'siswa_id' => 'required|exists:siswas,id',
            'buku_id' => 'required|exists:bukus,id',
            'tgl_pinjam' => 'required|date',
            'tgl_kembali' => 'nullable|date|after_or_equal:tgl_pinjam',
            'status' => 'required|in:dipinjam,dikembalikan,terlambat',
        ]);

        if ($validator->fails()) {
            return response()->json(['success'=>false,'message'=>$validator->errors()],422);
        }

        $peminjaman->update([
            'siswa_id' => $request->siswa_id,
            'buku_id' => $request->buku_id,
            'tgl_pinjam' => date('Y-m-d', strtotime($request->tgl_pinjam)),
            'tgl_kembali' => $request->tgl_kembali ? date('Y-m-d', strtotime($request->tgl_kembali)) : null,
            'status' => $request->status,
        ]);

        $peminjaman->load('buku');
        if ($peminjaman->buku && $peminjaman->buku->image) {
            $peminjaman->buku->image = asset('storage/bukus/' . $peminjaman->buku->image);
        }

        return new PeminjamanResource(true, 'Data Peminjaman Berhasil Diubah!', $peminjaman);
    }

    public function destroy($id)
    {
        $peminjaman = Peminjaman::find($id);

        if (!$peminjaman) {
            return response()->json(['success' => false, 'message' => 'Data tidak ditemukan'], 404);
        }

        $buku = Buku::find($peminjaman->buku_id);
        if ($peminjaman->status === 'dipinjam' && $buku) {
            $buku->stok += 1;
            $buku->save();
        }

        $peminjaman->delete();

        return new PeminjamanResource(true, 'Data Peminjaman Berhasil Dihapus!', null);
    }

    // API peminjaman berdasarkan siswa
  public function bySiswa($siswaId) {
    $peminjamans = Peminjaman::with('buku')
        ->where('siswa_id', $siswaId)
        ->get()
        ->map(function($p) {
            return [
                'id' => $p->id,
                'status' => $p->status,
                'tgl_pinjam' => $p->tgl_pinjam,
                'tgl_kembali' => $p->tgl_kembali,
                'buku' => $p->buku ? [
                    'id' => $p->buku->id,
                    'judul' => $p->buku->judul,
                    'pengarang' => $p->buku->pengarang,
                    'image' => $p->buku->image ? asset('storage/bukus/'.$p->buku->image) : null,
                ] : null,
            ];
        });

    return response()->json([
        'success' => true,
        'message' => 'List Peminjaman Siswa',
        'data' => $peminjamans
    ]);
}


}
