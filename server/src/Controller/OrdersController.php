<?php

namespace App\Controller;

use App\Entity\Orders;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/api/orders')]
class OrdersController extends AbstractController
{
    #[Route('/', name: 'orders_index', methods: ['GET'])]
    public function index(EntityManagerInterface $em): JsonResponse
    {
        $orders = $em->getRepository(Orders::class)->findBy([], ['order_date' => 'DESC']);
        $data = [];

        foreach ($orders as $order) {
            $data[] = [
                'id' => $order->getId(),
                'reference' => $order->getReference(),
                'email' => $order->getEmail(),
                'total_price' => $order->getTotalPrice(),
                'order_date' => $order->getOrderDate()->format('Y-m-d'),
                'cart' => $order->getCart(),
            ];
        }

        return new JsonResponse($data);
    }

    #[Route('/create', name: 'orders_create', methods: ['POST'])]
    public function create(Request $request, EntityManagerInterface $em): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        $order = new Orders();
        $order->setEmail($data['email']);
        $order->setCart($data['cart']);
        $order->setTotalPrice($data['total_price']);
        $order->setOrderDate(new \DateTimeImmutable());

        $reference = 'ORD-' . strtoupper(uniqid());
        $order->setReference($reference);

        $em->persist($order);
        $em->flush();

        return new JsonResponse([
            'message' => 'Commande réussie',
            'reference' => $order->getReference(),
            'id' => $order->getId()
        ], 201);
    }

    #[Route('/{reference}', name: 'orders_show', methods: ['GET'])]
    public function show(string $reference, EntityManagerInterface $em): JsonResponse
    {
        $order = $em->getRepository(Orders::class)->findOneBy(['reference' => $reference]);

        if (!$order) {
            return new JsonResponse(['error' => 'Pas de commande avec cette reference'], 404);
        }

        return new JsonResponse([
            'id' => $order->getId(),
            'reference' => $order->getReference(),
            'email' => $order->getEmail(),
            'total_price' => $order->getTotalPrice(),
            'order_date' => $order->getOrderDate()->format('Y-m-d'),
            'cart' => $order->getCart(),
        ]);
    }
}