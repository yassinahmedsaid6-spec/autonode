// ==========================================
//   AutoNode — app.js (Premium Redesign v2)
//   Language System, Gallery, Configurator
// ==========================================

// ---- TRANSLATIONS ----
const translations = {
  en: {
    'overlay.sub': 'THE ROAD STARTS HERE',
    'nav.newCars': 'New Cars',
    'nav.usedCars': 'Used Cars',
    'nav.browseAll': 'Browse All',
    'nav.howItWorks': 'How It Works',
    'nav.contact': 'Contact',
    'nav.configurator': '⚙ Configurator',
    'nav.signIn': 'Sign In',
    'nav.register': 'Register',
    'nav.listCar': '+ List Car',
    'hero.badge': "EGYPT'S PREMIUM MARKETPLACE",
    'hero.sub': 'Connect directly with sellers. No commissions. No hidden fees.<br>Just honest deals on the cars you love.',
    'hero.explore': 'Explore Cars',
    'hero.sell': 'Sell My Car',
    'hero.listings': 'Listings',
    'hero.fuelTypes': 'Fuel Types',
    'hero.commission': 'Commission',
    'hero.searchPlaceholder': 'Search make, model, year…',
    'brands.label': 'Browse by Brand',
    'brands.title': 'Premium Brands',
    'fuel.label': 'Shop by Fuel Type',
    'fuel.title': 'Find Your Perfect Powertrain',
    'fuel.petrol': 'Petrol',
    'fuel.petrolDesc': 'Classic performance. Wide selection of petrol-powered vehicles.',
    'fuel.browse': 'Browse Petrol →',
    'fuel.diesel': 'Diesel',
    'fuel.dieselDesc': 'Maximum torque and efficiency. Built for long hauls and heavy loads.',
    'fuel.browseDiesel': 'Browse Diesel →',
    'fuel.electric': 'Electric',
    'fuel.electricDesc': 'Zero emissions, instant acceleration. The future is now.',
    'fuel.browseElectric': 'Browse Electric →',
    'newCars.label': 'Brand New',
    'newCars.title': 'New Cars',
    'newCars.viewAll': 'View All New →',
    'usedCars.label': 'Pre-Owned',
    'usedCars.title': 'Used Cars',
    'usedCars.viewAll': 'View All Used →',
    'listings.label': 'Full Inventory',
    'listings.title': 'All Cars',
    'listings.noResults': 'No cars found matching your criteria.',
    'how.label': 'Simple Process',
    'how.title': 'How AutoNode Works',
    'how.step1Title': 'List Your Car',
    'how.step1Desc': 'Fill in details: make, model, year, mileage, fuel type, and price. Takes under 2 minutes.',
    'how.step2Title': 'Buyers Browse',
    'how.step2Desc': 'Buyers search and filter by fuel type, brand, budget and condition to find their match.',
    'how.step3Title': 'Get Connected',
    'how.step3Desc': 'Buyers tap "Get Contact" to reveal seller info — call or WhatsApp directly.',
    'how.step4Title': 'Close the Deal',
    'how.step4Desc': 'Meet, inspect, and finalize. Zero commission — 100% of the price goes to you.',
    'map.label': 'For Electric Owners',
    'map.title': 'Nearby EV Charging Stations',
    'contact.label': 'Get In Touch',
    'contact.title': 'Contact Us',
    'contact.desc': 'Have a question or need help? Our team is here for you.',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.send': 'Send Message',
    'login.title': 'Sign In',
    'login.sub': 'Access your AutoNode account.',
    'login.email': 'Email',
    'login.password': 'Password',
    'login.btn': 'Sign In',
    'login.noAccount': 'No account?',
    'login.register': 'Register',
    'signup.title': 'Create Account',
    'signup.sub': 'Join AutoNode — buy and sell with confidence.',
    'signup.name': 'Full Name',
    'signup.email': 'Email',
    'signup.password': 'Password',
    'signup.btn': 'Create Account',
    'signup.hasAccount': 'Already registered?',
    'signup.signIn': 'Sign In',
    'sell.title': 'List Your Car',
    'sell.sub': 'All fields marked * are required.',
    'contactModal.title': 'Seller Contact Info',
    'contactModal.name': 'Name',
    'contactModal.phone': 'Phone',
    'contactModal.location': 'Location',
    'contactModal.call': 'Call Seller',
    'contactModal.safety': '⚠ Always meet in a safe, public location.',
    'filter.model': 'Model',
    'filter.city': 'City',
    'filter.bodyStyle': 'Body Style',
    'filter.fuelType': 'Fuel Type',
    'filter.budget': 'Budget (EGP)',
    'filter.allModels': 'All Models',
    'filter.allCities': 'All Cities',
    'filter.allStyles': 'All Styles',
    'filter.allFuels': 'All Fuels',
    'filter.reset': '↺ Reset',
    'footer.desc': "Egypt's trusted peer-to-peer car marketplace. Buy and sell with complete confidence.",
    'footer.marketplace': 'Marketplace',
    'footer.newCars': 'New Cars',
    'footer.usedCars': 'Used Cars',
    'footer.browseAll': 'Browse All',
    'footer.electric': 'Electric Cars',
    'footer.company': 'Company',
    'footer.how': 'How It Works',
    'footer.contact': 'Contact Us',
    'footer.about': 'About AutoNode',
    'footer.support': 'Support',
    'footer.safety': 'Safety Tips',
    'footer.terms': 'Terms of Service',
    'footer.privacy': 'Privacy Policy',
    'footer.copyright': '© 2025 AutoNode — Peer-to-Peer Car Marketplace. All rights reserved.',
  },
  ar: {
    'overlay.sub': 'الطريق يبدأ من هنا',
    'nav.newCars': 'سيارات جديدة',
    'nav.usedCars': 'سيارات مستعملة',
    'nav.browseAll': 'تصفح الكل',
    'nav.howItWorks': 'كيف يعمل',
    'nav.contact': 'اتصل بنا',
    'nav.configurator': '⚙ مخصص السيارة',
    'nav.signIn': 'تسجيل الدخول',
    'nav.register': 'حساب جديد',
    'nav.listCar': '+ أضف سيارة',
    'hero.badge': 'أفضل سوق في مصر',
    'hero.sub': 'تواصل مباشرة مع البائعين. بدون عمولات. بدون رسوم مخفية.<br>فقط صفقات صادقة على السيارات التي تحبها.',
    'hero.explore': 'استكشف السيارات',
    'hero.sell': 'بيع سيارتي',
    'hero.listings': 'الإعلانات',
    'hero.fuelTypes': 'أنواع الوقود',
    'hero.commission': 'عمولة',
    'hero.searchPlaceholder': 'ابحث عن الماركة، الموديل، السنة…',
    'brands.label': 'تصفح حسب الماركة',
    'brands.title': 'الماركات الفاخرة',
    'fuel.label': 'تسوق حسب نوع الوقود',
    'fuel.title': 'اعثر على مجموعة الحركة المثالية',
    'fuel.petrol': 'بنزين',
    'fuel.petrolDesc': 'أداء كلاسيكي. تشكيلة واسعة من السيارات التي تعمل بالبنزين.',
    'fuel.browse': 'تصفح البنزين →',
    'fuel.diesel': 'ديزل',
    'fuel.dieselDesc': 'عزم دوران وكفاءة قصوى. مصممة للمسافات الطويلة والأحمال الثقيلة.',
    'fuel.browseDiesel': 'تصفح الديزل →',
    'fuel.electric': 'كهرباء',
    'fuel.electricDesc': 'انبعاثات صفرية، تسارع فوري. المستقبل الآن.',
    'fuel.browseElectric': 'تصفح الكهرباء →',
    'newCars.label': 'جديد تماماً',
    'newCars.title': 'سيارات جديدة',
    'newCars.viewAll': 'عرض كل الجديد →',
    'usedCars.label': 'مستعملة',
    'usedCars.title': 'سيارات مستعملة',
    'usedCars.viewAll': 'عرض كل المستعمل →',
    'listings.label': 'المخزون الكامل',
    'listings.title': 'جميع السيارات',
    'listings.noResults': 'لم يتم العثور على سيارات تطابق معاييرك.',
    'how.label': 'عملية بسيطة',
    'how.title': 'كيف يعمل أوتو نود',
    'how.step1Title': 'أضف سيارتك',
    'how.step1Desc': 'املأ التفاصيل: الماركة، الموديل، السنة، المسافة، نوع الوقود والسعر. يستغرق أقل من دقيقتين.',
    'how.step2Title': 'تصفح المشترين',
    'how.step2Desc': 'يبحث المشترون ويصفون حسب نوع الوقود، الماركة، الميزانية والحالة للعثور على ما يناسبهم.',
    'how.step3Title': 'تواصل',
    'how.step3Desc': 'ينقر المشترون على "الحصول على جهة الاتصال" للكشف عن معلومات البائع — اتصل أو واتساب مباشرة.',
    'how.step4Title': 'أغلق الصفقة',
    'how.step4Desc': 'التقي، افحص، واختتم. بدون عمولة — 100% من السعر لك.',
    'map.label': 'لمالكي الكهرباء',
    'map.title': 'محطات شحن EV القريبة',
    'contact.label': 'تواصل معنا',
    'contact.title': 'اتصل بنا',
    'contact.desc': 'هل لديك سؤال أو تحتاج مساعدة؟ فريقنا هنا من أجلك.',
    'contact.name': 'الاسم',
    'contact.email': 'البريد الإلكتروني',
    'contact.message': 'الرسالة',
    'contact.send': 'إرسال',
    'login.title': 'تسجيل الدخول',
    'login.sub': 'الوصول إلى حساب AutoNode الخاص بك.',
    'login.email': 'البريد الإلكتروني',
    'login.password': 'كلمة المرور',
    'login.btn': 'تسجيل الدخول',
    'login.noAccount': 'ليس لديك حساب؟',
    'login.register': 'سجل',
    'signup.title': 'إنشاء حساب',
    'signup.sub': 'انضم إلى AutoNode — اشترِ وبِع بثقة.',
    'signup.name': 'الاسم الكامل',
    'signup.email': 'البريد الإلكتروني',
    'signup.password': 'كلمة المرور',
    'signup.btn': 'إنشاء حساب',
    'signup.hasAccount': 'مسجل بالفعل؟',
    'signup.signIn': 'تسجيل الدخول',
    'sell.title': 'أضف سيارتك',
    'sell.sub': 'جميع الحقول التي تحتوي على * مطلوبة.',
    'contactModal.title': 'معلومات اتصال البائع',
    'contactModal.name': 'الاسم',
    'contactModal.phone': 'الهاتف',
    'contactModal.location': 'الموقع',
    'contactModal.call': 'اتصل بالبائع',
    'contactModal.safety': '⚠ دائماً تقابل في مكان عام آمن.',
    'filter.model': 'الموديل',
    'filter.city': 'المدينة',
    'filter.bodyStyle': 'نوع الهيكل',
    'filter.fuelType': 'نوع الوقود',
    'filter.budget': 'الميزانية (جنيه)',
    'filter.allModels': 'جميع الموديلات',
    'filter.allCities': 'جميع المدن',
    'filter.allStyles': 'جميع الأنواع',
    'filter.allFuels': 'جميع أنواع الوقود',
    'filter.reset': '↺ إعادة ضبط',
    'footer.desc': 'سوق السيارات الموثوق في مصر. اشترِ وبِع بثقة كاملة.',
    'footer.marketplace': 'السوق',
    'footer.newCars': 'سيارات جديدة',
    'footer.usedCars': 'سيارات مستعملة',
    'footer.browseAll': 'تصفح الكل',
    'footer.electric': 'سيارات كهربائية',
    'footer.company': 'الشركة',
    'footer.how': 'كيف يعمل',
    'footer.contact': 'اتصل بنا',
    'footer.about': 'عن AutoNode',
    'footer.support': 'الدعم',
    'footer.safety': 'نصائح السلامة',
    'footer.terms': 'شروط الخدمة',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.copyright': '© 2025 AutoNode — سوق السيارات بين الأفراد. جميع الحقوق محفوظة.',
  },
  fr: {
    'overlay.sub': 'LA ROUTE COMMENCE ICI',
    'nav.newCars': 'Voitures Neuves',
    'nav.usedCars': 'Voitures d\'Occasion',
    'nav.browseAll': 'Tout Parcourir',
    'nav.howItWorks': 'Comment Ça Marche',
    'nav.contact': 'Contact',
    'nav.configurator': '⚙ Configurateur',
    'nav.signIn': 'Connexion',
    'nav.register': 'S\'inscrire',
    'nav.listCar': '+ Ajouter',
    'hero.badge': 'LE MARCHÉ PREMIUM D\'ÉGYPTE',
    'hero.sub': 'Connectez-vous directement avec les vendeurs. Sans commissions. Sans frais cachés.<br>Juste des offres honnêtes sur les voitures que vous aimez.',
    'hero.explore': 'Explorer',
    'hero.sell': 'Vendre Ma Voiture',
    'hero.listings': 'Annonces',
    'hero.fuelTypes': 'Carburants',
    'hero.commission': 'Commission',
    'hero.searchPlaceholder': 'Rechercher marque, modèle, année…',
    'brands.label': 'Parcourir par Marque',
    'brands.title': 'Marques Premium',
    'fuel.label': 'Acheter par Carburant',
    'fuel.title': 'Trouvez Votre Motorisation',
    'fuel.petrol': 'Essence',
    'fuel.petrolDesc': 'Performance classique. Large sélection de véhicules essence.',
    'fuel.browse': 'Parcourir Essence →',
    'fuel.diesel': 'Diesel',
    'fuel.dieselDesc': 'Couple et efficacité maximum. Pour longs trajets et charges lourdes.',
    'fuel.browseDiesel': 'Parcourir Diesel →',
    'fuel.electric': 'Électrique',
    'fuel.electricDesc': 'Zéro émission, accélération instantanée. Le futur est maintenant.',
    'fuel.browseElectric': 'Parcourir Électrique →',
    'newCars.label': 'Neuf',
    'newCars.title': 'Voitures Neuves',
    'newCars.viewAll': 'Voir Tout Neuf →',
    'usedCars.label': 'Occasion',
    'usedCars.title': 'Voitures d\'Occasion',
    'usedCars.viewAll': 'Voir Tout Occasion →',
    'listings.label': 'Inventaire Complet',
    'listings.title': 'Toutes les Voitures',
    'listings.noResults': 'Aucune voiture trouvée.',
    'how.label': 'Processus Simple',
    'how.title': 'Comment Ça Marche',
    'how.step1Title': 'Listez Votre Voiture',
    'how.step1Desc': 'Remplissez les détails. Prend moins de 2 minutes.',
    'how.step2Title': 'Les Acheteurs Parcourent',
    'how.step2Desc': 'Recherche et filtres par carburant, marque, budget.',
    'how.step3Title': 'Connectez-vous',
    'how.step3Desc': 'Les acheteurs appuient pour révéler les infos du vendeur.',
    'how.step4Title': 'Concluez l\'Affaire',
    'how.step4Desc': 'Rencontrez, inspectez, finalisez. Zéro commission.',
    'map.label': 'Pour Propriétaires Électriques',
    'map.title': 'Stations de Recharge à Proximité',
    'contact.label': 'Contactez-Nous',
    'contact.title': 'Contact',
    'contact.desc': 'Une question ? Notre équipe est là.',
    'contact.name': 'Nom',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.send': 'Envoyer',
    'login.title': 'Connexion',
    'login.sub': 'Accédez à votre compte AutoNode.',
    'login.email': 'Email',
    'login.password': 'Mot de passe',
    'login.btn': 'Connexion',
    'login.noAccount': 'Pas de compte ?',
    'login.register': 'S\'inscrire',
    'signup.title': 'Créer un Compte',
    'signup.sub': 'Rejoignez AutoNode.',
    'signup.name': 'Nom Complet',
    'signup.email': 'Email',
    'signup.password': 'Mot de passe',
    'signup.btn': 'Créer',
    'signup.hasAccount': 'Déjà inscrit ?',
    'signup.signIn': 'Connexion',
    'sell.title': 'Listez Votre Voiture',
    'sell.sub': 'Champs * requis.',
    'contactModal.title': 'Coordonnées du Vendeur',
    'contactModal.name': 'Nom',
    'contactModal.phone': 'Téléphone',
    'contactModal.location': 'Lieu',
    'contactModal.call': 'Appeler',
    'contactModal.safety': '⚠ Rencontrez toujours dans un lieu public sûr.',
    'filter.model': 'Modèle',
    'filter.city': 'Ville',
    'filter.bodyStyle': 'Carrosserie',
    'filter.fuelType': 'Carburant',
    'filter.budget': 'Budget (EGP)',
    'filter.allModels': 'Tous',
    'filter.allCities': 'Toutes',
    'filter.allStyles': 'Tous',
    'filter.allFuels': 'Tous',
    'filter.reset': '↺ Réinit.',
    'footer.desc': 'Marché automobile de confiance en Égypte.',
    'footer.marketplace': 'Marché',
    'footer.newCars': 'Neuves',
    'footer.usedCars': 'Occasion',
    'footer.browseAll': 'Tout',
    'footer.electric': 'Électriques',
    'footer.company': 'Entreprise',
    'footer.how': 'Fonctionnement',
    'footer.contact': 'Contact',
    'footer.about': 'À Propos',
    'footer.support': 'Support',
    'footer.safety': 'Sécurité',
    'footer.terms': 'Conditions',
    'footer.privacy': 'Confidentialité',
    'footer.copyright': '© 2025 AutoNode — Tous droits réservés.',
  },
  de: {
    'overlay.sub': 'DIE STRASSE BEGINNT HIER',
    'nav.newCars': 'Neuwagen',
    'nav.usedCars': 'Gebrauchtwagen',
    'nav.browseAll': 'Alle Anzeigen',
    'nav.howItWorks': 'So Funktioniert\'s',
    'nav.contact': 'Kontakt',
    'nav.configurator': '⚙ Konfigurator',
    'nav.signIn': 'Anmelden',
    'nav.register': 'Registrieren',
    'nav.listCar': '+ Auto Einstellen',
    'hero.badge': 'ÄGYPTENS PREMIUM-MARKTPLATZ',
    'hero.sub': 'Direkt mit Verkäufern verbinden. Keine Provisionen. Keine versteckten Gebühren.<br>Nur ehrliche Angebote.',
    'hero.explore': 'Autos Entdecken',
    'hero.sell': 'Auto Verkaufen',
    'hero.listings': 'Anzeigen',
    'hero.fuelTypes': 'Kraftstoffe',
    'hero.commission': 'Provision',
    'hero.searchPlaceholder': 'Marke, Modell, Jahr suchen…',
    'brands.label': 'Nach Marke',
    'brands.title': 'Premium-Marken',
    'fuel.label': 'Nach Kraftstoff',
    'fuel.title': 'Finden Sie Ihren Antrieb',
    'fuel.petrol': 'Benzin',
    'fuel.petrolDesc': 'Klassische Leistung. Große Auswahl an Benzin-Fahrzeugen.',
    'fuel.browse': 'Benzin Durchsuchen →',
    'fuel.diesel': 'Diesel',
    'fuel.dieselDesc': 'Maximales Drehmoment und Effizienz.',
    'fuel.browseDiesel': 'Diesel Durchsuchen →',
    'fuel.electric': 'Elektro',
    'fuel.electricDesc': 'Null Emissionen, sofortige Beschleunigung.',
    'fuel.browseElectric': 'Elektro Durchsuchen →',
    'newCars.label': 'Neu',
    'newCars.title': 'Neuwagen',
    'newCars.viewAll': 'Alle Neuen →',
    'usedCars.label': 'Gebraucht',
    'usedCars.title': 'Gebrauchtwagen',
    'usedCars.viewAll': 'Alle Gebrauchten →',
    'listings.label': 'Gesamtbestand',
    'listings.title': 'Alle Autos',
    'listings.noResults': 'Keine passenden Autos gefunden.',
    'how.label': 'Einfacher Prozess',
    'how.title': 'So Funktioniert AutoNode',
    'how.step1Title': 'Auto Einstellen',
    'how.step1Desc': 'Details ausfüllen. Unter 2 Minuten.',
    'how.step2Title': 'Käufer Stöbern',
    'how.step2Desc': 'Suche und Filter nach Kraftstoff, Marke, Budget.',
    'how.step3Title': 'Verbinden',
    'how.step3Desc': 'Käufer tippen für Verkäufer-Infos.',
    'how.step4Title': 'Abschließen',
    'how.step4Desc': 'Treffen, prüfen, abschließen. Null Provision.',
    'map.label': 'Für Elektro-Besitzer',
    'map.title': 'Ladestationen in der Nähe',
    'contact.label': 'Kontakt',
    'contact.title': 'Kontaktieren Sie Uns',
    'contact.desc': 'Fragen? Unser Team ist für Sie da.',
    'contact.name': 'Name',
    'contact.email': 'E-Mail',
    'contact.message': 'Nachricht',
    'contact.send': 'Senden',
    'login.title': 'Anmelden',
    'login.sub': 'Zugang zu Ihrem Konto.',
    'login.email': 'E-Mail',
    'login.password': 'Passwort',
    'login.btn': 'Anmelden',
    'login.noAccount': 'Kein Konto?',
    'login.register': 'Registrieren',
    'signup.title': 'Konto Erstellen',
    'signup.sub': 'Werden Sie Mitglied.',
    'signup.name': 'Vollständiger Name',
    'signup.email': 'E-Mail',
    'signup.password': 'Passwort',
    'signup.btn': 'Erstellen',
    'signup.hasAccount': 'Bereits registriert?',
    'signup.signIn': 'Anmelden',
    'sell.title': 'Auto Einstellen',
    'sell.sub': '* Pflichtfelder.',
    'contactModal.title': 'Verkäufer-Kontakt',
    'contactModal.name': 'Name',
    'contactModal.phone': 'Telefon',
    'contactModal.location': 'Ort',
    'contactModal.call': 'Anrufen',
    'contactModal.safety': '⚠ Immer an sicherem Ort treffen.',
    'filter.model': 'Modell',
    'filter.city': 'Stadt',
    'filter.bodyStyle': 'Karosserie',
    'filter.fuelType': 'Kraftstoff',
    'filter.budget': 'Budget (EGP)',
    'filter.allModels': 'Alle',
    'filter.allCities': 'Alle',
    'filter.allStyles': 'Alle',
    'filter.allFuels': 'Alle',
    'filter.reset': '↺ Reset',
    'footer.desc': 'Vertrauenswürdiger Automarktplatz in Ägypten.',
    'footer.marketplace': 'Marktplatz',
    'footer.newCars': 'Neuwagen',
    'footer.usedCars': 'Gebrauchte',
    'footer.browseAll': 'Alle',
    'footer.electric': 'Elektro',
    'footer.company': 'Unternehmen',
    'footer.how': 'Funktionsweise',
    'footer.contact': 'Kontakt',
    'footer.about': 'Über Uns',
    'footer.support': 'Support',
    'footer.safety': 'Sicherheit',
    'footer.terms': 'AGB',
    'footer.privacy': 'Datenschutz',
    'footer.copyright': '© 2025 AutoNode — Alle Rechte vorbehalten.',
  },
  es: {
    'overlay.sub': 'EL CAMINO COMIENZA AQUÍ',
    'nav.newCars': 'Nuevos',
    'nav.usedCars': 'Usados',
    'nav.browseAll': 'Ver Todos',
    'nav.howItWorks': 'Cómo Funciona',
    'nav.contact': 'Contacto',
    'nav.configurator': '⚙ Configurador',
    'nav.signIn': 'Iniciar Sesión',
    'nav.register': 'Registrarse',
    'nav.listCar': '+ Publicar',
    'hero.badge': 'MERCADO PREMIUM DE EGIPTO',
    'hero.sub': 'Conecta directamente con vendedores. Sin comisiones. Sin cargos ocultos.<br>Solo tratos honestos.',
    'hero.explore': 'Explorar Coches',
    'hero.sell': 'Vender Mi Coche',
    'hero.listings': 'Anuncios',
    'hero.fuelTypes': 'Combustibles',
    'hero.commission': 'Comisión',
    'hero.searchPlaceholder': 'Buscar marca, modelo, año…',
    'brands.label': 'Por Marca',
    'brands.title': 'Marcas Premium',
    'fuel.label': 'Por Combustible',
    'fuel.title': 'Encuentra Tu Motorización',
    'fuel.petrol': 'Gasolina',
    'fuel.petrolDesc': 'Rendimiento clásico. Amplia selección.',
    'fuel.browse': 'Ver Gasolina →',
    'fuel.diesel': 'Diésel',
    'fuel.dieselDesc': 'Máximo par y eficiencia.',
    'fuel.browseDiesel': 'Ver Diésel →',
    'fuel.electric': 'Eléctrico',
    'fuel.electricDesc': 'Cero emisiones, aceleración instantánea.',
    'fuel.browseElectric': 'Ver Eléctrico →',
    'newCars.label': 'Nuevo',
    'newCars.title': 'Coches Nuevos',
    'newCars.viewAll': 'Ver Todos Nuevos →',
    'usedCars.label': 'Usado',
    'usedCars.title': 'Coches Usados',
    'usedCars.viewAll': 'Ver Todos Usados →',
    'listings.label': 'Inventario',
    'listings.title': 'Todos los Coches',
    'listings.noResults': 'Sin resultados.',
    'how.label': 'Proceso Simple',
    'how.title': 'Cómo Funciona',
    'how.step1Title': 'Publica Tu Coche',
    'how.step1Desc': 'Completa los detalles. Menos de 2 minutos.',
    'how.step2Title': 'Los Compradores Navegan',
    'how.step2Desc': 'Buscan y filtran por combustible, marca, presupuesto.',
    'how.step3Title': 'Conéctate',
    'how.step3Desc': 'Los compradores revelan los datos del vendedor.',
    'how.step4Title': 'Cierra el Trato',
    'how.step4Desc': 'Reúnete, inspecciona, finaliza. Cero comisión.',
    'map.label': 'Dueños Eléctricos',
    'map.title': 'Estaciones de Carga Cercanas',
    'contact.label': 'Contacto',
    'contact.title': 'Contáctanos',
    'contact.desc': '¿Preguntas? Estamos aquí.',
    'contact.name': 'Nombre',
    'contact.email': 'Email',
    'contact.message': 'Mensaje',
    'contact.send': 'Enviar',
    'login.title': 'Iniciar Sesión',
    'login.sub': 'Accede a tu cuenta.',
    'login.email': 'Email',
    'login.password': 'Contraseña',
    'login.btn': 'Entrar',
    'login.noAccount': '¿Sin cuenta?',
    'login.register': 'Regístrate',
    'signup.title': 'Crear Cuenta',
    'signup.sub': 'Únete a AutoNode.',
    'signup.name': 'Nombre Completo',
    'signup.email': 'Email',
    'signup.password': 'Contraseña',
    'signup.btn': 'Crear',
    'signup.hasAccount': '¿Ya registrado?',
    'signup.signIn': 'Iniciar Sesión',
    'sell.title': 'Publica Tu Coche',
    'sell.sub': '* Campos obligatorios.',
    'contactModal.title': 'Datos del Vendedor',
    'contactModal.name': 'Nombre',
    'contactModal.phone': 'Teléfono',
    'contactModal.location': 'Ubicación',
    'contactModal.call': 'Llamar',
    'contactModal.safety': '⚠ Reunirse en lugar público seguro.',
    'filter.model': 'Modelo',
    'filter.city': 'Ciudad',
    'filter.bodyStyle': 'Carrocería',
    'filter.fuelType': 'Combustible',
    'filter.budget': 'Presupuesto',
    'filter.allModels': 'Todos',
    'filter.allCities': 'Todas',
    'filter.allStyles': 'Todos',
    'filter.allFuels': 'Todos',
    'filter.reset': '↺ Reset',
    'footer.desc': 'Mercado de coches de confianza en Egipto.',
    'footer.marketplace': 'Mercado',
    'footer.newCars': 'Nuevos',
    'footer.usedCars': 'Usados',
    'footer.browseAll': 'Todos',
    'footer.electric': 'Eléctricos',
    'footer.company': 'Empresa',
    'footer.how': 'Funcionamiento',
    'footer.contact': 'Contacto',
    'footer.about': 'Sobre Nosotros',
    'footer.support': 'Soporte',
    'footer.safety': 'Seguridad',
    'footer.terms': 'Términos',
    'footer.privacy': 'Privacidad',
    'footer.copyright': '© 2025 AutoNode — Todos los derechos reservados.',
  },
  zh: {
    'overlay.sub': '旅程从这里开始',
    'nav.newCars': '新车',
    'nav.usedCars': '二手车',
    'nav.browseAll': '浏览全部',
    'nav.howItWorks': '如何运作',
    'nav.contact': '联系我们',
    'nav.configurator': '⚙ 配置器',
    'nav.signIn': '登录',
    'nav.register': '注册',
    'nav.listCar': '+ 发布车辆',
    'hero.badge': '埃及高端市场',
    'hero.sub': '直接与卖家联系。无佣金。无隐藏费用。<br>只有诚实的交易。',
    'hero.explore': '探索车辆',
    'hero.sell': '出售我的车',
    'hero.listings': '列表',
    'hero.fuelTypes': '燃料类型',
    'hero.commission': '佣金',
    'hero.searchPlaceholder': '搜索品牌、型号、年份…',
    'brands.label': '按品牌浏览',
    'brands.title': '高端品牌',
    'fuel.label': '按燃料类型购物',
    'fuel.title': '找到您的完美动力',
    'fuel.petrol': '汽油',
    'fuel.petrolDesc': '经典性能。广泛的汽油车选择。',
    'fuel.browse': '浏览汽油 →',
    'fuel.diesel': '柴油',
    'fuel.dieselDesc': '最大扭矩和效率。',
    'fuel.browseDiesel': '浏览柴油 →',
    'fuel.electric': '电动',
    'fuel.electricDesc': '零排放，即时加速。',
    'fuel.browseElectric': '浏览电动 →',
    'newCars.label': '全新',
    'newCars.title': '新车',
    'newCars.viewAll': '查看所有新车 →',
    'usedCars.label': '二手',
    'usedCars.title': '二手车',
    'usedCars.viewAll': '查看所有二手车 →',
    'listings.label': '全部库存',
    'listings.title': '所有车辆',
    'listings.noResults': '未找到匹配的车辆。',
    'how.label': '简单流程',
    'how.title': 'AutoNode 如何运作',
    'how.step1Title': '发布您的车',
    'how.step1Desc': '填写详细信息。不到2分钟。',
    'how.step2Title': '买家浏览',
    'how.step2Desc': '按燃料、品牌、预算搜索筛选。',
    'how.step3Title': '建立联系',
    'how.step3Desc': '买家点击获取卖家信息。',
    'how.step4Title': '完成交易',
    'how.step4Desc': '见面、检查、成交。零佣金。',
    'map.label': '电动车车主',
    'map.title': '附近充电站',
    'contact.label': '联系我们',
    'contact.title': '联系方式',
    'contact.desc': '有问题？我们在这里。',
    'contact.name': '姓名',
    'contact.email': '邮箱',
    'contact.message': '留言',
    'contact.send': '发送',
    'login.title': '登录',
    'login.sub': '访问您的账户。',
    'login.email': '邮箱',
    'login.password': '密码',
    'login.btn': '登录',
    'login.noAccount': '没有账户？',
    'login.register': '注册',
    'signup.title': '创建账户',
    'signup.sub': '加入 AutoNode。',
    'signup.name': '全名',
    'signup.email': '邮箱',
    'signup.password': '密码',
    'signup.btn': '创建',
    'signup.hasAccount': '已注册？',
    'signup.signIn': '登录',
    'sell.title': '发布您的车',
    'sell.sub': '* 必填字段。',
    'contactModal.title': '卖家联系方式',
    'contactModal.name': '姓名',
    'contactModal.phone': '电话',
    'contactModal.location': '地点',
    'contactModal.call': '致电',
    'contactModal.safety': '⚠ 始终在安全的公共场所见面。',
    'filter.model': '型号',
    'filter.city': '城市',
    'filter.bodyStyle': '车身',
    'filter.fuelType': '燃料',
    'filter.budget': '预算',
    'filter.allModels': '全部',
    'filter.allCities': '全部',
    'filter.allStyles': '全部',
    'filter.allFuels': '全部',
    'filter.reset': '↺ 重置',
    'footer.desc': '埃及值得信赖的汽车市场。',
    'footer.marketplace': '市场',
    'footer.newCars': '新车',
    'footer.usedCars': '二手车',
    'footer.browseAll': '全部',
    'footer.electric': '电动车',
    'footer.company': '公司',
    'footer.how': '运作方式',
    'footer.contact': '联系我们',
    'footer.about': '关于我们',
    'footer.support': '支持',
    'footer.safety': '安全提示',
    'footer.terms': '服务条款',
    'footer.privacy': '隐私政策',
    'footer.copyright': '© 2025 AutoNode — 版权所有。',
  }
};

