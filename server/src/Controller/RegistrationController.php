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

class RegistrationController extends AbstractController
{
    public function __construct(private EmailVerifier $emailVerifier) {}

    #[Route('/register', name: 'app_register', methods: ['POST'])]
    public function register(
        ValidatorInterface $validator,
        Request $request,
        UserPasswordHasherInterface $passwordHasher,
        EntityManagerInterface $em,        
    ): JsonResponse {
        try {
            $data = json_decode($request->getContent(), true);            

            if (!$data) {
                return new JsonResponse(["error" => "Invalid JSON"], 400);
            }

            $requiredFields = ['email', 'username', 'firstname', 'lastname', 'password', 'roles'];
            foreach ($requiredFields as $field) {
                if (empty($data[$field])) {
                    return new JsonResponse(["error" => "Missing field: $field"], 400);
                }
            }
            
            $user = new Users();            
            $hashPassword = $passwordHasher->hashPassword($user, $data['password']);
            $roles = $data['roles'] === true ? ['ROLE_SELLER'] : ['ROLE_USER'];

            $user->setEmail($data['email']);
            $user->setUsername($data['username']);
            $user->setFirstname($data['firstname']);
            $user->setLastname($data['lastname']);
            $user->setPassword($hashPassword);
            $user->setRoles($roles);
            $user->setDateOfCreation(new \DateTimeImmutable());

            $userAddress = new UserAddress();
            $userAddress->setUser($user);
            
            if (isset($data['address'])) {
                $userAddress->setAddress($data['address']);
            }
            if (isset($data['city'])) {
                $userAddress->setCity($data['city']);
            }
            if (isset($data['country'])) {
                $userAddress->setCountry($data['country']);
            }
            if (isset($data['zipcode'])) {
                $userAddress->setZipcode($data['zipcode']);
            }

            
            $user->setUserAddress($userAddress);

            
            $errors = $validator->validate($user);
            $errorsAddress = $validator->validate($userAddress);

            if (count($errors) > 0) {
                return new JsonResponse([
                    "error" => (string) $errors
                ], 400);
            }           

            $em->persist($user);
            $em->flush();

            $this->emailVerifier->sendEmailConfirmation(
                'app_confirm_email',
                $user,
                (new TemplatedEmail())
                    ->from('noreply@kanov.com')
                    ->to($user->getEmail())
                    ->subject('Confirmation de votre e-mail')
                    ->htmlTemplate('letters/confirmation_email.html.twig')
                    ->context([
                        'username' => $user->getUsername(),
                    ]),
                [
                    'id' => $user->getId(),
                ]
            );


            return new JsonResponse(["message" => "User created!"], 201);

        } catch (\Throwable $e) {
            return new JsonResponse([
                "error" => "Server error: " . $e->getMessage()
            ], 500);
        }
    }

    #[Route('/admin/register', name: 'admin_register', methods: ['POST'])]
    public function adminRegister(
        ValidatorInterface $validator,
        Request $request,UserPasswordHasherInterface $passwordHasher,
        EntityManagerInterface $em,
        MailerInterface $mailer,
        EmailVerifier $emailVerifier,        
    ): JsonResponse 
    {
        try {
            $data = json_decode($request->getContent(), true);
            if($data){
                $requiredFields = ['email', 'username', 'firstname', 'lastname'];
                    foreach ($requiredFields as $field) {
                    if (empty($data[$field])) {
                    return new JsonResponse(["error" => "Missing field: $field"], 400);
                    }
                }

                $user = new Users();
                $randomPassword = bin2hex(random_bytes(8));
                $hashPassword = $passwordHasher->hashPassword($user, $randomPassword);

                $user->setEmail($data['email']);
                $user->setUsername($data['username']);
                $user->setFirstname($data['firstname']);
                $user->setLastname($data['lastname']);
                $user->setPassword($hashPassword);
                $user->setRoles($data['roles']);
                $user->setDateOfCreation(new \DateTimeImmutable());

                $userAddress = new UserAddress();
                $userAddress->setUser($user);
                
                if (isset($data['address'])) {
                    $userAddress->setAddress($data['address']);
                }
                if (isset($data['city'])) {
                    $userAddress->setCity($data['city']);
                }
                if (isset($data['country'])) {
                    $userAddress->setCountry($data['country']);
                }
                if (isset($data['zipcode'])) {
                    $userAddress->setZipcode($data['zipcode']);
                }

                
                $user->setUserAddress($userAddress);

                
                $errors = $validator->validate($user);
                $errorsAddress = $validator->validate($userAddress);

                if (count($errors) > 0) {
                return new JsonResponse([
                    "error" => (string) $errors
                ], 400);
                }           

                $em->persist($user);
                $em->flush();
                
                $this->emailVerifier->sendEmailConfirmation(
                'app_confirm_email',
                $user,
                (new TemplatedEmail())
                    ->from('noreply@kanov.com')
                    ->to($user->getEmail())
                    ->subject('Confirmation de votre e-mail')
                    ->htmlTemplate('letters/confirmation_email.html.twig')
                    ->context([
                        'username' => $user->getUsername(),
                    ]),
                    [
                        'id' => $user->getId(),
                    ]
                );
                $email = (new TemplatedEmail())
                    ->from('noreply@kanov.com')
                    ->to($user->getEmail())
                    ->subject('Votre nouveau compte')
                    ->htmlTemplate('letters/password_letter.html.twig')
                    ->context([
                        'username' => $user->getUsername(),
                        'password' => $randomPassword,
                    ]);

                $mailer->send($email);  

                return new JsonResponse(["message" => "User created!"], 201);
            }
            
        }catch (\Throwable $e) {
            return new JsonResponse([
                "error" => "Server error: " . $e->getMessage()
            ], 500);
        }
    }

    #[Route('/verify/email', name: 'app_confirm_email')]
    public function confirmUserEmail(Request $request, UsersRepository $usersRepository): Response
    {
        $userId = $request->get('id');

        if (null === $userId || !$user = $usersRepository->find($userId)) {
            return $this->render('letters/confirmation_error.html.twig', [
                'message' => 'Utilisateur non trouvé.'
            ]);
        }

        try {
            $this->emailVerifier->handleEmailConfirmation($request, $user);
        } catch (VerifyEmailExceptionInterface $e) {
            return $this->render('letters/confirmation_error.html.twig', [
                'message' => $e->getReason()
            ]);
        }

        return $this->render('letters/confirmation_success.html.twig', [
            'user' => $user
        ]);
    }
}