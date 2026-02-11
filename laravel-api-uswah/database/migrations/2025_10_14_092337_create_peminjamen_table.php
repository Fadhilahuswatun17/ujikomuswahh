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
    public function up()
    {
        Schema::create('peminjamen', function (Blueprint $table) {
            $table->id();

            // Foreign keys
            $table->unsignedBigInteger('siswa_id');
            $table->unsignedBigInteger('buku_id');

            // Data tanggal
            $table->date('tgl_pinjam');
            $table->date('tgl_kembali')->nullable();

            // Status enum
            $table->enum('status', ['dipinjam', 'dikembalikan', 'terlambat'])->default('dipinjam');

            $table->timestamps();

            // Definisi relasi (foreign key)
            $table->foreign('siswa_id')->references('id')->on('siswas')->onDelete('cascade');
            $table->foreign('buku_id')->references('id')->on('bukus')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('peminjamen');
    }
};