// قاعدة بيانات للصور حسب الماركة والموديل

// ==========================================
//   DYNAMIC CAR IMAGES BY MAKE & MODEL
// ==========================================

// قاعدة بيانات كاملة للصور حسب الماركة والموديل
const carImageDatabase = {
  // BMW
  'BMW': {
    default: 'https://cdn.pixabay.com/photo/2016/04/01/12/03/bmw-1300680_1280.png',
    '530i': 'https://cdn.pixabay.com/photo/2016/09/26/19/25/bmw-1696998_1280.jpg',
    '320i': 'https://cdn.pixabay.com/photo/2015/01/19/13/51/bmw-604705_1280.jpg',
    'M4': 'https://cdn.pixabay.com/photo/2022/07/13/16/52/bmw-7319753_1280.jpg',
    'X5': 'https://cdn.pixabay.com/photo/2016/07/22/14/29/bmw-1534119_1280.jpg',
    'X6 M': 'https://cdn.pixabay.com/photo/2016/12/03/20/08/bmw-1880501_1280.jpg',
    'i7': 'https://cdn.pixabay.com/photo/2023/04/12/17/07/bmw-7920222_1280.jpg',
    'M8': 'https://cdn.pixabay.com/photo/2020/01/21/15/15/bmw-4783505_1280.jpg',
  },
  // Mercedes-Benz
  'Mercedes-Benz': {
    default: 'https://cdn.pixabay.com/photo/2018/02/04/21/46/mercedes-benz-3131247_1280.jpg',
    'E300': 'https://cdn.pixabay.com/photo/2019/07/29/18/42/mercedes-benz-4370391_1280.jpg',
    'S-Class': 'https://cdn.pixabay.com/photo/2019/03/28/11/04/mercedes-benz-4086750_1280.jpg',
    'G-Wagon': 'https://cdn.pixabay.com/photo/2016/03/05/20/31/mercedes-benz-1238868_1280.jpg',
    'AMG GT': 'https://cdn.pixabay.com/photo/2018/03/26/18/22/mercedes-benz-3262000_1280.jpg',
    'EQS': 'https://cdn.pixabay.com/photo/2021/12/10/16/16/mercedes-benz-6862137_1280.jpg',
    'GLE Coupe': 'https://cdn.pixabay.com/photo/2020/01/18/14/30/mercedes-4774732_1280.jpg',
  },
  // Audi
  'Audi': {
    default: 'https://cdn.pixabay.com/photo/2017/07/06/17/31/audi-2478307_1280.jpg',
    'A6': 'https://cdn.pixabay.com/photo/2018/02/21/12/42/audi-3170153_1280.jpg',
    'Q5': 'https://cdn.pixabay.com/photo/2017/11/29/15/33/audi-2986070_1280.jpg',
    'Q8 e-tron': 'https://cdn.pixabay.com/photo/2021/04/26/00/17/audi-6208727_1280.jpg',
    'RS7': 'https://cdn.pixabay.com/photo/2019/10/05/19/59/audi-4527585_1280.jpg',
    'e-tron GT': 'https://cdn.pixabay.com/photo/2021/04/26/00/17/audi-6208727_1280.jpg',
    'RS6': 'https://cdn.pixabay.com/photo/2016/10/18/15/55/audi-1749822_1280.jpg',
    'A8 L': 'https://cdn.pixabay.com/photo/2018/06/18/00/47/audi-3481349_1280.jpg',
    'Q8': 'https://cdn.pixabay.com/photo/2020/10/18/12/52/audi-5664856_1280.jpg',
  },
  // Toyota
  'Toyota': {
    default: 'https://cdn.pixabay.com/photo/2017/03/25/19/09/toyota-2173991_1280.jpg',
    'Corolla': 'https://cdn.pixabay.com/photo/2020/01/28/20/04/toyota-4800454_1280.jpg',
    'Fortuner': 'https://cdn.pixabay.com/photo/2022/06/04/12/04/toyota-fortuner-7241572_1280.jpg',
    'Camry': 'https://cdn.pixabay.com/photo/2018/07/17/17/10/toyota-camry-3544008_1280.jpg',
    'Land Cruiser': 'https://cdn.pixabay.com/photo/2018/04/08/15/30/land-cruiser-3301635_1280.jpg',
    'RAV4': 'https://cdn.pixabay.com/photo/2021/03/20/12/33/rav4-6109678_1280.jpg',
  },
  // Hyundai
  'Hyundai': {
    default: 'https://cdn.pixabay.com/photo/2017/03/30/15/33/hyundai-2188674_1280.jpg',
    'Tucson': 'https://cdn.pixabay.com/photo/2021/02/07/15/21/hyundai-5990695_1280.jpg',
    'Elantra': 'https://cdn.pixabay.com/photo/2020/06/27/13/44/hyundai-elantra-5345281_1280.jpg',
    'Santa Fe': 'https://cdn.pixabay.com/photo/2018/09/28/12/48/hyundai-3708774_1280.jpg',
    'Kona': 'https://cdn.pixabay.com/photo/2020/01/20/14/55/hyundai-4780341_1280.jpg',
  },
  // Tesla
  'Tesla': {
    default: 'https://cdn.pixabay.com/photo/2021/01/19/00/56/tesla-5931062_1280.jpg',
    'Model 3': 'https://cdn.pixabay.com/photo/2020/01/19/22/40/tesla-4777167_1280.jpg',
    'Model S': 'https://cdn.pixabay.com/photo/2019/11/18/09/57/tesla-4634148_1280.jpg',
    'Model X': 'https://cdn.pixabay.com/photo/2019/11/04/15/39/tesla-4601743_1280.jpg',
    'Model Y': 'https://cdn.pixabay.com/photo/2020/07/07/18/06/tesla-5380650_1280.jpg',
  },

  // BYD
  'BYD': {
    default: 'https://cdn.pixabay.com/photo/2023/01/27/10/32/byd-7747851_1280.jpg',
    'Seal': 'https://cdn.pixabay.com/photo/2023/09/25/19/35/byd-8275202_1280.jpg',
    'Atto 3': 'https://cdn.pixabay.com/photo/2023/08/14/15/03/byd-8190092_1280.jpg',
    'Han': 'https://cdn.pixabay.com/photo/2023/04/15/07/35/byd-7927411_1280.jpg',
    'Dolphin': 'https://cdn.pixabay.com/photo/2023/07/24/09/58/byd-8146713_1280.jpg',
  },
  // MG
  'MG': {
    default: 'https://cdn.pixabay.com/photo/2016/05/22/09/41/mg-1407884_1280.jpg',
    'ZS EV': 'https://cdn.pixabay.com/photo/2022/04/11/12/26/mg-7124978_1280.jpg',
    'MG5': 'https://cdn.pixabay.com/photo/2023/03/03/11/26/mg-7827728_1280.jpg',
    'HS': 'https://cdn.pixabay.com/photo/2022/02/25/12/15/mg-7033124_1280.jpg',
  },
  // Volkswagen
  'Volkswagen': {
    default: 'https://cdn.pixabay.com/photo/2016/11/08/10/47/volkswagen-1807892_1280.jpg',
    'Tiguan': 'https://cdn.pixabay.com/photo/2019/12/12/15/34/volkswagen-4691494_1280.jpg',
    'Golf': 'https://cdn.pixabay.com/photo/2020/03/05/12/23/volkswagen-4903961_1280.jpg',
    'Passat': 'https://cdn.pixabay.com/photo/2016/11/18/03/05/passat-1832859_1280.jpg',
    'Jetta': 'https://cdn.pixabay.com/photo/2018/04/13/21/48/jetta-3317799_1280.jpg',
  },
  // Kia
  'Kia': {
    default: 'https://cdn.pixabay.com/photo/2018/07/23/18/00/kia-3557647_1280.jpg',
    'Sportage': 'https://cdn.pixabay.com/photo/2022/09/22/19/56/kia-7471881_1280.jpg',
    'Cerato': 'https://cdn.pixabay.com/photo/2017/03/22/15/02/kia-2165258_1280.jpg',
    'Seltos': 'https://cdn.pixabay.com/photo/2021/07/22/19/01/kia-6487521_1280.jpg',
    'K5': 'https://cdn.pixabay.com/photo/2020/12/09/14/59/kia-5817834_1280.jpg',
  },
  // Nissan
  'Nissan': {
    default: 'https://cdn.pixabay.com/photo/2018/01/30/10/56/nissan-3118069_1280.jpg',
    'Sunny': 'https://cdn.pixabay.com/photo/2018/09/28/12/49/nissan-3708775_1280.jpg',
    'Altima': 'https://cdn.pixabay.com/photo/2018/09/19/07/10/nissan-3688078_1280.jpg',
    'Patrol': 'https://cdn.pixabay.com/photo/2018/04/08/15/30/patrol-3301634_1280.jpg',
    'X-Trail': 'https://cdn.pixabay.com/photo/2019/02/05/18/38/nissan-3977719_1280.jpg',
  },
  // Lynk & Co
  'Lynk & Co': {
    default: 'https://cdn.pixabay.com/photo/2022/05/31/13/24/lynkco-7234643_1280.jpg',
    '01': 'https://cdn.pixabay.com/photo/2022/05/31/13/24/lynkco-7234643_1280.jpg',
  },
  // Zeekr
  'Zeekr': {
    default: 'https://cdn.pixabay.com/photo/2023/02/08/08/37/zeekr-7775105_1280.jpg',
    '001': 'https://cdn.pixabay.com/photo/2023/02/08/08/37/zeekr-7775105_1280.jpg',
  },
  // Dongfeng
  'Dongfeng': {
    default: 'https://cdn.pixabay.com/photo/2023/04/26/10/45/car-7951507_1280.jpg',
    'MAGE': 'https://cdn.pixabay.com/photo/2023/04/26/10/45/car-7951507_1280.jpg',
  },
  // Changan
  'Changan': {
    default: 'https://cdn.pixabay.com/photo/2022/02/13/12/13/car-7010908_1280.jpg',
    'CS55 Plus': 'https://cdn.pixabay.com/photo/2022/02/13/12/13/car-7010908_1280.jpg',
  },
  // GAC
  'GAC': {
    default: 'https://cdn.pixabay.com/photo/2021/11/17/15/55/suv-6804525_1280.jpg',
    'GS8': 'https://cdn.pixabay.com/photo/2021/11/17/15/55/suv-6804525_1280.jpg',
  },
  // Arcfox
  'Arcfox': {
    default: 'https://cdn.pixabay.com/photo/2023/04/26/10/45/car-7951507_1280.jpg',
    'Alpha S': 'https://cdn.pixabay.com/photo/2023/04/26/10/45/car-7951507_1280.jpg',
  },
  // Chevrolet
  'Chevrolet': {
    default: 'https://cdn.pixabay.com/photo/2017/03/28/12/10/chevrolet-2181390_1280.jpg',
    'Captiva': 'https://cdn.pixabay.com/photo/2017/03/28/12/10/chevrolet-2181390_1280.jpg',
  },
  // SEAT
  'SEAT': {
    default: 'https://cdn.pixabay.com/photo/2017/11/30/13/52/seat-2989138_1280.jpg',
    'Tarraco': 'https://cdn.pixabay.com/photo/2019/11/25/18/42/seat-4653151_1280.jpg',
  },
  // Daewoo
  'Daewoo': {
    default: 'https://cdn.pixabay.com/photo/2016/05/22/09/41/mg-1407884_1280.jpg',
    'Gentra': 'https://cdn.pixabay.com/photo/2015/09/02/12/33/pickup-918547_1280.jpg',
  },
  // Rolls-Royce
  'Rolls-Royce': {
    default: 'https://cdn.pixabay.com/photo/2016/08/20/12/15/rolls-royce-1607305_1280.jpg',
    'Phantom': 'https://cdn.pixabay.com/photo/2016/08/20/12/15/rolls-royce-1607305_1280.jpg',
    'Ghost': 'https://cdn.pixabay.com/photo/2019/10/15/19/23/rolls-royce-4553780_1280.jpg',
    'Cullinan': 'https://cdn.pixabay.com/photo/2020/01/29/16/48/rolls-royce-4803389_1280.jpg',
    'Spectre': 'https://cdn.pixabay.com/photo/2023/10/15/18/48/rolls-royce-8316836_1280.jpg',
  },
  // Bentley
  'Bentley': {
    default: 'https://cdn.pixabay.com/photo/2018/03/26/21/20/bentley-3262125_1280.jpg',
    'Continental GT': 'https://cdn.pixabay.com/photo/2020/03/22/14/50/bentley-4957655_1280.jpg',
    'Flying Spur': 'https://cdn.pixabay.com/photo/2017/11/09/01/27/bentley-2932178_1280.jpg',
    'Bentayga': 'https://cdn.pixabay.com/photo/2019/04/11/10/23/bentley-4120561_1280.jpg',
  },
  // Default fallback images by body style
  defaultByBodyStyle: {
    'Sedan': 'https://cdn.pixabay.com/photo/2016/02/13/13/11/sedan-1197854_1280.jpg',
    'SUV': 'https://cdn.pixabay.com/photo/2018/01/13/23/08/suv-3080788_1280.jpg',
    'Coupe': 'https://cdn.pixabay.com/photo/2018/02/21/12/42/audi-3170153_1280.jpg',
    'Hatchback': 'https://cdn.pixabay.com/photo/2016/11/14/09/14/honda-1823389_1280.jpg',
    'Pickup': 'https://cdn.pixabay.com/photo/2015/09/02/12/33/pickup-918547_1280.jpg',
    'Wagon': 'https://cdn.pixabay.com/photo/2016/03/15/21/36/mercedes-1258965_1280.jpg',
    'Convertible': 'https://cdn.pixabay.com/photo/2016/01/19/16/56/mercedes-1149389_1280.jpg',
  }
};

