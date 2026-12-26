# Confidentialité et sécurité {#privacy--security}

[Ouvrir les réglages Chiffrement dans Cadence](https://app.cadence.day/settings/encryption) ([comment fonctionnent ces liens](../intro.md#open-cadence))

Comment Cadence stocke et protège vos données, en termes simples. La [Politique de confidentialité](/fr/docs/legal/privacy) en est la version complète et contraignante.

## Vos données vivent sur votre iPhone {#your-data-lives-on-your-iphone}

Cadence est conçue pour fonctionner d’abord en local. Vos activités, heures, notes et suivis sont enregistrés dans une base de données sur votre iPhone. Les copier sur votre compte Cadence est facultatif : c’est la **synchronisation cloud** (Réglages → Général), et elle est **désactivée par défaut**.

Même avec la synchronisation cloud désactivée, votre compte, votre connexion et vos clés de chiffrement utilisent les serveurs de Cadence. Voir [Synchronisation cloud et appareils](/fr/docs/faq/sync-and-devices).

## Ce qui est chiffré {#what-is-encrypted}

**Chiffré de bout en bout** (chiffré sur votre appareil, lisible uniquement sur vos appareils) :

- les noms d’activités ;
- le texte des notes.

**Non chiffré de bout en bout** :

- les heures que vous notez, et l’activité à laquelle chacune appartient ;
- les couleurs et les icônes des activités ;
- les saisies de modules et de moments (par exemple l’humeur, ou le titre et la note d’un film) ;
- les informations de votre compte (nom, e-mail, photo de profil).

Quand la synchronisation cloud est activée, ces données sont envoyées par une connexion chiffrée (TLS) et stockées par notre prestataire de base de données, qui les chiffre au repos. Seuls les champs chiffrés de bout en bout nous sont illisibles.

### Comment fonctionne le chiffrement {#how-the-encryption-works}

- Chaque appareil a ses propres clés, conservées dans le Trousseau de l’iPhone.
- Le texte est chiffré avec **AES-256-GCM**. La clé de chaque texte est enveloppée pour chacun de vos appareils grâce à l’échange de clés **X25519**, pour que chaque appareil associé puisse le lire.
- Vos appareils ne publient que leurs clés **publiques** auprès de Cadence. Les clés privées ne nous sont jamais envoyées sous une forme que nous pourrions lire.
- Les anciens formats des versions précédentes de l’app sont toujours lus, et mis à niveau quand c’est possible.

Vous pouvez voir vos clés, l’empreinte de cet appareil et le fonctionnement dans **Réglages → Confidentialité → Chiffrement**.

![Réglages, Chiffrement : la section « Cet appareil » avec Associer un nouvel appareil](/img/app/settings-encryption.webp)

### Associer un nouvel appareil {#linking-a-new-device}

Un nouvel appareil ne peut pas lire vos noms et vos notes chiffrés tant que vous ne l’avez pas associé :

1. Sur le nouvel appareil, connectez-vous. Cadence affiche **Associer cet appareil** avec un code QR.
2. Sur un appareil qui a déjà vos données, allez dans **Réglages → Chiffrement → Associer un nouvel appareil** et scannez le code.
3. Vérifiez que le code affiché sur les deux appareils correspond, puis touchez **Confirmer et associer**.

![Associer un nouvel appareil : collez le code ou scannez le code QR affiché sur le nouvel appareil](/img/app/encryption-link-new-device.webp)

Si vous passez l’association (**Continuer sans associer**), les noms et les notes chiffrés de vos autres appareils peuvent s’afficher comme « Déchiffrement impossible » sur le nouvel appareil tant que vous ne l’avez pas associé.

## Extensions {#extensions}

Les extensions sont facultatives et demandent un compte.

**Calendrier, Localisation et Apple Santé** lisent des données sur votre iPhone. Ce qu’elles lisent **reste sur votre iPhone et n’est jamais envoyé**.

- **Calendrier** affiche les événements du calendrier de votre iPhone à côté de vos heures. Cadence ne les enregistre pas et ne les modifie pas.
- **Localisation** enregistre où vous étiez quand vous notez une heure.
- **Apple Santé** : Cadence peut lire la fréquence cardiaque, la fréquence cardiaque au repos, la variabilité de la fréquence cardiaque, les pas, la distance à pied et en courant, la distance à vélo, les étages montés, les minutes d’exercice, les heures debout, l’énergie active, le sommeil, les séances d’entraînement et les minutes de pleine conscience. Vous choisissez lesquelles dans la fenêtre d’autorisation d’iOS. Elle n’écrit jamais dans Apple Santé.

**Linear** connecte votre compte Linear, en lecture seule, et affiche les tickets qui vous sont assignés que vous avez commencés ou terminés pendant une heure. Votre iPhone interroge directement Linear ; la connexion passe par un serveur de Cadence, qui ne la conserve pas.

**Strava, GitHub et Spotify** se connectent de la même façon, en lecture seule ; ce que votre iPhone en reçoit vous est montré et n’est pas conservé. Voir [Extensions](/fr/docs/features/extensions) et la [Politique de confidentialité](/fr/docs/legal/privacy).

## Accès de l’assistance {#support-access}

À partir de la version 0.14.0, notre assistance ne peut voir votre app qu’après que vous l’avez autorisé, pour une durée limitée. La vue est en lecture seule et expurgée : ni noms d’activités, ni notes, ni saisies de modules. Vous pouvez aussi envoyer un rapport que vous voyez d’abord en entier. Voir [Obtenir de l’aide dans l’app](../faq/troubleshooting.md#getting-help-in-the-app).

La [Politique de confidentialité](/fr/docs/legal/privacy) donne les détails. Voir aussi [Localisation et Apple Santé](/fr/docs/features/extensions).

## Analyses et diagnostics {#analytics-and-diagnostics}

- **PostHog** reçoit des événements d’usage anonymes de l’app pour iPhone (par exemple app ouverte, écran consulté) avec des informations sur l’appareil et la version de l’app. Il ne reçoit jamais votre contenu, votre nom ni votre e-mail.
- **Sentry** reçoit un rapport quand l’app plante ou rencontre une erreur, y compris un échec de chiffrement ou de déchiffrement, sans clés, sans données chiffrées et sans votre contenu.
- **RevenueCat** (à partir de la version 0.14.0) reçoit l’identifiant de votre compte et vos informations d’achat pour savoir si Cadence Pro est actif.
- **Expo** reçoit des mesures de performance de l’app, comme le temps de démarrage.

Nous ne vendons pas vos données, n’affichons pas de publicités et ne vous suivons pas à travers d’autres apps.

## Vos réglages {#your-controls}

- **Synchronisation cloud** : activée ou désactivée, à tout moment (Réglages → Général).
- **Calendrier, Localisation et Apple Santé** : désactivez-les (Réglages → Extensions). Vous pouvez aussi y supprimer l’historique de position et de Santé.
- **Linear** : déconnectez-le (Réglages → Extensions → Linear). Faites-le avant de supprimer l’app, qui seule peut ne pas retirer la connexion à Linear.
- **Export** : **Exporter toutes les données** (Réglages → Général) enregistre vos activités, heures, notes et suivis depuis votre iPhone dans un fichier (un ZIP si vos notes ont des photos). **Exporter toutes les données des extensions** (Réglages → Extensions) enregistre votre historique de position et de Santé dans un fichier protégé par une phrase secrète.
- **Supprimer votre compte** : Réglages → Compte → **Supprimer le compte**. Votre connexion est supprimée immédiatement et les données de votre compte Cadence sont supprimées définitivement 7 jours plus tard. Cette action est irréversible. Les données sur votre iPhone sont supprimées quand vous supprimez l’app.

## Signaler un problème de sécurité {#reporting-a-security-issue}

Vous avez trouvé une vulnérabilité ? Merci d’écrire à [admin@cadence.day](mailto:admin@cadence.day) plutôt que de la publier, avec une description et les étapes pour la reproduire.
