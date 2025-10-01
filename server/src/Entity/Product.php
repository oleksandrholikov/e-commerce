<?php

namespace App\Entity;

use DateTimeImmutable;
use ApiPlatform\Metadata\ApiResource;
use ApiPlatform\Metadata\ApiFilter;
use ApiPlatform\Metadata\MaxDepth;
use ApiPlatform\Doctrine\Orm\Filter\SearchFilter;
use App\Repository\ProductRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Symfony\Component\Serializer\Annotation\Groups;
use Doctrine\ORM\Mapping as ORM;
use ApiPlatform\Metadata\ApiProperty;

#[ORM\Entity(repositoryClass: ProductRepository::class)]
#[ApiResource(
    paginationItemsPerPage: 40,
    normalizationContext: ['groups' => ['product:read']],
    denormalizationContext: ['groups' => ['product:write']]
)]

#[ApiFilter(SearchFilter::class, properties: ['name' => 'ipartial', 'categories.name' => 'ipartial','user.id' => 'exact'])]

class Product{
    

    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    #[Groups(['product:read', 'favorite:read', 'user:read'])]
    private ?int $id = null;

    #[ORM\Column(length: 255)]
    #[Groups(['product:read', 'product:write', 'user:read'])]
    private ?string $name = null;

    #[ORM\ManyToOne(inversedBy: 'products')]
    #[ORM\JoinColumn(nullable: false)]
    #[Groups(['product:read', 'product:write'])]
    #[MaxDepth(1)]
    private ?Users $user = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    #[Groups(['product:read', 'product:write', 'user:read'])]
    #[MaxDepth(1)]
    private ?Type $type = null;

    #[ORM\Column]
    #[Groups(['product:read','product:write', 'user:read'])]
    private ?\DateTimeImmutable $create_at = null;

    #[ORM\Column(nullable: true)]
    #[Groups(['product:read','product:write', 'user:read'])]
    private ?int $views = null;

    #[ORM\Column(nullable: true)]
    #[Groups(['product:read', 'product:write', 'user:read'])]
    private ?int $stock = null;

    #[ORM\Column(nullable:true, options: ["default" => true])]
    #[Groups(['product:read', 'product:write', 'user:read'])]
    private ?bool $available = null;

    #[ORM\Column]
    #[Groups(['product:read', 'product:write', 'user:read'])]
    private ?float $price = null;

    #[ORM\Column(nullable: true)]
    #[Groups(['product:read','product:write',  'user:read'])]
    private ?float $rating = null;

    #[ORM\OneToOne(mappedBy: 'product', cascade: ['persist', 'remove'])]
    #[Groups(['product:read', 'product:write'])]
    #[ApiProperty(fetchEager: false)]
    #[MaxDepth(1)]
    private ?ProductInfo $productInfo = null;

    /**
     * @var Collection<int, Comments>
     */
    #[ORM\OneToMany(targetEntity: Comments::class, mappedBy: 'product', orphanRemoval: true)]
    #[Groups(['product:read'])]
    #[ApiProperty(fetchEager: false)]
    #[MaxDepth(1)]
    private Collection $comments;

    /**
     * @var Collection<int, Images>
     */
    #[ORM\OneToMany(targetEntity: Images::class, mappedBy: 'product', orphanRemoval: true)]
    #[Groups(['product:read', 'product:write'])]
    #[ApiProperty(fetchEager: false)]
    #[MaxDepth(1)]
    private Collection $images;

    /**
     * @var Collection<int, Category>
     */
    #[ORM\ManyToMany(targetEntity: Category::class, mappedBy: 'products')]
    #[Groups(['product:read', 'product:write'])]
    #[ApiProperty(fetchEager: true)]
    #[MaxDepth(1)]
    private Collection $categories;

    // /**
    //  * @var Collection<int, Orders>
    //  */
    // #[ORM\ManyToMany(targetEntity: Orders::class, mappedBy: 'products')]
    // #[Groups(['product:read'])]
    // #[ApiProperty(fetchEager: false)]
    // #[MaxDepth(1)]
    // private Collection $orders;

    #[ORM\Column(nullable: true)]
    #[Groups(['product:read', 'product:write'])]
    private ?float $reduction = null;

    public function __construct()
    {
        $this->comments = new ArrayCollection();
        $this->images = new ArrayCollection();
        $this->categories = new ArrayCollection();
        $this->orders = new ArrayCollection();
    }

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

