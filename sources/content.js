/* Contenu de la documentation aiki360. Chaque page : id, groupe, titre, icône, résumé, rôles, corps (HTML). */
const R={rh:'RH',man:'Manager',sal:'Salarié',it:'IT'};
const loz=(t,k)=>`<span class="loz loz-${k||'default'}">${t}</span>`;
const roles=(...k)=>`<div class="roles"><span class="roles-l">Pour</span>${k.map(x=>loz(R[x],x==='rh'?'brand':x==='man'?'discovery':x==='it'?'warning':'success')).join('')}</div>`;
const msg=(k,t,b)=>`<section class="smsg smsg-${k}" role="note"><span class="smsg-i">${I({info:'info',success:'check-circle',warning:'warning',danger:'error',discovery:'lightbulb'}[k])}</span><div><h4>${t}</h4>${b}</div></section>`;
const steps=a=>`<ol class="steps">${a.map(([t,d])=>`<li><div class="st-t">${t}</div>${d?`<div class="st-d">${d}</div>`:''}</li>`).join('')}</ol>`;
const path=(...a)=>`<span class="path">${a.map(x=>`<span>${x}</span>`).join(I('chevron-right'))}</span>`;
const kbd=k=>k.split('+').map(x=>`<kbd>${x}</kbd>`).join('<span class="kp">+</span>');
const tbl=(h,rows)=>`<div class="tblw"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const cards=a=>`<div class="cards">${a.map(([ic,t,d,href])=>`<a class="card" href="#${href}"><span class="card-i">${I(ic)}</span><span class="card-t">${t}</span><span class="card-d">${d}</span><span class="card-a">${I('arrow-right')}</span></a>`).join('')}</div>`;
const faq=a=>`<div class="faq">${a.map(([q,r])=>`<details><summary><span>${q}</span>${I('chevron-down')}</summary><div class="faq-b"><div>${r}</div></div></details>`).join('')}</div>`;

const PAGES=[
/* ---------------- Bien démarrer ---------------- */
{id:'accueil',g:'Bien démarrer',t:'Présentation',ic:'home',home:true,
 lead:'aiki360 réunit la gestion du personnel, des temps, de la paie et des talents dans une seule application, pensée pour les entreprises africaines et utilisable sur téléphone, même en 3G.',
 body:()=>`
<h2 id="pour-qui">Pour qui</h2>
<p>aiki360 sert à toute l'entreprise. Chaque personne se connecte avec son propre compte et ne voit que ce que son rôle autorise.</p>
${tbl(['Rôle','Ce que la personne fait dans aiki360'],[
 [loz('RH','brand'),'Gère les salariés, la paie, les congés, le recrutement, les paramètres et les accès.'],
 [loz('Manager','discovery'),'Suit son équipe : présences, congés à valider, évaluations, formations.'],
 [loz('Salarié','success'),'Pointe son arrivée, demande un congé, envoie une note de frais, consulte ses bulletins.']])}
<h2 id="modules">Les modules</h2>
${cards([['people','Personnel','Fiches salariés, échéances, organigramme, arrivées et départs.','salaries'],['schedule','Temps','Pointage, présences, congés et absences.','presences'],['billing','Paie','Bulletins, ordres de paiement, déclarations, journal comptable.','paie'],['suitcase','Talents','Recrutement, évaluations et formations.','recrutement'],['office-building','Entreprise','Annonces, documents RH, paramètres.','parametres'],['lock','Sécurité','Code de vérification, verrouillage, traçabilité.','securite']])}
<h2 id="points-forts">Ce qui change au quotidien</h2>
<ul class="list">
<li>Les montants sont en FCFA et les salaires peuvent être versés par banque, Mobile Money ou en espèces.</li>
<li>L'application s'installe sur le téléphone et continue de fonctionner sans réseau.</li>
<li>Chaque changement important est noté dans un journal que personne ne peut effacer.</li>
<li>Chaque liste s'exporte en Excel.</li>
</ul>
${msg('discovery','Nouveau sur aiki360 ?','<p>Commencez par <a href="#premiers-pas">Premiers pas</a> : la création de l\'espace et la première paie y sont décrites étape par étape.</p>')}`},

{id:'premiers-pas',g:'Bien démarrer',t:'Premiers pas',ic:'roadmap',
 lead:'De la création de l\'espace de votre entreprise jusqu\'à la première paie.',
 body:()=>`${roles('rh')}
<h2 id="creer">Créer l'espace de l'entreprise</h2>
${steps([
 ['Ouvrir aiki360','Sur <b>aiki360.com</b>, choisissez « Créer l\'espace de mon entreprise ». L\'essai gratuit dure 14 jours, sans engagement.'],
 ['Renseigner l\'entreprise et votre compte','Nom de l\'entreprise, votre prénom, votre nom, votre adresse e-mail et un mot de passe. L\'écran indique le niveau du mot de passe : Faible, Moyen ou Fort.'],
 ['Confirmer l\'adresse e-mail','Ouvrez le lien reçu par e-mail. Votre espace s\'ouvre ensuite directement.']])}
<h2 id="configurer">Configurer l'essentiel</h2>
${steps([
 ['Entreprise',`${path('Paramètres','Entreprise')} : raison sociale, adresse, logo. Le logo apparaît sur les bulletins et les documents.`],
 ['Paie et cotisations',`${path('Paramètres','Paie et cotisations')} : taux de cotisation, barème de l\'impôt, date limite des déclarations.`],
 ['Organisation',`${path('Paramètres','Organisation')} : départements et postes.`],
 ['Pointage',`${path('Paramètres','Pointage')} : heure d\'arrivée attendue et lieu de travail.`]])}
