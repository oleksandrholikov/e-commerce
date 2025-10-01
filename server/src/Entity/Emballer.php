<?php

namespace App\Entity;

use ApiPlatform\Metadata\ApiResource;
use App\Repository\EmballerRepository;
use Doctrine\DBAL\Types\Types;
use ApiPlatform\Metadata\ApiFilter;
use ApiPlatform\Metadata\MaxDepth;
use ApiPlatform\Doctrine\Orm\Filter\SearchFilter;
use Doctrine\ORM\Mapping as ORM;
use Doctrine\Common\Collections\Collection;
use Symfony\Component\Serializer\Annotation\Groups;

#[ORM\Entity(repositoryClass: EmballerRepository::class)]
#[ApiResource(
    normalizationContext: ['groups' => ['emballer:read']],
    denormalizationContext: ['groups' => ['emballer:write']]
)]
class Emballer
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    #[Groups(['emballer:read', 'emballer:write'])]
    private ?int $id = null;

    #[ORM\Column(length: 255)]
    #[Groups(['emballer:read', 'emballer:write'])]
    private ?string $name = null;

    #[ORM\Column(nullable: true)]
    #[Groups(['emballer:read', 'emballer:write'])]
    private ?float $price = null;

    #[ORM\Column(type: Types::DATE_MUTABLE, nullable: true)]
    #[Groups(['emballer:read', 'emballer:write'])]
    private ?\DateTime $start_date = null;

    #[ORM\Column(type: Types::DATE_MUTABLE, nullable: true)]
    #[Groups(['emballer:read', 'emballer:write'])]
    private ?\DateTime $end_date = null;

    #[ORM\Column(nullable: true)]
    #[Groups(['emballer:read', 'emballer:write'])]
    private ?float $limit_price = null;

    #[ORM\Column]
    #[Groups(['emballer:read', 'emballer:write'])]
    private ?bool $available = null;

    // #[Groups(['emballer:read', 'emballer:write'])]
    public function getId(): ?int
    {
        return $this->id;
    }

    // #[Groups(['emballer:read'])]
    public function getName(): ?string
    {
        return $this->name;
    }

    // #[Groups(['emballer:read', 'emballer:write'])]
    public function setName(string $name): static
    {
        $this->name = $name;

        return $this;
    }

    // #[Groups(['emballer:read'])]
    public function getPrice(): ?float
    {
        return $this->price;
    }

    // #[Groups(['emballer:read', 'emballer:write'])]
    public function setPrice(?float $price): static
    {
        $this->price = $price;

        return $this;
    }

    // #[Groups(['emballer:read'])]
    public function getStartDate(): ?\DateTime
    {
        return $this->start_date;
    }

    // #[Groups(['emballer:read', 'emballer:write'])]
    public function setStartDate(?\DateTime $start_date): static
    {
        $this->start_date = $start_date;

        return $this;
    }

    // #[Groups(['emballer:read'])]
    public function getEndDate(): ?\DateTime
    {
        return $this->end_date;
    }

    // #[Groups(['emballer:read', 'emballer:write'])]
    public function setEndDate(?\DateTime $end_date): static
    {
        $this->end_date = $end_date;

        return $this;
    }

    // #[Groups(['emballer:read'])]
    public function getLimitPrice(): ?float
    {
        return $this->limit_price;
    }

    // #[Groups(['emballer:read', 'emballer:write'])]
    public function setLimitPrice(?float $limit_price): static
    {
        $this->limit_price = $limit_price;

        return $this;
    }

    // #[Groups(['emballer:read'])]
    public function isAvailable(): ?bool
    {
        return $this->available;
    }

    // #[Groups(['emballer:read', 'emballer:write'])]
    public function setAvailable(bool $available): static
    {
        $this->available = $available;

        return $this;
    }
}
