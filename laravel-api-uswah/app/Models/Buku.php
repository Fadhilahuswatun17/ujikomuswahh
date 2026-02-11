<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
 

class Buku extends Model
{
    use HasFactory;

    protected $fillable = [
        'image',
        'kode_buku',
        'judul',
        'pengarang',
        'isbn',
        'penerbit',
        'stok', 
        'kategori_id',
    ];

    protected function image(): Attribute
    {
        return Attribute::make(
            get: fn ($image) => url('/storage/bukus/' . $image),
        );
    }
    public function kategori()
{
    return $this->belongsTo(Kategori::class, 'kategori_id');
}
}
 
