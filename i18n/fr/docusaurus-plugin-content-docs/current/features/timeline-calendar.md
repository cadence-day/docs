# Calendrier {#calendar}

[Ouvrir Calendrier dans Cadence](https://app.cadence.day/calendar) ([comment fonctionnent ces liens](../intro.md#open-cadence))

import HowItWorksClip from '@site/docs/features/_HowItWorksClip';

L’onglet Calendrier montre tout ce que vous avez noté, des mois d’un coup d’œil jusqu’à un seul jour. Son nom dans la barre d’onglets suit l’échelle que vous regardez : **Mois**, **Semaine** ou **Jour**.

<HowItWorksClip scene="week" label="Comment ça marche : la vue Semaine du Calendrier">
  Chaque rangée est un jour et chaque colonne une heure. Touchez une heure pour voir ses détails, pincez pour passer de Semaine à Mois, et touchez une date pour ouvrir ce jour.
</HowItWorksClip>

![Calendrier avec les mois d’un coup d’œil : chaque jour est une rangée de 24 heures colorées](/img/app/calendar-year.webp)

## Trois échelles : Mois, Semaine, Jour {#three-scales-month-week-day}

- **Mois** : une liste compacte de semaines sous les noms des mois. Chaque jour est une fine rangée de 24 heures, colorées selon l’activité notée à chaque heure. C’est le moyen le plus rapide de voir votre rythme sur plusieurs mois.
- **Semaine** : les mêmes rangées, plus hautes, avec des titres de semaines et des noms de jours. Les heures en haut se lisent 00, 06, 12, 18, ou en libellés sur 12 heures si vous réglez **Réglages → Général → Style de l’heure** sur **12 h**.
- **Jour** : un jour sous forme de liste d’heures, avec une bande des dates de la semaine en haut.

![Calendrier à l’échelle Semaine : une rangée par jour, une colonne par heure](/img/app/calendar-week.webp)

### Changer d’échelle {#switching-scales}

- **Pincer** : écartez deux doigts pour zoomer (Mois → Semaine → Jour) et pincez pour dézoomer. La vue se cale sur l’échelle la plus proche quand vous relâchez.
- **Menu** : utilisez le menu des échelles dans le coin supérieur droit et choisissez **Mois**, **Semaine** ou **Jour**.
- **Touchez une date** (le jour de la semaine et le numéro) dans Semaine pour ouvrir ce jour.

### Dans l’échelle Semaine {#in-the-week-scale}

- **Touchez une heure** pour voir ses détails.
- **Balayez un jour vers la droite** et touchez le crayon pour le modifier dans Journée.
- **Balayez un jour vers la gauche** pour voir vos [modules](/fr/docs/features/trackers) à côté de chaque jour. Balayez dans l’autre sens pour les fermer.

## Se déplacer dans le temps {#moving-through-time}

- Faites défiler vers le haut pour remonter. Votre historique remonte aussi loin que vous avez noté. À partir de la version 0.14.0, le forfait gratuit affiche ce mois-ci et les 6 mois précédents ; [Cadence Pro](../faq/cadence-pro.md) affiche tout, et les comptes déjà existants en sont exemptés.
- Dans Jour, faites glisser depuis le bord gauche ou droit de l’écran pour aller au jour précédent ou suivant.
- Touchez **Aujourd’hui** pour revenir au présent.

**Aujourd’hui est toujours le jour le plus récent.** Cadence enregistre ce qui s’est passé, pas ce qui est prévu : il n’y a donc aucun jour futur vers lequel défiler, et aucune planification.

## Dans l’échelle Jour {#in-the-day-scale}

- **Touchez une heure** pour ouvrir ses [détails](./activity-tracking.md#details-of-an-hour) : l’activité, les saisies de suivi, les notes et les widgets de vos extensions.
- Sur iPhone, à partir de la version 0.14.0, vos cartes de modules sont dans une rangée au-dessus des heures (**Réglages → Suivi → Modules → Écran du jour**).
- **Balayez une heure vers la gauche** pour écrire une note à son sujet.

Voir [Noter votre temps](/fr/docs/features/activity-tracking) et [Notes](/fr/docs/features/note-taking).

## Existe-t-il une vue Mois ? {#is-there-a-month-view}

Oui : **Mois** est l’échelle la plus dézoomée du Calendrier. Pour un mois de chiffres, utilisez l’onglet **Analyses** et choisissez **Mois** comme période. Voir [Analyses](/fr/docs/features/analytics).

## Où l’app s’ouvre-t-elle ? {#where-does-the-app-open}

**Réglages → Général → Ouvrir sur** détermine si Cadence s’ouvre sur le Calendrier ou sur **Journée**.
