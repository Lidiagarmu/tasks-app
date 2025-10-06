<?php
namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Security\Core\User\UserInterface;
use Symfony\Component\Security\Core\User\PasswordAuthenticatedUserInterface;

use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use App\Entity\Task;

use Symfony\Component\Validator\Constraints as Assert;


#[ORM\Entity(repositoryClass:"App\Repository\UserRepository")]
#[ORM\Table(name:"users")]
class User implements UserInterface, PasswordAuthenticatedUserInterface
{
    #[ORM\Id, ORM\GeneratedValue]
    #[ORM\Column(type:"integer")]
    private ?int $id = null;

    #[ORM\Column(type:"string", length:255)]
    private string $fullName;

    #[ORM\Column(type:"string", length:180, unique:true)]
    private string $email;

   /* #[ORM\Column(type:"string")]
    private string $password;*/

    #[ORM\Column(type:"string")]
    #[Assert\NotBlank(message: "La contraseña no puede estar vacía.")]
    #[Assert\Length(
        min: 6,
        minMessage: "La contraseña debe tener al menos {{ limit }} caracteres."
    )]
    #[Assert\Regex(
        pattern: '/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/',
        message: "La contraseña debe contener al menos una mayúscula, una minúscula, un número y un símbolo."
    )]
    private string $password;



    #[ORM\Column(type:"string", length:50)]
    private string $role;


    #[ORM\OneToMany(mappedBy: 'user', targetEntity: Task::class, cascade: ['remove'])]
    private Collection $tasks;


    //constructor
        public function __construct()
        {
            $this->tasks = new ArrayCollection();
        }


    // ------------------- Getters y Setters -------------------

    public function getId(): ?int { return $this->id; }

    public function getFullName(): string { return $this->fullName; }
    public function setFullName(string $fullName): self { $this->fullName = $fullName; return $this; }

    public function getEmail(): string { return $this->email; }
    public function setEmail(string $email): self { $this->email = $email; return $this; }

    public function getPassword(): string { return $this->password; }
    public function setPassword(string $password): self { $this->password = $password; return $this; }

    public function getRole(): string { return $this->role; }
    public function setRole(string $role): self { $this->role = $role; return $this; }


    public function getTasks(): Collection {  return $this->tasks;  }

    // ------------------- Métodos obligatorios de UserInterface -------------------

    public function getUserIdentifier(): string
    {
        // Symfony usa este método para identificar al usuario (normalmente email)
        return $this->email;
    }

    public function getRoles(): array
    {
        // Devuelve un array de roles (Symfony espera array)
        return [$this->role];
    }

    public function eraseCredentials(): void
    {
        // Se usa para limpiar datos sensibles, dejamos vacío
    }
}
