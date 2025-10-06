<?php

namespace App\Entity;

use App\Repository\TaskRepository;
use Doctrine\ORM\Mapping as ORM;
use App\Entity\User;

#[ORM\Entity(repositoryClass: TaskRepository::class)]
class Task
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 255, nullable: true)]
    private ?string $title = null;

    #[ORM\Column(length: 255, nullable: true)]
    private ?string $completed = null;


    //NUEVO CAMPO createdAt PARA LA ENTIDAD
    #[ORM\Column(type: 'datetime_immutable')]
    private ?\DateTimeImmutable $createdAt = null;

    //NUEVO CAMPO dueDateTime
    #[ORM\Column(type: 'datetime', nullable: true)]
    private ?\DateTimeInterface $dueDateTime = null;

    //NUEVO
    #[ORM\ManyToOne(targetEntity: User::class, inversedBy: 'tasks')]
    #[ORM\JoinColumn(nullable: true)] //permitimos null temporalmente
    private ?User $user = null;


    public function __construct()
    {
        // Se asigna la fecha automáticamente en UTC
        $this->createdAt = new \DateTimeImmutable('now', new \DateTimeZone('UTC'));
    }



    public function getId(): ?int
    {
        return $this->id;
    }

    public function getTitle(): ?string
    {
        return $this->title;
    }

    public function setTitle(?string $title): static
    {
        $this->title = $title;

        return $this;
    }

    public function getCompleted(): ?string
    {
        return $this->completed;
    }

    public function setCompleted(?string $completed): static
    {
        $this->completed = $completed;

        return $this;
    }


     // Getter del nuevo campo createAt
    public function getCreatedAt(): ?\DateTimeImmutable
    {
        return $this->createdAt;
    }


    // SETTER Y GETTER PARA EL NUEVO CAMPO dueDateTime
                public function getDueDateTime(): ?\DateTimeInterface
            {
                return $this->dueDateTime;
            }

            public function setDueDateTime(?\DateTimeInterface $dueDateTime): static
            {
                $this->dueDateTime = $dueDateTime;
                return $this;
            }

    // SETTER Y GUETTER PARA user
        public function getUser(): ?User
    {
        return $this->user;
    }

    public function setUser(?User $user): static
    {
        $this->user = $user;
        return $this;
    }

}
