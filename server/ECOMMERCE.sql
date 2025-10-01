DROP DATABASE IF EXISTS ecommerce;
CREATE DATABASE ecommerce;

USE ecommerce;

DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS category;
DROP TABLE IF EXISTS type;
DROP TABLE IF EXISTS product;
DROP TABLE IF EXISTS category_product;
DROP TABLE IF EXISTS favorites;
DROP TABLE IF EXISTS cart;
DROP TABLE IF EXISTS language;
DROP TABLE IF EXISTS product_info;
DROP TABLE IF EXISTS comments;
DROP TABLE IF EXISTS user_address;
DROP TABLE IF EXISTS images;
DROP TABLE IF EXISTS discounts;
DROP TABLE IF EXISTS membership;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS order_product;
DROP TABLE IF EXISTS membership_user;



CREATE TABLE `users` (
  `id` integer PRIMARY KEY AUTO_INCREMENT,
  `firstname` varchar(255) NOT NULL,
  `lastname` varchar(255) NOT NULL,
  `username` varchar(255) UNIQUE NOT NULL,
  `email` varchar(255) UNIQUE NOT NULL,
  `password` varchar(255) NOT NULL,
  `birthday` timestamp DEFAULT null,
  `roles` json NOT NULL,
  `image` varchar(255) DEFAULT 'url default',
  `date_of_creation` timestamp NOT NULL DEFAULT (now()),
  `date_of_verif` timestamp,
  `date_of_last_log` timestamp NOT NULL DEFAULT (now())
);

CREATE TABLE `category` (
  `id` integer PRIMARY KEY AUTO_INCREMENT,
  `name` varchar(255) UNIQUE NOT NULL COMMENT 'e.g: "manga", "novel"...'
);

CREATE TABLE `type` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `name` varchar(255) UNIQUE NOT NULL
);

CREATE TABLE `product` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `name` varchar(255) UNIQUE NOT NULL,
  `user_id` int,
  `type_id` int NOT NULL,
  `create_at` timestamp NOT NULL DEFAULT (now()),
  `views` int,
  `price` float NOT NULL,
  `rating` float DEFAULT null
  CHECK (rating >= 0 AND rating <= 5)
);

CREATE TABLE `category_product` (
  `category_id` int NOT NULL,
  `product_id` int NOT NULL
);

CREATE TABLE `favorites` (
  `user_id` int NOT NULL,
  `product_id` int NOT NULL
);

CREATE TABLE `cart` (
  `user_id` int NOT NULL,
  `product_id` int NOT NULL,
  `added_at` timestamp DEFAULT (now()),
  `quantity` int DEFAULT 1
);

CREATE TABLE `language` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `name` varchar(255) UNIQUE NOT NULL
);

CREATE TABLE `product_info` (
  `product_id` int NOT NULL,
  `bio` varchar(1000) DEFAULT null,
  `author` varchar(255) DEFAULT null,
  `pages` varchar(255) DEFAULT null,
  `language_id` int,
  `status` boolean, 
  `ISBN` varchar(255) DEFAULT null,
  `published` timestamp DEFAULT null,
  `size` varchar(255) DEFAULT null
);

CREATE TABLE `comments` (
  `comment` varchar(255) DEFAULT null COMMENT 'your comment',
  `product_id` int NOT NULL,
  `user_id` int NOT NULL
);

CREATE TABLE `user_address` (
  `user_id` int NOT NULL,
  `address` varchar(255),
  `city` varchar(255),
  `country` varchar(255),
  `zipcode` varchar(255)
);

CREATE TABLE `images` (
  `product_id` int NOT NULL,
  `image` varchar(255) DEFAULT 'url def'
);

CREATE TABLE `discounts` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `discount` float NOT NULL
);

CREATE TABLE `membership` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `discount_id` int DEFAULT null,
  `name` varchar(255) NOT NULL,
  `duration` int NOT NULL COMMENT 'duration should be indicated in months'
);

CREATE TABLE `orders` (
  `id` int PRIMARY KEY AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `order_date` timestamp DEFAULT (now()),
  `discount_id` int DEFAULT null,
  `total_price` float NOT NULL
);

