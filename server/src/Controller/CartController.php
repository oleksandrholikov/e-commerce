<?php
namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Session\SessionInterface;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\HttpFoundation\JsonResponse;

class CartController extends AbstractController
{
    #[Route('/cart/add/{id}', name: 'cart_add')]
    public function add($id, SessionInterface $session): JsonResponse
    {
        $cart = $session->get('cart', []);
        $cart[] = $id; 
        $session->set('cart', $cart);

        return new JsonResponse(['count' => count($cart)]);
    }

    #[Route('/cart/count', name: 'cart_count')]
    public function count(SessionInterface $session): JsonResponse
    {
        $cart = $session->get('cart', []);
        return new JsonResponse(['count' => count($cart)]);
    }
}