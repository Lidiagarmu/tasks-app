<?php
namespace App\Controller;

use App\Entity\User;
use App\Repository\UserRepository;
use Doctrine\ORM\EntityManagerInterface;
use Lexik\Bundle\JWTAuthenticationBundle\Services\JWTTokenManagerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;

class AuthController extends AbstractController
{
    #[Route('/api/register', methods:['POST'])]
    public function register(
        Request $request,
        UserPasswordHasherInterface $hasher,
        EntityManagerInterface $em,
        UserRepository $repo,
        JWTTokenManagerInterface $jwt
    ): JsonResponse {
        $data = json_decode($request->getContent(), true);

        if(!isset($data['fullName'],$data['email'],$data['password'],$data['passwordConfirm'],$data['role'])) {
            return $this->json(['error'=>'Faltan campos'],400);
        }

        if($data['password'] !== $data['passwordConfirm']) {
            return $this->json(['error'=>'Contraseñas no coinciden'],400);
        }

        if ($repo->findOneBy(['email' => $data['email']])) {
            return $this->json(['error' => 'Email ya registrado'], 409);
        }

        $user = new User();
        // Normalizar role: aceptar 'user' o 'ROLE_USER' desde frontend
        $role = $data['role'];
        if (is_string($role)) {
            $r = strtoupper($role);
            if ($r === 'USER') {
                $role = 'ROLE_USER';
            }
        }

        $user->setFullName($data['fullName'])
             ->setEmail($data['email'])
             ->setPassword($hasher->hashPassword($user, $data['password']))
             ->setRole($role);

        $em->persist($user);
        $em->flush();

        $token = $jwt->create($user);

        return $this->json([
            'token' => $token,
            'user' => [
                'id' => $user->getId(),
                'fullName' => $user->getFullName(),
                'email' => $user->getEmail(),
                'role' => $user->getRole()
            ]
        ], 201);
    }

    #[Route('/api/login', methods:['POST'])]
    public function login(
        Request $request,
        UserRepository $repo,
        UserPasswordHasherInterface $hasher,
        JWTTokenManagerInterface $jwt
    ): JsonResponse {
        $data = json_decode($request->getContent(), true);

        if (!isset($data['email'],$data['password'])) {
            return $this->json(['error'=>'Faltan campos'],400);
        }

        $user = $repo->findOneBy(['email' => $data['email']]);
        if (!$user) {
            return $this->json(['error'=>'Usuario no encontrado'],401);
        }

        if (!$hasher->isPasswordValid($user, $data['password'])) {
            return $this->json(['error'=>'Contraseña incorrecta'],401);
        }

        $token = $jwt->create($user);

        return $this->json([
            'token' => $token,
            'user' => [
                'id' => $user->getId(),
                'fullName' => $user->getFullName(),
                'email' => $user->getEmail(),
                'role' => $user->getRole()
            ]
        ]);
    }
}
