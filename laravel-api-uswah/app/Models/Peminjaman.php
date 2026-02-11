<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Peminjaman extends Model
{
    use HasFactory;

    protected $fillable = [
        'siswa_id',
        'buku_id',
        'tgl_pinjam',
        'tgl_kembali',
        'status',
    ];

    public function siswa()
    {
        return $this->belongsTo(Siswa::class);
    }

   
    public function buku()
{
    return $this->belongsTo(\App\Models\Buku::class, 'buku_id');
}

}
