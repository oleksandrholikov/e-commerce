<?php 

namespace App\Controller;

use App\Service\ShippoService;
use Dom\Entity;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ShippingController extends AbstractController
{

    #[Route(path:'/shipment/estimate_rates', name:'estimate_rates', methods:['POST'])]
    public function estimate_rates(Request $request, ShippoService $shippoService): JsonResponse
    {
        try {

            $countries = [
                "France" => "FR",
                "Espagne" => "ES",
                "Suisse" => "CH",
                "USA" => "US"
            ];

            $data = json_decode($request->getContent(), true);
    
            if (!empty($data['deliveryAddress']) && !empty($data['parcel'])) {

                $data['address_from'] = [
                    "name" => "Kanov Bookshop",
                    "street1" => "42 rue Vouack",
                    "city" => "Paris",
                    "zip" => "75015",
                    "country" => "FR",
                    "phone" => "0033664595822",
                    "email" => "vivilia.louis-adore@epitech.eu",
                ];

                foreach($countries as $key => $value) {
                    if($data['deliveryAddress']['country'] == $key) {
                       $data['deliveryAddress']['country'] = $value;
                    }
                }

                $response = $shippoService->createShipment($data);
                
                if (isset($response['error'])) {
                    return new JsonResponse([
                        "error" => $response['message'],
                        "data" => $data
                    ], 500);
                }

                return new JsonResponse([
                    "message" => "Données de livraison reçues",
                    "data" => $data,
                    "response" => $response,
                ], 200);

            } else {
                return new JsonResponse([
                    "error" => "Remplissez tous les champs",
                    "data" => $data,
                ], 400);
            }

        } catch (\Throwable $e) {
            return new JsonResponse([
                "error" => "Erreur: " . $e->getMessage(),
            ], 500);
        }
    }

    #[Route(path:'/shipment/{shipmentID}', name:'get_rates', methods:['GET'])]
    public function get_rates(string $shipmentID, ShippoService $shippoService)
    {
        try {

            if(!empty($shipmentID)) {

                $response = $shippoService->retrieveShipment($shipmentID);

                if (isset($response['error'])) {
                    return new JsonResponse([
                        "error" => $response['message'],
                        "shipmentID" => $shipmentID,
                    ], 500);
                }

                return new JsonResponse([
                    "message" => "Objet Shipment récupéré",
                    "response" => $response,
                ], 200);

             } else {
                return new JsonResponse([
                    "error" => "L'id de votre objet Shipment de Shippo n'a pas été reconnu.",
                    "shipmentID" => $shipmentID,
                ], 400);
            }

        } catch (\Throwable $e) {
            return new JsonResponse([
                "error" => "Erreur: " . $e->getMessage(),
            ], 500);
        }
    }

    #[Route(path:'/transaction/purchase_label', name:'purchase_label', methods:['POST'])]
    public function purchase_label(Request $request, ShippoService $shippoService): JsonResponse
    {
        try {

            $data = json_decode($request->getContent(), true);
            
            if(!empty($data['rateID'])) {

                $response = $shippoService->createTransaction($data['rateID']);

                if (isset($response['error'])) {
                    return new JsonResponse([
                        "error" => $response['message'],
                        "rateID" => $data['rateID']
                    ], 500);
                }

                return new JsonResponse([
                    "message" => "Transaction faite",
                    "rateID" => $data['rateID'],
                    "response" => $response,
                ], 200);

            } else {
                return new JsonResponse([
                    "error" => "Erreur à la création de la transaction",
                    "rateID" => $data['rateID'],
                ], 400);
            }

        } catch (\Throwable $e) {
            return new JsonResponse([
                "error" => "Erreur: " . $e->getMessage(),
            ], 500);
        }
    }
    
    #[Route(path:'/transaction/{transactionID}', name:'get_order', methods:['GET'])]
    public function getTransaction(string $transactionID, ShippoService $shippoService)
    {
        try {

            if(!empty($transactionID)) {
                
                $transaction = $shippoService->retrieveTransaction($transactionID);
                
                if (isset($transaction['error'])) {
                    return new JsonResponse([
                        "error" => $transaction['message'],
                        "transactionID" => $transactionID,
                    ], 500);
                }

                $rateID = $transaction['rate'];
                $rate = $shippoService->retrieveRate($rateID);

                if (isset($rate['error'])) {
                    return new JsonResponse([
                        "error" => $rate['message'],
                        "rateID" => $rateID,
                        "transaction" => $transaction,
                    ], 500);
                }

                $shipmentID = $rate['shipment'];
                $shipment = $shippoService->retrieveShipment($shipmentID);

                if (isset($shipment['error'])) {
                    return new JsonResponse([
                        "error" => $rate['message'],
                        "shipmentID" => $rateID,
                        "transaction" => $transaction,
                        "rate" => $rate,
                    ], 500);
                }

                $shippingDetails = [];

                foreach ($shipment as $key => $value) {
                    if($key != 'rates') {
                        $shippingDetails[$key] = $value;
                    }
                }

                return new JsonResponse([
                    "message" => "Transaction object retrieved",
                    "transaction" => $transaction, //tracking_number, tracking_status, tracking_url_provider, label_url
                    "rate" => $rate, //amount, currency, provider, servicelevel
                    "shipment" => $shippingDetails, //address_from, address_to, parcels, address_return
                ], 200);
                
            } else {
                return new JsonResponse([
                    "error" => "L'id de votre objet transaction de Shippo n'a pas été reconnu.",
                    "transactionID" => $transactionID,
                ], 400);
            }
            
        } catch (\Throwable $e) {
            return new JsonResponse([
                "error" => "Erreur: " . $e->getMessage(),
            ], 500);
        }
    }
}