<?php

namespace App\Controller;

use App\Repository\UsersRepository;
use App\Entity\Users;
use App\Entity\UserAddress;
use App\Form\RegistrationFormType;
use App\Security\EmailVerifier;
use Symfony\Component\Validator\Validator\ValidatorInterface;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bridge\Twig\Mime\TemplatedEmail;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Mime\Address;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Attribute\Route;
use SymfonyCasts\Bundle\VerifyEmail\Exception\VerifyEmailExceptionInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Mailer\MailerInterface;

class UserController extends AbstractController
{
    public function __construct(private EmailVerifier $emailVerifier) {}

        #[Route('/my-account', name: 'app_upToDate', methods: ['POST'])]
        public function upToDateUser(
            ValidatorInterface $validator,
            Request $request,
            UserPasswordHasherInterface $passwordHasher,
            EntityManagerInterface $em,  
            UsersRepository $userRepository       
        ): JsonResponse {
            $data = json_decode($request->getContent(), true);

            if (!$data) {
                return new JsonResponse(["error" => "Invalid JSON"], 400);
            }

            if (!$data || empty($data['id'])) {
                return new JsonResponse(["error" => "Invalid JSON or missing user ID"], 400);
            }
            $user = $userRepository->find($data['id']);
            if (!$user) {
                return new JsonResponse(["error" => "User not found"], 404);
            }

            
            if (!empty($data['firstname'])) $user->setFirstname($data['firstname']);
            if (!empty($data['lastname']))  $user->setLastname($data['lastname']);
            if (!empty($data['username']))  $user->setUsername($data['username']);
            if (!empty($data['email']))     $user->setEmail($data['email']);
            if (!empty($data['birthday']))  $user->setBirthday(new \DateTimeImmutable($data['birthday']));
            if (!empty($data['image']))     $user->setImage($data['image']);

            
            if (!empty($data['password'])) {
                $user->setPassword(
                    $passwordHasher->hashPassword($user, $data['password'])
                );
            }

            
            if (!empty($data['userAddress'])) {
                $addressData = $data['userAddress'];
                $address = $user->getUserAddress();

                if (!$address) {
                    $address = new UserAddress();
                    $user->setUserAddress($address);
                }

                if (!empty($addressData['address'])) $address->setAddress($addressData['address']);
                if (!empty($addressData['city']))    $address->setCity($addressData['city']);
                if (!empty($addressData['country'])) $address->setCountry($addressData['country']);
                if (!empty($addressData['zipcode'])) $address->setZipcode($addressData['zipcode']);

                $em->persist($address);
            }

            $em->persist($user);
            $em->flush();

            return new JsonResponse(["success" => true]);
        }
}
