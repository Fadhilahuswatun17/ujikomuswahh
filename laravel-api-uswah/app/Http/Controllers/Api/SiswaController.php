<?php

namespace App\Http\Controllers\Api;

use App\Models\Siswa;
use App\Models\Peminjaman; // WAJIB: Import model Peminjaman
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;

class SiswaController extends Controller
{
    public function index()
    {
        try {
            $siswas = Siswa::all();
            return response()->json([
                'success' => true,
                'data' => $siswas
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage()
            ], 500);
        }
    }

    // FUNGSI STORE/UPDATE: Menggunakan updateOrCreate untuk memastikan profil siswa hanya ada satu per user
    public function store(Request $request)
    {
        // 1. Cek apakah user sedang login
        if (!auth()->check()) {
            return response()->json(['success' => false, 'message' => 'Anda harus login untuk mengisi profil.'], 401);
        }

        $user = auth()->user();
        
        // Cek apakah NIS unik, kecuali untuk siswa yang sedang login (jika siswa sudah ada).
        $siswa_existing = Siswa::where('email', $user->email)->first();
        // Aturan: NIS required, unique kecuali ID yang saat ini sedang diupdate.
        $nis_rule = 'required|unique:siswas,nis' . ($siswa_existing ? (',' . $siswa_existing->id) : '');
        
        // 2. Validasi
        $validator = Validator::make($request->all(), [
            'nama' => 'required|string|max:255',
            'kelas' => 'required|string|max:50',
            'nis' => $nis_rule, 
            'alamat' => 'nullable|string',
            'no_hp' => 'nullable|string|max:20',
            // 'email' di sini akan diabaikan dan diganti dengan email user yang login
            'tempat_lahir' => 'nullable|string|max:100',
            'tgl_lahir' => 'nullable|date',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            // 3. Data yang akan digunakan untuk membuat/memperbarui
            $data = array_merge($request->all(), [
                'email' => $user->email // KUNCI PENTING: Ambil email dari user yang sedang login
            ]);

            // Kondisi pencarian (search key): cari berdasarkan email user yang login
            $searchCriteria = ['email' => $user->email];
            
            // Lakukan pembaruan atau pembuatan baru (UPSERT)
            $siswa = Siswa::updateOrCreate($searchCriteria, $data);
            
            return response()->json([
                'success' => true,
                'message' => 'Profil siswa berhasil disimpan/diperbarui',
                'data' => $siswa
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal menyimpan profil: ' . $e->getMessage()
            ], 500);
        }
    }

    public function destroy($id)
    {
        try {
            $siswa = Siswa::findOrFail($id);
            $siswa->delete();
            return response()->json([
                'success' => true,
                'message' => 'Siswa berhasil dihapus'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage()
            ], 500);
        }
    }
    
    // FUNGSI UNTUK MENGAMBIL DATA SISWA BERDASARKAN EMAIL
    public function getByEmail($email)
    {
        $siswa = Siswa::where('email', $email)->first();

        return response()->json([
            'success' => true,
            'data' => $siswa // Akan null jika tidak ditemukan, atau objek Siswa jika ditemukan
        ], 200);
    }

    // FUNGSI UNTUK MENGAMBIL RIWAYAT PEMINJAMAN BERDASARKAN SISWA ID
    public function getBySiswa($id)
    {
        $peminjamans = Peminjaman::with('buku')->where('siswa_id', $id)->get();

        return response()->json($peminjamans);
    }

    public function show($id)
    {
        try {
            $siswa = Siswa::findOrFail($id);
            return response()->json([
                'success' => true,
                'data' => $siswa
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Siswa tidak ditemukan.'
            ], 404);
        }
    }
    
}