// ... باقي الموديلات
function getCarImage(car) {
  // لو فيه صور مرفوعة من المستخدم، استخدمها
  if (car.images && car.images.length > 0 && !car.images[0].includes('unsplash')) {
    return car.images[0];
  }

  const make = car.make;
  const model = car.model;



  
  // جيب الصورة حسب الماركة والموديل
  if (carImageDatabase[make]) {
    if (carImageDatabase[make][model]) {
      return carImageDatabase[make][model];
    }
    if (carImageDatabase[make].default) {
      return carImageDatabase[make].default;
    }
  }

  // صورة احتياطية
  return 'https://cdn.pixabay.com/photo/2016/11/29/13/04/car-1869742_1280.jpg';
}
// ... باقي الماركات;

// ---- EXPANDED LISTINGS DATA ----
var listings = [];

var nextId = 40;

// ---- LANGUAGE SYSTEM ----
let currentLanguage = 'en';

function changeLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('autoNodeLang', lang);
  applyTranslations(lang);
  updatePlaceholders(lang);
  document.documentElement.lang = lang;
}

function applyTranslations(lang) {
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });
}

function updatePlaceholders(lang) {
  const elements = document.querySelectorAll('[data-i18n-placeholder]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[lang] && translations[lang][key]) {
      el.placeholder = translations[lang][key].replace(/<br>/g, ' ');
    }
  });
}

