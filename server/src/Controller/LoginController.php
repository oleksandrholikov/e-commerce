<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Authentication\AuthenticationUtils;

use App\Entity\Users;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Security\Http\Attribute\CurrentUser;

class LoginController extends AbstractController
{
    #[Route(path: '/login', name: 'app_login')]
    public function login(
        Request $request,
        EntityManagerInterface $em,
        UserPasswordHasherInterface $passwordHasher
    ): JsonResponse {

        try {

            $data = json_decode($request->getContent(), true);

            if (!$data) {
                return new JsonResponse(["error" => "Invalid JSON"], 400);
            }

            $email = $data['email'];
            $password = $data['password'];


            $user = $em->getRepository(Users::class)->findOneBy(['email' => $email]);

            if (!$user || !$passwordHasher->isPasswordValid($user, $password)) {
                return new JsonResponse(["error" => "Invalid credentials."], 401);
            }
            $lastLog = $user->getDateOfLastLog();
            $user->setDateOfLastLog(new \DateTimeImmutable());
            $em->flush();
            return new JsonResponse([
                "message" => "Connexion réussie",
                "user" => [
                    "id" => $user->getId(),                   
                    "lastLog" => $lastLog,
                    'dateOfVerif' => $user->getDateOfVerif(),                    
                ]
            ]);
        } catch (\Throwable $e) {
            return new JsonResponse([
                "error" => "Server error: " . $e->getMessage()
            ], 500);
        }

    }


    #[Route(path: '/logout', name: 'app_logout')]
    public function logout(): void
    {
        throw new \LogicException('This method can be blank - it will be intercepted by the logout key on your firewall.');
    }
}

