---
sidebar_position: 5
---

# Chiffrement et sécurité {#encryption--security}

[Ouvrir les réglages Chiffrement dans Cadence](https://app.cadence.day/settings/encryption) ([comment fonctionnent ces liens](../intro.md#open-cadence))

## Mes données sont-elles chiffrées ? {#is-my-data-encrypted}

En partie, et de façon précise :

- Les **noms d’activités** et le **texte des notes** sont **chiffrés de bout en bout** : chiffrés sur votre appareil, lisibles uniquement sur vos appareils associés. Nous ne pouvons pas les lire.
- **Tout le reste n’est pas chiffré de bout en bout** : les heures que vous notez, l’activité à laquelle chaque heure appartient, les couleurs et les icônes des activités, les saisies de modules et de moments (comme l’humeur, ou le titre et la note d’un film), et les informations de votre compte.

Tout le trafic vers Cadence utilise TLS, et notre prestataire de base de données chiffre les données stockées au repos.

## Quel chiffrement Cadence utilise-t-elle ? {#which-encryption-does-cadence-use}

AES-256-GCM pour le texte, la clé de chaque texte étant enveloppée pour chacun de vos appareils avec X25519. Les anciens formats des versions précédentes sont toujours lus et mis à niveau. Plus de détails dans [Confidentialité et sécurité](/fr/docs/features/privacy-security#how-the-encryption-works).

## Où sont mes clés ? {#where-are-my-keys}

Dans le Trousseau de votre iPhone. Chaque appareil a les siennes. Vos appareils ne publient que leurs clés publiques auprès de Cadence. Vous pouvez les voir dans **Réglages → Confidentialité → Chiffrement**.

## Comment utiliser mes données sur un nouvel appareil ? {#how-do-i-use-my-data-on-a-new-device}

Associez-le :

1. Connectez-vous sur le nouvel appareil. Il affiche **Associer cet appareil** et un code QR.
2. Sur un appareil qui a vos données : **Réglages → Chiffrement → Associer un nouvel appareil**, puis scannez le code.
3. Vérifiez que les deux appareils affichent le même code, puis touchez **Confirmer et associer**.

## Pourquoi vois-je « Déchiffrement impossible » ? {#why-do-i-see-unable-to-decrypt}

L’appareil que vous utilisez n’a pas la clé avec laquelle ce texte a été chiffré, généralement parce qu’il n’a pas encore été associé à votre autre appareil. Associez-le (ci-dessus). Cadence n’écrase jamais le texte chiffré dans cet état : l’associer le rend donc de nouveau lisible.

## Que se passe-t-il si je perds tous mes appareils ? {#what-happens-if-i-lose-all-my-devices}

Vos clés de chiffrement n’existent que sur vos appareils. Si tous les appareils qui les détiennent ont disparu, nous ne pouvons pas récupérer les noms de vos activités ni le texte de vos notes. Tout ce qui n’est pas chiffré de bout en bout est toujours dans votre compte si la synchronisation cloud était activée.

## Les personnes qui travaillent chez Cadence peuvent-elles voir mes données ? {#can-cadence-employees-see-my-data}

Pas les noms de vos activités ni le texte de vos notes. Les données qui ne sont pas chiffrées de bout en bout et que vous avez synchronisées avec votre compte sont protégées par des contrôles d’accès, mais elles sont techniquement lisibles sur nos serveurs. (Ce que l’assistance peut voir dans l’app est décrit plus haut.) Les données que vous n’avez jamais synchronisées ne sont pas du tout sur nos serveurs.

## Les données de Localisation ou de Santé sont-elles chiffrées ? {#is-location-or-health-data-encrypted}

Elles ne quittent jamais votre iPhone, elles ne sont donc envoyées sous aucune forme. Sur l’appareil, elles sont protégées par iOS. Voir [Localisation et Santé](/fr/docs/faq/location-health).

## L’assistance peut-elle regarder mon app ? {#can-support-look-at-my-app}

À partir de la version 0.14.0, seulement si vous l’autorisez, pour une durée limitée. La vue est en lecture seule et ne montre jamais les noms d’activités, les notes ni ce que vous avez saisi dans les modules. Voir [Obtenir de l’aide dans l’app](./troubleshooting.md#getting-help-in-the-app).

## Mes données sont-elles partagées avec des tiers ? {#is-my-data-shared-with-third-parties}

Nous ne vendons ni ne partageons vos données à des fins publicitaires. Nous faisons appel à quelques prestataires pour faire fonctionner Cadence (connexion, base de données, analyses, diagnostics et, à partir de la version 0.14.0, statut de l’abonnement), listés dans la [Politique de confidentialité](/fr/docs/legal/privacy#service-providers).

## Comment signaler un problème de sécurité ? {#how-do-i-report-a-security-issue}

Écrivez à [admin@cadence.day](mailto:admin@cadence.day) avec une description et les étapes pour le reproduire. Merci de ne pas le publier.
