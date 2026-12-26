# Synchronisation cloud et appareils {#cloud-sync--devices}

[Ouvrir les réglages Général dans Cadence](https://app.cadence.day/settings/general) ([comment fonctionnent ces liens](../intro.md#open-cadence))

Où vivent vos données, ce que fait la synchronisation cloud, et comment utiliser Cadence sur plusieurs appareils.

## Où sont stockées mes données ? {#where-is-my-data-stored}

Sur votre iPhone. Cadence conserve vos activités, créneaux, notes et suivis dans une base de données sur l’appareil, si bien que l’app fonctionne sans connexion et que rien n’a besoin d’être envoyé.

Copier ces données sur votre compte Cadence est facultatif. C’est ce que fait la **synchronisation cloud**.

## Qu’est-ce que la synchronisation cloud ? {#what-is-cloud-sync}

La **synchronisation cloud** copie vos activités, notes, suivis et créneaux sur votre compte Cadence et les tient à jour. Vous la trouvez dans **Réglages → Général → Synchronisation cloud**.

![Réglages, Général : la section Synchronisation cloud avec l’interrupteur « Synchroniser avec le cloud »](/img/app/settings-general-cloud-sync.webp)

Elle est **désactivée par défaut**.

## Que se passe-t-il quand la synchronisation cloud est désactivée ? {#what-happens-when-cloud-sync-is-off}

C’est le « mode local » :

- Vos activités, notes, suivis et créneaux **restent sur votre iPhone**. Ils ne sont pas envoyés.
- Votre **compte, votre connexion et vos clés de chiffrement utilisent tout de même les serveurs de Cadence**. Il vous faut toujours un compte et une connexion pour vous connecter.
- Certaines analyses calculées sur le serveur nécessitent que la synchronisation cloud soit activée.
- Si vous perdez votre iPhone, nous ne pouvons pas restaurer les données qui n’existent que sur lui. La sauvegarde propre à votre iPhone (par exemple la sauvegarde iCloud) les inclut toujours.

## Que se passe-t-il quand j’active la synchronisation cloud ? {#what-happens-when-i-turn-cloud-sync-on}

1. Cadence vous demande de confirmer.
2. Tout ce que vous avez noté pendant que la synchronisation était désactivée est **envoyé** sur votre compte.
3. L’historique existant de votre compte est **copié sur votre iPhone**.
4. Un écran **Synchronisation de vos données** montre la progression, étape par étape. Vous pouvez toucher **Continuer en arrière-plan** et continuer à utiliser l’app.

Ensuite, les nouvelles modifications sont envoyées en arrière-plan. Rien n’est supprimé, et le texte chiffré (noms d’activités et notes) reste chiffré exactement comme avant.

Si vous êtes hors ligne, la synchronisation attend et reprend d’elle-même quand vous êtes de nouveau en ligne. Si quelque chose échoue, vos données restent en sécurité sur votre iPhone et les Réglages indiquent combien d’éléments attendent encore, avec un bouton **Resynchroniser**.

## Que se passe-t-il quand je désactive de nouveau la synchronisation cloud ? {#what-happens-when-i-turn-cloud-sync-off-again}

La synchronisation s’arrête. **Rien n’est supprimé** : votre iPhone garde tout, et ce qui avait déjà été envoyé reste dans votre compte. Les nouvelles modifications restent sur votre iPhone jusqu’à ce que vous réactiviez la synchronisation.

## Pourquoi la synchronisation cloud s’est-elle activée d’elle-même ? {#why-did-cloud-sync-turn-itself-on}

Parce que vous vous êtes connecté à l’**app web Cadence** avec le même compte. L’app web n’affiche que ce qui se trouve dans votre compte Cadence ; Cadence active donc la synchronisation cloud et vous en informe avec le message « La synchronisation cloud est activée ».

Vous pouvez la désactiver de nouveau dans **Réglages → Général**. L’app web cesse alors d’afficher les nouvelles données de votre iPhone.

## Puis-je utiliser Cadence sur plusieurs appareils ? {#can-i-use-cadence-on-several-devices}

Oui, avec la synchronisation cloud activée et le même compte sur chaque appareil. Deux choses à savoir :

- **Associez d’abord chaque nouvel appareil.** Les noms d’activités et les notes sont chiffrés avec des clés qui vivent sur vos appareils. Un nouvel appareil ne peut les lire qu’après que vous l’avez associé à un appareil qui a déjà les clés, en scannant un code QR. Voir [Chiffrement et sécurité](/fr/docs/faq/encryption).
- **La synchronisation entre plusieurs appareils est encore en cours de finalisation.** Ne comptez pas encore sur elle pour garder plusieurs appareils parfaitement à jour. Si vous modifiez la même heure ou la même note sur deux appareils, une modification peut ne pas apparaître sur l’autre.

L’historique de Localisation et de Santé n’est jamais synchronisé. Il reste sur l’iPhone qui l’a enregistré. Pour le déplacer vers un nouvel iPhone, utilisez **Réglages → Extensions → Exporter les données** et **Importer des données**.

## Cadence fonctionne-t-elle hors ligne ? {#does-cadence-work-offline}

Oui. Tout ce que vous notez est d’abord enregistré sur votre iPhone. Avec la synchronisation cloud activée, les modifications sont envoyées dès que vous êtes de nouveau en ligne.

## Comment supprimer mes données ? {#how-do-i-delete-my-data}

- **Une saisie** : supprimez-la dans l’app.
- **L’historique de position ou de Santé** : **Réglages → Extensions → Supprimer l’historique de position** ou **Supprimer l’historique Santé**.
- **Votre compte** : **Réglages → Compte → Supprimer le compte**. Cela ne résilie pas un abonnement [Cadence Pro](./cadence-pro.md). Votre connexion est supprimée immédiatement, et les données de votre compte Cadence sont supprimées définitivement 7 jours plus tard. Cette action est irréversible.
- **Les données sur votre iPhone** : supprimez l’app. La suppression du compte n’efface pas la copie présente sur l’appareil.

Les détails se trouvent dans la [Politique de confidentialité](/fr/docs/legal/privacy).
