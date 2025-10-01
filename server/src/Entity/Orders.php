<?php

namespace App\Entity;

use ApiPlatform\Metadata\ApiResource;
use App\Repository\OrdersRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Serializer\Annotation\SerializedName;


#[ORM\Entity(repositoryClass: OrdersRepository::class)]
#[ApiResource]
#[ApiFilter(
    SearchFilter::class, 
    properties: [
        'user.id' => 'exact'
    ]
)]
class Orders
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\ManyToOne(inversedBy: 'orders')]
    #[ORM\JoinColumn(nullable: true)]
    private ?Users $user = null;

    #[ORM\Column(length: 255)]
    private ?string $email = null;

    #[ORM\Column(type: Types::DATE_IMMUTABLE)]
    private ?\DateTimeImmutable $orderDate = null;
    
    #[ORM\Column]
    private array $cart = [];
    
    #[ORM\ManyToOne]
    private ?Discounts $discount = null;
    
    #[ORM\Column]
    private ?float $totalPrice = null;

    #[ORM\Column(length: 255, nullable: true)]
    private ?string $shipmentID = null;
    
    #[ORM\Column(length: 255)]
    private ?string $transactionID = null;
    
    #[ORM\Column(length: 255, nullable: true)]
    private ?string $stripeID = null;

    #[ORM\Column(length: 20, nullable: true)]
    private ?string $reference = null;

    // /**
    //  * @var Collection<int, Product>
    //  */
    // #[ORM\ManyToMany(targetEntity: Product::class, inversedBy: 'orders')]
    // #[ORM\JoinTable(name: 'order_product')] 
    // private Collection $products;

    // public function __construct()
    // {
    //     $this->products = new ArrayCollection();
    // }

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

    
    #[SerializedName('userId')]
    public function getUserId(): ?int
    {
        return $this->user?->getId();
    }

    public function getOrderDate(): ?\DateTimeImmutable
    {
        return $this->orderDate;
    }

    public function setOrderDate(\DateTimeImmutable $orderDate): static
    {
        $this->orderDate = $orderDate;

        return $this;
    }

        public function getEmail(): ?string
    {
        return $this->email;
    }

    public function setEmail(string $email): static
    {
        $this->email = $email;

        return $this;
    }
    
    public function getCart(): array
    {
        return $this->cart;
    }

    public function setCart(array $cart): static
    {
        $this->cart = $cart;

        return $this;
    }

    public function getDiscount(): ?Discounts
    {
        return $this->discount;
    }

    public function setDiscount(?Discounts $discount): static
    {
        $this->discount = $discount;

        return $this;
    }

    public function getTotalPrice(): ?float
    {
        return $this->totalPrice;
    }

    public function setTotalPrice(float $totalPrice): static
    {
        $this->totalPrice = $totalPrice;

        return $this;
    }

    // /**
    //  * @return Collection<int, Product>
    //  */
    // public function getProducts(): Collection
    // {
    //     return $this->products;
    // }

    // public function addProduct(Product $product): static
    // {
    //     if (!$this->products->contains($product)) {
    //         $this->products->add($product);
    //     }

    //     return $this;
    // }

    // public function removeProduct(Product $product): static
    // {
    //     $this->products->removeElement($product);

    //     return $this;
    // }

    public function getShipmentID(): ?string
    {
        return $this->shipmentID;
    }

    public function setShipmentID(?string $shipmentID): static
    {
        $this->shipmentID = $shipmentID;

        return $this;
    }

    public function getTransactionID(): ?string
    {
        return $this->transactionID;
    }

    public function setTransactionID(string $transactionID): static
    {
        $this->transactionID = $transactionID;

        return $this;
    }

    public function getStripeID(): ?string
    {
        return $this->stripeID;
    }

    public function setStripeID(?string $stripeID): static
    {
        $this->stripeID = $stripeID;

        return $this;
    }


    public function getReference(): ?string
{
    return $this->reference;
}

public function setReference(string $reference): static
{
    $this->reference = $reference;
    return $this;
}
}
