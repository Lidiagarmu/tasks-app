<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20251009103000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Ensure users.role column exists and set default ROLE_USER for existing rows';
    }

    public function up(Schema $schema): void
    {
        // Add role column if it does not exist
        $this->addSql("DO $$\nBEGIN\n    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='users' AND column_name='role') THEN\n        ALTER TABLE users ADD COLUMN role VARCHAR(50) DEFAULT 'ROLE_USER';\n    END IF;\nEND$$;");

        // Set default role for existing null or empty values
        $this->addSql("UPDATE users SET role = 'ROLE_USER' WHERE role IS NULL OR role = '';");

        // Ensure default is set for future inserts (in case migration runs on older PG)
        $this->addSql("ALTER TABLE users ALTER COLUMN role SET DEFAULT 'ROLE_USER';");
    }

    public function down(Schema $schema): void
    {
        // Optionally drop the column if needed
        $this->addSql("ALTER TABLE users DROP COLUMN IF EXISTS role;");
    }
}
