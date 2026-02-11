<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up(): void
    {
        Schema::create('bukus', function (Blueprint $table) {
            $table->id();
            $table->string('image')->nullable(); // boleh kosong
            $table->string('kode_buku')->unique(); // kode buku unik
            $table->string('judul');
            $table->string('pengarang')->nullable();
            $table->string('isbn')->nullable();
            $table->string('penerbit')->nullable();
            $table->integer('stok')->default(0);
            $table->unsignedBigInteger('kategori_id')->nullable();
            $table->timestamps();

            // Jika ingin relasi ke tabel kategori (opsional)
            $table->foreign('kategori_id')->references('id')->on('kategoris')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down(): void
    {
        Schema::dropIfExists('bukus');
    }
};
