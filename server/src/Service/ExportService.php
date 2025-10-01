<?php

namespace App\Service;

use App\Entity\Users;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;

class ExportService
{
    public function generateUserExcel(Users $user): Spreadsheet
    {
        $spreadsheet = new Spreadsheet();

        // --- Лист 1: User Info ---
        $sheet = $spreadsheet->getActiveSheet();
        $sheet->setTitle("User Info");

        $sheet->fromArray([
            ['ID', 'Firstname', 'Lastname', 'Username', 'Email', 'Birthday', 'Roles'],
            [
                $user->getId(),
                $user->getFirstname(),
                $user->getLastname(),
                $user->getUsername(),
                $user->getEmail(),
                $user->getBirthday()?->format('Y-m-d'),
                implode(", ", $user->getRoles())
            ]
        ]);

        // Адреса
        if ($user->getUserAddress()) {
            $sheet->fromArray([
                [],
                ['Address', 'City', 'Country', 'Zipcode'],
                [
                    $user->getUserAddress()->getAddress(),
                    $user->getUserAddress()->getCity(),
                    $user->getUserAddress()->getCountry(),
                    $user->getUserAddress()->getZipcode()
                ]
            ], null, 'A4');
        }

        // --- Лист 2: Products ---
        $productsSheet = $spreadsheet->createSheet();
        $productsSheet->setTitle("Products");
        $productsSheet->fromArray([
            ['ID', 'Name', 'Type', 'Created At', 'Views', 'Stock', 'Available', 'Price', 'Rating']
        ], null, 'A1');

        $row = 2;
        foreach ($user->getProducts() as $product) {
            $productsSheet->fromArray([[
                $product->getId(),
                $product->getName(),
                $product->getType()?->getName(),
                $product->getCreateAt()?->format('Y-m-d H:i'),
                $product->getViews(),
                $product->getStock(),
                $product->getAvailable() ? 'Yes' : 'No',
                $product->getPrice(),
                $product->getRating()
            ]], null, "A{$row}");
            $row++;
        }

        // --- Лист 3: Orders ---
        $ordersSheet = $spreadsheet->createSheet();
        $ordersSheet->setTitle("Orders");
        $ordersSheet->fromArray([
            ['ID', 'Order Date', 'Email', 'Total Price', 'Reference', 'TransactionID', 'ShipmentID']
        ], null, 'A1');

        $row = 2;
        foreach ($user->getOrders() as $order) {
            $ordersSheet->fromArray([[
                $order->getId(),
                $order->getOrderDate()?->format('Y-m-d'),
                $order->getEmail(),
                $order->getTotalPrice(),
                $order->getReference(),
                $order->getTransactionID(),
                $order->getShipmentID()
            ]], null, "A{$row}");
            $row++;
        }

        return $spreadsheet;
    }
}
