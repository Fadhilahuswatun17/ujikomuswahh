<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Siswa extends Model
{
    use HasFactory;

    protected $fillable = [
        'nama',
        'kelas',
        'nis',
        'alamat',
        'no_hp',
        'email', // <--- PASTI TAMPILKAN INI HARUS ADA!
        'tempat_lahir',
        'tgl_lahir',
    ];

    // Opsional, tapi bagus untuk struktur
    public function user()
    {
        return $this->belongsTo(User::class, 'email', 'email'); // Asumsi relasi melalui kolom email
    }
}