function initLanguage() {
  const saved = localStorage.getItem('autoNodeLang') || 'en';
  currentLanguage = saved;
  const select = document.getElementById('language-select');
  if (select) select.value = saved;
  applyTranslations(saved);
  updatePlaceholders(saved);
  document.documentElement.lang = saved;
  // Update RTL
  if (saved === 'ar') {
    document.documentElement.dir = 'rtl';
  } else {
    document.documentElement.dir = 'ltr';
  }
}

// Override original changeLanguage to use parameter
window.changeLanguage = changeLanguage;


// ==========================================
//   SCROLL ANIMATION
// ==========================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.08 });

function applyScrollAnimation() {
  document.querySelectorAll('.car-card').forEach(card => observer.observe(card));
}

// ==========================================
//   RENDER CARDS (with gallery support)
// ==========================================
function createCarCard(car) {
  const card = document.createElement('div');
  card.className = 'car-card';

  // استخدام الصورة الصحيحة للعربية
  const carImage = getCarImage(car);
  const images = car.images && car.images.length > 0 ? car.images : [carImage];
  const primaryImage = images[0];

  const fuelClass = car.fuel ? `fuel-badge-${car.fuel}` : '';
  const fuelLabel = car.fuel || '';
  // ... باقي الكود كما هو في الشرح السابق


  card.innerHTML = `
    <div class="card-top" onclick="openGallery(${car.id})">
      <span class="condition-badge badge-${car.condition}">${car.condition}</span>
      ${car.fuel ? `<span class="fuel-badge ${fuelClass}">${fuelLabel}</span>` : ''}
      ${images.length > 1 ? `<span class="gallery-badge"><i class="fas fa-images"></i> ${images.length}</span>` : ''}
      <img src="${primaryImage}" alt="${car.make} ${car.model}" class="car-image" loading="lazy" />
      <div class="card-image-overlay"></div>
      <div class="card-image-nav">
        <span class="image-nav-dot active"></span>
        ${images.length > 1 ? `<span class="image-nav-dot"></span><span class="image-nav-dot"></span>` : ''}
      </div>
    </div>
    <div class="card-body">
      <h4>${car.make} ${car.model}</h4>
      <div class="card-year">${car.year} ${car.color ? `· ${car.color}` : ''}</div>
      <div class="card-specs">
        <div class="spec"><label>Mileage</label><span>${car.mileage.toLocaleString()} km</span></div>
        <div class="spec"><label>Condition</label><span>${car.condition}</span></div>
        ${car.fuel ? `<div class="spec"><label>Fuel</label><span>${car.fuel}</span></div>` : ''}
        <div class="spec"><label>Location</label><span>${car.location.split(',')[0]}</span></div>
        ${car.transmission ? `<div class="spec"><label>Trans</label><span>${car.transmission}</span></div>` : ''}
      </div>
      <div class="card-price">EGP ${car.price.toLocaleString()}</div>
      <div class="card-location">📍 ${car.location}</div>
      ${car.desc ? `<div class="card-desc">${car.desc}</div>` : ''}
      ${car.interiorColor ? `<div class="card-interior">🪑 Interior: ${car.interiorColor}</div>` : ''}
    </div>
    <div class="card-footer">
      <button class="btn-contact" onclick="event.stopPropagation(); showContact(${car.id})">Get Contact 📞</button>
      <button class="btn-gallery" onclick="event.stopPropagation(); openGallery(${car.id})">🖼</button>
      ${(window.currentUser && (window.currentUser.role === 'admin' || window.currentUser.id == car.user_id)) 
          ? `<button class="btn-delete" onclick="event.stopPropagation(); deleteListing(${car.id})" title="Remove listing">🗑</button>` 
          : ''}
    </div>
  `;
  return card;
}

