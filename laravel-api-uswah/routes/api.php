<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Controllers
use App\Http\Controllers\Api\PostController;
use App\Http\Controllers\Api\SiswaController;
use App\Http\Controllers\Api\KategoriController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\BukuController;
use App\Http\Controllers\Api\PeminjamanController;
use App\Http\Controllers\Api\LaporanController;
use App\Http\Controllers\LoginController;

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
| Routes yang bisa diakses tanpa autentikasi
*/
Route::post('login', [LoginController::class, 'login']);
Route::post('register', [LoginController::class, 'register']);

/*
|--------------------------------------------------------------------------
| Protected Routes
|--------------------------------------------------------------------------
| Routes yang hanya bisa diakses setelah login (auth:sanctum)
*/
Route::middleware('auth:sanctum')->group(function () {

    // Logout
    Route::post('logout', [LoginController::class, 'logout']);

    // User info
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    Route::get('/profile', function (Request $request) {
        return response()->json([
            'success' => true,
            'data' => $request->user()
        ]);
    });

    // Resource Controllers
    Route::apiResource('/posts', PostController::class);
    Route::apiResource('/siswas', SiswaController::class);
    Route::apiResource('/kategoris', KategoriController::class);
    Route::apiResource('/users', UserController::class);
    Route::apiResource('/bukus', BukuController::class);
    Route::apiResource('/peminjamans', PeminjamanController::class);

    // Custom Routes
    Route::get('/siswas/email/{email}', [SiswaController::class, 'getBySiswa']);
    Route::get('/peminjamans/siswa/{siswaId}', [PeminjamanController::class, 'bySiswa']);

    // Laporan
    Route::get('/laporan', [LaporanController::class, 'index']);
    Route::get('/laporan/pdf', [LaporanController::class, 'exportPDF']);
    Route::get('/laporan/excel', [LaporanController::class, 'exportExcel']);
    Route::get('/laporan/filter', [LaporanController::class, 'filter']);
});
