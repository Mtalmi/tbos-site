/* TBOS sector edition: béton (centrales à béton).
   Everything sector-specific lives in this file: SEO, hero video and copy,
   the live status card, the 5 tour chapters, the "Demandez à TBOS" demo and the FAQ.
   To add a sector, copy this file to sectors/<id>.js, change the content,
   register it under window.TBOS_SECTORS.<id>, and load it from index.html.
   All demo data must stay fictitious and labelled "données fictives". */
(window.TBOS_SECTORS = window.TBOS_SECTORS || {}).beton = {
  tenant: 'Centrale démo, Rabat',
  seo: {
    title: 'Logiciel centrale à béton au Maroc, BL, factures, impayés | TBOS',
    description: 'Logiciel de gestion pour centrales à béton au Maroc : chaque BL facturé, chaque impayé relancé sur WhatsApp, silos et encaissements au même endroit.'
  },
  hero: {
    /* Three encodes of the same 10 s loop: phones get the portrait crop, big screens the 1080p file. */
    video: { portrait: '/media/hero-portrait.mp4', std: '/media/hero-720.mp4', wide: '/media/hero-1080.mp4' },
    kick: 'Logiciel pour centrales à béton',
    h1: 'Chaque BL facturé. Chaque impayé relancé.',
    lead: 'Du bon de livraison à l\'encaissement, TBOS suit chaque mètre cube et relance vos clients sur WhatsApp, au nom de votre société.',
    live: 'Une livraison suivie par TBOS',
    steps: [
      ['Bon de livraison', 'BL-DEMO-0974', '8 m³ · B25'],
      ['Facture émise', 'Mentions complètes', '6 360 MAD'],
      ['Relance WhatsApp', 'Envoyée à J+7', 'au nom de la société'],
      ['Encaissement', 'Payé et rapproché', '0 MAD restant']
    ]
  },
  tour: {
    eye: 'Une journée dans votre centrale',
    h2: 'Du malaxeur à la banque, tout au même endroit.',
    sub: 'Cinq moments de la journée, un seul logiciel. Faites défiler.'
  },
  chapters: [
    {r:'Commandes', photo:'/media/ch1-cab', alt:'Cabine de toupie au départ de la centrale, téléphone et bon de livraison sur le tableau de bord', t:'Commandes et BL', h:'Plus aucun BL oublié.', p:'Chaque commande devient un bon de livraison, chaque BL devient une facture. Les BL non facturés restent signalés jusqu\'au bout.', l:['Devis, commandes et BL liés','BL du jour sur téléphone','Alerte sur chaque BL non facturé'],
     pane:`<div class="ph"><b>Bons de livraison</b><span>Aujourd'hui, démo</span></div>
     <div class="kp"><div><small>BL livrés</small><b data-c="14">0</b></div><div><small>m³ livrés</small><b data-c="110">0</b></div><div><small>À facturer</small><b data-c="3">0</b></div></div>
     <div class="tb"><div><span>BL</span><span>Client</span><span>m³</span><span>Statut</span></div>
     <div class="hl"><span class="m">BL-0974</span><span>Alpha BTP</span><span class="m">8</span><span><span class="tag g">Facturé</span></span></div>
     <div><span class="m">BL-0975</span><span>Bêta Construction</span><span class="m">10</span><span><span class="tag g">Facturé</span></span></div>
     <div><span class="m">BL-0976</span><span>Gamma Travaux</span><span class="m">6</span><span><span class="tag y">À facturer</span></span></div>
     <div><span class="m">BL-0977</span><span>Delta Promotion</span><span class="m">12</span><span><span class="tag y">En route</span></span></div></div>`},
    {r:'Silos', photo:'/media/ch2-silos', alt:'Silos de ciment et convoyeur d\'une centrale à béton', t:'Production et silos', h:'Vos silos sous contrôle.', p:'Formules, consommation et niveaux de stock suivis au jour le jour. TBOS vous prévient avant la rupture, pas après.', l:['Formules et consommation par BL','Niveaux de silos et de granulats','Alerte de réapprovisionnement'],
     pane:`<div class="ph"><b>Stocks et silos</b><span>Niveau actuel, démo</span></div>
     <div class="silos">${[['Ciment 1',64],['Ciment 2',18],['Sable 0/4',72],['Gravette 8/15',55]].map(s=>`<div class="silo"><div class="tank"><div class="lvl${s[1]<25?' low':''}" data-h="${s[1]}"></div></div><b>${s[1]} %</b><small>${s[0]}</small></div>`).join('')}</div>
     <p class="alert">Silo ciment 2 sous 20 %. Environ une journée de production restante.</p>`},
    {r:'Factures', photo:'/media/ch3-office', alt:'Bureau de la centrale avec une facture et un verre de thé', t:'Factures complètes', h:'Des factures prêtes pour votre comptable.', p:'ICE, IF, RC et TP contrôlés sur chaque facture avant l\'émission, TVA calculée, avoirs au lieu de suppressions.', l:['Mentions obligatoires contrôlées','Avoirs et historique complet','Export vers votre comptabilité'],
     pane:`<div class="inv"><div class="hd"><div><b>FACTURE FAC-DEMO-0412</b><div style="color:#565B63;margin-top:4px">Alpha BTP, Rabat</div></div><div style="text-align:right;color:#565B63">BL-0974<br>8 m³ B25</div></div>
     <div class="lines"><div><span>Béton B25, 8 m³</span><span>5 300 MAD</span></div><div><span>TVA 20 %</span><span>1 060 MAD</span></div><div class="tot"><span>Total TTC</span><span>6 360 MAD</span></div></div>
     <div class="chk"><span>ICE</span><span>IF</span><span>RC</span><span>TP</span></div></div>`},
    {r:'Relances', photo:'/media/ch4-whatsapp', alt:'Main d\'un chauffeur tenant un téléphone avec une conversation WhatsApp', t:'Relances et WhatsApp', h:'Les impayés relancés tout seuls.', p:'Relances à 7, 21 et 45 jours, au nom de votre société. Les chauffeurs écrivent sur WhatsApp, même en darija, et TBOS rattache leur message au bon BL.', l:['Relances automatiques par étapes','Messages chauffeurs rattachés aux BL','BL et factures envoyés sur WhatsApp'],
     pane:`<div class="phone"><div class="bar2"><span>WhatsApp, TBOS</span><span style="color:#7E848C">démo</span></div><div class="msgs">
     <div class="bub a" style="transition-delay:.1s">Wselt l chantier, kanfrgh daba<small>Chauffeur 3 · 10:42</small></div>
     <div class="bub sys" style="transition-delay:.6s">Rattaché à <span class="nw">BL-0974</span> · statut proposé : Livré</div>
     <div class="bub b" style="transition-delay:1.1s">Bonjour, votre facture <span class="nw">FAC-DEMO-0412</span> de 6 360 MAD est disponible.<small>Votre centrale · 11:05</small></div>
     <div class="bub b" style="transition-delay:1.6s">Rappel : la facture <span class="nw">FAC-DEMO-0412</span> de 6 360 MAD est échue depuis 7 jours. Le règlement peut se faire par virement.<small>J+7 · relance automatique</small></div>
     <div class="bub sys" style="transition-delay:2.1s">Paiement reçu · 6 360 MAD</div></div></div>`},
    {r:'Trésorerie', photo:'/media/ch5-yard', alt:'Vue aérienne d\'une centrale à béton et de ses toupies', t:'Trésorerie et marge', h:'Ce que gagne chaque mètre cube.', p:'Encaissements, dépenses et achats au même endroit. Vous voyez votre marge par formule et par client, pas seulement votre chiffre.', l:['Encaissements et dépenses','Marge par formule et par client','Synthèse du jour sur téléphone'],
     pane:`<div class="ph"><b>Trésorerie</b><span>12 derniers mois, démo</span></div>
     <div class="kp"><div><small>Encaissé ce mois</small><b data-c="1240" data-u=" k">0</b></div><div><small>Marge moyenne</small><b data-c="23" data-u=" %">0</b></div><div><small>Délai de paiement</small><b data-c="38" data-u=" j">0</b></div></div>
     <div class="cash">${[52,58,49,63,70,66,74,61,78,82,76,90].map((v,i)=>`<i class="${i%5===2?'n':''}" data-h="${v}"></i>`).join('')}</div>
     <div class="legend"><span>Encaissé</span><span class="x">Mois en retard</span></div>`}
  ],
  ask: [
    {q:'Quel client me doit le plus ce mois-ci ?',
     a:'<b>Alpha BTP</b> vous doit <b>48 200 MAD</b>, dont 3 factures en retard de plus de 21 jours. Une relance WhatsApp est prête.',
     rows:[['Alpha BTP',48200,1],['Bêta Construction',31500,0],['Gamma Travaux',22800,0],['Delta Promotion',14600,0]],unit:' MAD',src:['FAC-DEMO-0412','FAC-DEMO-0398','FAC-DEMO-0377']},
    {q:'Combien de m³ livrés cette semaine ?',
     a:'<b>612 m³</b> livrés en 6 jours, dont <b>41 %</b> en B25. Samedi a été votre meilleure journée.',
     rows:[['Lundi',88,0],['Mardi',104,0],['Mercredi',96,0],['Jeudi',92,0],['Vendredi',110,0],['Samedi',122,1]],unit:' m³',src:['76 BL','6 jours','2 formules']},
    {q:'Où en sont mes silos ?',
     a:'Le <b>silo ciment 2</b> est à <b>18 %</b>, soit environ une journée de production. Un réapprovisionnement est conseillé.',
     rows:[['Ciment 1',64,0],['Ciment 2',18,1],['Sable 0/4',72,0],['Gravette 8/15',55,0]],unit:' %',src:['Stock du jour','Consommation 7 j']}
  ],
  faq: [
    ['Combien ça coûte ?','Essentiel est à 1 990 MAD HT par mois, Pro à 4 990 MAD, par centrale avec des utilisateurs illimités. Groupe est sur devis. Les 5 premières Centrales Fondatrices paient 799 MAD (Essentiel) ou 1 200 MAD (Pro) : prix bloqué 3 ans, sans engagement, installation guidée offerte. Chaque bon de commande indique le prix exact convenu. En annuel, 2 mois offerts, hors offre fondateurs.'],
    ['Et si ça casse mon exploitation ?','On ne coupe jamais votre méthode actuelle. TBOS tourne en parallèle le temps que vous soyez à l\'aise, et nous l\'installons avec vous sur vos vraies données. Si vous l\'arrêtez, votre exploitation tourne exactement comme avant.'],
    ['Mes gars ne vont pas l\'utiliser.','C\'est pour ça que l\'installation est guidée : nous formons votre équipe sur place, sur vos propres livraisons (offert pour les Centrales Fondatrices). C\'est en français et en arabe, sur téléphone. On commence par le bon de livraison, et on ajoute le reste quand c\'est devenu une habitude.'],
    ['On tourne déjà sur Excel et WhatsApp.','Ça marche jusqu\'au jour où un bon se perd ou où un client conteste un volume. TBOS garde la simplicité, mais tout est relié : une livraison saisie une fois devient la facture, la trésorerie et la preuve.'],
    ['Combien de temps pour démarrer ?','Une journée pour le paramétrage et la formation de votre équipe. La liste « Mise en route » et le mode formation vous accompagnent ensuite.'],
    ['Où sont hébergées nos données ?','Vos données sont hébergées à Paris, en France. Elles restent confidentielles et vous pouvez les exporter à tout moment.'],
    ['Est-ce disponible en arabe ?','Oui. L\'interface existe en français et en arabe, et les chauffeurs peuvent écrire sur WhatsApp en darija.'],
    ['Faut-il changer notre système de dosage ?','Non. TBOS travaille à côté de votre système de dosage, sans le modifier. Avec Pro, la liaison centrale lit vos gâchées : nous la vérifions avec vous pendant la mise en place.'],
    ['Qui est derrière TBOS ?','Une équipe qui a conçu et développé TBOS aux USA, à partir de ce qu\'elle a vécu dans une centrale à béton au Maroc. TBOS est édité par KASOLIVING SARL, à Rabat.']
  ]
};