${msg('warning','Faites valider les taux de paie','<p>Les taux de cotisation et le barème de l\'impôt doivent être vérifiés par votre expert-comptable avant la première paie réelle.</p>')}
<h2 id="salaries">Ajouter les salariés</h2>
<p>Ajoutez les salariés un par un depuis ${path('Personnel','Salariés')}, ou importez un fichier Excel ou CSV en une fois. Voir <a href="#salaries">Salariés</a>.</p>
<h2 id="inviter">Inviter les collègues</h2>
<p>Dans ${path('Paramètres','Utilisateurs et rôles')}, invitez chaque personne par e-mail avec son rôle. Elle reçoit un lien pour choisir son mot de passe.</p>
<h2 id="premiere-paie">Lancer la première paie</h2>
<p>Suivez <a href="#paie">Préparer la paie</a>. Comptez une dizaine de minutes pour une petite équipe une fois les fiches complètes.</p>`},

{id:'roles',g:'Bien démarrer',t:'Rôles et accès',ic:'people-group',
 lead:'Chaque compte a un rôle. Le rôle décide des pages visibles et des actions possibles, et le serveur vérifie chaque action.',
 body:()=>`
<h2 id="tableau">Qui voit quoi</h2>
${tbl(['Page',loz('RH','brand'),loz('Manager','discovery'),loz('Salarié','success'),loz('IT','warning')],[
 ['Accueil','Toute l\'entreprise','Son équipe','Mon espace','Console IT'],
 ['Salariés','Tous','Son équipe','Non','Nom, poste et statut seulement'],
 ['Organigramme','Oui','Oui','Oui','Non'],
 ['Présences et congés','Tous','Son équipe','Les siens','Non'],
 ['Paie, déclarations, frais','Oui','Non','Ses bulletins et ses frais','Non'],
 ['Recrutement','Oui','Non','Non','Non'],
 ['Évaluations et formations','Toutes','Son équipe','Les siennes','Non'],
 ['Annonces','Publie','Lit','Lit','Non'],
 ['Paramètres','Oui','Non','Non','Non'],
 ['Comptes et sécurité','Demande (ou gère, sans IT)','Demande pour son équipe','Non','Gère']])}
<h2 id="changer">Changer le rôle d'une personne</h2>
<p>${path('Paramètres','Utilisateurs et rôles')}. Sans compte IT, le RH crée, désactive et change les accès lui-même. Avec un compte IT, le RH envoie une demande et l'IT l'exécute (voir ${'<a href="#role-it">Rôle IT et demandes d\'accès</a>'}). La fiche salarié reste toujours conservée.</p>
${msg('info','Contrôlé par le serveur','<p>Un manager ou un salarié reçoit seulement sa part des données. Même en modifiant l\'application dans son navigateur, il ne peut pas lire ni changer ce que son rôle n\'autorise pas.</p>')}`},

{id:'hors-connexion',g:'Bien démarrer',t:'Installer l\'app et travailler hors connexion',ic:'mobile',
 lead:'aiki360 s\'installe comme une application sur le téléphone et continue de fonctionner quand le réseau coupe.',
 body:()=>`
<h2 id="installer">Installer sur le téléphone</h2>
${steps([
 ['Android (Chrome)','Ouvrez aiki360.com, menu du navigateur, puis « Installer l\'application » ou « Ajouter à l\'écran d\'accueil ».'],
 ['iPhone (Safari)','Ouvrez aiki360.com, bouton Partager, puis « Sur l\'écran d\'accueil ».'],
 ['Ordinateur','Dans Chrome ou Edge, l\'icône d\'installation apparaît dans la barre d\'adresse.']])}
<h2 id="sans-reseau">Sans réseau</h2>
<ul class="list">
<li>L'application s'ouvre avec les dernières données enregistrées sur l'appareil.</li>
<li>Les modifications sont gardées sur le téléphone, même s'il est éteint, puis envoyées au retour du réseau.</li>
<li>Un bandeau indique « Hors connexion » et la date des données affichées.</li>
</ul>
${msg('info','Pointage hors connexion','<p>Un pointage fait sans réseau garde l\'heure du téléphone s\'il arrive au serveur entre 3 minutes et 12 heures plus tard, le même jour. Il est alors marqué « hors connexion » dans le journal. Sinon, l\'heure du serveur est retenue.</p>')}`},

/* ---------------- Pilotage ---------------- */
{id:'tableau-de-bord',g:'Pilotage',t:'Accueil et rapports RH',ic:'dashboard',
 lead:'L\'accueil résume la journée. Les rapports donnent la photographie de l\'effectif et le turnover.',
 body:()=>`${roles('rh','man')}
<h2 id="accueil">Accueil</h2>
<p>Présents et absents du jour, demandes à traiter, masse salariale du mois, recrutements en cours et effectif par département. La liste « À traiter » regroupe ce qui attend une décision : congés, notes de frais, échéances proches.</p>
<h2 id="rapports">Rapports RH</h2>
<p>${path('Pilotage','Rapports RH')} : effectif, répartition femmes et hommes, âge moyen, ancienneté moyenne, entrées et sorties.</p>
<h2 id="turnover">Turnover du personnel</h2>
<p>Dans les rapports RH, la carte Turnover se calcule toute seule à partir des dates d'entrée et de sortie des fiches. Choisissez la période : 12 derniers mois, année en cours, année précédente, trimestre en cours ou mois précédent.</p>
${tbl(['Indicateur','Calcul'],[
 ['Effectif moyen','(effectif au début + effectif à la fin) / 2'],
 ['Taux de turnover','((entrées + sorties) / 2) / effectif moyen × 100'],
 ['Taux de départ','sorties / effectif moyen × 100'],
 ['Départs volontaires','démissions / effectif moyen × 100'],
 ['Taux de stabilité','salariés présents du premier au dernier jour / effectif au début × 100']])}
