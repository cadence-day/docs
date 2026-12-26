import HowItWorksClip from '@site/docs/features/_HowItWorksClip';

# Extensions {#extensions}

[Ouvrir Extensions dans Cadence](https://app.cadence.day/settings/extensions) ([comment fonctionnent ces liens](../intro.md#open-cadence))

<HowItWorksClip scene="extensions" label="Comment ça marche : ouvrir Extensions dans Réglages, activer Calendrier et voir ses événements sur une heure">
  Activez une extension dans Réglages, puis touchez une heure pour voir ce qu’elle ajoute.
</HowItWorksClip>

Les extensions ajoutent du contexte aux heures que vous notez : votre calendrier, où vous étiez, ce que faisait votre corps, ou ce que vous avez fait dans un autre service. Elles s’exécutent sur votre iPhone, chacune est facultative, et aucune ne fait rien tant que vous ne l’avez pas activée ou connectée. **Les extensions demandent un compte** : sans compte, il n’y en a aucune. À partir de la version 0.14.0, elles font partie de [Cadence Pro](../faq/cadence-pro.md) ; les comptes déjà existants les gardent gratuitement. Avec le forfait gratuit, chaque carte indique **Pro**.

## La galerie {#the-gallery}

Ouvrez **Réglages → Extensions**. Chaque extension a sa propre carte avec son état, et vous pouvez rechercher dans la liste.

| Extension | Ce qu’elle ajoute à une heure |
| --- | --- |
| [Calendrier](#calendar) | Les événements de votre calendrier |
| [Apple Santé](#apple-health) | Vos relevés d’Apple Santé |
| [Localisation](#location) | Où vous étiez, sur une carte |
| [Strava](#strava) | Vos activités |
| [Linear](#linear) | Vos tickets |
| [GitHub](#github) | Vos commits et pull requests |
| [Spotify](#spotify) | La musique que vous avez écoutée |

Une carte peut indiquer :

- **Activée** ou **Désactivée** : une extension qui utilise votre iPhone. Vous l’activez avec un interrupteur.
- **Connecter** : une extension qui a besoin de votre compte dans un autre service.
- **Autorisation requise** : l’accès d’iOS manque.

Le sceau marque une extension **Certifiée par Cadence**. Avant la version 0.14.0, une étiquette **Aperçu** marque une extension qui fait partie de Cadence Pro et qui est encore gratuite ; c’est Linear.

## Une page par extension {#one-page-per-extension}

Touchez une carte pour ouvrir sa page. Elle contient l’interrupteur ou le bouton **Connecter**, **Ce qu’elle lit**, **Confidentialité**, **Ce qu’elle collecte** et, quand l’extension conserve des données que vous pouvez exporter ou supprimer, **Données**. Les extensions qui ont une vue détaillée proposent aussi **Aperçu**, qui ouvre cette vue avec des données d’exemple, pour que vous puissiez regarder avant d’activer quoi que ce soit.

Ce qu’une extension ajoute apparaît quand vous touchez une heure. Utilisez **Modifier les widgets** à cet endroit pour choisir ce qui s’affiche et dans quel ordre ([détails d’une heure](./activity-tracking.md#details-of-an-hour)).

## Calendrier {#calendar}

Activez-la et iOS demande l’accès à vos calendriers. Cadence affiche alors les événements de l’heure que vous ouvrez, et un agenda de ce jour.

- **Lit :** le titre, l’heure et la couleur du calendrier de chaque événement. Elle n’ajoute ni ne modifie d’événements.
- **Conservé :** nulle part. Les événements sont lus en direct depuis votre iPhone et gardés en mémoire uniquement.

## Apple Santé {#apple-health}

Activez-la et iOS demande ce que Cadence peut lire. Une heure montre alors vos relevés, et en toucher un ouvre les 7 derniers jours.

- **Lit :** la fréquence cardiaque, la fréquence cardiaque au repos, la variabilité de la fréquence cardiaque, les pas, la distance parcourue à pied et en courant, la distance à vélo, les étages montés, les minutes d’exercice, les heures debout, l’énergie active, le sommeil, les séances d’entraînement et les minutes de pleine conscience. Elle n’**écrit jamais** dans Apple Santé.
- **Conservé :** sous forme de totaux horaires sur votre iPhone uniquement, hors d’iCloud et des sauvegardes de l’appareil, jusqu’à ce que vous les supprimiez. Cadence copie aussi votre historique existant, jusqu’à votre premier relevé.
- **Choisir ce qui s’affiche :** les interrupteurs **Mesures** masquent un relevé. Ils n’empêchent pas Cadence de le lire ; pour cela, modifiez l’accès dans l’app Santé d’Apple.

## Localisation {#location}

Activez-la et iOS demande l’accès **Pendant l’utilisation de l’app**. Cadence ne demande jamais **Toujours** et n’enregistre rien en arrière-plan. Quand vous notez une heure, elle lit votre position une seule fois et l’enregistre comme le lieu de cette heure. Touchez la carte sur une heure pour voir le trajet de ce jour et une carte en plein écran.

- **Lit :** votre position approximative, au moment où vous notez une heure.
- **Conservé :** sur votre iPhone uniquement, hors d’iCloud et des sauvegardes de l’appareil, jusqu’à ce que vous le supprimiez.
- **Afficher la carte sur un créneau** masque ou affiche la carte sur une heure.

Les heures notées pendant que Localisation était désactivée n’ont pas de lieu.

## Extensions qui se connectent à un service {#extensions-that-connect-to-a-service}

Strava, Linear, GitHub et Spotify ont besoin de votre compte chez eux. Ouvrez l’extension et touchez **Connecter**.

- Votre connexion est conservée dans le Trousseau de votre iPhone, jamais sur les serveurs de Cadence. Pour Linear et GitHub, la connexion passe par un serveur de Cadence, qui ne conserve rien. Strava et Spotify se connectent directement depuis votre iPhone.
- Quand vous ouvrez une heure, votre iPhone interroge directement le service. Ce qui revient vous est montré et **n’est pas conservé**.
- Elles ne font que lire : elles ne peuvent rien modifier dans votre compte là-bas.

### Strava {#strava}

Vous vous connectez avec votre propre app Strava, qui demande un abonnement Strava. La page de l’extension liste les étapes ; votre Client ID et votre Client Secret restent sur votre iPhone et ne vont qu’à Strava.

**Lit :** le nom, le sport, l’heure de début, la durée en mouvement et la distance de vos activités. Une heure montre les activités que vous y avez commencées, et la vue détaillée les sept jours qui la précèdent.

### Linear {#linear}

**Lit :** les tickets qui vous sont assignés que vous avez commencés ou terminés : identifiant, titre, lien et heures de début et de fin.

### GitHub {#github}

Après la connexion, choisissez les dépôts que Cadence peut voir. Une organisation doit parfois d’abord l’approuver.

**Lit :** vos commits (identifiant, titre, heures) et les pull requests que vous avez ouvertes, fusionnées ou relues (numéro, titre, lien, heures), avec leur dépôt et leur organisation. Elle ne demande jamais le code, bien que l’autorisation **Contents** de GitHub permettrait de le lire. **Masquer les noms privés** masque les noms du travail privé.

### Spotify {#spotify}

Vous vous connectez avec le Client ID de votre propre app Spotify, qui demande Spotify Premium. La page de l’extension liste les étapes.

**Lit :** les titres que vous avez écoutés récemment : titre, artiste, lien, durée et heure. Spotify ne partage que vos derniers titres, les heures plus anciennes peuvent donc n’en montrer aucun ou seulement quelques-uns.

## Désactiver, supprimer et déplacer {#turning-off-deleting-and-moving}

- **Désactiver Calendrier, Apple Santé ou Localisation** l’arrête et garde tout historique.
- **Supprimer l’historique de position** et **Supprimer l’historique Santé**, sur les pages de ces extensions, le suppriment. Tant qu’Apple Santé est activée, Cadence relit votre historique de Santé à la prochaine ouverture ; désactivez-la d’abord si vous voulez qu’il disparaisse.
- **Déconnecter** déconnecte un service sur cet iPhone. **Déconnecter et supprimer les données** retire aussi les informations de votre propre app Strava ou Spotify.
- Se déconnecter de Cadence retire ces connexions et ces informations d’app de votre iPhone.
- **Exporter toutes les données des extensions** enregistre votre **historique de position et de Santé** dans un fichier protégé par une phrase secrète que vous choisissez, et **Importer des données d’extensions** le restaure sur un autre iPhone. Les connexions ne sont pas dans le fichier. Cadence ne peut pas récupérer la phrase secrète si vous l’oubliez.

Voir aussi : la [FAQ Localisation et Santé](/fr/docs/faq/location-health) et la [Politique de confidentialité](/fr/docs/legal/privacy).
