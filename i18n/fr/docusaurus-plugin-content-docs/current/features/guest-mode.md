# Utiliser Cadence sans compte {#using-cadence-without-an-account}

Sur iPhone, vous pouvez commencer à utiliser Cadence sans vous inscrire. Sur le premier écran, touchez **Continuer sans compte**. Tout ce que vous notez reste sur votre iPhone. Vous pourrez créer un compte plus tard, depuis les Réglages, si vous voulez vos données sur d’autres appareils.

Le mode invité n’existe que sur iPhone. L’app web demande toujours un compte.

## Ce que peut faire une personne invitée {#what-a-guest-can-do}

- Noter des heures, ajouter des notes, et les voir dans le **Calendrier**.
- Choisir un ensemble d’activités de départ pendant la configuration, puis ajouter, renommer et retirer les siennes.

Une personne invitée a les onglets **Journée**, **Calendrier** et **Réglages**, plus un onglet **Analyses** qui ne montre qu’un aperçu verrouillé.

## Limites gratuites {#free-limits}

À partir de la version 0.14.0, les [limites du forfait gratuit](../faq/cadence-pro.md) s’appliquent aux personnes invitées : jusqu’à 9 activités actives, le mois en cours et les 6 mois précédents d’historique, et aucune extension. Pour vous abonner à Cadence Pro, créez d’abord un compte.

## Ce qu’une personne invitée n’a pas {#what-a-guest-doesnt-have}

- **Pas de synchronisation.** Rien n’est copié sur un serveur et rien n’arrive sur l’app web ni sur d’autres appareils.
- **Pas d’export.** L’export dans les Réglages est réservé aux comptes.
- **Pas d’extensions.** Localisation et Apple Santé sont désactivées pour les personnes invitées.
- **Pas de modules ni de moments.**
- **Pas de graphiques Analyses et pas d’onglet Profil.**
- **Pas de récupération.** Vos données n’existent que sur cet iPhone. Si vous perdez ou remplacez le téléphone, ou supprimez l’app, elles ne peuvent pas être retrouvées. Cadence ne peut pas les récupérer pour vous, car elle n’en a jamais eu de copie.

## Où sont vos données {#where-your-data-is}

Vos activités, heures, notes, modules et moments se trouvent dans une base de données sur votre iPhone. Les noms d’activités et le texte des notes sont chiffrés avant d’être enregistrés, avec une clé qui reste sur votre iPhone. Comme les autres données d’app, la base de données peut faire partie des sauvegardes propres à votre iPhone (par exemple la sauvegarde iCloud, si vous l’utilisez). Nous n’avons pas confirmé si la clé revient quand vous restaurez une sauvegarde sur un nouvel iPhone ; ne comptez donc pas dessus.

Une personne invitée ne se connecte pas : Cadence ne fait donc aucune demande de connexion ni de compte. L’app fait un seul type de demande : elle télécharge la liste publique des types de modules et de moments, et des préréglages d’activités. Cette demande ne porte ni compte ni aucune de vos données. Elle atteint bien nos serveurs et, comme toute demande, leur expose votre adresse IP.

## Supprimer vos données {#delete-your-data}

**Réglages → Supprimer les données sur cet iPhone** retire vos activités, heures, notes, modules et moments de cet iPhone. Une confirmation vous est demandée, et l’action est irréversible. Votre clé de chiffrement reste sur l’iPhone.

## Créer un compte plus tard {#create-an-account-later}

**Réglages → Créer un compte** ouvre d’abord une courte explication. Si vous continuez, vous vous inscrivez, puis Cadence chiffre de nouveau vos données pour votre nouveau compte et les copie sur ce compte, pour que vous puissiez les ouvrir sur le web et sur d’autres appareils. Rien n’est supprimé sur l’iPhone. Si l’envoi est interrompu, vos données restent sur l’iPhone, et les Réglages proposent **Terminez la configuration de la synchro** pour que vous puissiez réessayer.

Si vous vous connectez à un compte qui contient déjà des données :

- Cadence vous demande d’abord d’**associer cet iPhone** au chiffrement du compte. Rien n’est déplacé tant que vous ne l’avez pas fait.
- Cadence n’écrase jamais ce que le compte contient déjà. Quand une heure de votre iPhone recoupe une heure du compte, les deux versions sont conservées comme un conflit de synchronisation et vous choisissez. Si des saisies se recoupent d’une façon qu’elle ne sait pas démêler, rien n’est déplacé et Cadence vous le dit.

Pour le détail de ce que Cadence collecte et partage, voir [Confidentialité et sécurité](./privacy-security.md) et la [Politique de confidentialité](../legal/privacy.md).
