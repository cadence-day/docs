# Dépannage {#troubleshooting}

## Mes données ne sont pas sur mon autre appareil {#my-data-isnt-on-my-other-device}

Vérifiez trois choses :

1. La **synchronisation cloud** est activée sur les deux appareils (Réglages → Général). Désactivée, les données restent sur l’iPhone où elles ont été enregistrées.
2. Les deux appareils sont connectés au **même compte**.
3. Le nouvel appareil est **associé**, afin de pouvoir lire les noms d’activités et les notes (Réglages → Chiffrement → Associer un nouvel appareil).

La synchronisation entre plusieurs appareils est encore en cours de finalisation ; une modification faite sur deux appareils en même temps peut donc ne pas apparaître sur les deux. Voir [Synchronisation cloud et appareils](/fr/docs/faq/sync-and-devices).

## La synchronisation n’a pas pu se terminer {#sync-could-not-finish}

Réglages → Général indique combien d’éléments attendent encore. Vérifiez votre connexion et touchez **Resynchroniser**. Vos données sont en sécurité sur votre iPhone en attendant.

## Je vois « Déchiffrement impossible » {#i-see-unable-to-decrypt}

Cet appareil n’a pas la clé avec laquelle le texte a été chiffré. Associez-le à un appareil qui a vos données. Voir [Chiffrement et sécurité](/fr/docs/faq/encryption#why-do-i-see-unable-to-decrypt).

## Je n’arrive pas à me connecter {#i-cant-sign-in}

- Utilisez la même méthode que celle de votre inscription (Apple, Google ou e-mail).
- Pour l’e-mail, demandez un code et saisissez le code que nous vous envoyons par e-mail.
- Vérifiez votre connexion : se connecter en demande toujours une.

## La carte ou les relevés de Santé sont vides {#the-map-or-health-readings-are-empty}

- Vérifiez que **Localisation** ou **Santé** est activée dans Réglages → Extensions.
- La position n’est enregistrée que pour les heures que vous notez pendant qu’elle est activée et autorisée.
- Pour Santé, vérifiez **Santé → Partage → Apps → Cadence**.

Voir [Localisation et Santé](/fr/docs/faq/location-health).

## Les heures semblent fausses {#times-look-wrong}

Vérifiez **Réglages → Général → Style de l’heure** et **Début de la semaine**.

## Je n’arrive pas à supprimer mon compte {#i-cant-delete-my-account}

Supprimez-le dans **Réglages → Compte → Supprimer le compte**, avec une connexion. Si cela échoue, écrivez à [admin@cadence.day](mailto:admin@cadence.day).

## L’export ne contient pas tout {#export-doesnt-contain-everything}

**Exporter toutes les données** (Réglages → Général) exporte ce qui se trouve sur cet iPhone. Avec la synchronisation cloud activée, l’historique encore en cours de téléchargement peut manquer ; le fichier indique quelles tables sont incomplètes. L’historique de Localisation et de Santé s’exporte séparément depuis **Réglages → Extensions → Exporter toutes les données des extensions**.

## Obtenir de l’aide dans l’app {#getting-help-in-the-app}

À partir de la version 0.14.0, les personnes connectées ont **Réglages → Aide**, avec deux options. Les deux dépendent de vous.

**Envoyer un rapport.** Touchez **Préparer un rapport**. Vous voyez le rapport en entier avant de toucher **Envoyer à l’assistance** : les informations sur l’app et le système, l’état de la synchronisation cloud, si chaque nom d’activité était visible (jamais le nom lui-même) et les messages d’erreur récents. Lisez les messages d’erreur avant d’envoyer. Vous recevez un code de rapport à communiquer à l’assistance. Le rapport est supprimé après 30 jours.

**Accès de l’assistance.** Si vous demandez de l’aide, l’assistance peut demander à voir votre app. La demande apparaît dans l’app, et rien n’est montré tant que vous ne touchez pas **Autoriser pendant 1 heure**. Vous pouvez la prolonger à 4 ou 24 heures, ou toucher **Arrêter maintenant**, sous **Réglages → Aide → Accès de l’assistance**. La vue est en lecture seule et expurgée : l’assistance voit les couleurs et les icônes de vos activités, les heures que vous avez notées au cours des 14 derniers jours et des détails techniques comme l’état de la synchronisation. Elle ne peut pas voir les noms d’activités, les notes ni ce que vous avez saisi dans les modules, et elle ne peut rien modifier. La [Politique de confidentialité](/fr/docs/legal/privacy) en donne la liste complète.

## Certains jours plus anciens ou certaines fonctionnalités sont verrouillés {#some-older-days-or-features-are-locked}

Voir [Cadence Pro](./cadence-pro.md) pour les limites du forfait gratuit (à partir de la version 0.14.0). Si vous vous êtes abonné et que vous les voyez encore, touchez **Réglages → Abonnement → Restaurer les achats**.

## Comment signaler un bug ? {#how-do-i-report-a-bug}

Écrivez à [admin@cadence.day](mailto:admin@cadence.day) en indiquant ce qui s’est passé, ce que vous attendiez, votre modèle d’iPhone et la version de l’app (Réglages → À propos et mentions légales), ou publiez un message sur le [Discord de Cadence](https://discord.gg/cW9gCRA6Kn).
