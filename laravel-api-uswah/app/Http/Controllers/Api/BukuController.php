<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Buku;
use App\Models\Kategori;
use Illuminate\Support\Facades\Storage;

class BukuController extends Controller
{

   public function index()
{
    $bukus = Buku::with('kategori')->paginate(10);

    return response()->json([
        'success' => true,
        'message' => 'Daftar Buku',
        'data'    => $bukus
    ]);
}


    // ✅ Tambah buku baru
    public function store(Request $request)
    {
        $request->validate([
            'kode_buku' => 'required|unique:bukus',
            'judul' => 'required',
            'stok' => 'nullable|integer',
            'image' => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        // Upload gambar kalau ada
        $imageName = null;
        if ($request->hasFile('image')) {
            $imageName = time() . '.' . $request->image->extension();
            $request->image->storeAs('public/bukus', $imageName);
        }

       $buku = Buku::create([
    'image' => $imageName,
    'kode_buku' => $request->kode_buku,
    'judul' => $request->judul,
    'pengarang' => $request->pengarang,
    'isbn' => $request->isbn,
    'penerbit' => $request->penerbit,
    'stok' => $request->stok ?? 0,
    'kategori_id' => $request->kategori_id,
]);

// ✅ Muat relasi kategori agar tampil di response
$buku->load('kategori');

return response()->json([
    'success' => true,
    'message' => 'Buku berhasil ditambahkan!',
    'data'    => $buku,
]);

    }

    // ✅ Tampilkan 1 buku
    public function show($id)
{
    $buku = Buku::with('kategori')->find($id);

    if (!$buku) {
        return response()->json([
            'success' => false,
            'message' => 'Buku tidak ditemukan',
        ], 404);
    }

    return response()->json([
        'success' => true,
        'message' => 'Detail Buku',
        'data'    => $buku,
    ]);
}


    // ✅ Update buku
    public function update(Request $request, $id)
    {
        $buku = Buku::find($id);
        if (!$buku) {
            return response()->json([
                'success' => false,
                'message' => 'Buku tidak ditemukan',
            ], 404);
        }

        $request->validate([
            'judul' => 'required',
            'image' => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        // kalau ada gambar baru
        if ($request->hasFile('image')) {
            if ($buku->image && Storage::exists('public/bukus/' . $buku->image)) {
                Storage::delete('public/bukus/' . $buku->image);
            }
            $imageName = time() . '.' . $request->image->extension();
            $request->image->storeAs('public/bukus', $imageName);
            $buku->image = $imageName;
        }

       $buku->update([
    'kode_buku' => $request->kode_buku ?? $buku->kode_buku,
    'judul' => $request->judul,
    'pengarang' => $request->pengarang,
    'isbn' => $request->isbn,
    'penerbit' => $request->penerbit,
    'stok' => $request->stok,
    'kategori_id' => $request->kategori_id,
]);

// ✅ Tambahkan ini juga
$buku->load('kategori');

return response()->json([
    'success' => true,
    'message' => 'Buku berhasil diupdate!',
    'data'    => $buku,
]);

    }

    // ✅ Hapus buku
    public function destroy($id)
    {
        $buku = Buku::find($id);
        if (!$buku) {
            return response()->json([
                'success' => false,
                'message' => 'Buku tidak ditemukan',
            ], 404);
        }

        // hapus gambar
        if ($buku->image && Storage::exists('public/bukus/' . $buku->image)) {
            Storage::delete('public/bukus/' . $buku->image);
        }

        $buku->delete();

        return response()->json([
            'success' => true,
            'message' => 'Buku berhasil dihapus!',
        ]);
    }
}
