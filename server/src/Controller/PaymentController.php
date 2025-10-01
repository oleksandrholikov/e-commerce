<?php
namespace App\Controller;

use Stripe\Stripe;
use Stripe\Customer;
use Stripe\SetupIntent;
use Stripe\PaymentIntent;
use Stripe\PaymentMethod;
use App\Entity\Users;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class PaymentController extends AbstractController
{
    public function __construct() {
        Stripe::setApiKey($_ENV['STRIPE_API_SECRET']);
    }

    // ===========================
    // Créer SetupIntent pour sauvegarder la carte
    // ===========================
    #[Route('/create-setup-intent', name: 'create_setup_intent', methods: ['POST'])]
    public function createSetupIntent(Request $request, EntityManagerInterface $em): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $userId = $data['userId'] ?? null;
        if (!$userId) return new JsonResponse(['error'=>'userId manquant'], 400);

        $user = $em->getRepository(Users::class)->find($userId);
        if (!$user) return new JsonResponse(['error'=>'Utilisateur introuvable'], 404);

        // Crée le Customer si inexistant
        $customerId = $user->getStripeCustID();
        if (!$customerId) {
            $customer = Customer::create([
                'email' => $user->getEmail(),
                'name' => $user->getUsername(),
            ]);
            $customerId = $customer->id;
            $user->setStripeCustID($customerId);
            $em->persist($user);
            $em->flush();
        }

        $setupIntent = SetupIntent::create(['customer' => $customerId]);

        return new JsonResponse(['clientSecret' => $setupIntent->client_secret]);
    }

    // ===========================
    // Créer PaymentIntent (paiement)
    // ===========================
    #[Route('/create-payment-intent', name: 'create_payment_intent', methods: ['POST'])]
    public function createPaymentIntent(Request $request, EntityManagerInterface $em): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $cart = $data['cartProducts'] ?? [];
        if (!$cart) return new JsonResponse(['error'=>'Panier vide'], 400);

        $total = 0;
        foreach($cart as $item) {
            $price = $item['price'] ?? 0;
            if(isset($item['condition']) && $item['condition']!=='neuf') $price = max(0, $price-2);
            $total += $price * ($item['quantity'] ?? 1);
        }
        $total = (int) round($total*100);

        $user = $this->getUser();
        $customerId = $user?->getStripeCustID() ?? null;

        $params = [
            'amount' => $total,
            'currency' => 'eur',
            'payment_method_types' => ['card'],
        ];
        if($customerId) $params['customer'] = $customerId;

        $paymentIntent = PaymentIntent::create($params);

        return new JsonResponse([
            'clientSecret' => $paymentIntent->client_secret,
            'amount' => $total
        ]);
    }

    // ===========================
    // Paiement + sauvegarde de carte
    // ===========================
    #[Route('/pay-and-save', name: 'pay_and_save', methods: ['POST'])]
    public function payAndSave(Request $request, EntityManagerInterface $em): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $paymentMethodId = $data['paymentMethodId'] ?? null;
        $userId = $data['userId'] ?? null;
        $amount = $data['amount'] ?? null;

        if (!$paymentMethodId || !$userId || !$amount) {
            return new JsonResponse(['error' => 'paymentMethodId, userId ou amount manquant'], 400);
        }

        $user = $em->getRepository(Users::class)->find($userId);
        if (!$user) return new JsonResponse(['error' => 'Utilisateur introuvable'], 404);

        // Crée le Customer si inexistant
        $customerId = $user->getStripeCustID();
        if (!$customerId) {
            $customer = Customer::create([
                'email' => $user->getEmail(),
                'name' => $user->getUsername(),
            ]);
            $customerId = $customer->id;
            $user->setStripeCustID($customerId);
            $em->persist($user);
            $em->flush();
        }

        // Attache le PaymentMethod au Customer
        try {
            $pm = PaymentMethod::retrieve($paymentMethodId);
            if ($pm->customer !== $customerId) {
                $pm->attach(['customer' => $customerId]);
            }
        } catch (\Exception $e) {
            return new JsonResponse(['error' => 'Erreur attach PaymentMethod: '.$e->getMessage()], 400);
        }

        // Crée PaymentIntent avec Customer et PaymentMethod
        $paymentIntent = PaymentIntent::create([
            'amount' => $amount,
            'currency' => 'eur',
            'customer' => $customerId,
            'payment_method' => $paymentMethodId,
            'off_session' => true,
            'confirm' => true,
        ]);

        return new JsonResponse(['success' => true, 'paymentIntentId' => $paymentIntent->id]);
    }

    // ===========================
    // Récupérer les cartes sauvegardées
    // ===========================
    #[Route('/get-saved-cards', name: 'get_saved_cards', methods: ['POST'])]
    public function getSavedCards(Request $request, EntityManagerInterface $em): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $userId = $data['userId'] ?? null;
        if (!$userId) return new JsonResponse([], 400);

        $user = $em->getRepository(Users::class)->find($userId);
        if (!$user) return new JsonResponse([], 404);

        $customerId = $user->getStripeCustID();
        if (!$customerId) return new JsonResponse([], 200);

        $cards = PaymentMethod::all([
            'customer' => $customerId,
            'type' => 'card'
        ]);

        $out = [];
        foreach ($cards->data as $pm) {
            $out[] = [
                'id' => $pm->id,
                'brand' => $pm->card->brand ?? null,
                'last4' => $pm->card->last4 ?? null,
                'exp_month' => $pm->card->exp_month ?? null,
                'exp_year' => $pm->card->exp_year ?? null,
            ];
        }

        return new JsonResponse($out);
    }

    // ===========================
    // Valider la commande (enregistrer en DB)
    // ===========================
    #[Route('/validate-order', name: 'validate_order', methods: ['POST'])]
    public function validateOrder(Request $request): JsonResponse
    {
        $data = json_decode($request->getContent(), true);
        $paymentIntentId = $data['paymentIntentId'] ?? null;
        $cart = $data['cart'] ?? [];
        $name = $data['name'] ?? '';

        if (!$paymentIntentId) return new JsonResponse(['error'=>'PaymentIntent manquant'], 400);

        // TODO: Persister la commande en DB

        return new JsonResponse([
            'message' => 'Commande validée !',
            'paymentIntentId' => $paymentIntentId,
            'cardHolder' => $name
        ]);
    }
}
