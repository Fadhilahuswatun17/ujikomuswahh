<?php

namespace App\Http\Controllers\Api;

use App\Models\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Hash;
use App\Http\Resources\UserResource;

class UserController extends Controller
{
    /**
     * Tampilkan semua user
     */
    public function index()
    {
        $users = User::latest()->paginate(5);
        return new UserResource(true, 'List Data Users', $users);
    }

    /**
     * Simpan user baru
     */
 public function store(Request $request)
{
    $validated = $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email|unique:users,email',
        'password' => 'required|string|min:6',
        'role' => 'required|string',
    ]);

    $validated['password'] = bcrypt($validated['password']);

    $user = \App\Models\User::create($validated);

    return response()->json([
        'success' => true,
        'message' => 'User created successfully',
        'data' => $user
    ], 201);
}

    public function show(User $user)
    {
        //return single post as a resource
        return new UserResource(true, 'Data Kategori Ditemukan!', $user);
    }




   public function update(Request $request, $id)
{
    $user = User::findOrFail($id);

    $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email|max:255|unique:users,email,' . $id,
        'role' => 'required|string',
        'password' => 'nullable|min:6',
    ]);

    $user->name = $request->name;
    $user->email = $request->email;
    if ($request->password) {
        $user->password = Hash::make($request->password);
    }
    $user->role = $request->role;
    $user->save();

    return response()->json(['message' => 'User updated successfully', 'data' => $user]);
}


    public function destroy(User $user)
    {
        $user->delete();


        return response()->json([
            'success' => true,
            'message' => 'Data User Berhasil dihapus',
            'data' => null
        ]);
    }

}
