<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class SiswaResource extends JsonResource
{
    public function toArray($request)
    {
        if (!$this->resource) {
            return []; // atau bisa return ['success' => false]
        }

        return [
            'id' => $this->id,
            'nama' => $this->nama,
            'kelas' => $this->kelas,
            'nis' => $this->nis,
            'no_hp' => $this->no_hp,
            'email' => $this->email,
            'tempat_lahir' => $this->tempat_lahir,
            'tgl_lahir' => $this->tgl_lahir,
            'alamat' => $this->alamat,
            'image' => $this->image,
        ];
    }
}