function renderListings(list) {
  const grid = document.getElementById('listings-grid');
  const noResults = document.getElementById('no-results');
  const count = document.getElementById('car-count');
  if (!grid) return;
  grid.innerHTML = '';
  if (count) count.textContent = list.length;
  if (list.length === 0) {
    if (noResults) noResults.style.display = 'block';
    return;
  }
  if (noResults) noResults.style.display = 'none';
  list.forEach(car => grid.appendChild(createCarCard(car)));
  applyScrollAnimation();
}

function renderNewCars() {
  const grid = document.getElementById('new-cars-grid');
  if (!grid) return;
  const newCars = listings.filter(c => c.condition === 'New').slice(0, 4);
  grid.innerHTML = '';
  newCars.forEach(car => grid.appendChild(createCarCard(car)));
  applyScrollAnimation();
}

function renderUsedCars() {
  const grid = document.getElementById('used-cars-grid');
  if (!grid) return;
  const used = listings.filter(c => c.condition !== 'New').slice(0, 4);
  grid.innerHTML = '';
  used.forEach(car => grid.appendChild(createCarCard(car)));
  applyScrollAnimation();
}

// ==========================================
//   IMAGE GALLERY (Hatla2ee / Dubizzle style)
// ==========================================
let galleryImages = [];
let currentGalleryIndex = 0;

function openGallery(carId) {
  const car = listings.find(c => c.id === carId);
  if (!car) return;

  let images = car.images || (car.image ? [car.image] : []);

  if (images.length === 0 || (images[0] && images[0].includes('unsplash'))) {
    const correctImage = getCarImage(car);
    images = [correctImage];
  }

  galleryImages = images;
  // ... باقي الكود


  const galleryModal = document.getElementById('gallery-modal');
  const mainImg = document.getElementById('gallery-img');
  const thumbnails = document.getElementById('gallery-thumbnails');
  const counter = document.getElementById('gallery-counter');

  if (!galleryModal || !mainImg || !thumbnails || !counter) return;

  updateGalleryImage();

  // Build thumbnails
  thumbnails.innerHTML = '';
  galleryImages.forEach((img, index) => {
    const thumb = document.createElement('div');
    thumb.className = `gallery-thumb ${index === 0 ? 'active' : ''}`;
    thumb.innerHTML = `<img src="${img}" alt="Image ${index + 1}" />`;
    thumb.onclick = () => {
      currentGalleryIndex = index;
      updateGalleryImage();
    };
    thumbnails.appendChild(thumb);
  });

  galleryModal.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Keyboard navigation
  document.addEventListener('keydown', handleGalleryKeydown);
}

function closeGallery() {
  const galleryModal = document.getElementById('gallery-modal');
  if (galleryModal) galleryModal.classList.remove('open');
  document.body.style.overflow = '';
  document.removeEventListener('keydown', handleGalleryKeydown);
}

function navigateGallery(direction) {
  if (galleryImages.length === 0) return;
  currentGalleryIndex += direction;
  if (currentGalleryIndex < 0) currentGalleryIndex = galleryImages.length - 1;
  if (currentGalleryIndex >= galleryImages.length) currentGalleryIndex = 0;
  updateGalleryImage();
}

function updateGalleryImage() {
  const mainImg = document.getElementById('gallery-img');
  const counter = document.getElementById('gallery-counter');
  const thumbnails = document.getElementById('gallery-thumbnails');

  if (mainImg) {
    mainImg.src = galleryImages[currentGalleryIndex];
    mainImg.onerror = function () {
      this.src = 'https://cdn.pixabay.com/photo/2016/11/29/13/04/car-1869742_1280.jpg';
    };
  }
  // ... باقي الكود زي ما هو
}


function handleGalleryKeydown(e) {
  if (e.key === 'Escape') closeGallery();
  if (e.key === 'ArrowLeft') navigateGallery(-1);
  if (e.key === 'ArrowRight') navigateGallery(1);
}
function updateAllListingsImages() {
  listings = listings.map(car => {
    if (car.images && car.images[0] && car.images[0].includes('unsplash')) {
      const newImage = getCarImage(car);
      return {
        ...car,
        images: [newImage],
        image: newImage
      };
    }
    return car;
  });

  localStorage.setItem('autoNodeListings', JSON.stringify(listings));
}
// Close gallery on background click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('gallery-modal-bg')) {
    closeGallery();
  }
});

// ==========================================
//   MULTIPLE PHOTO UPLOAD
// ==========================================
let uploadedPhotos = [];

function handlePhotoUpload(input) {
  const files = Array.from(input.files);
  const previews = document.getElementById('photo-previews');

  if (!previews) return;

  // Limit to 10 photos
  if (uploadedPhotos.length + files.length > 10) {
    alert('Maximum 10 photos allowed');
    return;
  }

  files.forEach(file => {
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      uploadedPhotos.push(e.target.result);
      renderPhotoPreviews();
    };
    reader.readAsDataURL(file);
  });
}

function renderPhotoPreviews() {
  const previews = document.getElementById('photo-previews');
  if (!previews) return;

  previews.innerHTML = uploadedPhotos.map((photo, index) => `
    <div class="photo-preview-item">
      <img src="${photo}" alt="Photo ${index + 1}" />
      <button class="photo-remove-btn" onclick="removePhoto(${index})">✕</button>
      <span class="photo-index">${index + 1}</span>
    </div>
  `).join('');
}

function removePhoto(index) {
  uploadedPhotos.splice(index, 1);
  renderPhotoPreviews();
}

// ==========================================
//   CAR CONFIGURATOR
// ==========================================
let configuratorState = {
  brand: '',
  model: '',
  exterior: '',
  interior: '',
  wheels: '',
  trim: '',
  angle: 'front'
};

const configuratorModels = {
  'Porsche': ['911 Carrera', 'Taycan', 'Cayenne', 'Panamera', 'Macan'],
  'BMW': ['M4', 'X5', 'i7', 'M8', 'X6 M'],
  'Mercedes-Benz': ['S-Class', 'G-Wagon', 'AMG GT', 'EQS', 'GLE Coupe'],
  'Audi': ['RS7', 'Q8', 'e-tron GT', 'RS6', 'A8 L'],
  'Rolls-Royce': ['Phantom', 'Ghost', 'Cullinan', 'Spectre'],
  'Bentley': ['Continental GT', 'Flying Spur', 'Bentayga'],
};

function updateConfigurator() {
  const brand = document.getElementById('config-brand')?.value || '';
  const model = document.getElementById('config-model')?.value || '';
  const exterior = document.querySelector('#exterior-colors .color-swatch.selected')?.dataset.color || '';
  const interior = document.querySelector('#interior-colors .color-swatch.selected')?.dataset.color || '';
  const wheels = document.getElementById('config-wheels')?.value || '';
  const trim = document.getElementById('config-trim')?.value || '';

  configuratorState = { brand, model, exterior, interior, wheels, trim, angle: configuratorState.angle };

  // Update model dropdown
  if (brand && configuratorModels[brand]) {
    const modelSelect = document.getElementById('config-model');
    if (modelSelect) {
      modelSelect.innerHTML = '<option value="">Select Model</option>' +
        configuratorModels[brand].map(m => `<option value="${m}">${m}</option>`).join('');
    }
  }

  updateConfiguratorDisplay();
}

function selectColor(type, color, element) {
  const container = document.getElementById(`${type}-colors`);
  if (container) {
    container.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('selected'));
    element.classList.add('selected');
  }
  updateConfigurator();
}

function changeCarAngle(angle) {
  configuratorState.angle = angle;
  document.querySelectorAll('.config-angle-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`[data-angle="${angle}"]`)?.classList.add('active');
  updateConfiguratorDisplay();
}

function updateConfiguratorDisplay() {
  const display = document.getElementById('configurator-display');
  const summary = document.getElementById('summary-content');

  if (!display || !summary) return;

  // Update display placeholder
  const { brand, model, exterior, interior, wheels, trim, angle } = configuratorState;

  if (brand && model) {
    display.innerHTML = `
      <div class="configurator-preview" style="
        background: linear-gradient(135deg, ${getConfigColor(exterior)}, transparent 70%);
        border: 2px solid rgba(200,169,110,0.3);
      ">
        <div class="configurator-car-${angle}">
          <i class="fas fa-car" style="
            font-size: 6rem;
            color: ${getConfigColor(exterior)};
            text-shadow: 0 10px 40px rgba(0,0,0,0.5);
          "></i>
        </div>
        <div class="configurator-label">
          <h3>${brand} ${model}</h3>
          <span>${exterior || 'Custom'} · ${interior || 'Custom Interior'} · ${wheels || 'Standard Wheels'}</span>
        </div>
      </div>
    `;
  } else {
    display.innerHTML = `
      <div class="configurator-placeholder">
        <i class="fas fa-car"></i>
        <span>Configure your car to see the preview</span>
      </div>
    `;
  }

  // Update summary
  if (brand && model) {
    summary.innerHTML = `
      <div class="summary-item"><strong>Brand:</strong> ${brand}</div>
      <div class="summary-item"><strong>Model:</strong> ${model}</div>
      <div class="summary-item"><strong>Exterior:</strong> <span style="display:inline-block;width:16px;height:16px;background:${getConfigColor(exterior)};border-radius:50%;vertical-align:middle;margin-right:6px;"></span>${exterior || 'Not selected'}</div>
      <div class="summary-item"><strong>Interior:</strong> ${interior || 'Not selected'}</div>
      <div class="summary-item"><strong>Wheels:</strong> ${wheels || 'Standard'}</div>
      <div class="summary-item"><strong>Trim:</strong> ${trim || 'Base'}</div>
      <div class="summary-item"><strong>View:</strong> ${angle.charAt(0).toUpperCase() + angle.slice(1)}</div>
    `;
  } else {
    summary.innerHTML = '<p>Select options to see your configuration</p>';
  }
}

function getConfigColor(colorName) {
  const colorMap = {
    'Black': '#0a0a0a',
    'White': '#f5f5f7',
    'Silver': '#c0c0c0',
    'Navy Blue': '#1a1a6c',
    'Dark Red': '#8b0000',
    'British Green': '#1b5e20',
    'Gold': '#b8860b',
    'Grey': '#4a4a4a',
  };
  return colorMap[colorName] || '#333';
}

function saveConfiguration() {
  const { brand, model, exterior, interior, wheels, trim } = configuratorState;
  if (!brand || !model) {
    alert('Please select at least a brand and model.');
    return;
  }

  // Pre-fill the sell form
  document.getElementById('f-make') && (document.getElementById('f-make').value = brand);
  document.getElementById('f-model') && (document.getElementById('f-model').value = model);
  document.getElementById('f-color') && (document.getElementById('f-color').value = exterior);
  document.getElementById('f-interiorColor') && (document.getElementById('f-interiorColor').value = interior);

  alert(`Configuration saved!\n${brand} ${model}\nExterior: ${exterior}\nInterior: ${interior}\nWheels: ${wheels}\nTrim: ${trim}`);

  // Scroll to sell modal or form
  document.getElementById('sell-modal')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

// ==========================================
//   FILTER FUNCTIONS
// ==========================================
function filterListings() {
  const search = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const make = document.getElementById('filterMake')?.value || '';
  const year = document.getElementById('filterYear')?.value || '';
  const price = document.getElementById('filterPrice')?.value || '';
  const cond = document.getElementById('filterCondition')?.value || '';

  const result = listings.filter(car => {
    const matchSearch = (car.make + ' ' + car.model + ' ' + car.year).toLowerCase().includes(search);
    const matchMake = !make || car.make === make;
    const matchYear = !year || car.year == year;
    const matchPrice = !price || car.price <= parseInt(price);
    const matchCond = !cond || car.condition === cond;
    return matchSearch && matchMake && matchYear && matchPrice && matchCond;
  });

  renderListings(result);
}

function resetFilters() {
  ['searchInput', 'filterMake', 'filterYear', 'filterPrice', 'filterCondition'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  renderListings(listings);
}

function filterMenuListings() {
  const model = document.getElementById('filterModel')?.value || '';
  const city = document.getElementById('filterCity')?.value || '';
  const body = document.getElementById('filterBody')?.value || '';
  const fuel = document.getElementById('filterFuel')?.value || '';
  const budget = document.getElementById('filterBudget')?.value || '';

  const result = listings.filter(car => {
    const matchModel = !model || car.model === model;
    const matchCity = !city || car.location.includes(city);
    const matchBody = !body || (car.bodyStyle && car.bodyStyle === body);
    const matchFuel = !fuel || car.fuel === fuel;
    const matchBudget = !budget || car.price <= parseInt(budget);
    return matchModel && matchCity && matchBody && matchFuel && matchBudget;
  });

  renderListings(result);
  document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });
}

function resetMenuFilters() {
  ['filterModel', 'filterCity', 'filterBody', 'filterFuel', 'filterBudget'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  renderListings(listings);
}

function filterByFuel(fuelType) {
  const fuelSelect = document.getElementById('filterFuel');
  if (fuelSelect) fuelSelect.value = fuelType;
  filterMenuListings();
  document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });
}