CREATE TABLE `order_product` (
  `order_id` int NOT NULL,
  `product_id` int NOT NULL
);

CREATE TABLE `membership_user` (
  `membership_id` int NOT NULL,
  `user_id` int NOT NULL
);

ALTER TABLE `product` ADD FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

ALTER TABLE `product` ADD FOREIGN KEY (`type_id`) REFERENCES `type` (`id`);

ALTER TABLE `category_product` ADD FOREIGN KEY (`category_id`) REFERENCES `category` (`id`);

ALTER TABLE `category_product` ADD FOREIGN KEY (`product_id`) REFERENCES `product` (`id`);

ALTER TABLE `favorites` ADD FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

ALTER TABLE `favorites` ADD FOREIGN KEY (`product_id`) REFERENCES `product` (`id`);

ALTER TABLE `cart` ADD FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

ALTER TABLE `cart` ADD FOREIGN KEY (`product_id`) REFERENCES `product` (`id`);

ALTER TABLE `product_info` ADD FOREIGN KEY (`product_id`) REFERENCES `product` (`id`);

ALTER TABLE `product_info` ADD FOREIGN KEY (`language_id`) REFERENCES `language` (`id`);

ALTER TABLE `comments` ADD FOREIGN KEY (`product_id`) REFERENCES `product` (`id`);

ALTER TABLE `comments` ADD FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

ALTER TABLE `user_address` ADD FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

ALTER TABLE `images` ADD FOREIGN KEY (`product_id`) REFERENCES `product` (`id`);

ALTER TABLE `membership` ADD FOREIGN KEY (`discount_id`) REFERENCES `discounts` (`id`);

ALTER TABLE `orders` ADD FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

ALTER TABLE `orders` ADD FOREIGN KEY (`discount_id`) REFERENCES `discounts` (`id`);

