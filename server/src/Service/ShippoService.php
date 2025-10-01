<?php

namespace App\Service;

use \Shippo;
use \Shippo_Shipment;
use \Shippo_Transaction;
use \Shippo_Rate;
use \Shippo_Track;

class ShippoService
{
    private $order = [];

    public function __construct(string $apiKey)
    {
        Shippo::setApiKey($apiKey);
    }

    public function createShipment(array $shipmentData)
    {
        try {
            $shipment = Shippo_Shipment::create([
                'address_from' => $shipmentData['address_from'],
                'address_to' => $shipmentData['deliveryAddress'],
                'parcels' => array($shipmentData['parcel']),
                'async' => false,
            ]);
            
            return json_decode($shipment,true);

        } catch (\Throwable $e) {
            return [
                'error' => true,
                'message' => $e->getMessage()
            ];
        }
    }

    public function retrieveShipment(string $shipmentID)
    {
        try {
            $shipment = Shippo_Shipment::retrieve($shipmentID);

            return json_decode($shipment, true);

        } catch (\Throwable $e) {
            return [
                'error' => true,
                'message' => $e->getMessage()
            ];
        }
    }

    public function createTransaction(string $rateID)
    {
        try {
            $transaction = Shippo_Transaction::create([
                'rate' => $rateID,
                'label_file_type' => 'PDF_A6',
                'async' => false,
            ]);

            return json_decode($transaction, true);
        
        } catch (\Throwable $e) {
            return [
                'error' => true,
                'message' => $e->getMessage()
            ];
        }
    }

    public function retrieveTransaction(string $transactionID)
    {
        try {
            $transaction = Shippo_Transaction::retrieve($transactionID);
            
            return json_decode($transaction, true);

        } catch (\Throwable $e) {
            return [
                'error' => true,
                'message' => $e->getMessage()
            ];
        }
    }

    public function retrieveRate(string $rateID)
    {
        try {
            $rate = Shippo_Rate::retrieve($rateID);

            return json_decode($rate, true);

        } catch (\Throwable $e) {
            return [
                'error' => true,
                'message' => $e->getMessage()
            ];
        }
    }
}