function filterByConditionTab(cond) {
  if (cond === 'used') {
    const result = listings.filter(c => c.condition !== 'New');
    renderListings(result);
  } else {
    const condSelect = document.getElementById('filterCondition');
    if (condSelect) condSelect.value = cond;
    filterListings();
  }
  setTimeout(() => document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' }), 100);
}

// ==========================================
//   POPULATE FILTER DROPDOWNS
// ==========================================
function populateFilters() {
  const makes = [...new Set(listings.map(c => c.make))].sort();
  const years = [...new Set(listings.map(c => c.year))].sort((a, b) => b - a);

  const makeSelect = document.getElementById('filterMake');
  if (makeSelect) {
    makeSelect.innerHTML = '<option value="">All Makes</option>';
    makes.forEach(m => makeSelect.innerHTML += `<option value="${m}">${m}</option>`);
  }

  const yearSelect = document.getElementById('filterYear');
  if (yearSelect) {
    yearSelect.innerHTML = '<option value="">All Years</option>';
    years.forEach(y => yearSelect.innerHTML += `<option value="${y}">${y}</option>`);
  }
}

function populateMenuFilters() {
  const modelSelect = document.getElementById('filterModel');
  const citySelect = document.getElementById('filterCity');

  if (modelSelect) {
    const models = [...new Set(listings.map(c => c.model))].sort();
    modelSelect.innerHTML = '<option value="">All Models</option>';
    models.forEach(m => modelSelect.innerHTML += `<option value="${m}">${m}</option>`);
  }

  if (citySelect) {
    const cities = [...new Set(listings.map(c => c.location.split(',')[0]))].sort();
    citySelect.innerHTML = '<option value="">All Cities</option>';
    cities.forEach(c => citySelect.innerHTML += `<option value="${c}">${c}</option>`);
  }
}

// ==========================================
//   BRAND CATEGORIES (with all logos)
// ==========================================
function populateCategories() {
  const grid = document.getElementById('categories-grid');
  if (!grid) return;

  // روابط صور حقيقية من Wikimedia ومواقع موثوقة
  const brandLogos = {
    // الماركات الفاخرة / الأوروبية
    "BMW": "https://1000logos.net/wp-content/uploads/2018/02/BMW-Logo-768x432.png",
    "Mercedes-Benz": "https://upload.wikimedia.org/wikipedia/commons/9/90/Mercedes-Logo.svg",
    "Audi": "https://upload.wikimedia.org/wikipedia/commons/9/92/Audi-Logo_2016.svg",
    "Volkswagen": "https://upload.wikimedia.org/wikipedia/commons/6/6d/Volkswagen_logo_2019.svg",
    "Porsche": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Porsche_logo.svg",
    "SEAT": "https://upload.wikimedia.org/wikipedia/commons/c/cb/SEAT_logo_%282012%29.png",

    // الماركات الآسيوية
    "Toyota": "https://1000logos.net/wp-content/uploads/2021/04/Toyota-logo-768x432.png",
    "Hyundai": "https://wallpaperaccess.com/full/2216144.png",
    "Kia": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Kia_logo.svg",
    "Nissan": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Nissan_logo.svg",
    "Mitsubishi": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Mitsubishi_logo.svg",

    // السيارات الكهربائية والصينية - صور من مصادر خارجية
    "Tesla": "https://1000logos.net/wp-content/uploads/2021/04/Tesla-logo.png",
    "BYD": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/BYD_Company%2C_Ltd._-_Logo.svg/1920px-BYD_Company%2C_Ltd._-_Logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20230225222436",
    "MG": "https://upload.wikimedia.org/wikipedia/commons/f/f9/MG_1952_logo.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
    "Zeekr": "https://1000logos.net/wp-content/uploads/2021/04/Zeekr-logo-500x233.png",
    "Lynk & Co": "https://upload.wikimedia.org/wikipedia/commons/9/95/Lynk_%26_Co_2016_logo.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",

    // العلامات الصينية الجديدة - صور حقيقية
    "Arcfox": "https://static.wixstatic.com/media/f2bf43_fab3a2746cf74432a9799a357d92cb38~mv2.png/v1/fill/w_576,h_602,al_c,lg_1,q_85,enc_avif,quality_auto/Arcfox%20logo.png",
    "Changan": "https://listcarbrands.com/wp-content/uploads/2024/04/Changan-Logo-2013.png",
    "GAC": "https://www.freelogovectors.net/wp-content/uploads/2025/06/gac_motor_logo-freelogovectors.net_-1536x960.png",
    "Dongfeng": "https://www.sayarti.tn/wp-content/uploads/2019/05/Dongfeng-logo.png",
    "Daewoo": "https://1000logos.net/wp-content/uploads/2020/04/Daewoo-Logo-768x432.png",

    // أمريكية
    "Chevrolet": "https://th.bing.com/th/id/R.c8fa15b900dff0cf8600a9dbd658a474?rik=uBzJvrQAwfaZHw&pid=ImgRaw&r=0",
  };

  const makes = [...new Set(listings.map(c => c.make))].sort();
  grid.innerHTML = '';

  makes.forEach(make => {
    const card = document.createElement('div');
    card.className = 'category-card';

    let logo = brandLogos[make];

    // لو مفيش شعار للماركة، استخدم صورة احتياطية من placekitten
    if (!logo) {
      logo = `https://placehold.co/52x52/1e2128/c8a96e?text=${make.substring(0, 3).toUpperCase()}`;
    }

    card.innerHTML = `
      <img src="${logo}" alt="${make}" 
           style="width: 52px; height: 52px; object-fit: contain; filter: brightness(0) invert(1);"
           onerror="this.onerror=null; this.src='https://placehold.co/52x52/1e2128/c8a96e?text=${make.substring(0, 3).toUpperCase()}';" />
      <span>${make}</span>
    `;

    card.addEventListener('click', () => {
      const makeSelect = document.getElementById('filterMake');
      if (makeSelect) makeSelect.value = make;
      filterListings();
      document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });
    });
    grid.appendChild(card);
  });
}


// ==========================================
//   HERO STATS COUNTER
// ==========================================
function updateStats() {
  const el = document.getElementById('stat-total');
  if (el) el.textContent = listings.length;
}

// ==========================================
//   SHOW CONTACT MODAL
// ==========================================
function showContact(id) {
  const car = listings.find(c => c.id === id);
  if (!car) return;

  document.getElementById('contact-car-title').textContent = `${car.year} ${car.make} ${car.model}`;
  document.getElementById('contact-name-display').textContent = car.name;
  document.getElementById('contact-phone').textContent = car.phone;
  document.getElementById('contact-location').textContent = car.location;
  document.getElementById('call-btn').href = 'tel:' + car.phone;
  document.getElementById('whatsapp-btn').href =
    `https://wa.me/2${car.phone}?text=Hi, I'm interested in your ${car.year} ${car.make} ${car.model}`;

  openModal('contact-modal');
}

// ==========================================
//   DELETE LISTING
// ==========================================
async function deleteListing(id) {
  if (!confirm('Remove this listing?')) return;

  // Try to delete from backend
  try {
    const res = await fetch('delete_car.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ car_id: id }),
    });
    const data = await res.json();
    
    // Stop and alert if the backend says no (e.g. not owner/admin)
    if (!data.success) {
      alert(data.message || 'Could not delete listing.');
      return;
    }
  } catch (err) {
    alert('Server not reachable. Could not delete.');
    return;
  }

  listings = listings.filter(c => c.id !== id);
  populateFilters();
  populateMenuFilters();
  populateCategories();
  filterListings();
  renderNewCars();
  renderUsedCars();
  updateStats();
}

// ==========================================
//   SUBMIT NEW LISTING (with multiple photos)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('list-car-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      submitListing();
    });
  }
});

async function submitListing() {
  const make = document.getElementById('f-make')?.value.trim();
  const model = document.getElementById('f-model')?.value.trim();
  const year = parseInt(document.getElementById('f-year')?.value);
  const price = parseInt(document.getElementById('f-price')?.value);
  const fuel = document.getElementById('f-fuel')?.value;
  const condition = document.getElementById('f-condition')?.value;
  const location = document.getElementById('f-location')?.value.trim();
  const mileage = parseInt(document.getElementById('f-mileage')?.value) || 0;
  const phone = document.getElementById('f-phone')?.value.trim();
  const desc = document.getElementById('f-desc')?.value.trim();
  const bodyStyle = document.getElementById('f-bodyStyle')?.value;
  const color = document.getElementById('f-color')?.value.trim();
  const interiorColor = document.getElementById('f-interiorColor')?.value.trim();
  const transmission = document.getElementById('f-transmission')?.value;
  const errorEl = document.getElementById('form-error');

  if (!make || !model || !year || !price || !fuel || !condition || !location || !phone) {
    if (errorEl) errorEl.textContent = 'Please fill in all required fields.';
    return;
  }
  if (!/^01[0-9]{9}$/.test(phone)) {
    if (errorEl) errorEl.textContent = 'Enter a valid Egyptian phone number (e.g. 01012345678).';
    return;
  }
  if (errorEl) errorEl.textContent = '';

  const images = uploadedPhotos.length > 0
    ? uploadedPhotos
    : ['https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=600&fit=crop'];

  // --- Try to save to PHP backend ---
  try {
    const res = await fetch('add_car.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        make, model, year, price, fuel, condition, location,
        mileage, phone, desc, bodyStyle, color, interiorColor,
        transmission, images,
      }),
    });
    const data = await res.json();

    if (data.success && data.car) {
      // Add the server-assigned car (with real DB id) to the local array
      const newCar = { ...data.car, image: (data.car.images || [])[0] || images[0] };
      listings.unshift(newCar);
    } else if (res.status === 401) {
      // Not logged in — add locally so the user sees their listing
      const newCar = {
        id: nextId++, make, model, year, mileage, condition, price,
        fuel, location, name: 'Owner', phone, desc,
        bodyStyle: bodyStyle || '', color: color || '',
        interiorColor: interiorColor || '', transmission: transmission || '',
        images, image: images[0],
      };
      listings.unshift(newCar);
      if (errorEl) errorEl.textContent = '⚠ Listing added locally. Log in to save it permanently.';
    } else {
      if (errorEl) errorEl.textContent = data.message || 'Failed to save listing.';
      return;
    }
  } catch (err) {
    // Fallback: server not available — add locally
    const newCar = {
      id: nextId++, make, model, year, mileage, condition, price,
      fuel, location, name: 'Owner', phone, desc,
      bodyStyle: bodyStyle || '', color: color || '',
      interiorColor: interiorColor || '', transmission: transmission || '',
      images, image: images[0],
    };
    listings.unshift(newCar);
  }

  populateFilters();
  populateMenuFilters();
  populateCategories();
  renderListings(listings);
  renderNewCars();
  renderUsedCars();
  updateStats();
  closeModal('sell-modal');
  clearForm();
  uploadedPhotos = [];
  renderPhotoPreviews();
  showToast();
}

