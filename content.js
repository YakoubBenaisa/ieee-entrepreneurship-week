/* Everything you will replace is in this file.
   Texts are [English, French, Arabic]. Photos and logos are files in the img folder.
   All people, sponsors, clubs and winners below are SAMPLES. */
window.CONTENT = {
  sample: true, // shows the "sample content" bar at the top; set to false when everything is real
  opening: '2027-04-10T14:00:00+01:00',
  dateConfirmed: false,
  place: ['To be announced', 'À annoncer', 'يُعلن لاحقًا'],

  speakers: [
    { photo: 'speaker-1', name: ['Speaker name', 'Nom de l’intervenante', 'اسم المتحدثة'], role: ['Founder, green energy startup', 'Fondatrice, startup d’énergie verte', 'مؤسِّسة شركة ناشئة في الطاقة الخضراء'], talk: ['From a student project to a first customer', 'Du projet étudiant au premier client', 'من مشروع طلابي إلى أول عميل'] },
    { photo: 'speaker-2', name: ['Speaker name', 'Nom de l’intervenant', 'اسم المتحدث'], role: ['Engineer, smart grids', 'Ingénieur, réseaux intelligents', 'مهندس شبكات ذكية'], talk: ['What engineers forget in a business plan', 'Ce que les ingénieurs oublient dans un business plan', 'ما ينساه المهندسون في خطة العمل'] },
    { photo: 'speaker-3', name: ['Speaker name', 'Nom de l’intervenante', 'اسم المتحدثة'], role: ['Startup coach, incubator', 'Coach de startups, incubateur', 'مدرّبة شركات ناشئة في حاضنة أعمال'], talk: ['Build the smallest product that proves your idea', 'Construire le plus petit produit qui prouve l’idée', 'ابنِ أبسط منتج يُثبت فكرتك'] },
    { photo: 'speaker-4', name: ['Speaker name', 'Nom de l’intervenant', 'اسم المتحدث'], role: ['Investor, clean technology', 'Investisseur, technologies propres', 'مستثمر في التقنيات النظيفة'], talk: ['Five minutes to convince a jury', 'Cinq minutes pour convaincre un jury', 'خمس دقائق لإقناع لجنة التحكيم'] },
  ],
  guests: [
    { photo: 'guest-1', name: ['Guest name', 'Nom de l’invité', 'اسم الضيف'], role: ['Representative, IEEE Algeria Section', 'Représentant, Section Algérie de l’IEEE', 'ممثل قسم الجزائر في IEEE'], part: ['Opens the event', 'Ouvre l’événement', 'يفتتح الحدث'] },
    { photo: 'guest-2', name: ['Guest name', 'Nom de l’invitée', 'اسم الضيفة'], role: ['Director, university incubator', 'Directrice, incubateur universitaire', 'مديرة حاضنة جامعية'], part: ['Member of the jury', 'Membre du jury', 'عضوة في لجنة التحكيم'] },
    { photo: 'guest-3', name: ['Guest name', 'Nom de l’invité', 'اسم الضيف'], role: ['Manager, industrial partner', 'Responsable, partenaire industriel', 'مسؤول لدى شريك صناعي'], part: ['Presents the awards', 'Remet les prix', 'يسلّم الجوائز'] },
  ],
  winners: [
    { photo: 'winner-1', team: ['Team name', 'Nom de l’équipe', 'اسم الفريق'], project: ['Solar cold storage for small farms', 'Stockage frigorifique solaire pour petites fermes', 'تخزين مبرّد بالطاقة الشمسية للمزارع الصغيرة'], track: 't5' },
    { photo: 'winner-2', team: ['Team name', 'Nom de l’équipe', 'اسم الفريق'], project: ['Sensors that find water leaks', 'Des capteurs qui repèrent les fuites d’eau', 'حساسات تكشف تسرّب المياه'], track: 't2' },
    { photo: 'winner-3', team: ['Team name', 'Nom de l’équipe', 'اسم الفريق'], project: ['Building panels from recycled plastic', 'Panneaux de construction en plastique recyclé', 'ألواح بناء من البلاستيك المعاد تدويره'], track: 't4' },
  ],
  gold: [
    { logo: 'gold-1', name: ['Gold sponsor 1', 'Sponsor or 1', 'الراعي الذهبي 1'], gives: ['Funds the first prize', 'Finance le premier prix', 'يموّل الجائزة الأولى'] },
    { logo: 'gold-2', name: ['Gold sponsor 2', 'Sponsor or 2', 'الراعي الذهبي 2'], gives: ['Mentors the winning team for three months', 'Accompagne l’équipe gagnante pendant trois mois', 'يرافق الفريق الفائز ثلاثة أشهر'] },
  ],
  silver: ['silver-1', 'silver-2', 'silver-3'],
  partners: ['partner-1', 'partner-2', 'partner-3', 'partner-4'],
  clubs: [
    { logo: 'club-1', name: ['Club name', 'Nom du club', 'اسم النادي'], part: ['Leads the MVP workshop', 'Anime l’atelier MVP', 'يؤطّر ورشة النموذج الأولي'] },
    { logo: 'club-2', name: ['Club name', 'Nom du club', 'اسم النادي'], part: ['Photos and video', 'Photo et vidéo', 'التصوير والفيديو'] },
    { logo: 'club-3', name: ['Club name', 'Nom du club', 'اسم النادي'], part: ['Welcomes participants', 'Accueille les participants', 'استقبال المشاركين'] },
    { logo: 'club-4', name: ['Club name', 'Nom du club', 'اسم النادي'], part: ['Design and social media', 'Design et réseaux sociaux', 'التصميم ومواقع التواصل'] },
  ],
  team: [
    { photo: 'team-1', name: ['Member name', 'Nom du membre', 'اسم العضو'], role: ['Event chair', 'Responsable de l’événement', 'رئيس الحدث'] },
    { photo: 'team-2', name: ['Member name', 'Nom du membre', 'اسم العضوة'], role: ['Program and speakers', 'Programme et intervenants', 'البرنامج والمتحدثون'] },
    { photo: 'team-3', name: ['Member name', 'Nom du membre', 'اسم العضو'], role: ['Logistics', 'Logistique', 'اللوجستيك'] },
    { photo: 'team-4', name: ['Member name', 'Nom du membre', 'اسم العضوة'], role: ['Sponsors and partners', 'Sponsors et partenaires', 'الرعاة والشركاء'] },
    { photo: 'team-5', name: ['Member name', 'Nom du membre', 'اسم العضو'], role: ['Website and registration', 'Site web et inscriptions', 'الموقع والتسجيل'] },
    { photo: 'team-6', name: ['Member name', 'Nom du membre', 'اسم العضوة'], role: ['Communication', 'Communication', 'الإعلام والاتصال'] },
  ],
};
