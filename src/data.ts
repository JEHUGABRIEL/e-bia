import { Artist } from './types';

export const MOCK_ARTISTS: Artist[] = [
  {
    id: 1,
    name: 'Cool Fawa',
    genre: 'Hip-Hop / Afro-Beat',
    listeners: '125K',
    image: '/artists/cool-fawa.png',
    location: 'Bangui',
    bio: 'De son vrai nom Princia Plisson, Cool Fawa est la pionnière du rap féminin centrafricain depuis 2012. Membre du label Ngaragba Musique, elle mêle hip-hop, afro-beat et zouk-love sur des textes engagés en français, sango et anglais.',
    socials: { instagram: 'https://instagram.com/coolfawa', facebook: 'https://facebook.com', twitter: 'https://twitter.com' },
    discography: [
      { id: '1-1', title: 'On va se marier',       duration: '3:42', plays: '52K', audioUrl: 'https://www.youtube.com/watch?v=SvayQeDWJE4' },
      { id: '1-2', title: "C'est ma vie",           duration: '3:28', plays: '48K', audioUrl: 'https://www.youtube.com/watch?v=hjf9h5rKkFY' },
      { id: '1-3', title: 'Faro Faro (ft Magasco)', duration: '3:55', plays: '38K', audioUrl: 'https://www.youtube.com/watch?v=IO7UsD9rPJ0' },
    ]
  },
  {
    id: 2,
    name: 'Idylle Mamba',
    genre: 'Afro-Folk / Jazz / Blues',
    listeners: '210K',
    image: '/artists/idylle-mamba.png',
    location: 'Bangui / Douala',
    bio: 'Ambassadrice internationale de la musique centrafricaine, Idylle Mamba fusionne jazz, blues et rythmes sango. Avec le collectif Electric Mamba, elle porte la culture centrafricaine sur les scènes du monde entier. Meilleure artiste d\'Afrique Centrale aux Canal 2\'Or 2017.',
    socials: { instagram: 'https://instagram.com', facebook: 'https://facebook.com', twitter: 'https://twitter.com' },
    discography: [
      { id: '2-1', title: 'Sango & Vous',                       duration: '4:18', plays: '95K',  audioUrl: 'https://www.youtube.com/watch?v=C2jvsoc9biA' },
      { id: '2-2', title: 'Bande de Bangui (Electric Mamba)',   duration: '4:05', plays: '78K',  audioUrl: 'https://www.youtube.com/watch?v=xLTBa3o7oC8' },
      { id: '2-3', title: 'Bamara Wali (Electric Mamba)',       duration: '3:50', plays: '62K',  audioUrl: 'https://www.youtube.com/watch?v=dRWdZ7z59Wo' },
      { id: '2-4', title: 'Zingo (Electric Mamba)',             duration: '4:10', plays: '55K',  audioUrl: 'https://www.youtube.com/watch?v=7ztrIUsivTk' },
      { id: '2-5', title: "One Africa (feat. Youssou N'Dour)",  duration: '4:20', plays: '120K', audioUrl: 'https://www.youtube.com/watch?v=OqZ3UUVg1EE' },
    ]
  },
  {
    id: 3,
    name: 'Ozagin',
    genre: 'Afro-Acoustique / Soul',
    listeners: '88K',
    image: '/artists/ozagin.png',
    location: 'Bangui',
    bio: 'Guitariste virtuose et compositeur, Ozagin est l\'une des voix les plus populaires de la musique centrafricaine moderne. Il a ému le public des camps de déplacés de Bangui par ses prestations généreuses et son engagement humaniste.',
    socials: { instagram: 'https://instagram.com', facebook: 'https://facebook.com' },
    discography: [
      { id: '3-1', title: 'Mawa',      duration: '4:10', plays: '62K', audioUrl: 'https://www.youtube.com/watch?v=HcR7JmvcJcY' },
      { id: '3-2', title: 'Déception', duration: '3:55', plays: '48K', audioUrl: 'https://www.youtube.com/watch?v=upBNZrNJAmc' },
    ]
  },
  {
    id: 4,
    name: 'Ngaragba Musique',
    genre: 'Afro-Pop / Hip-Hop',
    listeners: '175K',
    image: '/artists/veyzo.png',
    location: 'Bangui',
    bio: 'Collectif fondé par le regretté Veyzo (R.I.P.), Ngaragba Musique regroupe les artistes P-Wayne, Cool Fawa et Izy. Pionniers de l\'afro-pop urbaine centrafricaine, ils ont marqué la scène de Bangui avec des tubes comme "Guèrè A Ngba Da" et "Toi et Moi".',
    socials: { instagram: 'https://instagram.com', facebook: 'https://facebook.com' },
    discography: [
      { id: '4-1', title: 'Guèrè A Ngba Da',              duration: '3:48', plays: '145K', audioUrl: 'https://www.youtube.com/watch?v=70MC6bduuMg' },
      { id: '4-2', title: 'Toi et Moi',                   duration: '3:30', plays: '98K',  audioUrl: 'https://www.youtube.com/watch?v=CTKDd7hXNKo' },
      { id: '4-3', title: "Gracia's (feat. Idylle Mamba)", duration: '4:05', plays: '82K',  audioUrl: 'https://www.youtube.com/watch?v=o887S2qiLVw' },
      { id: '4-4', title: 'Violence Conjugale',            duration: '3:50', plays: '60K',  audioUrl: 'https://www.youtube.com/watch?v=hIVrfFx9lYs' },
    ]
  },
  {
    id: 5,
    name: 'Djou Gotto',
    genre: 'Rap / RnB Centrafricain',
    listeners: '95K',
    image: '/artists/djou.png',
    location: 'Bangui / France',
    bio: 'Rappeur et chanteur centrafricain entre Bangui et la France, Djou Gotto est l\'auteur de l\'album "Tongolo" (2018). Véritable porte-parole de la jeunesse centrafricaine, il prône l\'unité et la paix. Son titre "Soala" en feat avec le défunt Veyzo est devenu un classique.',
    socials: { instagram: 'https://instagram.com', facebook: 'https://facebook.com' },
    discography: [
      { id: '5-1', title: 'Godobé',              duration: '3:22', plays: '78K', audioUrl: 'https://www.youtube.com/watch?v=toq40hrRlZk' },
      { id: '5-2', title: 'Fa Mbi',              duration: '3:45', plays: '65K', audioUrl: 'https://www.youtube.com/watch?v=x7PQ0cEmoxU' },
      { id: '5-3', title: 'Lili',                duration: '3:30', plays: '58K', audioUrl: 'https://www.youtube.com/watch?v=mCx1cSKruJ4' },
      { id: '5-4', title: 'BB Ti Mama',          duration: '3:55', plays: '52K', audioUrl: 'https://www.youtube.com/watch?v=bITgepPc7rk' },
      { id: '5-5', title: 'Soala (feat. Veyzo)', duration: '4:10', plays: '90K', audioUrl: 'https://www.youtube.com/watch?v=sv20zI7sJ3Q' },
      { id: '5-6', title: 'Ndoliyo',             duration: '3:40', plays: '42K', audioUrl: 'https://www.youtube.com/watch?v=lQI5IIucpqU' },
    ]
  },
  {
    id: 6,
    name: 'Ley Kartel',
    genre: 'Afro-Pop / Rumba',
    listeners: '140K',
    image: '/artists/ley-kartel.png',
    location: 'Bangui',
    bio: 'Étoile montante de la musique centrafricaine, Ley Kartel s\'est fait connaître avec "Vie Ti Ala" (50 000 vues) puis "La Go" qui dépasse les frontières. Son titre "Bamara" est devenu l\'hymne officieux de l\'équipe nationale de football centrafricaine.',
    socials: { instagram: 'https://instagram.com/leykartel', facebook: 'https://facebook.com' },
    discography: [
      { id: '6-1', title: 'Vie Ti Ala',                             duration: '3:45', plays: '112K', audioUrl: 'https://www.youtube.com/watch?v=II6_Xvuv8vs' },
      { id: '6-2', title: 'Kelemba',                                duration: '3:55', plays: '88K',  audioUrl: 'https://www.youtube.com/watch?v=EEcx_XiF-9Q' },
      { id: '6-3', title: 'Bamara (feat. Starking & Chegue Central)', duration: '4:20', plays: '145K', audioUrl: 'https://www.youtube.com/watch?v=GEEA_nL3SSg' },
      { id: '6-4', title: "L'argent (feat. Starking)",              duration: '3:30', plays: '75K',  audioUrl: 'https://www.youtube.com/watch?v=Gm3pji8stxI' },
      { id: '6-5', title: 'Statut Visé',                            duration: '3:50', plays: '68K',  audioUrl: 'https://www.youtube.com/watch?v=RgvbW4emU_Q' },
      { id: '6-6', title: 'Baby Mama',                              duration: '3:40', plays: '55K',  audioUrl: 'https://www.youtube.com/watch?v=rE9qnzPtoxE' },
    ]
  },
  {
    id: 7,
    name: 'KT Pop',
    genre: 'R&B / Afro-Pop',
    listeners: '72K',
    image: '/artists/kt-pop.png',
    location: 'Bangui',
    bio: 'Voix soul et sensible de la scène centrafricaine, KT Pop impose son style R&B avec authenticité. Sa collaboration avec Choapolipo sur "Calm Down" a révélé sa capacité à traverser les genres et les générations.',
    socials: { instagram: 'https://instagram.com', facebook: 'https://facebook.com' },
    discography: [
      { id: '7-1', title: 'Calm Down (feat. Choapolipo)', duration: '3:20', plays: '58K', audioUrl: 'https://www.youtube.com/watch?v=F0WFaXQs3cM' },
    ]
  },
  {
    id: 8,
    name: 'Choapolipo',
    genre: 'Rap / Trap Centrafricaine',
    listeners: '55K',
    image: '/artists/choapolipo.png',
    location: 'Bangui',
    bio: 'De son vrai nom Cyrus Igor Ngakeu-Choapolipo, né le 21 août 2003 à Bangui. Rappeur redouté pour ses punchlines acérées, il a enflammé l\'hémicycle des Affaires Étrangères lors de son concert "Du vrai jamais vu" en avril 2026. Il est également engagé socialement auprès des personnes à mobilité réduite.',
    socials: { instagram: 'https://instagram.com', facebook: 'https://facebook.com' },
    discography: [
      { id: '8-1', title: 'Calm Down (feat. KT Pop)', duration: '3:20', plays: '58K', audioUrl: 'https://www.youtube.com/watch?v=F0WFaXQs3cM' },
      { id: '8-2', title: 'Godobè',                   duration: '3:05', plays: '42K', audioUrl: 'https://www.youtube.com/watch?v=0aaYAyP6JTY' },
      { id: '8-3', title: 'Tranquille',               duration: '3:15', plays: '35K', audioUrl: 'https://www.youtube.com/watch?v=f3FZnymyq4o' },
    ]
  },
  {
    id: 9,
    name: 'Strong Girl',
    genre: 'Afro-Pop / Féministe',
    listeners: '48K',
    image: '/artists/strong-girl.png',
    location: 'Bangui',
    bio: 'Artiste engagée de la nouvelle génération centrafricaine, Strong Girl porte la voix des femmes avec force et élégance. Elle a partagé la scène avec Kentiny lors du concert "Du Jamais Vu" en 2025.',
    socials: { instagram: 'https://instagram.com', facebook: 'https://facebook.com' },
    discography: [
      { id: '9-1', title: 'Strong Girl RCA', duration: '3:42', plays: '38K', audioUrl: 'https://www.youtube.com/watch?v=icmg79qapOA' },
    ]
  },
  {
    id: 10,
    name: 'Mansdou',
    genre: 'Afro-Trap / Urbain',
    listeners: '62K',
    image: '/artists/mansdou.png',
    location: 'Bangui',
    bio: 'Artiste urbain au style distinctif, Mansdou surprend avec un mélange de trap et d\'afro-pop teinté d\'une énergie "hardcore" singulière. Son clip "Chikita" a marqué la scène musicale centrafricaine.',
    socials: { instagram: 'https://instagram.com/mansdouofficiel', facebook: 'https://facebook.com' },
    discography: [
      { id: '10-1', title: 'Chikita', duration: '3:30', plays: '48K', audioUrl: 'https://www.youtube.com/watch?v=tC0eBK9krME' },
    ]
  },
  {
    id: 11,
    name: 'Losseba Ngoutiwa',
    genre: 'Zokela / Folk Acoustique',
    listeners: '45K',
    image: '/artists/losseba-ngoutiwa.png',
    location: 'Bangui',
    bio: 'Artiste et militant pour la paix, Losseba Ngoutiwa est le maître du style "Zokela", musique folk centrafricaine. Reconnu sur Radio Ndeke Luka, il a composé des hymnes de soutien aux équipes nationales et des chansons de réconciliation.',
    socials: { facebook: 'https://www.facebook.com/lossebaofficielle' },
    discography: [
      { id: '11-1', title: 'Yakouba',                      duration: '4:30', plays: '45K', audioUrl: 'https://www.youtube.com/watch?v=z0wa_N2u2Z4' },
      { id: '11-2', title: 'A Dou Gui Ala',                duration: '4:15', plays: '38K', audioUrl: 'https://www.youtube.com/watch?v=juhF-A7yLFY' },
      { id: '11-3', title: 'I koué i na zo',               duration: '3:55', plays: '32K', audioUrl: 'https://www.youtube.com/watch?v=kEx2G4V5RsI' },
      { id: '11-4', title: 'Allez Les Fauves (Bamara)',    duration: '3:40', plays: '28K', audioUrl: 'https://www.youtube.com/watch?v=cs1spxg1lZI' },
      { id: '11-5', title: 'Kobe Tia Kangue',              duration: '4:00', plays: '22K', audioUrl: 'https://www.youtube.com/watch?v=XVqexYMxaFo' },
      { id: '11-6', title: 'Tu veux ma mort',              duration: '4:10', plays: '20K', audioUrl: 'https://www.youtube.com/watch?v=77khL6424bo' },
    ]
  },
  {
    id: 12,
    name: 'Strong Berry',
    genre: 'Trap / Hip-Hop Centrafricain',
    listeners: '52K',
    image: '/artists/strong-berry.png',
    location: 'Bangui',
    bio: 'Figure montante du hip-hop centrafricain, Strong Berry (Wozopipol) impose un style visuel et musical unique. Son flow percutant et ses collaborations avec Black Apart font de lui l\'une des personnalités les plus remarquées de la nouvelle scène de Bangui.',
    socials: { instagram: 'https://instagram.com', facebook: 'https://facebook.com' },
    discography: [
      { id: '12-1', title: 'Ake Ye Ti Mbi', duration: '3:15', plays: '42K', audioUrl: 'https://www.youtube.com/watch?v=GXTbB7UK3dQ' },
      { id: '12-2', title: 'Wozopipol',     duration: '3:00', plays: '35K', audioUrl: 'https://www.youtube.com/watch?v=oBvc4DdniqE' },
    ]
  },
  {
    id: 13,
    name: 'Kentiny',
    genre: 'Afro-Pop / Zouk',
    listeners: '118K',
    image: '/artists/kentiny.png',
    location: 'Bangui',
    bio: 'De son vrai nom Will Marc Quentiny Mano, Kentiny est l\'un des artistes les plus populaires de Centrafrique. Son concert "Du jamais vu !" en juillet 2025 à l\'hémicycle des Affaires Étrangères a rassemblé des milliers de fans et les plus grandes stars du pays.',
    socials: { instagram: 'https://instagram.com', facebook: 'https://facebook.com', twitter: 'https://twitter.com' },
    discography: [
      { id: '13-1', title: "Pour toi je ferai tout (feat. Pélouz')", duration: '3:55', plays: '92K', audioUrl: 'https://www.youtube.com/watch?v=F7GZ-5qDDs0' },
    ]
  },
  {
    id: 14,
    name: 'P-Wayne',
    genre: 'Afro-Pop / Urbain',
    listeners: '80K',
    image: '/artists/p-wayne.png',
    location: 'Bangui',
    bio: 'Membre fondateur de Ngaragba Musique, P-Wayne s\'est imposé en solo avec son tube "Mamani" en 2024. Son style afro-pop urbain et ses clips soignés lui valent une popularité croissante en Centrafrique et dans la diaspora.',
    socials: { instagram: 'https://instagram.com', facebook: 'https://facebook.com' },
    discography: [
      { id: '14-1', title: 'Mamani',                    duration: '3:45', plays: '65K', audioUrl: 'https://www.youtube.com/watch?v=zNRt_YSo9iM' },
      { id: '14-2', title: 'Mamani (Clip)',              duration: '3:45', plays: '58K', audioUrl: 'https://www.youtube.com/watch?v=RcbXAMPPrxA' },
      { id: '14-3', title: 'Godobé (feat. Ben 10)',     duration: '3:30', plays: '52K', audioUrl: 'https://www.youtube.com/watch?v=hI6RuqIM3qQ' },
      { id: '14-4', title: 'Habibi',                    duration: '3:20', plays: '42K', audioUrl: 'https://www.youtube.com/watch?v=RFrPDgD2GeM' },
    ]
  },
  {
    id: 15,
    name: 'Starking',
    genre: 'Rap / Drill Centrafricaine',
    listeners: '68K',
    image: '/artists/starking.png',
    location: 'Bangui',
    bio: 'De son vrai nom King Succes Dieu-vit Exel, Starking Boycrak est le 1er rappeur centrafricain à passer sur Trace Muziki et Trace Urban. Classé 5e du hip-hop africain sur Trace Urban en 2022 avec "Guatemala". CEO du label Le Doc Records.',
    socials: { instagram: 'https://instagram.com', facebook: 'https://facebook.com/Ledocstarking' },
    discography: [
      { id: '15-1', title: 'Guatemala',                            duration: '3:45', plays: '95K', audioUrl: 'https://www.youtube.com/watch?v=P3MpoSU1rBQ' },
      { id: '15-2', title: 'Batista',                              duration: '3:20', plays: '52K', audioUrl: 'https://www.youtube.com/watch?v=ZyDIbyyku8o' },
      { id: '15-3', title: 'Légitime Défense',                     duration: '3:50', plays: '45K', audioUrl: 'https://www.youtube.com/watch?v=vam3svpCIuc' },
      { id: '15-4', title: 'FDQ',                                  duration: '3:15', plays: '38K', audioUrl: 'https://www.youtube.com/watch?v=YSoDOMnocYs' },
      { id: '15-5', title: 'Sueur (feat. Ley Kartel)',             duration: '3:30', plays: '55K', audioUrl: 'https://www.youtube.com/watch?v=WHllkxOujFw' },
    ]
  },
  {
    id: 16,
    name: 'Carole Zokoua',
    genre: 'Gospel / Louange',
    listeners: '55K',
    image: '/artists/carole-zokoua.png',
    location: 'Bangui',
    bio: 'Surnommée "la voix velours", Carole Zokoua est l\'une des chanteuses gospel les plus appréciées de Centrafrique. Sa collaboration avec Michel Bakenda sur "Il y\'a Dieu dedans" a traversé les frontières.',
    socials: { instagram: 'https://instagram.com', facebook: 'https://facebook.com' },
    discography: [
      { id: '16-1', title: "Il Y'a De L'Espoir",                   duration: '5:10', plays: '42K', audioUrl: 'https://www.youtube.com/watch?v=j74Rv0Lf0VU' },
      { id: '16-2', title: "Il Y'a Dieu Dedans (feat. M. Bakenda)", duration: '4:35', plays: '38K', audioUrl: 'https://www.youtube.com/watch?v=872teGAOE1c' },
    ]
  },
  {
    id: 17,
    name: 'Jean De Dieu Guenefio',
    genre: 'Gospel / Adoration',
    listeners: '48K',
    image: '/artists/jean-de-dieu-guenefio.png',
    location: 'Bangui',
    bio: 'Musicien de la prière et de la louange, Jean De Dieu Guenefio chante en sango et en français. Ses compositions d\'adoration sont une source de paix et d\'espoir pour les communautés chrétiennes de la RCA.',
    socials: { facebook: 'https://facebook.com' },
    discography: [
      { id: '17-1', title: 'Mo Yeke Vala Ti Mbi', duration: '5:30', plays: '32K', audioUrl: 'https://www.youtube.com/watch?v=NHlxaERQXZc' },
    ]
  },
  {
    id: 18,
    name: 'Victor Kangala',
    genre: 'Gospel / Contemporain',
    listeners: '62K',
    image: '/artists/victor-kangala.png',
    location: 'Bangui',
    bio: 'Chanteur gospel aux performances scéniques poignantes, Victor Kangala saisit le micro avec une passion communicative. Ses chants en sango et en français portent un message d\'espoir et de réconciliation pour la RCA.',
    socials: { instagram: 'https://instagram.com', facebook: 'https://facebook.com' },
    discography: [
      { id: '18-1', title: 'Victor Kangala', duration: '5:15', plays: '30K', audioUrl: 'https://www.youtube.com/watch?v=-fKbf3kbQeY' },
    ]
  },
  {
    id: 19,
    name: 'Izy De Dieu',
    genre: 'Afro-Pop / Urban Gospel',
    listeners: '38K',
    image: '/artists/izy-de-dieu.png',
    location: 'Bangui',
    bio: 'Membre de Ngaragba Musique sous le nom "Izy Orphelin", il représente la nouvelle génération du hip-hop centrafricain. Son tube "Banana" révèle un artiste aux multiples visages, entre rap engagé et sonorités festives.',
    socials: { instagram: 'https://instagram.com/IZYofficiel', facebook: 'https://facebook.com' },
    discography: [
      { id: '19-1', title: 'Banana', duration: '3:30', plays: '55K', audioUrl: 'https://www.youtube.com/watch?v=i6RmNNOfYhY' },
    ]
  },
];
