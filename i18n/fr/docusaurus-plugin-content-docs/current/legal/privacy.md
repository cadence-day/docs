<div class="legal-bg">

# Politique de confidentialité de l’application de suivi visuel du temps Cadence {#privacy-policy-for-cadence-visual-time-tracking-app}

_Date d’entrée en vigueur : 24.12.2026_

_Dernière mise à jour : 26.12.2026_

Cadence (« nous », « notre » ou « nos ») s’engage à protéger votre vie privée. La présente Politique de confidentialité décrit les informations que collectent l’application Cadence (l’« Application », distribuée via l’Apple App Store) et l’application web Cadence, l’endroit où elles sont stockées, les personnes qui les traitent et les choix dont vous disposez. Nous adoptons une approche prudente : nous ne collectons que ce dont l’Application a besoin pour fonctionner et pour être améliorée.

## Résumé {#summary}

- Vos créneaux, activités, notes et suivis sont stockés **sur votre iPhone**. Leur copie vers votre compte Cadence (« Synchronisation cloud ») est **désactivée par défaut** et vous pouvez l’activer ou la désactiver à tout moment.
- Vous pouvez utiliser l’Application **sans compte**. Avec un compte, votre connexion, votre compte et vos clés de chiffrement utilisent nos serveurs, même lorsque la synchronisation cloud est désactivée.
- **Les noms d’activités, le texte des notes et les photos des notes sont chiffrés sur votre appareil** avant d’être enregistrés ou envoyés. Les autres données, comme les heures que vous notez, ne sont pas chiffrées de bout en bout.
- **Calendrier, Localisation et Apple Santé sont des extensions facultatives.** Ce qu’elles lisent reste sur votre iPhone et n’est **jamais envoyé** vers nous.
- **Vous pouvez connecter GitHub, Linear, Spotify ou Strava, si vous le souhaitez.** Votre iPhone lit alors directement votre compte auprès de ce service. Cadence ne peut rien y modifier, et ce qu’elle lit **vous est montré, n’est jamais stocké et ne nous est jamais envoyé**.
- **Si vous vous abonnez à Cadence Pro**, Apple prélève le paiement dans l’Application iPhone. Dans l’application web, Stripe le prélève via le paiement de RevenueCat. Nous ne recevons jamais vos données de carte. RevenueCat indique à l’Application si votre abonnement est actif.
- **Vous pouvez connecter une application d’IA**, comme Claude, ChatGPT ou Cursor, et l’interroger sur le temps que vous enregistrez. Elle peut seulement lire, seulement ce que vous l’autorisez à voir, et **jamais vos notes ni les noms chiffrés de vos activités**. Vous pouvez la mettre en pause ou la déconnecter à tout moment.
- **Notre assistance ne peut voir une vue limitée de votre compte que si vous l’autorisez**, pour une durée limitée, et jamais les noms de vos activités ni vos notes.
- **Avec un compte, vous recevez un e-mail de bienvenue. Nous ne vous envoyons des guides, des vidéos ou des articles du journal que si vous vous y inscrivez**, et vous pouvez vous désinscrire à tout moment. Resend distribue ces e-mails.
- Nous faisons appel à un petit nombre de prestataires de services (listés ci-dessous). Nous ne vendons pas vos données, ne les partageons pas à des fins publicitaires et ne vous suivons pas d’une application ou d’un site à l’autre.

## Où sont stockées vos données {#where-your-data-is-stored}

### Sur votre iPhone {#on-your-iphone}

L’Application conserve vos données dans une base de données sur votre iPhone. Elle comprend vos activités, créneaux (les heures que vous notez), notes, suivis et saisies de suivi. Comme les autres données d’application de votre iPhone, cette base de données est incluse dans les sauvegardes propres à votre iPhone (par exemple la sauvegarde iCloud, si vous l’utilisez), qu’Apple gère dans le cadre de votre compte Apple.

Si vous les activez, votre **historique de position et vos relevés Santé** sont conservés dans une base de données distincte sur votre iPhone, **exclue d’iCloud et des sauvegardes de l’appareil**. Un iPhone neuf ou restauré démarre donc sans eux, à moins que vous ne les déplaciez vous-même avec **Exporter toutes les données des extensions** (voir « Vos droits et vos choix »).

### Utiliser Cadence sans compte {#using-cadence-without-an-account}

Vous pouvez choisir **Continuer sans compte** au démarrage de l’Application. Vos données restent alors uniquement sur votre iPhone : rien de ce que vous notez n’est envoyé à nos serveurs, et il n’y a pas de connexion. Si vous perdez ou effacez votre iPhone, nous ne pouvons pas récupérer ces données. Les extensions nécessitent un compte. Les rapports de plantage, les analyses d’usage du produit et les mesures de performance (décrits plus bas) s’appliquent aussi sans compte ; ils ne contiennent jamais le contenu que vous notez. Vous pourrez créer un compte plus tard dans Réglages.

### Dans votre compte Cadence (synchronisation cloud) {#in-your-cadence-account-cloud-sync}

La **synchronisation cloud** (Réglages > Général) détermine si vos activités, créneaux, notes, photos des notes, suivis et saisies de suivi sont aussi copiés vers votre compte Cadence sur nos serveurs.

- **Désactivée (le réglage par défaut, le « mode local »).** Ces données restent sur votre iPhone. Elles ne sont pas envoyées. Votre compte, votre connexion et vos clés de chiffrement utilisent tout de même nos serveurs (voir plus bas). Certaines analyses calculées sur nos serveurs nécessitent que la synchronisation cloud soit activée.
- **L’activer.** Avant tout envoi, l’Application vous demande de confirmer. Elle envoie ensuite tout ce que vous avez noté pendant que la synchronisation était désactivée et copie sur votre iPhone l’historique existant de votre compte. Un écran « Synchronisation de vos données » montre la progression. Ensuite, les nouvelles modifications sont envoyées en arrière-plan.
- **La désactiver à nouveau.** La synchronisation s’arrête. Rien n’est supprimé, ni sur votre iPhone ni dans votre compte : ce qui a déjà été envoyé reste dans votre compte jusqu’à ce que vous le supprimiez ou que vous supprimiez votre compte.
- **Utiliser l’application web.** L’application web Cadence n’affiche que les données présentes dans votre compte Cadence. Si vous vous connectez à l’application web avec le même compte, l’Application active la synchronisation cloud et vous en informe. Vous pouvez la désactiver à nouveau dans Réglages > Général ; l’application web cesse alors de recevoir de nouvelles données de votre iPhone.
- **Plusieurs appareils.** La synchronisation cloud est encore en cours de finalisation. Ne comptez pas encore sur elle pour garder plusieurs appareils parfaitement à jour ; si vous modifiez les mêmes données sur deux appareils, une modification peut ne pas apparaître sur l’autre.

### Données qui vont toujours vers nos serveurs lorsque vous avez un compte {#data-that-always-goes-to-our-servers-when-you-have-an-account}

Même en mode local, l’Application utilise nos serveurs pour :

- la connexion et la gestion de votre compte (via Clerk, voir plus bas) ;
- vos **clés publiques** de chiffrement, dont les autres appareils que vous associez ont besoin pour lire vos données chiffrées (les clés privées ne quittent jamais vos appareils) ;
- l’association d’un nouvel appareil à vos clés de chiffrement (nous ne pouvons pas lire les clés) ;
- les demandes de suppression de compte ;
- à partir de la version 0.15.0, le statut de votre Cadence Pro, ainsi que l’accès de l’assistance ou un rapport d’assistance si vous l’autorisez ou en envoyez un (voir ci-dessous) ;
- l’e-mail de bienvenue, vos choix d’e-mails et les e-mails auxquels vous vous inscrivez (voir « E-mails de notre part » ci-dessous) ;
- à partir de la version 0.15.0, les applications d’IA que vous connectez, si vous en connectez une (voir ci-dessous) ;
- à partir de la version 0.15.0, l’adresse push de votre iPhone, si vous activez les notifications de l’assistance (voir « Notifications »).