function clearForm() {
  ['f-make', 'f-model', 'f-year', 'f-price', 'f-fuel', 'f-condition', 'f-location', 'f-mileage', 'f-phone', 'f-desc', 'f-color', 'f-interiorColor', 'f-bodyStyle', 'f-transmission'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const photo = document.getElementById('photo');
  if (photo) photo.value = '';
  const err = document.getElementById('form-error');
  if (err) err.textContent = '';
}

// ==========================================
//   MODAL HELPERS
// ==========================================
function openModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.add('open'); document.body.style.overflow = 'hidden'; }
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove('open'); document.body.style.overflow = ''; }
}

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-bg') && !e.target.classList.contains('gallery-modal-bg')) {
    e.target.classList.remove('open');
    document.body.style.overflow = '';
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    ['sell-modal', 'contact-modal', 'login-modal', 'signup-modal'].forEach(closeModal);
    if (document.getElementById('gallery-modal')?.classList.contains('open')) {
      closeGallery();
    }
  }
});

// ==========================================
//   TOAST
// ==========================================
function showToast() {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ==========================================
//   AUTH HANDLERS — connected to PHP backend
// ==========================================

// Update nav bar UI based on login state
function updateAuthUI(user) {
  window.currentUser = user || null;
  const btnLogin = document.querySelector('.btn-nav-login');
  const btnSignup = document.querySelector('.btn-nav-signup');
  const btnSell = document.querySelector('.btn-sell-nav');

  if (user) {
    // Show user name + logout, hide login/register buttons
    if (btnLogin) { btnLogin.textContent = `👤 ${user.name}`; btnLogin.onclick = null; btnLogin.style.cursor = 'default'; }
    if (btnSignup) { btnSignup.textContent = 'Logout'; btnSignup.onclick = () => handleLogout(); btnSignup.className = 'btn-nav-signup'; }
    if (btnSell) btnSell.style.display = 'inline-flex';
  } else {
    if (btnLogin) { btnLogin.textContent = 'Sign In'; btnLogin.onclick = () => openModal('login-modal'); btnLogin.style.cursor = ''; }
    if (btnSignup) { btnSignup.textContent = 'Register'; btnSignup.onclick = () => openModal('signup-modal'); btnSignup.className = 'btn-nav-signup'; }
    if (btnSell) btnSell.style.display = 'inline-flex';
  }
  
  // Re-render UI to correctly show/hide delete buttons
  if (typeof listings !== 'undefined') {
    if (typeof renderListings === 'function') renderListings(listings);
    if (typeof renderNewCars === 'function') renderNewCars();
    if (typeof renderUsedCars === 'function') renderUsedCars();
  }
}

// Check session on page load
async function checkSession() {
  try {
    const res = await fetch('check_session.php');
    const data = await res.json();
    if (data.logged_in) updateAuthUI(data.user);
  } catch (err) {
    // Silently fail (e.g. when opening via file:// without a server)
  }
}

async function handleLogin() {
  const email = document.getElementById('login-email')?.value.trim();
  const password = document.getElementById('login-password')?.value.trim();
  const errorEl = document.querySelector('#login-modal .modal-footer-text');

  try {
    const res = await fetch('login.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();

    if (data.success) {
      closeModal('login-modal');
      updateAuthUI(data.user);
      showToast();
      // Change toast message
      const toast = document.getElementById('toast');
      if (toast) toast.innerHTML = `<i class="fas fa-check"></i> Welcome back, ${data.user.name}!`;
    } else {
      alert(data.message || 'Login failed. Please check your credentials.');
    }
  } catch (err) {
    alert('Could not reach the server. Make sure XAMPP is running.');
  }
}

async function handleSignUp() {
  const name = document.getElementById('reg-name')?.value.trim();
  const email = document.getElementById('reg-email')?.value.trim();
  const password = document.getElementById('reg-password')?.value.trim();

  try {
    const res = await fetch('register.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();

    if (data.success) {
      closeModal('signup-modal');
      updateAuthUI(data.user);
      showToast();
      const toast = document.getElementById('toast');
      if (toast) toast.innerHTML = `<i class="fas fa-check"></i> Welcome to AutoNode, ${data.user.name}!`;
    } else {
      alert(data.message || 'Registration failed. Please try again.');
    }
  } catch (err) {
    alert('Could not reach the server. Make sure XAMPP is running.');
  }
}

async function handleLogout() {
  try {
    await fetch('log_out.php', { method: 'POST' });
  } catch (err) { /* ignore */ }
  updateAuthUI(null);
  const toast = document.getElementById('toast');
  if (toast) toast.innerHTML = `<i class="fas fa-check"></i> Logged out successfully.`;
  showToast();
}

// ==========================================
//   EV CHARGING MAP
// ==========================================
function initEVMap() {
  if (typeof L === 'undefined') return;
  const map = L.map('ev-map').setView([30.0444, 31.2357], 12);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
      map.setView([pos.coords.latitude, pos.coords.longitude], 13);
      L.marker([pos.coords.latitude, pos.coords.longitude])
        .addTo(map).bindPopup('📍 You are here').openPopup();
    });
  }

  const stations = [
    { name: '⚡ EV Station — Zamalek', lat: 30.0626, lng: 31.2205 },
    { name: '⚡ EV Station — Nasr City', lat: 30.0561, lng: 31.3300 },
    { name: '⚡ EV Station — 6th October', lat: 29.9653, lng: 30.9130 },
    { name: '⚡ EV Station — New Cairo', lat: 30.0271, lng: 31.4807 },
    { name: '⚡ EV Station — Maadi', lat: 29.9602, lng: 31.2569 },
  ];

  stations.forEach(s => {
    L.marker([s.lat, s.lng]).addTo(map).bindPopup(s.name);
  });
}

// ==========================================
//   HEADER SCROLL EFFECT
// ==========================================
window.addEventListener('scroll', () => {
  const header = document.getElementById('site-header');
  if (header) {
    header.style.boxShadow = window.scrollY > 20
      ? '0 4px 40px rgba(0,0,0,0.6)'
      : 'none';
  }
});

// ==========================================
//   INIT
// ==========================================
document.addEventListener('DOMContentLoaded', async () => {
  initLanguage();

  // Check if user is already logged in (restores nav bar state)
  checkSession();

  // Try to load listings from PHP backend; fall back to static data
  try {
    const res = await fetch('get_cars.php');
    const data = await res.json();
    if (data.success && Array.isArray(data.cars) && data.cars.length > 0) {
      // Merge: keep static listings as seed, prepend DB listings
      const dbIds = new Set(data.cars.map(c => c.id));
      const staticOnly = listings.filter(c => !dbIds.has(c.id));
      listings = [...data.cars, ...staticOnly];
    }
  } catch (err) {
    // Server not running — use static listings only (works with file://)
  }

  updateAllListingsImages();
  populateFilters();
  populateMenuFilters();
  populateCategories();
  renderListings(listings);
  renderNewCars();
  renderUsedCars();
  updateStats();
  initEVMap();
  updateConfigurator();

  // Attach menu filter listeners
  ['filterModel', 'filterCity', 'filterBody', 'filterFuel', 'filterBudget'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', filterMenuListings);
  });

  // Configurator listeners
  document.getElementById('config-brand')?.addEventListener('change', updateConfigurator);
  document.getElementById('config-model')?.addEventListener('change', updateConfigurator);
  document.getElementById('config-wheels')?.addEventListener('change', updateConfigurator);
  document.getElementById('config-trim')?.addEventListener('change', updateConfigurator);



  // ==========================================
  //   إضافات وتحسينات جديدة
  // ==========================================

  // 1. زر العودة للأعلى (Scroll to Top)
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        scrollTopBtn.style.display = 'flex';
      } else {
        scrollTopBtn.style.display = 'none';
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 2. إضافة عدد المشاهدات للسيارات
  function incrementViews(carId) {
    const car = listings.find(c => c.id === carId);
    if (car) {
      car.views = (car.views || 0) + 1;
      localStorage.setItem('autoNodeListings', JSON.stringify(listings));
    }
  }

  // 3. تعديل دالة openGallery لتسجيل المشاهدات (احفظ الدالة القديمة)
  const originalOpenGallery = openGallery;
  window.openGallery = function (carId) {
    incrementViews(carId);
    originalOpenGallery(carId);
  };

  // 4. إضافة خاصية المفضلة (Favorites)
  let favorites = JSON.parse(localStorage.getItem('autoNodeFavorites')) || [];

  function toggleFavorite(carId, event) {
    if (event) event.stopPropagation();

    const index = favorites.indexOf(carId);
    if (index === -1) {
      favorites.push(carId);
    } else {
      favorites.splice(index, 1);
    }
    localStorage.setItem('autoNodeFavorites', JSON.stringify(favorites));

    // تحديث واجهة الزر
    const btn = document.querySelector(`.btn-favorite[data-id="${carId}"]`);
    if (btn) {
      if (favorites.includes(carId)) {
        btn.classList.add('active');
        btn.innerHTML = '<i class="fas fa-heart"></i>';
      } else {
        btn.classList.remove('active');
        btn.innerHTML = '<i class="far fa-heart"></i>';
      }
    }
  }

  function isFavorite(carId) {
    return favorites.includes(carId);
  }

  // 5. تعديل دالة createCarCard لإضافة زر المفضلة وعدد المشاهدات
  // (لو عايز تطبق التعديل على البطاقات الموجودة)
  function updateCarCardWithNewFeatures() {
    // إعادة عرض كل البطاقات
    renderListings(listings);
    renderNewCars();
    renderUsedCars();
  }

  // 6. إضافة رسالة ترحيب عند أول زيارة
  if (!localStorage.getItem('autoNodeVisited')) {
    setTimeout(() => {
      showToast('👋 Welcome to AutoNode! Find your dream car today!');
    }, 1000);
    localStorage.setItem('autoNodeVisited', 'true');
  }

  // 7. إضافة تحسين للبحث (debouce)
  let searchTimeout;
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    const originalOnInput = searchInput.oninput;
    searchInput.oninput = function (e) {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        if (originalOnInput) originalOnInput.call(this, e);
      }, 300);
    };
  }
});





/* ============================================
   OPENING CINEMATIC — opening.js logic
   ============================================ */

