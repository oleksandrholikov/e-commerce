<?php

namespace App\Entity;

use ApiPlatform\Metadata\ApiResource;
use ApiPlatform\Metadata\ApiProperty;
use ApiPlatform\Metadata\ApiFilter;
use Symfony\Component\Serializer\Annotation\Groups;
use App\Repository\FavoritesRepository;
use Doctrine\ORM\Mapping as ORM;
use ApiPlatform\Doctrine\Orm\Filter\SearchFilter;
use Symfony\Component\Serializer\Annotation\SerializedName;

#[ORM\Entity(repositoryClass: FavoritesRepository::class)]
#[ApiResource(
    normalizationContext: ['groups' => ['favorite:read'], 'enable_max_depth' => true],
    denormalizationContext: ['groups' => ['favorite:write']]
)]
#[ApiFilter(
    SearchFilter::class, 
    properties: [
        'user.id' => 'exact'
    ]
)]

class Favorites
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    #[Groups(['favorite:read', 'favorite:write'])]
    #[SerializedName('id')]    
    private ?int $id = null;

    #[ORM\ManyToOne(inversedBy: 'favorites')]
    #[ORM\JoinColumn(nullable: false)]
    #[Groups(['favorite:write'])]
    private ?Users $user = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]    
    #[Groups(['favorite:write'])]
    private ?Product $product = null;


    #[Groups(['favorite:read'])]
    #[SerializedName('productId')]
    public function getProductId(): ?int
    {
        return $this->product?->getId();
    }

    #[Groups(['favorite:read'])]
    #[SerializedName('productName')]
    public function getProductName(): ?string
    {
        return $this->product?->getName();
    }

    #[Groups(['favorite:read'])]
    #[SerializedName('userId')]
    public function getUserId(): ?int
    {
        return $this->user?->getId();
    }


    public function getId(): ?int
    {
        return $this->id;
    }

    public function getUser(): ?Users
    {
        return $this->user;
    }

    public function setUser(?Users $user): static
    {
        $this->user = $user;

        return $this;
    }

    public function getProduct(): ?Product
    {
        return $this->product;
    }

    public function setProduct(?Product $product): static
    {
        $this->product = $product;

        return $this;
    }
}
