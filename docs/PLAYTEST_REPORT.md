Chromium sous Linux. Pause corrigée avec preventDefault. Onze charges de 0 à 100 % sans action des batteurs ont abouti à une perte après 7 à 17 secondes, sauvegarde comprise. Contrôle du format 375 × 740, du renvoi par batteur et des règles par injection de contacts. Aucun essai sur appareil mobile physique.

## 1.1
Avant correction, 29 cycles de contacts injectés produisaient 30 billes. Après correction, 100 cycles sans perte restent plafonnés à deux. Le test vérifie aussi la requalification et la double perte. Les tests de mécanismes injectent les vitesses d’entrée puis simulent les sorties. Un balayage de positions au-dessus des batteurs vérifie séparément que les tirs peuvent atteindre les deux entrées par la physique du jeu.

## V3
Chromium, 1100 × 820 et 375 × 740 simulés. Les onze lancements sans batteur ont duré de 7 à 21 secondes. Le balayage au-dessus des batteurs atteint les deux rampes, le panier et l’orbite. Contacts injectés pour JAM, le spinner et le contrôle de qualification. La banque a été remontée de huit unités pour éviter le contact simultané avec la fraise centrale. Les 100 cycles de contrôle du plafond à deux billes passent. Les pistes sont des courbes guidées en 2D. Les essais ne couvrent pas les longues parties humaines ni le matériel tactile réel.
## V4
Chromium avec SwiftShader sans GPU matériel, 7 à 9 images/s sur 20 trames Eco. Trois angles et trois résolutions testés. Les sept entrées sont atteintes en simulation depuis les batteurs. Succès et échec du bonus supérieur et éjection de la cascade vérifiés par injection. Aucune mesure sur téléphone physique.

## V5
Chromium sous Linux, rendu logiciel, fenêtre 375 × 740, HD, 30°. Sur huit secondes après relâchement du lanceur, 6,5 images/s en V4 et 60,1 en V5. Le 95e centile du temps entre deux appels requestAnimationFrame passe de 183,2 à 17,4 ms. Cette mesure inclut les éventuels temps d'attente entre billes. Elle ne mesure pas directement la latence tactile. Aucun téléphone physique testé. Les sept entrées, la limite de deux billes, les trois angles et le bonus supérieur passent les tests.

## V6 • Visée à 35°
Chromium logiciel, 375 × 740, HD, 35°, huit secondes. 59,95 images/s et 17,7 ms au 95e centile. La comparaison V4 garde son angle initial de 30°. Aucun essai V6 sur téléphone physique.

Test de premier contact après renvoi avec un seul batteur inférieur actif. 943 positions initiales par côté, vitesse verticale 270. Les deux côtés permettent d’atteindre les trois rampes et les deux trous. Le tir du batteur droit vers la rampe gauche reste étroit avec une seule réussite dans ce balayage. Les deux étoiles et les trois fraises sont atteintes directement depuis au moins un côté. Les deux orbites sont atteintes avec rebonds dans le second test. Ces essais de géométrie ne mesurent pas la difficulté en partie réelle.
## V6.1
Contrôle visuel des trois angles sur écran simulé de 375 × 740. En HD à 35°, Chromium logiciel mesure 59,9 images/s sur huit secondes, avec 17,5 ms au 95e centile. Tests de premier contact inchangés.

## V7
Chromium logiciel en HD à 35°, 375 × 740, huit secondes. 58,7 images/s et 19,4 ms au 95e centile. Tests de séries, clés supplémentaires, pertes, expiration et paiement unique. Test intégré avec trois contacts de fraises injectés et positions de bille placées devant la rampe 1, la cascade, la rampe 3 puis le panier. Les entrées, trajets, éjections et transitions sont simulés. Le confort des délais reste à évaluer en partie humaine.