<p>La carte montre aussi le turnover mois par mois sur un an, les sorties par motif et le détail par département. Le bouton « Excel » télécharge la synthèse, les mois, les départements et la liste des entrées et sorties.</p>
${msg('info','Des sorties bien datées','<p>Le calcul repose sur la date et le motif de sortie saisis sur la fiche. Une fiche sortie sans date n\'est pas comptée.</p>')}
<h2 id="theme">Mode clair et mode sombre</h2>
<p>L'interrupteur à côté de votre photo de profil passe du mode clair au mode sombre. Le choix est gardé sur l'appareil.</p>`},

/* ---------------- Personnel ---------------- */
{id:'salaries',g:'Personnel',t:'Salariés',ic:'people',
 lead:'La fiche salarié contient l\'identité, le contrat, la rémunération, le mode de versement et les documents.',
 body:()=>`${roles('rh','man')}
<h2 id="ajouter">Ajouter un salarié</h2>
${steps([
 ['Ouvrir le formulaire',`${path('Personnel','Salariés')}, bouton « Ajouter ».`],
 ['Remplir les sections','Identité, poste et département, contrat et date d\'entrée, salaire de base, primes fixes, transport, mode de versement (banque, Mobile Money ou espèces).'],
 ['Suivi et échéances','Date de la prochaine visite médicale, fin de validité de la pièce d\'identité et du permis : elles alimentent la page Échéances.'],
 ['Enregistrer','La fiche apparaît dans la liste et dans la paie du mois.']])}
