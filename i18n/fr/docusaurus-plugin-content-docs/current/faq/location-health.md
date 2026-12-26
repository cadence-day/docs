# Localisation et Santé {#location--health}

## Quand Cadence utilise-t-elle ma position ? {#when-does-cadence-use-my-location}

Seulement si vous activez **Localisation** dans **Réglages → Extensions**. Cadence demande l’accès **Pendant l’utilisation de l’app**, jamais **Toujours**. Quand vous notez une heure, elle lit votre position une seule fois et l’enregistre comme le lieu de cette heure, pour que votre journée puisse apparaître sur une carte. Elle n’enregistre rien en arrière-plan. Vous pouvez modifier l’autorisation à tout moment dans les Réglages d’iOS, ou toucher **Ouvrir Réglages** sur la page Localisation dans Réglages → Extensions quand l’accès est refusé.

## Cadence envoie-t-elle ma position ? {#does-cadence-upload-my-location}

Non. L’historique de position est stocké **uniquement sur votre iPhone** et n’est jamais envoyé à Cadence, même avec la synchronisation cloud activée. Il est aussi exclu d’iCloud et des sauvegardes de l’appareil. La carte elle-même est dessinée avec Plans d’Apple.

## Quelle est la précision ? {#how-precise-is-it}

Approximative : environ 100 mètres, loin de la précision d’un GPS de navigation. Si vous désactivez **Position précise** pour Cadence dans les Réglages d’iOS, Cadence utilise la position approximative que lui fournit iOS.

## Quelles données de Santé lisez-vous ? {#what-health-data-do-you-read}

Seulement si vous activez **Apple Santé** dans **Réglages → Extensions**. Cadence lit la fréquence cardiaque, la fréquence cardiaque au repos, la variabilité de la fréquence cardiaque, les pas, la distance parcourue à pied et en courant, la distance à vélo, les étages montés, les minutes d’exercice, les heures debout, l’énergie active, le sommeil, les séances d’entraînement et les minutes de pleine conscience, et les conserve sous forme de totaux horaires. Vous choisissez lesquelles dans la fenêtre d’autorisation d’iOS. Les interrupteurs **Mesures** ne font que masquer des relevés ; ils ne changent pas ce qui est lu. Cadence copie votre historique jusqu’à votre premier relevé, et n’écrit jamais rien dans Apple Santé.

iOS affiche une description d’« écriture » pour Cadence parce que l’app détient l’autorisation Santé, mais Cadence n’écrit aucune donnée dans Santé.

## Mes données de Santé sont-elles envoyées ou partagées ? {#is-my-health-data-uploaded-or-shared}

Non. Elles sont stockées uniquement sur votre iPhone, exclues d’iCloud et des sauvegardes de l’appareil, jamais envoyées à Cadence, hors de la synchronisation cloud, jamais partagées avec des tiers, jamais vendues, et jamais utilisées pour la publicité.

## Comment supprimer mon historique de position ou de Santé ? {#how-do-i-delete-my-location-or-health-history}

Ouvrez **Réglages → Extensions**, puis **Localisation → Supprimer l’historique de position** ou **Apple Santé → Supprimer l’historique Santé**. Désactiver une extension ne fait que l’arrêter ; elle garde ce qui est déjà stocké. Tant qu’Apple Santé est activée, Cadence relit votre historique de Santé après que vous l’avez supprimé : désactivez-la donc d’abord.

## Comment le déplacer vers un nouvel iPhone ? {#how-do-i-move-it-to-a-new-iphone}

**Réglages → Extensions → Exporter toutes les données des extensions** enregistre votre historique de position et de Santé dans un fichier protégé par une phrase secrète que vous choisissez. Sur le nouvel iPhone, utilisez **Importer des données d’extensions**. Cadence ne peut pas récupérer la phrase secrète si vous l’oubliez.

## Pourquoi une heure manque-t-elle sur la carte ? {#why-is-an-hour-missing-on-the-map}

Cadence n’enregistre un lieu que pour les heures que vous notez avec Localisation activée et autorisée. Les heures notées avant que vous l’activiez, ou pendant que l’accès à la position était désactivé ou qu’aucune position n’était disponible, n’ont pas de lieu.

## Cadence stocke-t-elle les événements de mon calendrier ? {#does-cadence-store-my-calendar-events}

Non. Si vous activez **Calendrier** dans **Réglages → Extensions**, Cadence lit les événements du calendrier de votre iPhone (titre, heure et couleur du calendrier) chaque fois qu’elle les affiche à côté d’une heure, et ne les garde qu’en mémoire. Elle ne les enregistre, ne les synchronise ni ne les envoie jamais, et ne modifie jamais vos calendriers.