## Informations que nous collectons {#information-we-collect}

### Informations de compte {#account-information}

Lorsque vous créez un compte, notre prestataire d’authentification Clerk traite votre adresse e-mail, votre nom (si vous en indiquez un, ou s’il provient d’Apple ou de Google lorsque vous vous connectez avec eux), votre nom d’utilisateur, votre photo de profil (si vous en ajoutez une, ou celle que fournit Google lorsque vous vous connectez avec Google) et l’identifiant du compte Apple ou Google avec lequel vous vous connectez. Vous pouvez vous connecter avec **Se connecter avec Apple**, **Se connecter avec Google** ou **votre adresse e-mail** : nous vous envoyons par e-mail un code à usage unique pour vous connecter (les comptes qui ont déjà un mot de passe peuvent aussi l’utiliser). Se connecter avec Apple vous permet de nous masquer votre adresse e-mail. Nous ne recevons ni votre mot de passe Apple ni votre mot de passe Google. Nous conservons aussi chez Clerk de petits réglages de compte, par exemple si vous avez terminé l’introduction, la version de l’Application que vous avez utilisée en dernier et si vous utilisez l’application web.

**E-mails de notre part**

Cela s’applique si vous avez un compte.

- **E-mail de bienvenue.** Un nouveau compte reçoit un e-mail de bienvenue, avec un lien vers une courte vidéo de présentation, les premières étapes et un lien vers vos choix d’e-mails. C’est un message de service concernant votre compte, sans aucune promotion : vous n’avez donc pas besoin de vous y inscrire pour le recevoir.
- **E-mails promotionnels, seulement si vous vous y inscrivez.** Il y a deux thèmes, **Guides et vidéos** et **Journal** (nouveaux articles). Les deux sont désactivés tant que vous ne les activez pas : avec une case à l’inscription, qui n’est pas cochée pour vous, avec les interrupteurs des Réglages, ou sur la page des préférences d’e-mail vers laquelle pointent nos e-mails.
- **Désinscription.** Chaque e-mail promotionnel contient un lien de désinscription en un clic. Vous pouvez aussi désactiver un thème dans les Réglages ou sur la page des préférences, ou nous le demander à [admin@cadence.day](mailto:admin@cadence.day).
- **Trace de votre choix.** Pour prouver ce que vous avez accepté, nous conservons sur nos serveurs, avec votre compte, votre choix actuel pour chaque thème et un historique de chaque inscription et désinscription, avec sa date et l’endroit où vous l’avez faite. Nous conservons aussi les e-mails que nous avons mis en file d’attente ou envoyés, et quand, afin que vous ne receviez pas deux fois le même.
- **Liens.** Les liens des préférences et de désinscription contiennent un code aléatoire créé pour votre compte. Ce n’est ni votre adresse e-mail ni l’identifiant de votre compte.
- **Distribution.** **Resend** distribue ces e-mails pour nous. Il reçoit votre adresse e-mail et l’e-mail lui-même, y compris ces liens, et conserve des journaux de sa distribution. Resend stocke ces données aux États-Unis ([Resend et le RGPD](https://resend.com/security/gdpr)).

### Votre contenu de suivi du temps {#your-time-tracking-content}

- **Activités** : nom, couleur et ordre. **Les noms d’activités sont chiffrés sur votre appareil.**
- **Créneaux** : l’heure de début et de fin de chaque heure notée et l’activité à laquelle elle appartient. Ils ne sont **pas** chiffrés de bout en bout.
- **Notes** : **le texte des notes est chiffré sur votre appareil.** L’heure à laquelle une note se rattache ne l’est pas.
- **Photos des notes** (jusqu’à quatre par note, choisies dans votre photothèque) : **chiffrées sur votre appareil avant de le quitter**, avec une clé que seuls vos appareils associés détiennent. Le lieu et les informations sur l’appareil photo enregistrés dans une photo sont d’abord supprimés. L’Application envoie le fichier chiffré vers un espace de stockage privé de votre compte Cadence uniquement lorsque la synchronisation cloud est activée ; nous ne pouvons pas l’ouvrir. Ce que nous pouvons voir est technique : la taille des fichiers, la largeur et la hauteur de la photo, sa position dans la note et la date de son ajout. La description de la photo (texte alternatif) est chiffrée comme le texte des notes.
- **Suivis et saisies de suivi**, y compris les modules (par exemple l’humeur ou l’énergie) et les moments (par exemple le titre d’un film, une note et ce que vous en avez écrit) : **non** chiffrés de bout en bout.

Ce contenu reste sur votre iPhone, sauf si la synchronisation cloud est activée (ou si vous utilisez l’application web, qui le lit depuis votre compte).

### Abonnement Cadence Pro {#cadence-pro-subscription}

Cela s’applique à partir de la version 0.15.0 de l’Application. Vous pouvez vous abonner dans l’Application iPhone ou dans l’application web Cadence.

- **Dans l’Application iPhone, Apple** vend l’abonnement et prélève le paiement, selon votre contrat avec Apple. Nous ne recevons pas vos données de carte ou bancaires.
- **Dans l’application web, nous vendons nous-mêmes l’abonnement** (Cadence est le vendeur, aussi appelé « merchant of record »), via un paiement fourni par **RevenueCat**, qui utilise **Stripe** pour traiter le paiement. Le paiement demande votre adresse e-mail, vos données de paiement et les éléments d’adresse de facturation nécessaires au calcul de la taxe ; il renseigne votre pays d’après votre adresse IP, et vous pouvez le modifier. **Stripe** traite vos données de paiement. Ni nous ni RevenueCat ne recevons votre numéro de carte. RevenueCat utilise l’adresse e-mail que vous saisissez pour vous envoyer des reçus et des e-mails sur votre abonnement, comme sa confirmation, les renouvellements et les problèmes de paiement, chacun avec un lien pour le gérer. Si vous saisissez un code de réduction, RevenueCat reçoit le code et l’applique. Stripe utilise aussi les informations de paiement pour prévenir la fraude, selon sa propre politique de confidentialité.
- **RevenueCat** indique à l’Application et à nos serveurs si Cadence Pro est actif. Il reçoit votre **identifiant de compte Cadence** et vos **informations d’achat**, d’Apple ou de son propre paiement sur le web : le produit, le prix, la devise et le pays, un éventuel code de réduction, les dates d’achat, de renouvellement, d’expiration, d’annulation ou de remboursement, et si vous êtes en période d’essai gratuit. Comme pour toute connexion internet, il reçoit aussi votre adresse IP et des informations techniques comme les versions de l’Application et du système d’exploitation. Lorsque vous êtes connecté sans abonnement actif, l’Application demande tout de même à RevenueCat s’il existe un achat, de sorte que RevenueCat reçoit alors aussi votre identifiant de compte.
- Nous n’envoyons **pas** à RevenueCat votre nom, votre adresse e-mail ni rien de ce que vous enregistrez dans Cadence, et nous ne l’utilisons pas à des fins publicitaires. Sur le web, vous saisissez vous-même votre adresse e-mail dans le paiement de RevenueCat.
- **Sur nos serveurs**, nous conservons, avec votre identifiant de compte, l’état de votre abonnement : le produit, la boutique, s’il est actif, en période d’essai, en renouvellement ou résilié, les dates associées et le lien permettant de le gérer. Nous conservons aussi les messages que RevenueCat nous envoie au sujet de ses changements. Ils n’incluent pas le prix.
- Si vous utilisez l’Application sans compte, vous ne pouvez pas vous abonner, et l’Application ne contacte pas RevenueCat.

### Accès de l’assistance et rapports d’assistance (facultatifs) {#support-access-and-support-reports-optional}

Cette section s’applique à partir de la version 0.15.0 de l’Application, et seulement si vous avez un compte. Elle existe pour que nous puissions vous aider en cas de problème.

**Accès de l’assistance.** Notre assistance peut demander à consulter votre compte, en indiquant un motif tel que la synchronisation ou des noms manquants. La demande apparaît dans l’Application. **Rien n’est montré à l’assistance sans votre autorisation.**

- **Durée :** 1 heure. Vous pouvez la prolonger à 4 ou 24 heures, à compter du moment où vous avez donné votre autorisation, et vous pouvez y mettre fin à tout moment dans **Réglages > Aide > Accès de l’assistance**. Passé ce délai, l’assistance doit redemander l’accès.
- **Ce que l’assistance peut voir**, à partir des données de votre compte Cadence : les couleurs, icônes, ordre et statut de vos activités ; les heures que vous avez notées au cours des 14 derniers jours et l’activité à laquelle elles appartiennent ; si le nom de chaque activité est chiffré, non chiffré ou vide ; et des informations techniques, comme le nombre de notes, de saisies de modules et d’appareils associés que vous avez, les modules intégrés que vous utilisez, si vous avez Cadence Pro, et la date d’arrivée des dernières données. Si vous avez envoyé un rapport d’assistance, elle peut aussi le voir.
- **Ce que l’assistance ne peut pas voir :** les noms d’activités, le texte des notes, les photos, ce que vous avez saisi dans les modules et les moments, les noms des modules que vous avez créés, et vos clés de chiffrement. La vue est en **lecture seule** : l’assistance ne peut rien modifier.
- **Ce que vous pouvez vérifier :** l’Application liste les demandes passées et chaque fois que l’assistance a ouvert quelque chose.

**Rapports d’assistance.** Vous pouvez envoyer vous-même un rapport dans **Réglages > Aide**. L’Application vous montre l’intégralité du rapport avant l’envoi. Il contient la version de l’Application, le système d’exploitation, la langue et le fuseau horaire, l’état de la synchronisation cloud, si cet appareil détient des clés de chiffrement, si le nom de chaque activité était visible, vide ou illisible (jamais le nom lui-même) et les messages d’erreur récents. L’Application retire les noms d’activités des messages d’erreur, mais veuillez les relire avant l’envoi. L’envoi du rapport permet à l’assistance de l’ouvrir, sans demande distincte.

### Extensions : Calendrier, Localisation et Apple Santé (facultatives) {#extensions-calendar-location-and-apple-health-optional}

Les extensions ajoutent des informations à côté des heures que vous notez. Chacune est **désactivée tant que vous ne l’activez pas** dans **Réglages > Extensions**, nécessite un compte, et iOS vous demande votre autorisation la première fois. La page de chaque extension dans Réglages indique ce qu’elle peut lire, où ses données sont conservées et comment les supprimer. Ce que lisent les trois extensions intégrées reste sur votre iPhone et n’est **jamais envoyé** à nos serveurs ; cela ne fait pas partie de la synchronisation cloud.

#### Calendrier {#calendar}

- L’Application **lit** les événements des calendriers de votre iPhone (titre, heure de début et de fin, et couleur du calendrier) pour les afficher à côté de l’heure que vous ouvrez et dans l’agenda du jour.
- Les événements sont lus en direct sur votre iPhone chaque fois qu’ils sont affichés et ne sont conservés qu’en mémoire. Ils ne sont **jamais stockés, synchronisés ni envoyés** par l’Application, et l’Application ne crée, ne modifie ni ne supprime jamais d’événements du calendrier. Elle n’accède pas à Rappels.
- Désactivez-la dans Réglages > Extensions > Calendrier, et retirez l’accès dans Réglages d’iOS > Confidentialité et sécurité > Calendriers.

#### Localisation {#location}

- L’Application demande l’accès à la localisation **Pendant l’utilisation de l’app** uniquement. Elle ne demande jamais l’accès « Toujours » et n’enregistre pas votre position en arrière-plan.
- Lorsque vous notez une heure, l’Application lit votre position actuelle **une seule fois**, avec une précision approximative (environ 100 mètres, pas une précision de navigation ; le réglage « Position exacte » d’iOS est respecté), et l’enregistre comme lieu de cette heure, afin que l’Application puisse montrer sur une carte où se sont déroulées vos heures.
- **L’historique de position est stocké uniquement sur votre iPhone**, dans la base de données exclue des sauvegardes. Il n’est **jamais envoyé** à nos serveurs. La carte elle-même est dessinée sur votre iPhone avec Apple Plans.
- Désactiver Localisation arrête l’enregistrement et conserve l’historique. **Réglages > Extensions > Localisation > Supprimer l’historique de position** le supprime. L’historique de position est conservé jusqu’à ce que vous le supprimiez ou que vous supprimiez l’Application.

#### Apple Santé {#apple-health}

- L’Application **lit** ces types de données dans Apple Santé, sous forme de totaux horaires : fréquence cardiaque, fréquence cardiaque au repos, variabilité de la fréquence cardiaque, pas, distance de marche et de course, distance à vélo, étages montés, minutes d’exercice, heures debout, énergie active, sommeil, séances d’entraînement et minutes de pleine conscience. Vous choisissez lesquels dans la fenêtre d’autorisation d’iOS. Elle ne lit rien d’autre, et aucun dossier médical.
- **Elle n’écrit jamais rien dans Apple Santé.** iOS exige que l’Application inclue une description pour l’écriture dans Santé, car l’Application détient le droit HealthKit, mais l’Application ne s’en sert pas.
- **Les données de santé sont stockées uniquement sur votre iPhone**, dans la base de données exclue des sauvegardes. Elles ne sont **jamais envoyées** à nos serveurs et ne font pas partie de la synchronisation cloud.
- Les données de santé ne sont **pas utilisées à des fins de publicité, de marketing ou d’exploration de données, ne sont pas vendues, ne sont partagées avec aucun tiers**, et ne sont utilisées à aucune autre fin que de vous les montrer dans l’Application.
- **Réglages > Extensions > Santé > Supprimer l’historique Santé** les supprime. Vous pouvez aussi retirer l’accès à tout moment dans l’app Santé (Partage > Apps > Cadence). Les relevés de santé sont conservés jusqu’à ce que vous les supprimiez ou que vous supprimiez l’Application.

### Services connectés : GitHub, Linear, Spotify et Strava (facultatifs) {#connected-services-github-linear-spotify-and-strava-optional}

Ces extensions montrent ce que vous avez fait dans un autre service à côté des heures que vous notez. Elles ne fonctionnent qu’après que vous avez **connecté votre propre compte** dans **Réglages > Extensions**, sur la page de connexion de ce service. Elles sont disponibles uniquement dans l’Application pour iPhone.

| Service | Ce que l’Application lit | À quoi cela sert |
| --- | --- | --- |
| **GitHub** | L’identifiant et le nom de votre compte ; vos commits (identifiant, titre et heure) ; les pull requests que vous avez ouvertes, fusionnées ou relues (numéro, titre, lien et heures) ; ainsi que leur dépôt et leur organisation, y compris si le dépôt est privé. **Jamais votre code.** | Les commits et pull requests d’une heure |
| **Linear** | Les tickets qui vous sont assignés : identifiant, titre, lien, dates de début et de fin, points, et noms du projet et de l’équipe | Les tickets que vous avez commencés ou terminés pendant une heure ou un jour |
| **Spotify** | Les titres que vous avez écoutés le plus récemment (jusqu’à 50) : titre, artiste, lien, durée et moment de l’écoute | La musique que vous avez écoutée pendant une heure |
| **Strava** | Vos activités autour de l’heure que vous ouvrez : nom, sport, heure de début, temps en mouvement et distance. **Pas vos parcours ni votre fréquence cardiaque.** | Les activités que vous avez commencées pendant une heure |

- **Lecture seule.** L’Application ne peut rien créer, modifier ni supprimer dans ces services.
- **L’autorisation peut être plus large que ce que l’Application lit.** L’autorisation de GitHub pour les commits couvre aussi les fichiers des dépôts que vous choisissez, et celle de Linear couvre tout ce que vous pouvez y lire. L’Application ne demande à ces services que ce que le tableau énumère.
- **Non stocké.** L’Application lit ces informations au moment de vous les montrer. Elle les garde dans la mémoire de votre iPhone tant qu’elles sont à l’écran et jusqu’à deux minutes ensuite, pour ne pas avoir à demander deux fois, et ne les enregistre jamais. Elles ne font partie ni de la synchronisation cloud, ni des exports, ni des analyses, ni des rapports de plantage, et nous ne les recevons jamais.
- **Votre connexion** à chaque service est conservée dans le stockage sécurisé de votre iPhone (le Trousseau), uniquement sur cet iPhone et pas dans les sauvegardes. Pour **Spotify et Strava**, vous utilisez une application que vous enregistrez vous-même auprès d’eux. Son identifiant client (Client ID) et, pour Strava, son secret client (Client Secret) sont conservés au même endroit et ne sont envoyés qu’à ce service.
- **La connexion à GitHub et à Linear passe par notre serveur.** Ces services exigent un secret qui ne peut pas être conservé dans une application. Notre serveur transmet votre connexion au service, puis à votre iPhone, lorsque vous vous connectez, lorsque la connexion est renouvelée et lorsque vous vous déconnectez. Il ne la stocke pas et ne l’écrit pas dans ses journaux, qui notent seulement de quel service il s’agissait et si l’étape a fonctionné. Nous ne l’utilisons pas pour lire votre compte. Les connexions à Spotify et à Strava ne passent pas par notre serveur.
- **Ce que le service apprend.** Votre iPhone contacte directement le service, qui reçoit donc votre adresse IP et voit quelle application demande quoi. Il traite cela, ainsi que votre compte, selon sa propre politique de confidentialité : [GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement), [Linear](https://linear.app/privacy), [Spotify](https://www.spotify.com/legal/privacy-policy/), [Strava](https://www.strava.com/legal/privacy).
- **Déconnexion.** **Réglages > Extensions**, puis le service, puis **Déconnecter** supprime la connexion de votre iPhone. Pour GitHub, Linear et Strava, l’Application demande aussi au service de l’annuler. Spotify ne propose aucun moyen de le faire depuis l’Application ; vous pouvez donc aussi retirer l’accès dans votre compte Spotify. **Déconnecter et supprimer les données** supprime aussi l’identifiant client et le secret client que vous avez saisis. Se déconnecter de Cadence supprime tout cela de votre iPhone, tout comme la suppression de votre compte.

### Applications d’IA connectées (facultatif) {#connected-ai-apps-optional}

Cela s’applique à partir de la version 0.15.0 de l’Application. Vous pouvez connecter une application d’IA, comme Claude, ChatGPT ou Cursor, à votre compte Cadence et l’interroger sur le temps que vous avez enregistré. Dans l’application d’IA, vous ajoutez un connecteur avec l’adresse `https://app.cadence.day/mcp` et vous vous connectez avec votre compte Cadence. Seules les applications d’IA figurant sur la liste de Cadence peuvent se connecter. Vous les gérez dans **Réglages > Confidentialité > Apps d’IA connectées**, dans l’Application iPhone et dans l’application web.

Une application d’IA lit ce qui se trouve dans votre compte Cadence sur nos serveurs ; la synchronisation cloud doit donc être activée. Ce que vous enregistrez lorsque la synchronisation cloud est désactivée reste sur votre iPhone, et aucune application d’IA ne peut le lire.

- **Connexion.** Vous vous connectez via Clerk, notre prestataire d’authentification, avec OAuth. L’application d’IA reçoit un jeton d’accès à votre compte Cadence, jamais votre mot de passe. Notre serveur vérifie le jeton auprès de Clerk à chaque requête.
- **Ce qu’une application d’IA peut lire.** Vous le choisissez pour chaque application séparément, sur l’écran de cette application :
  - **Temps enregistré** (activé à la connexion) : le début et la fin de chacune de vos tranches de temps, avec un code à la place du nom de l’activité, et les totaux calculés à partir d’elles.
  - **Activités** (activé à la connexion) : la couleur et l’icône de chaque activité, et si elle est archivée, avec le même code.
  - **Noms des activités** (désactivé tant que vous ne l’activez pas) : seulement les noms que vous choisissez de partager, un par un, et que vous pouvez reformuler pour l’application d’IA. **Un nom partagé n’est pas chiffré de bout en bout.** Il est envoyé à Cadence et conservé sur nos serveurs sous forme de texte lisible, et toute application d’IA connectée autorisée à voir les noms peut le lire. Il est supprimé de nos serveurs dès qu’aucune application connectée n’est autorisée à voir les noms.
  - **Jusqu’où remonter :** les 30 derniers jours, 90 jours (par défaut), 1 an ou tout.
- **Ce qu’une application d’IA ne peut jamais lire :** vos notes, les photos des notes, les modules et moments, les noms d’activités que vous ne partagez pas (ils restent chiffrés), les informations de votre compte et vos clés de chiffrement. Elle peut seulement lire : elle ne peut rien créer, modifier ni supprimer dans Cadence.
- **Le fournisseur d’IA.** Ce que Cadence renvoie à une application d’IA est reçu par l’entreprise qui exploite cette application, selon votre contrat avec cette entreprise et sa politique de confidentialité, pas la nôtre. L’application d’IA peut disposer d’autres outils capables de transmettre ce qu’elle lit, et nous ne pouvons pas l’empêcher. Lorsque vous mettez une application en pause ou la déconnectez, ce qu’elle a déjà reçu n’est pas supprimé.
- **L’hébergement d’Expo transmet les requêtes.** Notre adresse `app.cadence.day` est hébergée par Expo, dont l’hébergement fonctionne sur Cloudflare. Chaque requête d’une application d’IA, avec son jeton d’accès et l’adresse IP d’où elle vient, passe par l’hébergement d’Expo jusqu’à notre serveur chez Supabase, et la réponse repasse par le même chemin. Notre code à cet endroit ne conserve rien et ne journalise rien de la requête ni de la réponse. Expo peut enregistrer des informations techniques sur chaque requête, comme son heure et son adresse, selon sa propre politique de confidentialité.
- **Le journal d’accès.** Pour chaque requête d’une application d’IA, nous conservons l’heure, l’application concernée, ce qu’elle a demandé (par exemple « lire votre temps enregistré »), le nombre de résultats reçus, et si elle a été autorisée ou refusée et pourquoi. Nous ne conservons jamais les questions que vous posez à l’application d’IA, les détails de la requête ni les réponses. Vous pouvez voir les 20 dernières requêtes de chaque application sur son écran. **Le journal d’accès est supprimé après 90 jours.**
- **Ce que nous conservons sur chaque connexion :** le nom et l’adresse web de l’application, ce que vous l’autorisez à voir et jusqu’où remonter, si elle est active, en pause ou déconnectée, et quand vous l’avez connectée et utilisée pour la dernière fois. Nous le conservons jusqu’à la suppression de votre compte. Le journal technique de notre serveur note le type de requête, si elle a été autorisée et sa durée, jamais qui a demandé, de quelle application il s’agissait, ni ce qui a été demandé ou répondu.
- **Pause et déconnexion.** **Autoriser les apps d’IA à lire mes données** met toutes les applications en pause d’un coup. Sur l’écran de chaque application, vous pouvez désactiver ce qu’elle peut voir, la mettre en pause ou la déconnecter. Un changement s’applique dès la requête suivante de l’application. Une application déconnectée est refusée, même si elle se reconnecte, jusqu’à ce que vous l’autorisiez de nouveau, et elle ne voit ensuite aucun nom d’activité tant que vous ne les réactivez pas. Une application inutilisée pendant 90 jours est mise en pause automatiquement. La déconnexion bloque aussitôt l’application dans Cadence ; vous pouvez aussi retirer Cadence dans les réglages de l’application d’IA.

### Appareil photo et photos {#camera-and-photos}

- **Appareil photo** : pour scanner le code QR lorsque vous associez un nouvel appareil à vos clés de chiffrement, et pour prendre une photo de profil si vous le choisissez.
- **Photothèque** : pour choisir une photo de profil et ajouter des photos à vos notes. L’Application ne lit que les photos que vous choisissez ; elle n’enregistre rien dans votre photothèque.

L’Application n’accède ni à vos contacts ni à votre microphone, et elle n’enregistre pas d’audio.

### Notifications {#notifications}

Le rappel quotidien facultatif est programmé sur votre iPhone. Il n’utilise pas de notifications push.

**Notifications de l’assistance (facultatif).** Cela s’applique à partir de la version 0.15.0 de l’Application iPhone, et seulement si vous avez un compte. Vous pouvez demander à être prévenu lorsque notre assistance demande à consulter votre compte : activez **Me prévenir quand l’assistance demande** dans **Réglages > Aide > Accès de l’assistance**, ou juste après l’envoi d’un rapport d’assistance, et autorisez les notifications lorsque iOS le demande. Ce n’est qu’alors que l’Application obtient une adresse push pour cet iPhone et la stocke sur nos serveurs, avec l’identifiant de votre compte et un identifiant aléatoire que l’Application crée pour cet iPhone (pas l’identifiant d’Apple pour votre appareil).

- **Comment elle est envoyée.** Lorsque l’assistance demande à consulter votre compte, notre serveur envoie la notification « Cadence support has a question for you » via le **service push d’Expo**, qui la transmet à l’**Apple Push Notification service**, qui la remet à votre iPhone. Ils reçoivent l’adresse push et cette phrase. La notification ne dit jamais de quoi parle la demande et ne contient rien de ce que vous enregistrez. Vous en recevez au plus une par demande. Si vous la touchez, elle ouvre la demande dans l’Application ; elle n’autorise jamais rien d’elle-même.
- **La désactiver.** Si vous la désactivez, vous déconnectez ou supprimez votre compte, l’adresse push est supprimée de nos serveurs, et l’Application demande aussi à iOS de ne plus accepter de notifications push pour elle. Cette seconde étape fonctionne sans connexion : vous ne recevez donc plus de notifications même si notre serveur est injoignable.
- **Si notre serveur ne répond pas lorsque vous vous déconnectez.** L’Application attend jusqu’à 4 secondes. Si notre serveur n’a pas répondu d’ici là, vous ne recevez quand même plus de notifications, mais l’adresse push peut rester sur nos serveurs jusqu’à ce que vous rouvriez l’Application sur cet iPhone avec le même compte, qu’un autre compte active les notifications de l’assistance sur cet iPhone, qu’Expo signale l’adresse comme n’étant plus valide, ou que 120 jours s’écoulent. Pour ce nouvel essai, l’Application ne conserve sur l’iPhone que l’identifiant de votre compte, jamais votre connexion.
- **Expiration.** Une adresse push que l’Application n’a pas confirmée depuis 120 jours est supprimée. Un compte conserve des adresses push pour 10 iPhone au plus ; ceux qui n’ont pas été vus depuis le plus longtemps sont supprimés en premier.

### Analyses d’usage du produit (PostHog) {#product-analytics-posthog}

Pour comprendre comment l’Application est utilisée et l’améliorer, l’Application pour iPhone envoie des événements d’usage à PostHog chaque fois qu’elle fonctionne, avec ou sans compte : par exemple que l’Application a été installée, mise à jour, ouverte ou passée en arrière-plan, et quels écrans ont été consultés, accompagnés d’informations sur l’appareil et l’application (modèle de l’appareil, système d’exploitation et version, version de l’Application, langue, et un identifiant aléatoire créé par PostHog sur votre appareil). Cet identifiant aléatoire **n’est pas lié à votre compte ni à votre identité** : l’Application ne dit jamais à PostHog qui vous êtes, et les événements ne servent ni à vous suivre à travers les applications ou sites web d’autres entreprises ni à des fins publicitaires. L’Application n’envoie ni votre nom, ni votre e-mail, ni votre identifiant de compte Cadence, ni les noms d’activités, notes, photos, événements du calendrier, position, données de santé ou tout contenu que vous notez, et elle n’enregistre pas votre écran. Les liens qui ouvrent l’Application sont débarrassés de leurs parties privées avant l’envoi de tout événement. Ces analyses ne sont pas utilisées dans l’application web. Nous utilisons le cloud européen de PostHog, qui stocke ces données dans l’UE (Francfort, Allemagne).

### Rapports de plantage et diagnostics (Sentry) {#crash-reports-and-diagnostics-sentry}

Lorsque l’Application plante ou rencontre une erreur, y compris un échec de chiffrement ou de déchiffrement de vos données, elle envoie un rapport à Sentry pour que nous puissions corriger le problème. Un rapport contient des informations techniques : le type et le message de l’erreur, l’endroit du code de l’Application où elle s’est produite, les versions de l’Application et du système d’exploitation, le modèle de l’appareil, et une courte liste des dernières étapes techniques de l’Application. Avant qu’un rapport ne quitte votre iPhone, l’Application en retire les adresses e-mail, les identifiants de compte et d’enregistrement, les jetons de connexion, les données chiffrées, ainsi que des champs tels que le texte des notes, les noms, les titres et les lieux. Les rapports ne contiennent **jamais** vos clés de chiffrement, des captures d’écran de l’Application ou le contenu que vous notez, et ils ne sont pas liés à votre compte.

### Performances de l’application (Expo) {#app-performance-expo}

L’Application envoie des mesures de performance à Expo, la plateforme sur laquelle elle est construite : par exemple le temps que met l’Application à démarrer et à afficher un écran, avec le nom de l’écran, le modèle de l’appareil, le système d’exploitation et la version de l’application. Ces mesures ne contiennent pas votre contenu.

## Comment nous utilisons vos informations {#how-we-use-your-information}

Nous utilisons vos informations pour :

- fournir l’Application et votre compte, y compris la connexion, la synchronisation cloud, l’application web et l’association d’appareils ;
- afficher vos activités, votre temps, vos notes, photos, suivis, analyses et, si vous les activez, les événements de votre calendrier, votre carte, vos relevés de santé et les informations des services que vous connectez ;
- fournir Cadence Pro si vous vous abonnez, dans l’Application ou sur le web, et appliquer les limites de l’offre gratuite ;
- répondre aux applications d’IA que vous connectez, avec seulement ce que vous les autorisez à voir, et vous montrer ce qu’elles ont demandé ;
- vous aider lorsque vous sollicitez l’assistance, avec l’accès que vous autorisez ou le rapport que vous envoyez ;
- vous envoyer l’e-mail de bienvenue et, si vous vous y inscrivez, des guides, des vidéos et des articles du journal ;
- détecter et corriger les problèmes, et améliorer l’Application.

Nous ne vendons, ne louons ni ne partageons vos données personnelles avec d’autres à leurs fins publicitaires ou de marketing, et nous ne vous suivons pas d’une application ou d’un site d’autres entreprises à l’autre. Resend envoie nos propres e-mails en notre nom, en tant que notre prestataire de services. Nous ne pouvons communiquer des données que lorsque la loi l’exige (par exemple pour nous conformer à une ordonnance judiciaire valide).

## Bases juridiques {#legal-bases}

Au titre du Règlement général sur la protection des données de l’UE (RGPD), nous nous appuyons sur les bases juridiques suivantes :

- **Fournir le service auquel vous vous êtes inscrit (exécution d’un contrat) :** votre compte et votre connexion, les clés de chiffrement et l’association d’appareils, la synchronisation cloud, les photos des notes et l’application web, Cadence Pro, son paiement sur le web et le statut de son abonnement, l’e-mail de bienvenue, l’export des données et la suppression du compte.
- **Notre intérêt légitime à faire fonctionner Cadence et à l’améliorer :** les rapports de plantage et diagnostics (Sentry), les analyses d’usage du produit (PostHog) et les mesures de performance (Expo). Ils n’incluent jamais le contenu que vous notez.
- **Votre consentement :** Calendrier, Localisation et Apple Santé. Vous les activez vous-même, iOS vous demande votre autorisation, et vous pouvez la retirer à tout moment dans Réglages > Extensions, dans Réglages d’iOS ou dans l’app Santé. Le retrait n’affecte pas ce qui a été enregistré auparavant ; utilisez les options de suppression pour l’effacer.
- **Votre consentement, y compris pour les services connectés :** GitHub, Linear, Spotify et Strava. Vous connectez chacun vous-même et pouvez le déconnecter à tout moment dans Réglages > Extensions.
- **Votre consentement, pour l’accès de l’assistance et les rapports d’assistance :** vous autorisez vous-même chaque demande ou envoyez vous-même chaque rapport. Vous pouvez mettre fin à l’accès de l’assistance à tout moment dans Réglages > Aide > Accès de l’assistance. Il en va de même pour les notifications de l’assistance : vous les activez vous-même et pouvez les désactiver à tout moment dans Réglages > Aide > Accès de l’assistance.
- **Votre consentement, pour les e-mails promotionnels :** guides, vidéos et articles du journal. Vous vous inscrivez à chaque thème et pouvez retirer votre consentement à tout moment, comme décrit sous « E-mails de notre part ». Le retrait n’affecte pas les e-mails envoyés auparavant.
- **Votre consentement, pour les applications d’IA connectées :** vous connectez vous-même chaque application d’IA, choisissez ce qu’elle peut voir et choisissez chaque nom d’activité que vous partagez. Le journal d’accès en fait partie, afin que vous puissiez voir ce que chaque application a demandé. Vous pouvez retirer votre consentement à tout moment en désactivant un type, en mettant une application en pause, en mettant toutes les applications en pause ou en en déconnectant une dans Réglages > Confidentialité > Apps d’IA connectées. Le retrait n’affecte pas ce qu’une application a reçu auparavant.
- **Obligations légales :** lorsque la loi nous impose de conserver ou de communiquer des informations, y compris de pouvoir démontrer que vous avez consenti aux e-mails.

## Prestataires de services {#service-providers}

Nous nous appuyons sur les prestataires suivants pour faire fonctionner Cadence. Chacun ne traite les données que pour nous fournir son service, selon sa propre politique de confidentialité :

- **Clerk** : connexion et gestion du compte (e-mail, nom, nom d’utilisateur, photo de profil, identifiant du compte Apple ou Google, réglages du compte) et, à partir de la version 0.15.0, la connexion des applications d’IA que vous connectez et la vérification de leurs jetons d’accès. [Politique de confidentialité de Clerk](https://clerk.com/privacy)
- **Supabase** : notre base de données, notre stockage de fichiers et nos fonctions serveur (les données synchronisées de votre compte et les photos chiffrées lorsque la synchronisation cloud est activée, les clés publiques de chiffrement, le statut de Cadence Pro, l’accès et les rapports de l’assistance, les choix d’e-mails et leur envoi, les adresses push des notifications de l’assistance, les applications d’IA connectées, leur journal d’accès et les noms que vous partagez avec elles, la suppression du compte). [Politique de confidentialité de Supabase](https://supabase.com/privacy)
- **PostHog** : analyses d’usage du produit, comme décrit ci-dessus, dans son cloud européen. [Politique de confidentialité de PostHog](https://posthog.com/privacy)
- **Sentry** : rapports de plantage et diagnostics, comme décrit ci-dessus. [Politique de confidentialité de Sentry](https://sentry.io/privacy/)
- **Expo** : les mises à jour de l’Application et les mesures de performance, comme décrit ci-dessus, et l’hébergement de l’application web sur `app.cadence.day`, qui à partir de la version 0.15.0 transmet aussi à notre serveur les requêtes des applications d’IA connectées. L’hébergement d’Expo fonctionne sur Cloudflare. À partir de la version 0.15.0, le service push d’Expo envoie aussi les notifications de l’assistance, si vous les activez (l’adresse push de votre iPhone et la phrase de la notification). [Politique de confidentialité d’Expo](https://expo.dev/privacy)
- **RevenueCat** (à partir de la version 0.15.0) : statut de l’abonnement et paiement sur le web, comme décrit ci-dessus (identifiant de compte, informations d’achat et, sur le web, votre adresse e-mail et un éventuel code de réduction). [Politique de confidentialité de RevenueCat](https://www.revenuecat.com/privacy)
- **Stripe** (à partir de la version 0.15.0) : traite le paiement lorsque vous vous abonnez sur le web, comme décrit ci-dessus (vos données de paiement et les éléments d’adresse de facturation). [Politique de confidentialité de Stripe](https://stripe.com/privacy)
- **Resend** : distribution des e-mails, comme décrit sous « E-mails de notre part » (votre adresse e-mail et les e-mails que nous vous envoyons). [Politique de confidentialité de Resend](https://resend.com/legal/privacy-policy)
- **Apple** : l’App Store et les achats intégrés, Se connecter avec Apple, Apple Push Notification service (pour les notifications de l’assistance, si vous les activez), Calendrier, Santé, Plans et la sauvegarde iCloud, selon votre contrat avec Apple.
- **Google** : Se connecter avec Google, si vous l’utilisez, dans le cadre de votre accord avec Google.

**GitHub, Linear, Spotify et Strava** ne sont pas nos prestataires de services. Si vous en connectez un, votre iPhone lit votre compte auprès de ce service, dans le cadre de votre propre accord avec lui. Nous ne leur envoyons rien de ce que vous notez dans Cadence. Notre fonction serveur pour la connexion à GitHub et à Linear s’exécute chez Supabase.

**Les applications d’IA que vous connectez** ne sont pas non plus nos prestataires de services. L’entreprise qui exploite chacune d’elles reçoit ce que Cadence lui renvoie, selon votre propre contrat avec cette entreprise.

## Transferts internationaux de données {#international-data-transfers}

Nous nous efforçons de faire traiter vos données dans l’Union européenne, qui est notre marché principal. Par exemple, nos analyses de produit sont stockées dans le cloud européen de PostHog à Francfort, en Allemagne. Certains de nos prestataires sont établis dans d’autres pays ou y utilisent des infrastructures. Clerk, Sentry, Expo, RevenueCat, Resend et Stripe, par exemple, sont des entreprises américaines. Nous servons aussi des utilisateurs aux États-Unis et en Asie (Singapour) ; vos données peuvent donc aussi y être traitées.

Lorsque des données personnelles provenant de l’UE sont transférées hors de l’UE, nos prestataires indiquent dans leur propre documentation publique qu’ils protègent le transfert comme suit :

- **Clerk** : clauses contractuelles types de l’UE, et auto-certification au titre du cadre de protection des données UE–États-Unis ([DPA de Clerk](https://clerk.com/legal/dpa)).
- **Supabase** : clauses contractuelles types de l’UE ([DPA de Supabase](https://supabase.com/legal/dpa)).
- **Sentry** : le cadre de protection des données UE–États-Unis, avec les clauses contractuelles types de l’UE comme solution de repli ([DPA de Sentry](https://sentry.io/legal/dpa/)).
- **Expo** : le cadre de protection des données UE–États-Unis, et les clauses contractuelles types ou d’autres mécanismes appropriés lorsque cela est requis ([Politique de confidentialité d’Expo](https://expo.dev/privacy)).
- **RevenueCat** : clauses contractuelles types de l’UE ([DPA de RevenueCat](https://www.revenuecat.com/dpa)).
- **Stripe** : le EU-U.S. Data Privacy Framework ([Politique de confidentialité de Stripe](https://stripe.com/privacy)).
- **Resend** : les clauses contractuelles types de l’UE et la certification au titre du EU-U.S. Data Privacy Framework ([Resend et le RGPD](https://resend.com/security/gdpr), [DPA de Resend](https://resend.com/legal/dpa)).
- **PostHog** : les données sont stockées dans son cloud européen ([Guide RGPD de PostHog](https://posthog.com/docs/privacy/gdpr-compliance)).

Si vous connectez GitHub, Linear, Spotify ou Strava, votre iPhone contacte directement ce service. Il peut traiter la demande hors de l’UE, par exemple aux États-Unis, selon sa propre politique de confidentialité. Il en va de même pour l’entreprise qui exploite une application d’IA que vous connectez, et pour ce qu’elle reçoit de Cadence. Les requêtes des applications d’IA passent par l’hébergement d’Expo, qui fonctionne sur le réseau de Cloudflare et peut les traiter hors de l’UE.

Vous pouvez nous demander plus d’informations sur ces garanties à l’adresse [admin@cadence.day](mailto:admin@cadence.day).

## Sécurité des données {#data-security}

- Tout le trafic entre l’Application et nos serveurs est chiffré en transit avec TLS.
- Notre prestataire de base de données chiffre les données stockées au repos.
- **Les noms d’activités, le texte des notes et les photos des notes sont chiffrés de bout en bout** avec AES-256-GCM : ils sont chiffrés sur votre appareil avant d’être enregistrés ou envoyés, et seuls vos appareils détiennent les clés privées nécessaires pour les lire. Nous ne pouvons pas les lire.
- **Les autres données ne sont pas chiffrées de bout en bout** : cela comprend les heures de vos créneaux, les couleurs des activités, les saisies de suivi, les informations de votre compte et toute autre donnée non indiquée ci-dessus comme chiffrée. Sur nos serveurs, elles sont protégées par des contrôles d’accès et par le chiffrement au repos décrit ci-dessus. L’historique de position et les relevés de santé n’atteignent jamais nos serveurs ; sur votre iPhone, ils sont protégés par la protection des fichiers propre à iOS.
- Vos clés de chiffrement privées sont stockées dans le stockage sécurisé de votre iPhone (le Trousseau). Pour utiliser vos données sur un autre appareil, vous l’associez : le nouvel appareil affiche un code QR, un appareil qui possède déjà vos clés le scanne, et vous confirmez que les deux appareils affichent le même numéro de sécurité. Les clés ne nous sont jamais envoyées sous une forme que nous pouvons lire.

## Vos droits et vos choix {#your-rights-and-choices}

Vous pouvez :

- **Consulter et corriger** vos données dans l’Application à tout moment.
- **Garder vos données sur votre iPhone** en laissant la synchronisation cloud désactivée, ou arrêter la synchronisation à tout moment.
- **Désactiver Calendrier, Localisation ou Santé** dans Réglages > Extensions, et retirer l’autorisation dans Réglages d’iOS ou dans l’app Santé.
- **Déconnecter GitHub, Linear, Spotify ou Strava** dans Réglages > Extensions, et retirer l’accès de Cadence dans votre compte auprès de ce service.
- **Mettre en pause ou déconnecter des applications d’IA**, modifier ce que chacune peut voir et voir ce que chacune a demandé, dans Réglages > Confidentialité > Apps d’IA connectées.
- **Arrêter les e-mails promotionnels** avec le lien de désinscription de tout e-mail de ce type, les interrupteurs des Réglages ou la page des préférences d’e-mail.
- **Supprimer** des saisies et des photos individuelles, votre historique de position ou votre historique Santé dans l’Application.
- **Exporter** vos données :
  - **Réglages > Général > Exporter toutes les données** enregistre vos activités, créneaux, notes, suivis et saisies de suivi depuis votre iPhone, sous une forme lisible (l’Application les déchiffre sur votre iPhone pour le fichier). Si vous avez des photos dans vos notes, le fichier est un ZIP qui contient aussi les photos, déchiffrées sur votre iPhone, ainsi que la liste des photos qui n’ont pas pu être incluses (par exemple une photo pas encore téléchargée sur cet iPhone). Le fichier est créé sur votre iPhone et transmis à la feuille de partage d’iOS ; nous n’en recevons aucune copie.
  - **Réglages > Extensions > Exporter toutes les données des extensions** enregistre votre historique de position et Santé dans un fichier protégé par une phrase secrète que vous choisissez, que vous pouvez importer sur un autre iPhone. Nous ne pouvons pas récupérer la phrase secrète.
- **Supprimer votre compte** (voir ci-dessous).
- **Nous demander** d’accéder à vos données, de les corriger, de les exporter ou de les supprimer, ou de restreindre leur utilisation ou de vous y opposer. Une copie des données de votre compte Cadence comprend vos applications d’IA connectées sous la clé `ai_apps` : chaque connexion et ses réglages, les noms que vous partagez et le journal d’accès. Vous avez aussi le droit d’introduire une réclamation auprès d’une autorité de protection des données.

Pour exercer l’un de ces droits, contactez-nous à : [admin@cadence.day](mailto:admin@cadence.day) ou [dev@cadence.day](mailto:dev@cadence.day).

Adresse du bureau : 2 Danziger Str, Berlin 10435, Allemagne

## Suppression du compte {#account-deletion}

Vous pouvez supprimer votre compte dans l’Application : **Réglages > Compte > Supprimer le compte** (une connexion est nécessaire). Lorsque vous confirmez :

1. Votre compte de connexion, y compris votre photo de profil, est supprimé de nos serveurs et de Clerk **immédiatement**, de sorte que vous ne pouvez plus vous connecter.
2. Vos fichiers dans notre stockage, y compris les **photos que vous avez ajoutées aux notes**, sont **supprimés immédiatement** et ne peuvent pas être récupérés.
3. Le reste des données stockées dans votre compte Cadence est **programmé pour une suppression définitive 7 jours plus tard**.
4. L’Application vous déconnecte.

Les données supprimées après 7 jours comprennent le statut de votre abonnement, les demandes, consultations et rapports d’assistance, vos choix d’e-mails, leur historique et notre trace des e-mails mis en file d’attente ou envoyés, ainsi que vos applications d’IA connectées, les noms que vous partagez avec elles et leur journal d’accès. À partir du moment où vous confirmez, les applications d’IA connectées sont refusées. Nous demandons aussi à RevenueCat de supprimer son enregistrement à votre sujet. **Supprimer votre compte n’annule pas un abonnement Cadence Pro** : si vous vous êtes abonné dans l’Application iPhone, annulez-le dans les réglages de votre compte Apple, faute de quoi Apple continuera à vous facturer. Apple conserve son propre historique de vos achats. Si vous vous êtes abonné sur le web, annulez-le dans Réglages > Abonnement avant de supprimer votre compte. Stripe conserve son propre historique de vos paiements.

La suppression du compte ne peut pas être annulée depuis l’Application. Les données stockées uniquement sur votre iPhone (y compris l’historique de position et Santé) ne sont pas sur nos serveurs ; pour les retirer de votre iPhone, supprimez l’Application. Les copies présentes dans vos propres sauvegardes d’iPhone sont gérées par Apple dans le cadre de votre compte Apple. Sans compte, **Réglages > Supprimer les données sur cet iPhone** supprime vos données de l’Application.

## Conservation des données {#data-retention}

- **Les données sur votre iPhone** y restent jusqu’à ce que vous les supprimiez, que vous supprimiez l’Application ou que vous effaciez l’appareil.
- **Les données de votre compte Cadence** sont conservées tant que votre compte existe, et sont supprimées comme décrit dans la section Suppression du compte. Une photo que vous supprimez dans l’Application est retirée du stockage lorsque la suppression parvient à nos serveurs.
- **Les événements du calendrier** et ce que l’Application lit chez **GitHub, Linear, Spotify et Strava** ne sont pas du tout stockés par l’Application.
- **Vos connexions aux services connectés** restent dans le Trousseau de votre iPhone jusqu’à ce que vous vous déconnectiez du service, de Cadence ou que vous supprimiez votre compte. Si vous supprimez l’Application sans le faire, iOS peut les conserver sur l’iPhone ; l’Application les supprime la première fois qu’elle utilise un service connecté après sa réinstallation.
- **Le statut de votre abonnement** est conservé tant que votre compte existe. Les messages que nous recevons de RevenueCat sont supprimés après 90 jours.
- **Applications d’IA connectées :** chaque connexion et ses réglages sont conservés jusqu’à la suppression de votre compte. Les noms que vous partagez sont supprimés dès qu’aucune application connectée n’est autorisée à voir les noms. Le journal d’accès est supprimé après 90 jours.
- **Vos choix d’e-mails, leur historique et notre trace des e-mails qui vous sont destinés** sont conservés tant que votre compte existe, y compris après votre désinscription, et sont supprimés avec le reste des données de votre compte.
- **Les journaux de Resend** relatifs aux e-mails sont conservés par Resend selon ses propres durées de conservation ; il indique 30 jours pour les données d’e-mail et de journal de ses offres Free, Pro et Scale ([Resend security](https://resend.com/security)).
- **Les adresses push des notifications de l’assistance** sont supprimées lorsque vous les désactivez, vous déconnectez ou supprimez votre compte (à l’exception de ce qui est décrit sous « Notifications »), et en tout cas dès que l’Application ne les a pas confirmées depuis 120 jours.
- **Les rapports d’assistance** sont supprimés après 30 jours. **Les demandes d’assistance et la liste de ce que l’assistance a ouvert** sont supprimées après 12 mois.
- **Les analyses, rapports de plantage et données de performance** sont conservés par PostHog, Sentry et Expo pendant la durée de conservation définie pour notre compte auprès de chaque prestataire, puis supprimés.
- Nous pouvons conserver des informations plus longtemps lorsque la loi l’exige.

## Confidentialité des enfants {#childrens-privacy}

L’Application n’est pas destinée aux enfants de moins de 16 ans. Nous ne collectons ni ne stockons sciemment d’informations personnelles concernant des enfants.

## Juridiction {#jurisdiction}

La présente Politique de confidentialité est régie par le droit allemand. Tout litige relèvera de la compétence exclusive des tribunaux de Berlin, en Allemagne.

## Modifications de la présente politique {#changes-to-this-policy}

Nous mettons à jour cette politique lorsque l’Application change la manière dont elle traite les données. La date « Dernière mise à jour » en haut indique quand elle a changé pour la dernière fois. Lorsqu’un changement est important (par exemple un nouveau type de données ou un nouveau prestataire de services), nous vous en informerons dans l’Application ou par e-mail avant son entrée en vigueur. Les versions antérieures sont disponibles sur demande à l’adresse [admin@cadence.day](mailto:admin@cadence.day).

**Ce qui a changé le 26.12.2026, pour la version 0.15.0 :** cette version ajoute l’abonnement à Cadence Pro sur le web, via le paiement de RevenueCat, avec Stripe comme nouveau prestataire de services qui traite le paiement, et ce que chacun reçoit, y compris l’adresse e-mail et le code de réduction que vous saisissez ; et les applications d’IA connectées : ce qu’elles peuvent et ne peuvent pas lire, les noms que vous pouvez partager et qui sont conservés lisibles, la connexion via Clerk, le fournisseur d’IA, l’hébergement d’Expo (sur Cloudflare) comme nouvel intervenant qui transmet les requêtes, le journal d’accès et ses 90 jours, la pause, la déconnexion, l’export et la suppression ; et les notifications de l’assistance, que vous activez vous-même : l’adresse push que nous stockons alors, le service push d’Expo et l’Apple Push Notification service comme moyen de les envoyer, et le moment où l’adresse est supprimée. La section sur les notifications ne dit plus que l’Application ne demande pas de jeton push. La version 0.14.0 n’a pas été publiée : ce que l’entrée ci-dessous décrit pour elle arrive dans la version 0.15.0, et cette politique dit désormais « à partir de la version 0.15.0 » partout.

**Ce qui a changé le 26.12.2026 :** cette version ajoute les e-mails : un e-mail de bienvenue pour les nouveaux comptes, des e-mails promotionnels que vous ne recevez que si vous vous y inscrivez, la trace que nous conservons de votre choix, et Resend comme nouveau prestataire de services qui distribue ces e-mails.

**Ce qui a changé le 25.12.2026, pour la version 0.14.0 :** cette version ajoute l’abonnement Cadence Pro, avec RevenueCat comme nouveau prestataire de services et ce qu’il reçoit ; l’accès de l’assistance, que vous autorisez pour une durée limitée ; et les rapports d’assistance, que vous envoyez vous-même. Rien de tout cela ne s’applique aux versions antérieures de l’Application.

**Ce qui a également changé le 25.12.2026 :** cette version ajoute GitHub, Spotify et Strava, que vous pourrez connecter à partir de la prochaine version de l’Application, et précise davantage ce qu’il en est de Linear : ce qu’il lit, comment fonctionne la connexion et ce que chaque service apprend. Ce que l’Application lit chez ces services vous est montré, n’est jamais stocké et ne nous est jamais envoyé. Les connecter est facultatif.

**Ce qui a changé le 15.12.2026 :** cette version ajoute les extensions Calendrier, Localisation et Apple Santé telles qu’elles sont livrées dans Cadence 0.12.0 (Localisation lit désormais votre position une seule fois lorsque vous notez une heure, Pendant l’utilisation de l’app uniquement ; Apple Santé lit les types énumérés ; l’historique de position et Santé sont exclus des sauvegardes) ; les photos des notes, leur chiffrement et leur place dans votre export et dans la suppression du compte ; l’utilisation de Cadence sans compte ; la connexion par code envoyé par e-mail et avec Google ; les analyses d’usage via PostHog décrites telles qu’elles fonctionnent ; les rapports de plantage via Sentry ; et un export créé sur votre iPhone qui inclut vos photos.

**Ce qui a changé le 14.11.2026 :** cette version décrit le stockage local et la synchronisation cloud, Localisation et Apple Santé, l’accès à l’appareil photo et aux photos, PostHog, Sentry et Expo, quelles données sont chiffrées de bout en bout, la suppression du compte, les bases juridiques sur lesquelles nous nous appuyons et les transferts internationaux de données ; et supprime RevenueCat, que l’Application n’utilisait pas à ce moment-là.

</div>
