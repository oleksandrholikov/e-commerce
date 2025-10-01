<?php

namespace App\Controller;

use App\Entity\Users;
use App\Service\ExportService;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\StreamedResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;

final class UserExportController extends AbstractController
{
    #[Route('/users/{id}/export', name: 'user_export', methods: ['GET'])]
    public function export(int $id, EntityManagerInterface $em, ExportService $exportService): StreamedResponse
    {
        $user = $em->getRepository(Users::class)->find($id);

        if (!$user) {
            throw $this->createNotFoundException("User not found");
        }

        $spreadsheet = $exportService->generateUserExcel($user);
        $writer = new Xlsx($spreadsheet);

        $response = new StreamedResponse(function () use ($writer) {
            $writer->save('php://output');
        });

        $filename = "user_{$user->getId()}_export.xlsx";

        $response->headers->set('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        $response->headers->set('Content-Disposition', "attachment;filename=\"{$filename}\"");
        $response->headers->set('Cache-Control', 'max-age=0');

        return $response;
    }
}
