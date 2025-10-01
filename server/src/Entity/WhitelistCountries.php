<?php

namespace App\Entity;

use ApiPlatform\Metadata\ApiResource;
use App\Repository\WhitelistCountriesRepository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: WhitelistCountriesRepository::class)]
#[ApiResource]
class WhitelistCountries
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 255)]
    private ?string $name = null;

    #[ORM\Column(nullable: true)]
    private ?int $freeFrom = null;

    #[ORM\Column(nullable: true)]
    private ?float $extraChargePerKg = null;

    #[ORM\Column(length: 255)]
    private ?string $estimatedDays = null;

    #[ORM\Column(nullable: true)]
    private ?float $noneUserTotal = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getName(): ?string
    {
        return $this->name;
    }

    public function setName(string $name): static
    {
        $this->name = $name;

        return $this;
    }

    // free from euros - to be converted into local currency
    public function getFreeFrom(): ?int
    {
        return $this->freeFrom;
    }

    public function setFreeFrom(?int $freeFrom): static
    {
        $this->freeFrom = $freeFrom;

        return $this;
    }
    
    // extraChargePerKg in euros 
    public function getExtraChargePerKg(): ?float
    {
        return $this->extraChargePerKg;
    }

    public function setExtraChargePerKg(?float $extraChargePerKg): static
    {
        $this->extraChargePerKg = $extraChargePerKg;

        return $this;
    }

    public function getEstimatedDays(): ?string
    {
        return $this->estimatedDays;
    }

    public function setEstimatedDays(string $estimatedDays): static
    {
        $this->estimatedDays = $estimatedDays;

        return $this;
    }

    public function getNoneUserTotal(): ?float
    {
        return $this->noneUserTotal;
    }

    public function setNoneUserTotal(?float $noneUserTotal): static
    {
        $this->noneUserTotal = $noneUserTotal;

        return $this;
    }
}
