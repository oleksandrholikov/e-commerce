<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20250723130655 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE cart ADD id INT AUTO_INCREMENT NOT NULL, CHANGE added_at added_at DATE NOT NULL COMMENT \'(DC2Type:date_immutable)\', CHANGE quantity quantity INT NOT NULL, ADD PRIMARY KEY (id)');
        $this->addSql('ALTER TABLE cart RENAME INDEX user_id TO IDX_BA388B7A76ED395');
        $this->addSql('ALTER TABLE cart RENAME INDEX product_id TO IDX_BA388B74584665A');
        $this->addSql('DROP INDEX name ON category');
        $this->addSql('ALTER TABLE category_product DROP FOREIGN KEY category_product_ibfk_2');
        $this->addSql('ALTER TABLE category_product DROP FOREIGN KEY category_product_ibfk_1');
        $this->addSql('ALTER TABLE category_product ADD PRIMARY KEY (category_id, product_id)');
        $this->addSql('ALTER TABLE category_product ADD CONSTRAINT FK_149244D312469DE2 FOREIGN KEY (category_id) REFERENCES category (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE category_product ADD CONSTRAINT FK_149244D34584665A FOREIGN KEY (product_id) REFERENCES product (id) ON DELETE CASCADE');        
        $this->addSql('ALTER TABLE comments ADD id INT AUTO_INCREMENT NOT NULL, CHANGE comment comment VARCHAR(255) DEFAULT NULL, ADD PRIMARY KEY (id)');
        $this->addSql('ALTER TABLE comments RENAME INDEX product_id TO IDX_5F9E962A4584665A');
        $this->addSql('ALTER TABLE comments RENAME INDEX user_id TO IDX_5F9E962AA76ED395');
        $this->addSql('ALTER TABLE favorites ADD id INT AUTO_INCREMENT NOT NULL, ADD PRIMARY KEY (id)');
        $this->addSql('ALTER TABLE favorites RENAME INDEX user_id TO IDX_E46960F5A76ED395');
        $this->addSql('ALTER TABLE favorites RENAME INDEX product_id TO IDX_E46960F54584665A');
        $this->addSql('ALTER TABLE images ADD id INT AUTO_INCREMENT NOT NULL, CHANGE image image VARCHAR(255) NOT NULL, ADD PRIMARY KEY (id)');
        $this->addSql('ALTER TABLE images RENAME INDEX product_id TO IDX_E01FBE6A4584665A');
        $this->addSql('DROP INDEX name ON language');
        $this->addSql('ALTER TABLE membership CHANGE discount_id discount_id INT NOT NULL, CHANGE duration duration INT NOT NULL');
        $this->addSql('ALTER TABLE membership RENAME INDEX discount_id TO IDX_86FFD2854C7C611F');
        $this->addSql('ALTER TABLE membership_user DROP FOREIGN KEY membership_user_ibfk_1');
        $this->addSql('ALTER TABLE membership_user DROP FOREIGN KEY membership_user_ibfk_2');
        $this->addSql('ALTER TABLE membership_user CHANGE user_id users_id INT NOT NULL, ADD PRIMARY KEY (membership_id, users_id)');
        $this->addSql('CREATE INDEX IDX_F6ACE3821FB354CD ON membership_user (membership_id)');
        $this->addSql('ALTER TABLE membership_user ADD CONSTRAINT FK_F6ACE3821FB354CD FOREIGN KEY (membership_id) REFERENCES membership (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE membership_user ADD CONSTRAINT FK_F6ACE38267B3B43D FOREIGN KEY (users_id) REFERENCES users (id) ON DELETE CASCADE');
        $this->addSql('CREATE INDEX IDX_F6ACE38267B3B43D ON membership_user (users_id)');
        $this->addSql('ALTER TABLE orders CHANGE order_date order_date DATE NOT NULL COMMENT \'(DC2Type:date_immutable)\'');
        $this->addSql('ALTER TABLE orders RENAME INDEX user_id TO IDX_E52FFDEEA76ED395');
        $this->addSql('ALTER TABLE orders RENAME INDEX discount_id TO IDX_E52FFDEE4C7C611F');
        $this->addSql('ALTER TABLE order_product DROP FOREIGN KEY order_product_ibfk_2');
        $this->addSql('ALTER TABLE order_product DROP FOREIGN KEY order_product_ibfk_1');
        $this->addSql('DROP INDEX order_id ON order_product');
        $this->addSql('ALTER TABLE order_product CHANGE order_id orders_id INT NOT NULL, ADD PRIMARY KEY (orders_id, product_id)');
        $this->addSql('CREATE INDEX IDX_2530ADE64584665A ON order_product (product_id)');
        $this->addSql('ALTER TABLE order_product ADD CONSTRAINT FK_2530ADE6CFFE9AD6 FOREIGN KEY (orders_id) REFERENCES orders (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE order_product ADD CONSTRAINT FK_2530ADE64584665A FOREIGN KEY (product_id) REFERENCES product (id) ON DELETE CASCADE');
        $this->addSql('CREATE INDEX IDX_2530ADE6CFFE9AD6 ON order_product (orders_id)');
        $this->addSql('ALTER TABLE product DROP FOREIGN KEY product_ibfk_1');
        $this->addSql('DROP INDEX name ON product');
        $this->addSql('ALTER TABLE product CHANGE user_id user_id INT NOT NULL, CHANGE create_at create_at DATETIME NOT NULL COMMENT \'(DC2Type:datetime_immutable)\'');
        $this->addSql('ALTER TABLE product RENAME INDEX user_id TO IDX_D34A04ADA76ED395');
        $this->addSql('ALTER TABLE product RENAME INDEX type_id TO IDX_D34A04ADC54C8C93');
        $this->addSql('ALTER TABLE product ADD CONSTRAINT product_ibfk_1 FOREIGN KEY (user_id) REFERENCES users (id)');

        $this->addSql('ALTER TABLE product_info DROP INDEX product_id, ADD UNIQUE INDEX UNIQ_466113F64584665A (product_id)');
        $this->addSql('ALTER TABLE product_info ADD id INT AUTO_INCREMENT NOT NULL, CHANGE published published DATE DEFAULT NULL COMMENT \'(DC2Type:date_immutable)\', ADD PRIMARY KEY (id)');
        $this->addSql('ALTER TABLE product_info RENAME INDEX language_id TO IDX_466113F682F1BAF4');

        $this->addSql('DROP INDEX name ON type');
        $this->addSql('ALTER TABLE user_address DROP INDEX user_id, ADD UNIQUE INDEX UNIQ_5543718BA76ED395 (user_id)');
        $this->addSql('ALTER TABLE user_address ADD id INT AUTO_INCREMENT NOT NULL, ADD PRIMARY KEY (id)');
        $this->addSql('DROP INDEX email ON users');
        $this->addSql('DROP INDEX username ON users');
        $this->addSql('ALTER TABLE users CHANGE birthday birthday DATE DEFAULT NULL COMMENT \'(DC2Type:date_immutable)\', CHANGE image image VARCHAR(255) DEFAULT NULL, CHANGE date_of_creation date_of_creation DATE NOT NULL COMMENT \'(DC2Type:date_immutable)\', CHANGE date_of_verif date_of_verif DATE DEFAULT NULL COMMENT \'(DC2Type:date_immutable)\', CHANGE date_of_last_log date_of_last_log DATE DEFAULT NULL COMMENT \'(DC2Type:date_immutable)\'');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE cart MODIFY id INT NOT NULL');
        $this->addSql('DROP INDEX `primary` ON cart');
        $this->addSql('ALTER TABLE cart DROP id, CHANGE added_at added_at DATETIME DEFAULT \'now()\', CHANGE quantity quantity INT DEFAULT 1');
        $this->addSql('ALTER TABLE cart RENAME INDEX idx_ba388b7a76ed395 TO user_id');
        $this->addSql('ALTER TABLE cart RENAME INDEX idx_ba388b74584665a TO product_id');
        $this->addSql('ALTER TABLE membership_user DROP FOREIGN KEY FK_F6ACE3821FB354CD');
        $this->addSql('ALTER TABLE membership_user DROP FOREIGN KEY FK_F6ACE38267B3B43D');
        $this->addSql('DROP INDEX IDX_F6ACE38267B3B43D ON membership_user');
        $this->addSql('DROP INDEX `primary` ON membership_user');
        $this->addSql('ALTER TABLE membership_user CHANGE users_id user_id INT NOT NULL');
        $this->addSql('ALTER TABLE membership_user ADD CONSTRAINT membership_user_ibfk_1 FOREIGN KEY (membership_id) REFERENCES membership (id) ON UPDATE NO ACTION ON DELETE NO ACTION');
        $this->addSql('ALTER TABLE membership_user ADD CONSTRAINT membership_user_ibfk_2 FOREIGN KEY (user_id) REFERENCES users (id) ON UPDATE NO ACTION ON DELETE NO ACTION');
        $this->addSql('CREATE INDEX user_id ON membership_user (user_id)');
        $this->addSql('ALTER TABLE membership_user RENAME INDEX idx_f6ace3821fb354cd TO membership_id');
        $this->addSql('ALTER TABLE order_product DROP FOREIGN KEY FK_2530ADE6CFFE9AD6');
        $this->addSql('ALTER TABLE order_product DROP FOREIGN KEY FK_2530ADE64584665A');
        $this->addSql('DROP INDEX IDX_2530ADE6CFFE9AD6 ON order_product');
        $this->addSql('DROP INDEX `primary` ON order_product');
        $this->addSql('ALTER TABLE order_product CHANGE orders_id order_id INT NOT NULL');
        $this->addSql('ALTER TABLE order_product ADD CONSTRAINT order_product_ibfk_2 FOREIGN KEY (product_id) REFERENCES product (id) ON UPDATE NO ACTION ON DELETE NO ACTION');
        $this->addSql('ALTER TABLE order_product ADD CONSTRAINT order_product_ibfk_1 FOREIGN KEY (order_id) REFERENCES orders (id) ON UPDATE NO ACTION ON DELETE NO ACTION');
        $this->addSql('CREATE INDEX order_id ON order_product (order_id)');
        $this->addSql('ALTER TABLE order_product RENAME INDEX idx_2530ade64584665a TO product_id');
        $this->addSql('ALTER TABLE orders CHANGE order_date order_date DATETIME DEFAULT \'now()\'');
        $this->addSql('ALTER TABLE orders RENAME INDEX idx_e52ffdee4c7c611f TO discount_id');
        $this->addSql('ALTER TABLE orders RENAME INDEX idx_e52ffdeea76ed395 TO user_id');
        $this->addSql('ALTER TABLE membership CHANGE discount_id discount_id INT DEFAULT NULL, CHANGE duration duration INT NOT NULL COMMENT \'duration should be indicated in months\'');
        $this->addSql('ALTER TABLE membership RENAME INDEX idx_86ffd2854c7c611f TO discount_id');
        $this->addSql('CREATE UNIQUE INDEX name ON language (name)');
        $this->addSql('ALTER TABLE product CHANGE user_id user_id INT DEFAULT NULL, CHANGE create_at create_at DATETIME DEFAULT \'now()\' NOT NULL');
        $this->addSql('CREATE UNIQUE INDEX name ON product (name)');
        $this->addSql('ALTER TABLE product RENAME INDEX idx_d34a04ada76ed395 TO user_id');
        $this->addSql('ALTER TABLE product RENAME INDEX idx_d34a04adc54c8c93 TO type_id');
        $this->addSql('ALTER TABLE images MODIFY id INT NOT NULL');
        $this->addSql('DROP INDEX `primary` ON images');
        $this->addSql('ALTER TABLE images DROP id, CHANGE image image VARCHAR(255) DEFAULT \'url def\'');
        $this->addSql('ALTER TABLE images RENAME INDEX idx_e01fbe6a4584665a TO product_id');
        $this->addSql('ALTER TABLE favorites MODIFY id INT NOT NULL');
        $this->addSql('DROP INDEX `primary` ON favorites');
        $this->addSql('ALTER TABLE favorites DROP id');
        $this->addSql('ALTER TABLE favorites RENAME INDEX idx_e46960f54584665a TO product_id');
        $this->addSql('ALTER TABLE favorites RENAME INDEX idx_e46960f5a76ed395 TO user_id');
        $this->addSql('ALTER TABLE product_info DROP INDEX UNIQ_466113F64584665A, ADD INDEX product_id (product_id)');
        $this->addSql('ALTER TABLE product_info MODIFY id INT NOT NULL');
        $this->addSql('DROP INDEX `primary` ON product_info');
        $this->addSql('ALTER TABLE product_info DROP id, CHANGE published published DATETIME DEFAULT NULL');
        $this->addSql('ALTER TABLE product_info RENAME INDEX idx_466113f682f1baf4 TO language_id');
        $this->addSql('CREATE UNIQUE INDEX name ON type (name)');
        $this->addSql('ALTER TABLE comments MODIFY id INT NOT NULL');
        $this->addSql('DROP INDEX `primary` ON comments');
        $this->addSql('ALTER TABLE comments DROP id, CHANGE comment comment VARCHAR(255) DEFAULT NULL COMMENT \'your comment\'');
        $this->addSql('ALTER TABLE comments RENAME INDEX idx_5f9e962a4584665a TO product_id');
        $this->addSql('ALTER TABLE comments RENAME INDEX idx_5f9e962aa76ed395 TO user_id');
        $this->addSql('ALTER TABLE user_address DROP INDEX UNIQ_5543718BA76ED395, ADD INDEX user_id (user_id)');
        $this->addSql('ALTER TABLE user_address MODIFY id INT NOT NULL');
        $this->addSql('DROP INDEX `primary` ON user_address');
        $this->addSql('ALTER TABLE user_address DROP id');
        $this->addSql('ALTER TABLE category_product DROP FOREIGN KEY FK_149244D312469DE2');
        $this->addSql('ALTER TABLE category_product DROP FOREIGN KEY FK_149244D34584665A');
        $this->addSql('DROP INDEX `primary` ON category_product');
        $this->addSql('ALTER TABLE category_product ADD CONSTRAINT category_product_ibfk_2 FOREIGN KEY (product_id) REFERENCES product (id) ON UPDATE NO ACTION ON DELETE NO ACTION');
        $this->addSql('ALTER TABLE category_product ADD CONSTRAINT category_product_ibfk_1 FOREIGN KEY (category_id) REFERENCES category (id) ON UPDATE NO ACTION ON DELETE NO ACTION');
        $this->addSql('ALTER TABLE category_product RENAME INDEX idx_149244d312469de2 TO category_id');
        $this->addSql('ALTER TABLE category_product RENAME INDEX idx_149244d34584665a TO product_id');
        $this->addSql('ALTER TABLE category CHANGE name name VARCHAR(255) NOT NULL COMMENT \'e.g: "manga", "novel"...\'');
        $this->addSql('CREATE UNIQUE INDEX name ON category (name)');
        $this->addSql('ALTER TABLE users CHANGE birthday birthday DATETIME DEFAULT NULL, CHANGE image image VARCHAR(255) DEFAULT \'url default\', CHANGE date_of_creation date_of_creation DATETIME DEFAULT \'now()\' NOT NULL, CHANGE date_of_verif date_of_verif DATETIME DEFAULT NULL, CHANGE date_of_last_log date_of_last_log DATETIME DEFAULT \'now()\' NOT NULL');
        $this->addSql('CREATE UNIQUE INDEX email ON users (email)');
        $this->addSql('CREATE UNIQUE INDEX username ON users (username)');
    }
}
