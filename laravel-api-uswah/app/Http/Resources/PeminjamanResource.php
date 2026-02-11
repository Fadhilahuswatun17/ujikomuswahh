<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class PeminjamanResource extends JsonResource
{
    public $status;
    public $message;
    public $resource;

    public function __construct($status, $message, $resource)
    {
        parent::__construct($resource);
        $this->status = $status;
        $this->message = $message;
    }

    public function toArray($request)
{
    $data = $this->resource;

    // jika resource ada buku, tambahkan URL storage
    if ($data && isset($data->buku) && $data->buku->image) {
        $data->buku->image = asset('storage/bukus/' . $data->buku->image);
    }

    return [
        'success' => $this->status,
        'message' => $this->message,
        'data' => $data,
    ];
}

}