(function () {
  console.log('Intro Cinematic Initializing...');

  const scene = document.getElementById('openingScene');
  const carStage = document.getElementById('carStage');
  const hud = document.getElementById('hud');
  const hudSpeed = document.getElementById('hudSpeed');
  const roadRefl = document.getElementById('roadRefl');
  const hbeam = document.getElementById('hbeamWrap');
  const carShadow = document.getElementById('carShadow');
  const prog = document.getElementById('prog');
  const blurWrap = document.getElementById('blurLines');

  /* ── Stars ── */
  const starCanvas = document.getElementById('starCanvas');
  const sctx = starCanvas.getContext('2d');
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight * 0.55;
  for (let i = 0; i < 200; i++) {
    const x = Math.random() * starCanvas.width;
    const y = Math.random() * starCanvas.height;
    sctx.beginPath();
    sctx.arc(x, y, Math.random() * 1.2, 0, Math.PI * 2);
    sctx.fillStyle = `rgba(255,255,255,${0.15 + Math.random() * 0.6})`;
    sctx.fill();
  }

  /* ── City skyline ── */
  (function () {
    const el = document.getElementById('skyline');
    const W = window.innerWidth;
    const buildings = [
      { x: 0, w: 50, h: 55 }, { x: 45, w: 35, h: 40 }, { x: 76, w: 65, h: 78 },
      { x: 136, w: 40, h: 55 }, { x: 172, w: 60, h: 95 }, { x: 228, w: 38, h: 68 },
      { x: 262, w: 75, h: 75 }, { x: 333, w: 45, h: 88 }, { x: 374, w: 38, h: 52 },
      { x: 408, w: 65, h: 82 }, { x: 469, w: 42, h: 62 }, { x: 507, w: 70, h: 48 },
      { x: 573, w: 55, h: 70 }, { x: 624, w: 50, h: 60 }, { x: 670, w: 80, h: 88 }
    ];
    let s = `<svg width="100%" height="110" viewBox="0 0 ${W} 110" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">`;
    buildings.forEach(b => {
      const y = 110 - b.h;
      s += `<rect x="${b.x}" y="${y}" width="${b.w}" height="${b.h}" fill="#0c0e14" stroke="#141620" stroke-width="0.5"/>`;
      for (let wy = y + 5; wy < 105; wy += 9) {
        for (let wx = b.x + 4; wx < b.x + b.w - 4; wx += 8) {
          if (Math.random() > 0.48) {
            const warm = Math.random() > 0.5;
            s += `<rect x="${wx}" y="${wy}" width="3.5" height="5" fill="${warm ? 'rgba(200,169,110,0.38)' : 'rgba(180,200,240,0.25)'}" rx="0.5"/>`;
          }
        }
      }
    });
    s += `</svg>`;
    el.innerHTML = s;
  })();

  /* ── Motion blur lines ── */
  const blurEls = [];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('div');
    el.className = 'blur-line';
    el.style.cssText = `
      top:${230 + Math.random() * 200}px;
      left:${Math.random() * 40}%;
      width:${50 + Math.random() * 160}px;
      animation-delay:${Math.random() * 0.3}s;
      opacity:0;
      transition:opacity 0.3s
    `;
    blurWrap.appendChild(el);
    blurEls.push(el);
  }

  /* ── HUD speed counter ── */
  let hudVal = 0, hudTarget = 0;
  function animHud() {
    if (hudVal === hudTarget) return;
    hudVal += hudVal < hudTarget ? 3 : -2;
    hudVal = hudTarget > hudVal ? Math.min(hudVal, hudTarget) : Math.max(hudVal, hudTarget);
    hudSpeed.textContent = Math.round(hudVal);
    requestAnimationFrame(animHud);
  }

  /* ── Progress bar ── */
  let progVal = 0;
  function runProgress(dur) {
    const start = performance.now();
    (function step(now) {
      progVal = Math.min(((now - start) / dur) * 100, 100);
      prog.style.width = progVal + '%';
      if (progVal < 100) requestAnimationFrame(step);
    })(performance.now());
  }

  /* ── Enter site (fade out opening) ── */
  function enterSite() {
    scene.classList.add('hidden');
    setTimeout(() => {
      scene.style.display = 'none';
      document.body.style.overflow = '';   // re-enable scroll
    }, 900);
  }

  /* wire up both buttons */
  document.getElementById('enterSiteBtn').addEventListener('click', enterSite);
  document.getElementById('skipBtn').addEventListener('click', enterSite);

  /* ── Main animation sequence ── */
  function runSequence() {
    runProgress(5200);

    /* blur lines + HUD */
    setTimeout(() => {
      blurEls.forEach(el => el.style.opacity = '1');
      hud.classList.add('on');
      hudTarget = 240; animHud();
    }, 100);

    /* car drives in */
    carStage.style.opacity = '1';
    carStage.classList.remove('enter', 'idle');
    void carStage.offsetWidth;
    carStage.classList.add('enter');

    /* car arrives */
    setTimeout(() => {
      hudTarget = 0; animHud();
      blurEls.forEach(el => el.style.opacity = '0');
      hbeam.classList.add('on');
      roadRefl.classList.add('on');
      carShadow.style.opacity = '1';
    }, 2400);

    /* idle bob */
    setTimeout(() => {
      carStage.classList.remove('enter');
      carStage.style.left = '50%';
      carStage.style.transform = 'translateX(-50%)';
      carStage.classList.add('idle');
      hud.classList.remove('on');
    }, 2700);

    /* UI text reveals */
    [
      { id: 'uiBadge', delay: 3000 },
      { id: 'uiTitle', delay: 3300 },
      { id: 'uiSub', delay: 3650 },
      { id: 'uiCta', delay: 3950 },
    ].forEach(({ id, delay }) => {
      setTimeout(() => {
        document.getElementById(id).style.animationPlayState = 'running';
      }, delay);
    });
  }

  /* ── Block page scroll while opening plays ── */
  document.body.style.overflow = 'hidden';

  /* ── Start ── */
  setTimeout(runSequence, 300);

})();







(function () {
  'use strict';

  /* ── Helpers ───────────────────────────── */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ==========================================
     1. SCROLL REVEAL
     Adds class "reveal" to key sections so they
     fade+rise in when they enter the viewport.
     ========================================== */
  function initScrollReveal() {
    // Auto-tag elements that should reveal
    const selectors = [
      '.section-header',
      '.fuel-card',
      '.category-card',
      '.step',
      '.how-step',
      '.contact-box',
      '.hero-badge',
      '.hero-sub',
      '.hero-actions',
      '.hero-stats',
      '.map-section',
      '.brands-section',
    ];

    selectors.forEach(sel => {
      $$(sel).forEach(el => {
        if (!el.classList.contains('reveal')) {
          el.classList.add('reveal');
        }
      });
    });

    // Group grids for stagger
    $$('.fuel-grid, .brands-grid, .steps-grid, .how-steps').forEach(grid => {
      grid.classList.add('reveal-group');
    });

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    $$('.reveal').forEach(el => io.observe(el));
  }

  /* ==========================================
     2. HERO TITLE — letter-by-letter entrance
     ========================================== */
  function initHeroTitle() {
    const title = $('.hero-title');
    if (!title) return;

    // Split text nodes into individual char spans, preserve <em>
    function splitElement(el, baseDelay) {
      let delay = baseDelay;
      el.childNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) {
          const chars = node.textContent.split('');
          const frag = document.createDocumentFragment();
          chars.forEach(ch => {
            if (ch === ' ') {
              const sp = document.createTextNode(' ');
              frag.appendChild(sp);
            } else {
              const span = document.createElement('span');
              span.className = 'char';
              span.textContent = ch;
              span.style.animationDelay = delay + 's';
              delay += 0.035;
              frag.appendChild(span);
            }
          });
          node.replaceWith(frag);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          // Handle <em> or any inline element
          const innerChars = node.textContent.split('');
          node.textContent = '';
          innerChars.forEach(ch => {
            if (ch === ' ') {
              node.appendChild(document.createTextNode(' '));
            } else {
              const span = document.createElement('span');
              span.className = 'char';
              span.textContent = ch;
              span.style.animationDelay = delay + 's';
              delay += 0.04;
              node.appendChild(span);
            }
          });
        }
      });
      return delay;
    }

    splitElement(title, 0.2);
  }

  /* ==========================================
     3. STAT COUNTER — count-up animation
     ========================================== */
  function animateCounter(el, target, duration = 1800) {
    let start = null;
    const startVal = 0;
    const isPlus = el.dataset.suffix === '+' || el.textContent.includes('+');
    const suffix = isPlus ? '+' : (el.dataset.suffix || '');

    function step(timestamp) {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      // Ease out expo
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(startVal + (target - startVal) * eased);
      el.textContent = current.toLocaleString() + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString() + suffix;
        el.classList.add('counting');
        setTimeout(() => el.classList.remove('counting'), 400);
      }
    }
    requestAnimationFrame(step);
  }

  function initStatCounters() {
    const stats = $$('.stat-num');
    if (!stats.length) return;

    // Extract numeric value from text
    stats.forEach(el => {
      const raw = el.textContent.replace(/,/g, '').replace(/[^0-9]/g, '');
      const target = parseInt(raw, 10);
      if (!isNaN(target) && target > 0) {
        el.dataset.target = target;
        el.dataset.suffix = el.textContent.includes('+') ? '+' : '';
        el.dataset.original = el.textContent;
        el.textContent = '0' + el.dataset.suffix;
      }
    });

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target, 10);
          if (!isNaN(target)) animateCounter(el, target);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    stats.forEach(el => {
      if (el.dataset.target) io.observe(el);
    });
  }

  /* ==========================================
     4. CAR CARD — 3D tilt on mouse move
     ========================================== */
  function initCardTilt() {
    $$('.car-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rotX = ((y - cy) / cy) * -6;   // max ±6deg
        const rotY = ((x - cx) / cx) * 6;
        card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ==========================================
     5. RIPPLE EFFECT on primary buttons
     ========================================== */
  function initRipple() {
    const targets = [
      '.btn-primary',
      '.btn-hero-primary',
      '.btn-nav-signup',
      '.btn-sell-nav',
      '.btn-contact',
    ];

    targets.forEach(sel => {
      $$(sel).forEach(btn => {
        btn.classList.add('ripple-btn');
        btn.addEventListener('click', function (e) {
          const rect = btn.getBoundingClientRect();
          const size = Math.max(rect.width, rect.height) * 2;
          const x = e.clientX - rect.left - size / 2;
          const y = e.clientY - rect.top - size / 2;
          const wave = document.createElement('span');
          wave.className = 'ripple-wave';
          wave.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
          btn.appendChild(wave);
          wave.addEventListener('animationend', () => wave.remove());
        });
      });
    });
  }

  /* ==========================================
     6. GOLD CURSOR TRAIL
     ========================================== */
  function initCursor() {
    // Only on non-touch devices
    if (window.matchMedia('(hover: none)').matches) return;

    const dot = document.createElement('div');
    const ring = document.createElement('div');
    dot.className = 'cursor-dot';
    ring.className = 'cursor-ring';
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let mx = -100, my = -100;
    let rx = -100, ry = -100;

    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    });

    // Smooth ring follow
    function animateRing() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Expand ring on hoverable elements
    const hoverTargets = 'a, button, .car-card, .fuel-card, .category-card, select, input';
    document.addEventListener('mouseover', e => {
      if (e.target.closest(hoverTargets)) ring.classList.add('hovering');
    });
    document.addEventListener('mouseout', e => {
      if (e.target.closest(hoverTargets)) ring.classList.remove('hovering');
    });
  }

  /* ==========================================
     7. SECTION LABEL LINE DRAW
     ========================================== */
  function initLineDrawLabels() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('line-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    $$('.section-label').forEach(el => io.observe(el));
  }

  /* ==========================================
     8. GALLERY IMAGE FADE re-trigger
     Each time the gallery image changes, the CSS
     animation needs to be re-triggered.
     ========================================== */
  function initGalleryFade() {
    const img = $('#gallery-img');
    if (!img) return;

    // Watch for src changes via MutationObserver
    const mo = new MutationObserver(() => {
      img.style.animation = 'none';
      // Force reflow
      void img.offsetWidth;
      img.style.animation = '';
    });
    mo.observe(img, { attributes: true, attributeFilter: ['src'] });
  }

  /* ==========================================
     9. STEP CONNECTOR DRAW
     ========================================== */
  function initConnectorDraw() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('draw-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });

    $$('.step-connector').forEach(el => io.observe(el));
  }

  /* ==========================================
     10. RE-OBSERVE new car cards (dynamic content)
     After listings are rendered by app.js,
     re-run tilt and reveal on new cards.
     ========================================== */
  function watchForNewCards() {
    const grids = $$('#listings-grid, #new-cars-grid, #used-cars-grid');
    if (!grids.length) return;

    const mo = new MutationObserver(() => {
      initCardTilt();
      initScrollReveal();
    });

    grids.forEach(grid => mo.observe(grid, { childList: true }));
  }

  /* ==========================================
     INIT — wait for DOM + slight delay so
     app.js has time to render listings first
     ========================================== */
  function init() {
    initScrollReveal();
    initHeroTitle();
    initStatCounters();
    initCardTilt();
    initRipple();
    initCursor();
    initLineDrawLabels();
    initGalleryFade();
    initConnectorDraw();
    watchForNewCards();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(init, 300));
  } else {
    setTimeout(init, 300);
  }

})();

// ==========================================
//   CONTACT FORM SUBMISSION
// ==========================================
async function handleContactSubmit() {
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();
  
  if (!name || !email || !message) {
    alert('Please fill out all fields.');
    return;
  }
  
  const btn = document.querySelector('#contactForm button[type="submit"]');
  const originalText = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  btn.disabled = true;
  
  try {
    const res = await fetch('send_message.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message })
    });
    
    const data = await res.json();
    
    if (data.success) {
      nameInput.value = '';
      emailInput.value = '';
      messageInput.value = '';
      
      const toast = document.getElementById('toast');
      if (toast) {
        toast.innerHTML = `<i class="fas fa-check"></i> ${data.message}`;
        showToast();
      } else {
        alert(data.message);
      }
    } else {
      alert(data.message || 'Failed to send message.');
    }
  } catch (err) {
    alert('Server not reachable. Could not send message.');
  } finally {
    btn.innerHTML = originalText;
    btn.disabled = false;
  }
}