<h2 id="importer">Importer depuis Excel</h2>
<p>Pour reprendre un fichier existant, utilisez l'import : un fichier Excel (.xlsx) ou CSV à la fois. L'application vous montre la correspondance des colonnes avant d'importer.</p>
<h2 id="exporter">Exporter la liste</h2>
<p>Bouton « Excel » pour un fichier .xlsx, ou « Copier la liste » pour coller dans un autre outil.</p>
${msg('info','Chaque modification est tracée','<p>Un changement de salaire, de prime ou de compte de versement est noté avec l\'ancienne et la nouvelle valeur. Voir <a href="#piste-audit">Piste d\'audit de la paie</a>.</p>')}
<h2 id="sortie">Sortie d'un salarié</h2>
<p>Depuis la fiche : date de sortie et motif (démission, fin de CDD, fin de stage, licenciement, retraite, rupture d'un commun accord, décès). La fiche est conservée et la personne n'apparaît plus dans la paie des mois suivants.</p>`},

{id:'echeances',g:'Personnel',t:'Échéances du personnel',ic:'stopwatch',
 lead:'Une seule page pour ne plus laisser passer une fin de contrat, une visite médicale ou une pièce expirée.',
 body:()=>`${roles('rh','man')}
<h2 id="suivi">Ce qui est suivi</h2>
${tbl(['Échéance','D\'où vient la date'],[
 ['Fin de CDD','Date de fin du contrat sur la fiche'],
 ['Fin de période d\'essai','Date d\'entrée et durée de l\'essai'],
 ['Visite médicale','Dernière visite et fréquence réglée (6, 12 ou 24 mois)'],
 ['Pièce d\'identité et permis','Date de fin de validité sur la fiche'],
 ['Palier d\'ancienneté','Date d\'entrée']])}
<h2 id="utiliser">Utiliser la page</h2>
<p>${path('Personnel','Échéances')}. Les filtres « En retard », « 30 jours », « 90 jours » et « Tout » trient les lignes. Chaque ligne propose l'action utile : noter une visite faite, confirmer la fin d'essai, mettre à jour une pièce. Plusieurs visites peuvent être notées en une fois.</p>
<p>Les échéances les plus proches apparaissent aussi dans « À traiter » sur l'accueil. La liste s'exporte en Excel.</p>`},

{id:'organigramme',g:'Personnel',t:'Organigramme, arrivées et départs',ic:'office-building',
 lead:'L\'organigramme se construit seul à partir du responsable indiqué sur chaque fiche.',
 body:()=>`
<h2 id="organigramme">Organigramme</h2>
<p>${path('Personnel','Organigramme')}. Un clic sur une personne ouvre sa fiche (pour les RH). Tout le monde peut consulter l'organigramme.</p>
<h2 id="arrivees">Arrivées et départs</h2>
<p>${path('Personnel','Arrivées et départs')} : une liste de tâches pour chaque nouvelle personne (matériel, accès, contrat signé, présentation à l'équipe) et pour chaque départ (restitution du matériel, solde de tout compte, certificat de travail). Cochez au fur et à mesure.</p>`},

/* ---------------- Temps ---------------- */
{id:'presences',g:'Temps',t:'Présences et pointage',ic:'schedule',
 lead:'Les salariés pointent depuis leur téléphone. Les RH et les managers suivent la journée et le mois.',
 body:()=>`${roles('rh','man','sal')}
<h2 id="pointer">Pointer son arrivée et son départ</h2>
${steps([
 ['Ouvrir Mon espace','Le bloc « Pointage du jour » affiche l\'heure et l\'heure d\'arrivée attendue.'],
 ['Appuyer sur « Pointer mon arrivée »','La position est vérifiée par rapport au lieu de travail réglé dans les paramètres.'],
 ['En fin de journée','« Pointer mon départ ». La journée passe à « Journée terminée ».']])}
<h2 id="journee">Vue Journée</h2>
<p>${path('Temps','Présences','Journée')} : présents, retards, absents et congés du jour. Les RH et les managers peuvent corriger un pointage ; la correction est tracée.</p>
<h2 id="mois">Récapitulatif du mois</h2>
<p>Jours ouvrés, présences, retards, absences et congés par salarié. Bouton « Excel » pour télécharger le récapitulatif.</p>`},

{id:'conges',g:'Temps',t:'Congés et absences',ic:'calendar',
 lead:'Demande depuis le téléphone, validation par le responsable, soldes calculés automatiquement.',
 body:()=>`${roles('rh','man','sal')}
<h2 id="demander">Demander un congé</h2>
<p>Dans Mon espace, « Demander un congé » : type, dates de début et de fin, motif si besoin. Le nombre de jours ouvrés est calculé et la demande part au responsable.</p>
<h2 id="valider">Valider</h2>
<p>${path('Temps','Congés et absences','Demandes')}. Le manager valide pour son équipe, les RH pour tout le monde. Le salarié voit le statut : En attente, Approuvé ou Refusé.</p>
<h2 id="soldes">Soldes et calendrier</h2>
<p>L'onglet Soldes montre les jours acquis, pris et restants. Le calendrier affiche les absences de l'équipe pour éviter les chevauchements.</p>`},

/* ---------------- Paie ---------------- */
{id:'paie',g:'Paie',t:'Préparer la paie',ic:'billing',
 lead:'Chaque mois : vérifier les variables, contrôler le calcul, valider, puis verser.',
 body:()=>`${roles('rh')}
<h2 id="etapes">Les étapes du mois</h2>
${steps([
 ['Choisir le mois',`${path('Paie','Paie')}, sélecteur de période.`],
 ['Saisir les variables','Primes du mois, heures supplémentaires, absences non payées, avances et frais à rembourser.'],
 ['Contrôler','Pour chaque salarié : brut, cotisation salariale, impôt sur le salaire, avances, frais, net à payer, cotisation patronale, taxe d\'apprentissage et coût total.'],
 ['Valider la paie','Les bulletins sont figés et deviennent visibles par les salariés dans leur espace. Les frais approuvés sont remboursés et les avances retenues.'],
 ['Confirmer le versement','Après avoir versé les salaires, « Confirmer le versement » marque la paie du mois comme payée.']])}
${msg('warning','Taux et barèmes','<p>Le calcul utilise les taux de '+path('Paramètres','Paie et cotisations')+'. Faites-les valider par votre expert-comptable avant la première paie réelle et à chaque changement de loi.</p>')}
<h2 id="exporter">Exporter</h2>
<p>Bouton « Excel » pour le tableau de paie du mois, ou « Copier » pour le coller ailleurs.</p>`},

{id:'bulletins',g:'Paie',t:'Bulletins et ordres de paiement',ic:'document',
 lead:'Bulletins en PDF pour chaque salarié et état des ordres de paiement pour la banque et la caisse.',
 body:()=>`${roles('rh','sal')}
<h2 id="bulletins">Bulletins</h2>
<p>Depuis la paie du mois, ouvrez le bulletin d'un salarié. Le livre de paie regroupe tous les bulletins du mois. Le salarié retrouve les siens dans Mon espace, « Voir mon bulletin », dès que la paie est validée.</p>
<h2 id="ordres">État des ordres de paiement</h2>
<p>Bouton « État de paiement » dans la paie du mois.</p>
<p>Un document prêt à signer, regroupé par mode de versement : sous-totaux par banque, Mobile Money, espèces avec une feuille d'émargement, récapitulatif et zones de signature. Chaque page est numérotée « Page X sur Y ».</p>`},

{id:'declarations',g:'Paie',t:'Déclarations et journal comptable',ic:'table',
 lead:'Les montants à déclarer et l\'écriture comptable de la paie, prêts à transmettre.',
 body:()=>`${roles('rh')}
<h2 id="declarations">Déclarations</h2>
<p>${path('Paie','Déclarations')} : assiette et parts de cotisation, impôt retenu, taxe d'apprentissage, par mois et par trimestre, avec la date limite réglée dans les paramètres.</p>
<h2 id="journal">Journal comptable</h2>
<p>Depuis la paie du mois, « Journal comptable » : l'écriture de paie équilibrée, détaillée ou regroupée. Téléchargement en Excel (.xlsx) ou en CSV, ou copie pour le logiciel comptable.</p>`},

{id:'frais',g:'Paie',t:'Frais et avances',ic:'creditcard',
 lead:'Notes de frais avec justificatif et avances sur salaire, retenues automatiquement sur la paie.',
 body:()=>`${roles('rh','sal')}
<h2 id="note">Envoyer une note de frais</h2>
${steps([
 ['Mon espace, « Note de frais »','Date, type (mission, transport, repas…), montant et description.'],
 ['Joindre le justificatif','Photo ou PDF de 5 Mo au plus. Il est déposé sur le serveur avant l\'envoi de la note.'],
 ['Suivre','Statut En attente, Approuvé ou Refusé. Une note approuvée est remboursée avec la paie.']])}
<h2 id="avance">Avances sur salaire</h2>
<p>${path('Paie','Frais et avances','Avances sur salaire')}. Une avance approuvée est retenue sur le salaire du mois choisi.</p>`},

{id:'simulateur',g:'Paie',t:'Simulateur et budget',ic:'graph-line',
 lead:'Combien coûte une embauche, et quelle sera la masse salariale de l\'année.',
 body:()=>`${roles('rh')}
<h2 id="embauche">Coût d'une embauche</h2>
<p>${path('Paie','Simulateur et budget','Coût d\'une embauche')}. Saisissez le net voulu ou le brut : l'outil retrouve le brut correspondant et affiche le coût total pour l'entreprise, par mois et par an.</p>
<h2 id="budget">Budget annuel</h2>
<p>Partez de la masse salariale actuelle, ajoutez une augmentation générale à une date, les fins de CDD et les embauches prévues. La projection mois par mois s'exporte en Excel.</p>
${msg('info','Des estimations','<p>Le simulateur utilise les mêmes règles que la paie. Les résultats restent des estimations à confirmer avec votre expert-comptable avant tout engagement sur un salaire.</p>')}`},

{id:'piste-audit',g:'Paie',t:'Piste d\'audit de la paie',ic:'overview',
 lead:'Qui a changé quel salaire, quand, avec l\'ancienne et la nouvelle valeur.',
 body:()=>`${roles('rh')}
<h2 id="contenu">Ce qu'elle contient</h2>
<p>Chaque changement de salaire, de prime, de transport, de compte de versement, de taux ou de bulletin. ${path('Paie','Piste d\'audit')}.</p>
<h2 id="filtrer">Filtrer et exporter</h2>
<p>Par période, par personne et par type de changement (salaire et primes, versement, bulletins et clôture, taux et barèmes). L'export Excel suit les filtres et contient un onglet de contrôle.</p>
<h2 id="integrite">Intégrité</h2>
<p>Chaque ligne porte une empreinte liée à la précédente. Une copie de chaque ligne est aussi gardée sur le serveur, dans un registre que personne ne peut modifier ni vider, même un compte RH. La piste compare les deux et signale toute ligne retirée ou réécrite.</p>
${msg('success','Prêt pour un audit','<p>L\'export Excel de la piste peut être remis tel quel à un auditeur ou au commissaire aux comptes.</p>')}`},

/* ---------------- Talents ---------------- */
{id:'recrutement',g:'Talents',t:'Recrutement',ic:'suitcase',
 lead:'Publier une offre, recevoir les candidatures sur un lien public, les trier et embaucher.',
 body:()=>`${roles('rh')}
<h2 id="offre">Créer une offre</h2>
${steps([
 ['Le poste','Intitulé, département, lieu, contrat, salaire indicatif, date limite, description, missions (une par ligne) et autres informations : profil, avantages, déroulement. Jusqu\'à 8 000 caractères par texte.'],
 ['Les critères','Compétences indispensables et appréciées, une par ligne (une phrase complète est possible), expérience et diplôme minimum, langues.'],
 ['Les documents demandés','CV toujours, puis au choix lettre de motivation, diplômes, pièce d\'identité.']])}
<h2 id="lien">Partager le lien</h2>
<p>Après publication, copiez le lien de l'offre et partagez-le sur WhatsApp, Facebook ou LinkedIn. Les candidats postulent depuis leur téléphone, sans compte, avec des fichiers PDF, Word ou photo de 5 Mo chacun.</p>
<p>Le candidat lit d'abord l'offre, puis touche « Postuler à cette offre » : une page de candidature s'ouvre, en 5 étapes (coordonnées, parcours, documents, message, vérification). Chaque étape est contrôlée avant de passer à la suivante, et le candidat relit tout avant d'envoyer. Ses réponses restent sur son téléphone s'il revient en arrière.</p>
<h2 id="trier">Trier les candidatures</h2>
<p>Chaque candidature reçoit un score sur 100 calculé à partir des critères de l'offre. Les étapes se suivent dans l'ordre :</p>
<div class="flow">${['Nouvelles','Présélection','Pré-entretien','Entretien','Offre','Embauchés'].map((x,i)=>`<span class="flow-s">${x}</span>${i<5?I('chevron-right'):''}`).join('')}</div>
<p>Les CV s'ouvrent dans l'application, PDF, photo et Word (.docx), et se téléchargent sous leur nom d'origine.</p>
${msg('warning','Une aide à la décision','<p>Le score aide à trier. Il ne décide jamais seul d\'une embauche ou d\'un refus : la décision revient toujours à une personne.</p>')}
<h2 id="refus">Refuser avec respect</h2>
<p>Choisissez le moment (après le dossier ou après l'entretien) et le motif. Le message proposé au candidat reste bienveillant ; la note interne n'est jamais envoyée.</p>
<h2 id="embaucher">Faire une offre et embaucher</h2>
<p>« Faire une offre » enregistre salaire, date de début et contrat. « Embaucher » crée la fiche salarié avec les informations du candidat.</p>`},

{id:'evaluations',g:'Talents',t:'Évaluations et formations',ic:'star',
 lead:'Objectifs de l\'année, entretiens annuels et plan de formation.',
 body:()=>`${roles('rh','man','sal')}
<h2 id="evaluations">Évaluations</h2>
<p>${path('Talents','Évaluations')}. Fixez les objectifs avec la progression de chacun en pourcentage. Le salarié suit ses objectifs dans Mon espace. Le taux d'entretiens terminés s'affiche en haut de la page.</p>
<h2 id="formations">Formations</h2>
<p>${path('Talents','Formations')} : session, dates, participants et coût. Le budget de formation de l'année et le montant engagé sont suivis automatiquement.</p>`},

/* ---------------- Entreprise ---------------- */
{id:'annonces',g:'Entreprise',t:'Annonces et documents RH',ic:'notification',
 lead:'Informer toute l\'entreprise et produire les documents courants en un clic.',
 body:()=>`
<h2 id="annonces">Annonces</h2>
<p>${path('Entreprise','Annonces')}. Les RH publient, épinglent une annonce importante en haut, et tout le monde la lit dans son espace.</p>
<h2 id="documents">Documents RH</h2>
<p>${path('Entreprise','Documents RH')} : choisissez le document et le salarié, vérifiez l'aperçu, puis imprimez ou enregistrez en PDF.</p>
${tbl(['Document','Usage'],[['Attestation de travail','Prouver un emploi en cours'],['Certificat de travail','Remis au départ du salarié'],['Attestation de salaire','Démarches bancaires ou administratives'],['Contrat de travail','Modèle prérempli'],['Confirmation de fin de période d\'essai','Confirmer l\'embauche définitive']])}`},

{id:'parametres',g:'Entreprise',t:'Paramètres',ic:'settings',
 lead:'Tout ce qui règle le fonctionnement de votre espace, réservé aux RH.',
 body:()=>`${roles('rh')}
${tbl(['Onglet','Ce qu\'on y règle'],[
 ['Entreprise','Identité, adresse, logo'],
 ['Paie et cotisations','Taux, barème de l\'impôt, date limite des déclarations'],
 ['Organisation','Départements, postes, fréquence des visites médicales'],
 ['Pointage','Heure d\'arrivée attendue, lieu de travail'],
 ['Utilisateurs et rôles','Invitations, rôles, accès désactivés'],
 ['Notifications','Qui est prévenu de quoi'],
 ['Traçabilité','Journal de toutes les actions, export Excel'],
 ['Sécurité','Code de vérification, verrouillage automatique'],
 ['Thèmes','Clair, sombre ou contraste élevé'],
 ['Données','Sauvegardes et données de démonstration']])}`},

/* ---------------- Espaces ---------------- */
{id:'espace-salarie',g:'Espaces personnels',t:'Espace salarié',ic:'person',
 lead:'Tout ce dont un salarié a besoin, sur une seule page de son téléphone.',
 body:()=>`${roles('sal')}
<ul class="list">
<li>Pointage du jour : arrivée et départ.</li>
<li>Congés : jours restants, acquis et pris, et le bouton pour demander.</li>
<li>Dernier salaire et accès au bulletin.</li>
<li>Mes demandes : congés et notes de frais avec leur statut.</li>
<li>Mes objectifs de l'année et leur progression.</li>
<li>Annonces de l'entreprise et mes documents.</li>
<li>Mes informations, avec un bouton pour signaler un changement aux RH.</li>
</ul>
${msg('info','Recevoir son accès','<p>Le salarié reçoit une invitation par e-mail des RH, choisit son mot de passe et arrive directement sur Mon espace.</p>')}`},

{id:'espace-manager',g:'Espaces personnels',t:'Espace manager',ic:'people-group',
 lead:'Le manager suit son équipe sans voir la paie.',
 body:()=>`${roles('man')}
<p>Pages disponibles : Accueil, Mon équipe, Organigramme, Présences, Congés et absences, Évaluations, Formations, Annonces et Mon espace.</p>
<p>Le manager valide les congés de son équipe et peut corriger un pointage. Chaque action est vérifiée par le serveur et notée dans le journal.</p>`},

/* ---------------- Sécurité ---------------- */
{id:'securite',g:'Sécurité',t:'Connexion et mots de passe',ic:'lock',
 lead:'Des règles simples pour des comptes difficiles à voler.',
 body:()=>`
<h2 id="regles">Règles du mot de passe</h2>
<ul class="list"><li>8 à 32 caractères, sans espace.</li><li>Au moins une majuscule, une minuscule et un chiffre.</li><li>Au moins un caractère spécial parmi ! @ # $ % & + -.</li></ul>
<p>Pendant la saisie, chaque règle se coche et le niveau s'affiche : ${loz('Faible','removed')} ${loz('Moyen','moved')} ${loz('Fort','success')}. Un mot de passe faible est refusé. Pour Fort : 12 caractères ou plus, sans mot courant ni votre nom.</p>
<h2 id="oubli">Mot de passe oublié</h2>
<p>Sur l'écran de connexion, « Mot de passe oublié ? » sous le champ du mot de passe. Un lien est envoyé par e-mail pour en choisir un nouveau.</p>`},

{id:'double-verification',g:'Sécurité',t:'Double vérification',ic:'lock-circle',
 lead:'Un code à 6 chiffres en plus du mot de passe pour les comptes RH, qui ont accès à toute la paie.',
 body:()=>`${roles('rh')}
<h2 id="activer">Activer</h2>
${steps([
 ['Installer une application gratuite','Google Authenticator ou Microsoft Authenticator.'],
 ['Ouvrir Sécurité',`${path('Paramètres','Sécurité')}, « Activer la double vérification ».`],
 ['Scanner le QR code','Ou saisir la clé affichée si le téléphone n\'a pas de caméra.'],
 ['Saisir le code','Le code à 6 chiffres affiché dans l\'application. Il change toutes les 30 secondes.']])}
<h2 id="exiger">L'exiger pour tous les comptes RH</h2>
<p>Un compte RH qui a lui-même son code peut l'exiger pour toute l'entreprise. Les autres comptes RH le configurent à leur prochaine connexion, avant de voir les données.</p>
${msg('info','Pourquoi pas de SMS','<p>Un SMS coûte à chaque envoi et peut être détourné par un échange de carte SIM. Le code par application est gratuit et fonctionne sans réseau mobile.</p>')}
${msg('warning','Téléphone perdu','<p>Écrivez au support aiki360 depuis votre adresse e-mail de connexion. Après vérification de votre identité, l\'ancien code est retiré et vous en configurez un nouveau.</p>')}`},

{id:'verrouillage',g:'Sécurité',t:'Verrouillage automatique',ic:'unlock',
 lead:'Quand personne ne touche l\'application, elle se verrouille sans rien fermer.',
 body:()=>`
<p>Après 2 minutes sans activité (réglable de 1 à 30 minutes dans ${path('Paramètres','Sécurité')}, ou par l\'IT dans sa console quand l\'entreprise a un compte IT), un écran « Session verrouillée » cache l'application. Après le mot de passe, et le code si le compte en a un, la personne reprend sur la même page, avec ce qu'elle avait tapé.</p>
<ul class="list"><li>Une application rouverte après le délai s'ouvre verrouillée.</li><li>Sans réseau, le mot de passe est vérifié sur l'appareil.</li><li>Après 5 erreurs, le compte est déconnecté.</li><li>Le bouton « Verrouiller maintenant » sert quand on quitte son poste.</li></ul>`},

{id:'role-it',g:'Sécurité',t:'Rôle IT et demandes d\'accès',ic:'people-group',
 lead:'Le RH demande, l\'IT exécute. Les comptes et la sécurité sont gérés par une personne qui ne voit ni les salaires ni les dossiers.',
 body:()=>`${roles('rh','it','man')}
<h2 id="pourquoi">Pourquoi un rôle IT</h2>
<p>Celui qui prépare la paie ne devrait pas aussi créer les comptes et régler la sécurité. Avec un compte IT, chaque accès a deux personnes : celle qui le demande et celle qui l'exécute. Personne ne valide sa propre demande, et tout est inscrit au journal des accès.</p>
${msg('info','Ce que l\'IT ne voit pas','<p>Salaires, bulletins, paie, évaluations, dossiers : ces données restent réservées au RH, et le serveur le vérifie. Pour relier un compte à une personne, l\'IT voit seulement le nom, le poste et le statut de la fiche.</p>')}
<h2 id="installer">Mettre en place le compte IT</h2>
${steps([['Créer l\'accès IT','Le RH ouvre '+path('Paramètres','Utilisateurs et rôles')+', choisit le rôle « IT », saisit l\'adresse e-mail et crée l\'accès. Aucune fiche salarié n\'est demandée.'],['Activer la double vérification','À sa première connexion, l\'IT arrive sur la console IT. Dans l\'onglet Sécurité, il active son code à 6 chiffres.'],['Le RH passe aux demandes','Dès qu\'un compte IT est actif, le formulaire du RH devient « Demander un accès » et les réglages de sécurité de l\'entreprise passent en lecture.']])}
<h2 id="demander">Demander un accès (RH)</h2>
<p>${path('Paramètres','Utilisateurs et rôles')}. Choisissez le rôle, la fiche salarié, l\'adresse e-mail et le motif, puis envoyez. Sur chaque compte, « Demander la désactivation », « Demander la réactivation » et « Changer de rôle » envoient aussi une demande. Le statut s\'affiche dans « Demandes d\'accès » : en attente, approuvée ou refusée avec la raison.</p>
${msg('success','Départ d\'un salarié','<p>Quand une personne est marquée « Sorti » dans Personnel et qu\'elle a encore un accès, aiki360 envoie seul la demande de désactivation à l\'IT.</p>')}
<h2 id="manager">Demander un accès (manager)</h2>
<p>Dans « Mon équipe », la carte « Accès à l\'app pour mon équipe » permet de demander un accès salarié pour un membre de son équipe. Un manager ne peut pas demander un accès RH ou IT.</p>
<h2 id="console">La console IT</h2>
${tbl(['Onglet','Ce qu\'on y fait'],[['Demandes','Approuver ou refuser chaque demande. Pour une création, choisir l\'envoi du lien par e-mail ou par WhatsApp.'],['Comptes','Dernière connexion, code de vérification, points d\'attention ; désactiver, réactiver, changer de rôle ; créer un accès en urgence.'],['Revue trimestrielle','Revoir chaque compte une fois par trimestre.'],['Sécurité','Exiger le code pour les comptes RH et IT, régler le verrouillage automatique.'],['Journal','Toutes les opérations sur les accès, avec recherche et export Excel.']])}
${msg('warning','Garde-fous','<p>Le dernier compte RH actif ne peut pas être désactivé. Personne ne modifie son propre accès. Exiger le code demande d\'avoir soi-même activé son code.</p>')}`},

{id:'revue-acces',g:'Sécurité',t:'Revue trimestrielle des accès',ic:'overview',
 lead:'Chaque trimestre, l\'IT vérifie que chaque compte est encore justifié, et le RH contresigne.',
 body:()=>`${roles('it','rh')}
${steps([['L\'IT lance la revue','Console IT, onglet « Revue trimestrielle », « Lancer la revue ». La liste des comptes est figée avec leurs points d\'attention : a quitté l\'entreprise, jamais connecté, aucune connexion depuis 90 jours, compte RH ou IT sans code.'],['L\'IT décide pour chaque compte','Garder, retirer l\'accès ou changer de rôle. Un retrait ou un changement demande une raison.'],['L\'IT envoie au RH','La revue part chez le RH, qui voit un bandeau « attend votre contre-signature ».'],['Le RH contresigne','Il relit les décisions, puis contresigne : les retraits et changements de rôle s\'appliquent tout de suite. Il peut aussi renvoyer la revue à l\'IT avec une explication.']])}
<p>Chaque revue s\'exporte en Excel pour l\'auditeur ou le commissaire aux comptes.</p>`},

{id:'masquer-montants',g:'Sécurité',t:'Masquer les montants',ic:'unlock',
 lead:'Les montants à l\'écran peuvent être masqués par des étoiles d\'un clic, pour travailler devant d\'autres personnes.',
 body:()=>`${roles('rh','man','sal')}
<p>L\'icône de l\'œil, en haut à côté du bouton clair/sombre, remplace tous les montants par des étoiles (*****) : salaires, paie, coûts, primes. Le réglage est gardé sur cet appareil. Chaque carte a alors son propre œil pour afficher seulement ses montants, le temps de la session.</p>
${msg('info','Documents','<p>Les PDF, impressions et exports Excel sont toujours complets : seul l\'écran est masqué.</p>')}`},

{id:'tracabilite',g:'Sécurité',t:'Traçabilité',ic:'page',
 lead:'Le journal de toutes les actions : qui, quand, quoi.',
 body:()=>`${roles('rh')}
<p>${path('Paramètres','Traçabilité')}. Chaque ligne indique la date et l'heure, la personne, son rôle, le module, le type d'action et le détail. Filtres par module et par personne, export Excel ou CSV.</p>
<p>L'indicateur « Chaîne intègre » confirme que personne n'a retouché le journal. Les 2 000 dernières lignes sont gardées dans l'application ; les plus anciennes restent sur le serveur.</p>`},

/* ---------------- Compte ---------------- */
{id:'formules',g:'Compte',t:'Formules et paiement',ic:'premium',
 lead:'Trois formules, payables par mois ou par an.',
 body:()=>`
${tbl(['Formule','Par mois','Par an'],[['Lite','Gratuit','Gratuit'],['Plus','12 800 F','128 000 F'],['Entreprise','31 000 F','310 000 F']])}
<p>L'essai gratuit dure 14 jours. Le paiement se fait en ligne, notamment par Mobile Money, ou avec un code d'activation remis par aiki360. La date de fin de votre formule s'affiche dans l'application.</p>`},

{id:'exports',g:'Compte',t:'Exports Excel',ic:'download',
 lead:'Chaque liste importante se télécharge en Excel (.xlsx), prête à filtrer.',
 body:()=>`
${tbl(['Où','Ce qui est exporté'],[
 [path('Personnel','Salariés'),'Liste des salariés'],
 [path('Personnel','Échéances'),'Échéances du personnel'],
 [path('Temps','Présences','Récapitulatif du mois'),'Présences du mois'],
 [path('Paie','Paie'),'Tableau de paie du mois'],
 [path('Paie','Journal comptable'),'Écriture de paie'],
 [path('Paie','Simulateur et budget'),'Budget annuel'],
 [path('Paie','Piste d\'audit'),'Changements sur la paie'],
 [path('Paramètres','Traçabilité'),'Journal des actions']])}
<p>Les fichiers ont des en-têtes figés, des filtres, des montants en chiffres et des dates au format jour/mois/année. Le CSV reste disponible là où il existait.</p>`},

/* ---------------- Aide ---------------- */
{id:'faq',g:'Aide',t:'Questions fréquentes',ic:'question-circle',
 lead:'Les réponses aux questions qui reviennent le plus.',
 body:()=>`${faq([
 ['Mes données sont-elles visibles par d\'autres entreprises ?','Non. Chaque entreprise a son espace séparé, et chaque personne ne reçoit que la part autorisée par son rôle.'],
 ['L\'application marche-t-elle sans internet ?','Oui, une fois ouverte au moins une fois sur l\'appareil. Les modifications sont envoyées au retour du réseau. Voir <a href="#hors-connexion">Hors connexion</a>.'],
 ['Un salarié peut-il pointer à la place d\'un autre ?','Chaque pointage est fait depuis le compte personnel du salarié, avec vérification de la position et de l\'heure.'],
 ['Quand les salariés voient-ils leur bulletin ?','Dès que la paie du mois est validée, dans Mon espace.'],
 ['Les CV Word s\'ouvrent-ils ?','Oui, les fichiers .docx s\'affichent dans l\'application. Les anciens fichiers .doc et les photos HEIC se téléchargent pour être ouverts sur l\'appareil.'],
 ['Qui fixe les taux de cotisation ?','Vous, dans Paramètres, après validation par votre expert-comptable.'],
 ['L\'application est-elle trop lente sur mon téléphone ?','Elle est conçue pour les téléphones Android d\'entrée de gamme et les réseaux 3G. Installez-la sur l\'écran d\'accueil pour qu\'elle s\'ouvre plus vite.']])}`},

{id:'raccourcis',g:'Aide',t:'Raccourcis et glossaire',ic:'shortcut',
 lead:'Pour aller plus vite dans cette documentation, et les mots utilisés dans aiki360.',
 body:()=>`
<h2 id="raccourcis">Raccourcis de la documentation</h2>
${tbl(['Touches','Action'],[[kbd('Ctrl+K'),'Ouvrir la recherche'],[kbd('/'),'Ouvrir la recherche'],[kbd('↑')+' '+kbd('↓'),'Parcourir les résultats'],[kbd('Entrée'),'Ouvrir le résultat'],[kbd('Échap'),'Fermer la recherche'],[kbd('['),'Page précédente'],[kbd(']'),'Page suivante']])}
<h2 id="glossaire">Glossaire</h2>
${tbl(['Mot','Sens'],[['Brut','Salaire avant cotisations et impôt'],['Net à payer','Ce que le salarié reçoit'],['Coût total','Brut plus cotisations patronales et taxes'],['Variables','Éléments qui changent chaque mois : primes, heures supplémentaires, absences'],['Ordre de paiement','Document qui liste les versements à faire, par banque, Mobile Money ou espèces'],['Échéance','Date à surveiller : fin de contrat, visite médicale, pièce expirée'],['Empreinte','Code calculé sur une ligne du journal, qui change si la ligne est retouchée']])}`}
];