    public function getUser(): ?Users
    {
        return $this->user;
    }

    public function setUser(?Users $user): static
    {
        $this->user = $user;

        return $this;
    }

    public function getType(): ?Type
    {
        return $this->type;
    }

    public function setType(?Type $type): static
    {
        $this->type = $type;

        return $this;
    }

    public function getCreateAt(): ?\DateTimeImmutable
    {
        return $this->create_at;
    }

    public function setCreateAt(\DateTimeImmutable $create_at): static
    {
        $this->create_at = $create_at;

        return $this;
    }

    public function getViews(): ?int
    {
        return $this->views;
    }

    public function setViews(?int $views): static
    {
        $this->views = $views;

        return $this;
    }

    public function getPrice(): ?float
    {
        return $this->price;
    }

    public function setPrice(float $price): static
    {
        $this->price = $price;

        return $this;
    }

    public function getRating(): ?float
    {
        return $this->rating;
    }

    public function setRating(?float $rating): static
    {
        $this->rating = $rating;

        return $this;
    }

    public function getStock(): ?int
    {
        return $this->stock;
    }

    public function setStock(?int $stock): static
    {
        $this->stock = $stock;

        return $this;
    }
    public function getAvailable(): ?bool
    {
        return $this->available;
    }
    public function setAvailable(?bool $available): static
    {
        $this->available = $available;

        return $this;
    }
    public function getProductInfo(): ?ProductInfo
    {
        return $this->productInfo;
    }

    public function setProductInfo(ProductInfo $productInfo): static
    {
        // set the owning side of the relation if necessary
        if ($productInfo->getProduct() !== $this) {
            $productInfo->setProduct($this);
        }

        $this->productInfo = $productInfo;

        return $this;
    }

    /**
     * @return Collection<int, Comments>
     */
    public function getComments(): Collection
    {
        return $this->comments;
    }

    public function addComment(Comments $comment): static
    {
        if (!$this->comments->contains($comment)) {
            $this->comments->add($comment);
            $comment->setProduct($this);
        }

        return $this;
    }

    public function removeComment(Comments $comment): static
    {
        if ($this->comments->removeElement($comment)) {
            // set the owning side to null (unless already changed)
            if ($comment->getProduct() === $this) {
                $comment->setProduct(null);
            }
        }

        return $this;
    }

    /**
     * @return Collection<int, Images>
     */
    public function getImages(): Collection
    {
        return $this->images;
    }

    public function addImage(Images $image): static
    {
        if (!$this->images->contains($image)) {
            $this->images->add($image);
            $image->setProduct($this);
        }

        return $this;
    }

    public function removeImage(Images $image): static
    {
        if ($this->images->removeElement($image)) {
            // set the owning side to null (unless already changed)
            if ($image->getProduct() === $this) {
                $image->setProduct(null);
            }
        }

        return $this;
    }

    /**
     * @return Collection<int, Category>
     */
    public function getCategories(): Collection
    {
        return $this->categories;
    }

    public function addCategory(Category $category): static
    {
        if (!$this->categories->contains($category)) {
            $this->categories->add($category);
            $category->addProduct($this);
        }

        return $this;
    }

    public function removeCategory(Category $category): static
    {
        if ($this->categories->removeElement($category)) {
            $category->removeProduct($this);
        }

        return $this;
    }

    public function setCategories(iterable $categories): static
    {
        
        foreach ($this->categories as $category) {
            $this->removeCategory($category);
        }

        foreach ($categories as $category) {
            $this->addCategory($category);
        }

        return $this;
    }

    // /**
    //  * @return Collection<int, Orders>
    //  */
    // public function getOrders(): Collection
    // {
    //     return $this->orders;
    // }

    // public function addOrder(Orders $order): static
    // {
    //     if (!$this->orders->contains($order)) {
    //         $this->orders->add($order);
    //         $order->addProduct($this);
    //     }

    //     return $this;
    // }

    // public function removeOrder(Orders $order): static
    // {
    //     if ($this->orders->removeElement($order)) {
    //         $order->removeProduct($this);
    //     }

    //     return $this;
    // }

    public function getReduction(): ?float
    {
        return $this->reduction;
    }

    public function setReduction(?float $reduction): static
    {
        $this->reduction = $reduction;

        return $this;
    }
}