ALTER TABLE `order_product` ADD FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`);

ALTER TABLE `order_product` ADD FOREIGN KEY (`product_id`) REFERENCES `product` (`id`);

ALTER TABLE `membership_user` ADD FOREIGN KEY (`membership_id`) REFERENCES `membership` (`id`);

ALTER TABLE `membership_user` ADD FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

INSERT INTO users 
                (firstname, lastname, username, email, password, birthday, roles, image, date_of_creation, date_of_verif)
                VALUES
                ('admin', 'admin', 'admin', 'admin@admin.com', '$2y$13$Enb/CxGg/YWZrQdh7zcXceF6oiK6N9zi41qV1SDiPmAottZV//6.C', '1997-10-10T00:00:00', '["ROLE_ADMIN"]', '', '2022-01-01T00:00:00', '2022-01-01T00:00:00')
;

INSERT INTO category 
                (name)
                VALUES
                ('Horreur'),
                ('Mystère'),
                ('Science-fiction'),
                ('Histoire'),
                ('Aventure'),
                ('Policier'),
                ('Drame'),
                ('Poésie'),
                ('Thriller'),
                ('Biographie'),
                ('Romanance'),
                ('Conte de fées')
;

INSERT INTO type 
                (name)
                VALUES
                ('Livre'),
                ('Manga'),
                ('Accessoires')
;
INSERT INTO discounts
                (name, discount)
                VALUES
                ('GOLD', 15),
                ('SILVER', 10),
                ('BRONZE', 5),
                ('NONE', 0),
                ('BIRTHDAY', 12.5),
                ('PROMOCODE', 7.5)

;



INSERT INTO membership
                (discount_id, name, duration)
                VALUES
                (1, 'GOLD', 12),
                (2, 'SILVER', 6),
                (3, 'BRONZE', 3),
                (4, 'NONE', 0)
;

INSERT INTO language
                (name)
                VALUES
                ("Français"),
                ("Anglais"),
                ("Japonais"),
                ("Espagnol"),
                ("Italien"),
                ("Allemand"),
                ("Chinois"),
                ("Portuguais")
;


INSERT INTO product (name, user_id, type_id, views, price, rating)
VALUES
  ('Le Prince Cruel', 1, 1, 1500, 12.99, 4.5),
  ('Le Roi Maléfique', 1, 1, 1200, 13.99, 4.6),
  ('La Reine Sans Royaume', 1, 1, 1100, 14.99, 4.4),
  ('The Darkest Part of the Forest', 1, 1, 900, 11.99, 4.2),
  ('The Spiderwick Chronicles', 1, 1, 2000, 18.99, 4.7),
  ('One Piece Tome 1', 1, 2, 3200, 5.90, 4.8),
  ('One Piece Tome 2', 1, 2, 1800, 6.82, 4.7),
  ('One Piece Tome 3', 1, 2, 1700, 6.82, 4.6),
  ('One Piece Tome 28', 1, 2, 820, 5.82, 2.6),
  ('One Piece Tome 46', 1, 2, 9784, 7.20, 3.4),
  ('Fairy Tail T12', 1, 2, 721, 5.20, 2.3),
  ('Jujutsu Kaisen T01', 1, 2, 5921, 7.20, 4.8),
  ('My Hero Academia T29', 1, 2, 8751, 6.78, 3.7),
  ('Nana T09', 1, 2, 2851, 7.28, 3.7),
  ('Nana T12', 1, 2, 8351, 7.28, 4.7),
  ('Nana T11', 1, 2, 3280, 7.50, 4.8),
  ('Kilari - Tome 01', 1, 2, 163, 6.95, 4.6),
  ('Tokyo Revengers - Tome 07', 1, 2, 9820, 7.20, 4.9),
  ('Tokyo Revengers - Tome 13', 1, 2, 5490, 6.29, 4.8),
  ('Tokyo Revengers - Tome 02', 1, 2, 870, 7.50, 2.9),
  ('Tokyo Revengers - Tome 12', 1, 2, 1245, 7.20, 4.8),
  ('Bleach - Tome 16', 1, 2, 1025, 7.20, 4.7),
  ('Bleach - Tome 01', 1, 2, 6525, 6.34, 3.6),
  ('Naruto Tome 17', 1, 2, 1000, 6.99, 4.7),
  ('Bleach - Tome 60', 1, 2, 8920, 6.99, 3.9),
  ('They Both Die at the End', 1, 1, 2320, 18.99, 2.9),
  ('Les Petites reines', 1, 1, 3543, 12.99, 3.9),
  ('Power club - tome 1', 1, 1, 5473, 15.99, 4.2),
  ('Power club - tome 2', 1, 1, 4965, 16.99, 3.7),
  ('One Piece Tome 16', 1, 2, 9385, 5.99, 4.8);

INSERT INTO product_info (product_id, bio, author, pages, language_id, ISBN, published, size)
VALUES
  (1, "Jude a 17 ans et vit à la Haute Cour de Domelfe dans le royaume de Terrafæ. Enlevée au monde des mortels lorsqu'elle n'était qu'une enfant et élevée avec ses sœurs parmi les puissants, elle a appris à se protéger des sortilèges et à se battre à l'épée. Pourtant, elle subit jour après jour les moqueries et les insultes. Car elle n'est qu'une humaine, vouée à la mort, dans un monde où règnent les Fæs, créatures sublimes, immortelles... et cruelles. Personne ne la hait plus que le Prince Cardan. Le plus jeune des héritiers de la couronne semble décidé à lui nuire. Jusqu'à la tuer ? Mais Jude, elle, est prête à tout pour gagner sa place à la cour et reprendre le pouvoir sur sa vie.", 'Holly Black', '544', 1, '9782700263510', '2018-01-02', '13x20cm'),
  (2, "Jude, la jeune humaine élevé au royaume des Faes, a installé le Prince Cardan sur le trône de Terrafae. Et à 17 ans, elle est désormais la sénéchale du roi, la personne la plus puissante de la Cour. Mais entre les intrigues politiques, les menaces de guerre et les sortilèges du Peuple, les pièges sont nombreux, même pour la sénéchale du roi. Surtout pour la sénéchale du roi. Afin de naviguer entre tous ces dangers et de contrer les traîtres qui voudraient s'accaparer la couronne, Jude doit user de tous ses talents d'espionne. Mais le plus difficile pour elle pourrait bien être de mettre de côté les sentiments ambigus qu'elle a développés pour le jeune et irrésistible roi Cardan...", 'Holly Black', '480', 1, '9782700264180', '2019-01-08', '13x20cm'),
  (3, "Le pouvoir est plus facile à conquérir qu'à conserver, Jude l'a appris à ses dépens. Après être devenue reine de Terrafae, elle a été brutalement exilée dans le monde des mortels par le roi maléfique Cardan. Reine sans royaume, elle attend son heure. Quand sa soeur jumelle vient lui demander de l'aide, Jude saisit l'opportunité de regagner Terrafae même si elle doit affronter Cardan, qu'elle aime malgré sa trahison. Mais à son retour, elle découvre que le trône est menacé et elle se retrouve au coeur d'une sanglante lutte de pouvoir. Alliés, ennemis, elle devra faire des choix et, quand une puissante malédiction se réveille, choisir entre son ambition et son humanité...", 'Holly Black', '483', 2, '9782700276923', '2019-11-19', '13x20cm'),
  (4, "Au fond de la forêt de Solclair, celui qui cherche bien peut trouver un cercueil de verre. À l'intérieur, un garçon fæ, doté de cornes et d'oreilles aussi pointues que des couteaux, est assoupi depuis des générations. Hazel et son frère Ben étaient tous les deux amoureux de lui quand ils étaient plus jeunes... Mais le jour où l'étrange garçon fæ se réveille pour sortir de sa prison de verre, le monde bascule. Hazel pourra-t-elle échapper aux trahisons et sauver le village de Solclair du danger qui menace", 'Holly Black', '336', 2, '9780316213073', '2015-01-13', '13x20cm'),
  (5, 'Série jeunesse co-écrite avec Tony DiTerlizzi, sur le monde invisible des créatures féeriques.', 'Holly Black', '560', 2, '9780689859403', '2003-05-06', '14x21cm'),
  (6, "Le roi des pirates, ce sera lui ! Nous sommes à l'ère des pirates. Luffy, un garçon espiègle, rêve de devenir le roi des pirates en trouvant le “One Piece”, un fabuleux trésor. Seulement, Luffy a avalé un fruit du démon qui l'a transformé en homme élastique.", 'Eiichiro Oda', '208', 1, '9782331009532', '2013-07-03', '11.5x18cm'),
  (7,"Lufy, un garçon espiègle, rêve de devenir le roi des pirates en trouvant le 'One Pierce', un fabuleux trésor. Par mégarde, Lufy a avalé un jour un fruit démoniaque qui l'a transformé en homme caoutchouc. Depuis, il est capable de contorsionner son corps élastique dans tous les sens, mais il a perdu la faculté de nager.",'Eiichiro Oda',208,1,'9786076365472','2013-07-03','11.5x18cm'),
  (8,"Tout comme Luffy, Baggy le clown a mangé un fruit du démon. Le pirate peut ainsi séparer son corps en plusieurs morceaux et éviter la plupart des attaques qui le visent. Mais, lorsqu'il plante ses lames dans le chapeau de Luffy, Baggy ignore la colère dont il va être la source...",  'Eiichiro Oda', 208,1,'9782331009556','2014-03-19','11.5x18cm'),
  (9,"Parti à la recherche de la cité d'or sur Upper Yard, l'équipage du “Vogue Merry” se retrouve impliqué dans un combat qui ne devrait pas être le sien : celui des Shandia tentant de regagner leur terre natale aujourd'hui sous l'emprise d'Ener. C'est le début d'une véritable opération survie pour nous amis...",  'Eiichiro Oda', 192,1,'9782331017735','2015-07-29','11.5x18cm'),
  (10, "Alors qu'il se dirige vers l'île des hommes-poissons à bord de son nouveau navire, l'équipage de Luffy est pris dans une tempête et pénètre contre son gré dans le “Triangle de Florian”. Il y fait la rencontre d'un curieux personnage à qui Luffy s'empresse de faire une proposition stupéfiante ! Nos amis s'apprêteraient-ils à débarquer sur une nouvelle île ?! Les aventures de Luffy à la poursuite du One Piece continuent !!",'Eiichiro Oda', '208', 1, '9782331026027', '2017-01-25', '11.5x18cm'),
  (11, "'Prions la lumière sacrée !'... Pour empêcher la résurrection de Zeleph, le conseil magique décide d'utiliser Aetherion, une sorte de super canon magique ! Pendant ce temps, Erza choisie de se sacrifier pour entraîner Gerald avec elle ! Tandis que Natsu et Erza sont encore dans la Tour du paradis, Aetherion lance son attaque ! À cet instant, Gerald sourit tel un démon, que cache ce sourire ? Tout cela aurait-il un but secret ?",'Hiro Mashima', '192', 1, '9782811607760', '2010-06-05', '11.5x18cm'),
  (12, "Engloutir les ténèbres pour mieux les combattre ! Chaque année au Japon, on recense plus de 10 000 morts inexpliquées et portés disparus. Dans la majorité des cas, ce sont les sentiments négatifs des êtres humains qui sont en cause. Souffrance, regrets, humiliation : leur accumulation dans un même endroit provoque des malédictions souvent fatales... C'est ce que va découvrir à ses dépens Yuji Itadori, lycéen et membre du club de spiritisme. Il ne croit pas aux fantômes, mais contribue tout de même aux différentes missions du groupe... jusqu'à ce que l'une d'elles tourne mal. La relique qu'ils dénichent, le doigt sectionné d'une créature millénaire, attire les monstres ! Le jeune homme n'hésite pas une seconde : il avale la relique pour conjurer le mauvais sort !",'Gege Akutami', '196', 1, '9791032707180', '2020-03-19', '11.5x18cm'),
  (13, "Retrouvez les super-héros du manga phénomène My Hero Academia ! Face à Tomura, désormais capable de détruire une ville d'un simple geste de la main et obsédé par l'idée de récupérer le One for All, seul l'alter d'Eraser Head offre une lueur d'espoir... Malheureusement, impossible pour la plupart des héros de se joindre au combat ! Alors que Deku et Katsuki, déterminés à stopper l'héritier d'All for One, font irruption sur le champ de bataille, c'est le colossal Gigantomakhia que les autres élèves de Yuei vont devoir affronter...",'Kohei Horikoshi', '196', 1, '9791032710470', '2021-07-16', '11.5x18cm'),
  (14, "La grossesse de Nana Komatsu et la demande en mariage de Takumi provoquent de profonds remous au sein de Trapnest comme de Blast. Nana Osaki ne comprend pas le comportement de sa colocotaire et c'est le désordre le plus total dans sa tête. Tandis que du côté de Trapnest, Reira est en train de craquer.",'Ai Yazawa', '292', 1, '9782413056669', '2014-07-19', '11.5x18cm'),
  (15, "Nana Komatsu et sa fille se rendent à l'appartement 707 pour y retrouver Yasu, Shin et Nobu? mais Nana Ôsaki n'est pas au rendez-vous. Elle viendra la rejoindre et retrouver les Blast, après avoir fait ses adieux à Shôji. De retour chez elle, Nana Komatsu est accueillie par Takumi qui lui annonce que leur mariage doit être repoussé, afin de laisser la priorité à celui de Nana Ôsaki ?",'Ai Yazawa', '208', 1, '9782413056690', '2014-07-19', '11.5x18cm'),
  (16, 'La carrière de Nana Ôsaki est prête à décoller... Mais sera-t-elle obligée de sacrifier sa relation avec Ren pour se consacrer totalement à son groupe ? Assaillie de doutes, la jeune femme perd pied... Quant à Nobu, a-t-il encore une chance avec Hachi ? Avec toutes ces histoires, Nana et Ren ont fini par oublier les paparazzis, qui continuent de les épier. Bientôt, leur relation finira par éclater au grand jour !', 'Ai Yazawa', 256, 1, '9782413056683', '2023-07-19', '12x18cm'),
  (17, "Kilari Tsukishima est une collégienne de 14 ans gourmande et insouciante jusqu'au jour où elle rencontre Seiji, célèbre chanteur appartenant au groupe Ships. Elle tombe follement amoureuse de lui et décide de devenir une grande artiste à son tour, afin de le séduire. Un long parcours débute pour elle, afin de devenir une star, qui l'amènera à vivre bien des aventures et des rencontres étonnantes. Mais Kilari peut compter sur l'appui de Na-san, son petit chat, doué en arts martiaux et en cuisine, pour la consoler des misères de l'arrogant Hiroto.", 'An Nakahara', 192, 1, '9782331025303', '2016-12-07', '12x18cm'),
  (18, "Sitôt commencé, le combat entre le Toman et le Valhalla dégénère instantanément, et Takemichi est de nouveau dépassé par les événements. Comment protéger Baji alors que celui-ci s'obstine à faire cavalier seul, que Mikey est lui-même en très mauvaise posture face à Kazutora, que Kisaki continue à avancer ses pions au milieu du chaos, et que les membres du Toman sont deux fois moins nombreux que ceux du Valhalla ?", 'Ken Wakui', 192, 1, '9782331049217', '2020-06-17', '12x18cm'),
  (19, "Après avoir empêché Hakkai de tuer Taiju et vaincu le Black Dragon, tout semble aller pour le mieux pour Takemichi. Son pouvoir au sein du Toman grandit et ses ennemis jurés sont enfin expulsés. Mais à peine retourné au présent, une terrible découverte l'attend...", 'Ken Wakui', 192, 1, '9782331050251', '2021-07-07', '12x18cm'),
  (20, "Un saut temporel de 12 ans dans le passé donne au jeune Takemichi l'occasion de sauver son ex-petite amie, victime des règlements de comptes d'un gang appelé Tokyo Manji-kai. Après s'être attiré la sympathie du chef du clan, Takemichi retourne enfin dans le présent. Mais c'est pour y découvrir que son meilleur ami est devenu un cadre important de l'organisation criminelle...", 'Ken Wakui', 208, 1, '9782331043444', '2019-05-01', '12x18cm'),
  (21, "Alors qu'ils affrontent Taiju Shiba, Takemichi et ses frères d'armes sont trahis par Kisaki et Hanma, qui les précipitent dans les griffes du Black Dragon. Tandis que Mitsuya et Chifuyu sont hors course et que Hakkai révèle sa vraie nature, la situation semble désespérée...", 'Ken Wakui', 208, 1, '9782331050244', '2021-04-07', '12x18cm'),
  (22, "Dix-sept mois après la guerre contre les Arrancars et Aizen, Ichigo redevient un lycéen normal, incapable de voir les fantômes. C'est au fond la vie dont il a toujours rêvé. Les seules traces qu'il garde de son passé de Shinigami sont le badge de Shinigami remplaçant, l'adresse et la condition physique qu'il a acquises grâce à son entrainement. Désormais, en 3ème année au Lycée de Karakura, les équipes des différents clubs sportifs de la ville proposent à Ichigo de les rejoindre contre rémunération. Alors qu'il se balade dans la rue accompagné de Keigo et Mizuiro, un homme se fait voler son sac. Ichigo règle le compte du voleur et restitue le sac à sa victime. Les amis du voleur se rendent au lycée pour venger leur ami mais Ishida les éloigne. Dorénavant, Ishida est chargé de tuer les Hollows qui étaient à la charge de Kurosaki auparavant. De plus, la victime du vol connaît le nom d'Ichigo Kurosaki et recherche quelque chose à son sujet.", 'Tite Kubo', 192, 1, '9782331015762', '2014-04-29', '11.5x17.5cm'),
  (23, "Adolescent de quinze ans, Ichigo Kurosaki possède un don particulier : celui de voir les esprits. Un jour, il croise la route d'une belle shinigami (un être spirituel) en train de pourchasser une “âme perdue”, un esprit maléfique qui hante notre monde et n'arrive pas à trouver le repos. Mise en difficulté par son ennemi, la jeune fille décide alors de prêter une partie de ses pouvoirs à Ichigo, mais ce dernier hérite finalement de toute la puissance du shinigami. Contraint d'assumer son nouveau statut, Ichigo va devoir gérer ses deux vies : celle de lycéen ordinaire, et celle de chasseur de démons... Manga d'action au rythme trépidant, au graphisme soigné et à l'intrigue palpitante, Bleach vous guidera dans les méandres des shinigami, pour une intrigue entre la Terre et l'Au-delà.", 'Tite Kubo', 192, 1, '9782331009501', '2014-04-29', '11.5x17.5cm'),
  (24, "Parti en voyage avec Jiraya pour poursuivre son entraînement, Naruto est approché par deux renégats malveillants. Quel est donc le but d'Itachi, frère de Sasuke, et de Kisame Hoshigaki?! Ils tentent d'enlever un Naruto pétrifié, mais Sasuke s'interpose! Un tome riche en rebondissements!", 'Masashi Kishimoto', 192, 1, '9782505030997', '2005-06-09', '11.5x17.5cm'),
  (25, "Un hollow noir est apparu alors que la pluie tombe sur Karakura. Bien que l'étrangeté de la créature lui donne une sensation de malaise, Isshin s'apprête à l'anéantir. Or, une seconde plus tard, il est attaqué par derrière et gravement blessé ! Alors que le hollow se jette sur Isshin en difficulté, une flèche transperce les cieux...", 'Tite Kubo', 192, 1, '9782331029097', '2017-04-09', '11.5x17.5cm'),
  (26, "Adam Silvera reminds us that there's no life without death and no love without loss in this devastating yet uplifting story about two people whose lives change over the course of one unforgettable day. On September 5, a little after midnight, Death-Cast calls Mateo Torrez and Rufus Emeterio to give them some bad news: They're going to die today. Mateo and Rufus are total strangers, but, for different reasons...", 'Tite Kubo', 373, 2, '9780062457790', '2017-09-05', '11.5x17.5cm'),
  (27, "À cause de leur physique ingrat, Mireille, Astrid et Hakima ont gagné le 'concours de boudins' de leur collège de Bourg-en-Bresse. Les trois découvrent alors que leurs destins s'entrecroisent en une date et un lieu précis : Paris, l'Élysée, le 14 juillet. L'été des 'trois Boudins' est donc tout tracé : destination la fameuse garden-party de l'Élysée !!! Et tant qu'à monter à Paris, autant le faire à vélo - comme vendeuses ambulantes de boudin, tiens ! Ce qu'elles n'avaient pas prévu, c'est que leur périple attire l'attention des médias... jusqu'à ce qu'elles deviennent célèbres !!! Entre galères, disputes, rigolades et remises en question, les trois filles dévalent les routes de France, dévorent ses fromages, s'invitent dans ses châteaux et ses bals au fil de leur odyssée. En vie, vraiment.", 'Clémentine Beauvais', 274, 1, '9782377310906', '2017-11-21', '11.5x17.5cm'),
  (28, "En 2038, devenir un super-héros est un privilège de riches. Anna n'est pas née sur Krypton, pourtant elle s'apprête à devenir une super-héroïne. Jeune et riche, elle répond aux critères du Power Club© ! Les termes du contrat sont les suivants : on lui inocule des boosters, une technologie de pointe qui la rend en quelques jours surhumaine, elle entre dans la légende aux côtés des huit super-héros déjà célèbres. En échange, elle se doit d'incarner le rêve absolu, de vendre son image aux médias, aux plus grandes marques. Et, accessoirement, elle est libre de sauver le monde.", 'Alain Gagnol', 323, 1, '9782748521511', '2017-01-04', '20.5x17.5cm'),
  (29, "En 2038, Le Power Club © peut faire de vous un super-héros, mais à quel prix ? Être un simple pion qui fait le buzz dans les médias ? Neutraliser les criminels même s'il en coûte la vie à de nombreux civils ? Se laisser manipuler, tout comme l'opinion publique, par les politiciens ? Très peu pour Anna qui va payer cher son intégrité. Autrefois adulée, aujourd'hui détestée, elle seule peut prouver au monde entier ce qu'est une vraie super-héroïne.", 'Alain Gagnol', 323, 1, '9782748523843', '2017-07-06', '20.5x19.5cm'),
  (30, "Luffy et ses amis tentent de convaincre Tony-Tony Chopper, un renne au nez bleu, d'intégrer leur équipage. Mais ils ne se doutent pas que celui-ci porte encore les cicatrices d'un passé douloureux…", 'Eiichiro Oda', 192, 1, '9782331013744', '2014-09-29', '11.5x18cm');




INSERT INTO category_product (category_id, product_id)
VALUES
  (5, 1), 
  (12, 1),
  (5, 2),
  (12, 2),
  (5, 3),
  (12, 3),
  (5, 4),
  (2, 4), 
  (5, 5),
  (12, 5),
  (5, 6),
  (5, 7);

INSERT INTO product (name, user_id, type_id, create_at, views, price, rating)
VALUES
  ('Kindle', 1, 3, now() ,2700, 74.99, 3.6);

INSERT INTO product_info (product_id, bio, author, language_id, status, ISBN, published, size)
VALUES
  (31, "Autonomie : Jusqu'à 6 semaines. Capacité de stockage : 16 Go. Poids net : 154 g. Le + : écran anti-reflets, changement de page rapide, éclairage avant réglable.", 'Amazon', 2, true, 'B08N36XNTT', '2022-01-02', '15,24cm');


INSERT INTO product (name, user_id, type_id, create_at,  views, price, rating) VALUES ('Lampe de lecture LED USB', 1, 3, now(), 1150, 12.50, 4.3);

INSERT INTO product_info (product_id, bio, author, language_id, status, ISBN, published, size) VALUES (32, "Lampe de lecture flexible à LED rechargeable par USB-C uniquement. Jusqu'à trois niveaux de luminosité. Pinces ajustables pour s'accrocher facilement à un livre.", 'TechLight', null, true, null, '2023-02-12', '18x3.5cm');



INSERT INTO product (name, user_id, type_id, create_at, views, price, rating) VALUES ('Pochette de protection pour livres', 1, 3, now(), 950, 9.99, 3.3);

INSERT INTO product_info (product_id, bio, author, language_id, status, ISBN, published, size) VALUES (33, "Pochette rembourrée imperméable pour protéger vos livres lors de vos déplacements. Convient aux formats poche et standard.", 'PaperKanovDreams', null, true, null, '2023-11-25', '20x28cm');

INSERT INTO images 
                (product_id, image)
                VALUES
                (1, '/img/LPC.jfif'),
                (2, '/img/TWK.jfif'),
                (3, '/img/LRSR.jfif'),
                (4, '/img/TDPOF.jpg'),
                (5, '/img/TSC.jpg'),
                (6, '/img/OP_T01.jfif'),
                (7, '/img/OP_T02.jfif'),
                (8, '/img/OP_T03.jfif'),
                (9, '/img/OP_T28.jfif'),
                (10, '/img/OP_T46.jfif'),
                (11, '/img/FT_T12.jfif'),
                (12, '/img/JK_T01.jfif'),
                (13, '/img/MHA_T29.jfif'),
                (14, '/img/NANA_T09.jfif'),
                (15, '/img/NANA_T12.jfif'),
                (16, '/img/NANA_T11.jfif'),
                (17, '/img/K_T01.jfif'),
                (18, '/img/TR_T07.jfif'),
                (19, '/img/TR_T13.jfif'),
                (20, '/img/TR_T02.jfif'),
                (21, '/img/TR_T12.png'),
                (22, '/img/B_T16.jfif'),
                (23, '/img/B_T01.jfif'),
                (24, '/img/N_T17.jfif'),
                (25, '/img/B_T60.jfif'),
                (26, '/img/TBDATE.jfif'),
                (27, '/img/LPR.jfif'),
                (28, '/img/PC_01.jfif'),
                (29, '/img/PC_02.jfif'),        
                (30, '/img/OP_T16.jfif'), 
                (31, '/img/kindle.png');  

