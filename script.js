const translations = {
  es: {
    nav_home:"Inicio", nav_services:"Servicios", nav_work:"Trabajos", nav_contact:"Contacto",
    tagline:"CREATIVIDAD DIGITAL", headline_before:"Diseñamos el futuro de tu", headline_highlight:"marca.",
    description:"Creamos diseños modernos y páginas web para hacer crecer tu negocio.",
    discover:"Descubrir servicios", services_title:"Nuestros servicios",
    web_design:"Diseño web", web_design_desc:"Páginas web modernas y profesionales.",
    graphic_design:"Diseño gráfico", graphic_design_desc:"Carteles, logotipos y publicidad.",
    social_media:"Redes sociales", social_media_desc:"Contenido visual para tu negocio.",
    work_title:"Nuestros trabajos", work_desc:"Algunos ejemplos de nuestros diseños.",
    contact_title:"Contacta con nosotros", contact_desc:"Cuéntanos qué necesitas para tu negocio.",
    name_placeholder:"Tu nombre", email_placeholder:"Tu correo electrónico",
    message_placeholder:"Escribe tu mensaje", send:"Enviar mensaje",
    copyright:"© 2026 Pixel Studio | Todos los derechos reservados", back_top:"↑ Volver arriba",
    welcome:"¡Bienvenido a Pixel Studio!", alt_web:"Diseño web", alt_graphic:"Diseño gráfico", alt_social:"Redes sociales"
  },
  en: {
    nav_home:"Home", nav_services:"Services", nav_work:"Our work", nav_contact:"Contact",
    tagline:"DIGITAL CREATIVITY", headline_before:"We design the future of your", headline_highlight:"brand.",
    description:"We create modern designs and websites to help your business grow.",
    discover:"Explore services", services_title:"Our services",
    web_design:"Web design", web_design_desc:"Modern and professional websites.",
    graphic_design:"Graphic design", graphic_design_desc:"Posters, logos and advertising.",
    social_media:"Social media", social_media_desc:"Visual content for your business.",
    work_title:"Our work", work_desc:"A few examples of our designs.",
    contact_title:"Contact us", contact_desc:"Tell us what your business needs.",
    name_placeholder:"Your name", email_placeholder:"Your email address",
    message_placeholder:"Write your message", send:"Send message",
    copyright:"© 2026 Pixel Studio | All rights reserved", back_top:"↑ Back to top",
    welcome:"Welcome to Pixel Studio!", alt_web:"Web design", alt_graphic:"Graphic design", alt_social:"Social media"
  },
  fr: {
    nav_home:"Accueil", nav_services:"Services", nav_work:"Réalisations", nav_contact:"Contact",
    tagline:"CRÉATIVITÉ NUMÉRIQUE", headline_before:"Nous dessinons l’avenir de votre", headline_highlight:"marque.",
    description:"Nous créons des designs modernes et des sites web pour développer votre activité.",
    discover:"Découvrir les services", services_title:"Nos services",
    web_design:"Conception web", web_design_desc:"Des sites web modernes et professionnels.",
    graphic_design:"Design graphique", graphic_design_desc:"Affiches, logos et publicité.",
    social_media:"Réseaux sociaux", social_media_desc:"Du contenu visuel pour votre activité.",
    work_title:"Nos réalisations", work_desc:"Quelques exemples de nos créations.",
    contact_title:"Contactez-nous", contact_desc:"Dites-nous ce dont votre activité a besoin.",
    name_placeholder:"Votre nom", email_placeholder:"Votre adresse e-mail",
    message_placeholder:"Écrivez votre message", send:"Envoyer le message",
    copyright:"© 2026 Pixel Studio | Tous droits réservés", back_top:"↑ Retour en haut",
    welcome:"Bienvenue chez Pixel Studio !", alt_web:"Conception web", alt_graphic:"Design graphique", alt_social:"Réseaux sociaux"
  },
  ar: {
    nav_home:"الرئيسية", nav_services:"الخدمات", nav_work:"أعمالنا", nav_contact:"اتصل بنا",
    tagline:"الإبداع الرقمي", headline_before:"نصمم مستقبل", headline_highlight:"علامتك التجارية.",
    description:"نصمم أعمالاً عصرية ومواقع إلكترونية لمساعدة مشروعك على النمو.",
    discover:"اكتشف الخدمات", services_title:"خدماتنا",
    web_design:"تصميم المواقع", web_design_desc:"مواقع إلكترونية عصرية واحترافية.",
    graphic_design:"التصميم الجرافيكي", graphic_design_desc:"ملصقات وشعارات وإعلانات.",
    social_media:"وسائل التواصل الاجتماعي", social_media_desc:"محتوى بصري لمشروعك.",
    work_title:"أعمالنا", work_desc:"بعض الأمثلة على تصاميمنا.",
    contact_title:"تواصل معنا", contact_desc:"أخبرنا بما يحتاجه مشروعك.",
    name_placeholder:"اسمك", email_placeholder:"بريدك الإلكتروني",
    message_placeholder:"اكتب رسالتك", send:"إرسال الرسالة",
    copyright:"© 2026 Pixel Studio | جميع الحقوق محفوظة", back_top:"↑ العودة إلى الأعلى",
    welcome:"مرحباً بك في Pixel Studio!", alt_web:"تصميم المواقع", alt_graphic:"تصميمグرافيكي", alt_social:"وسائل التواصل الاجتماعي"
  },
  de: {
    nav_home:"Startseite", nav_services:"Leistungen", nav_work:"Referenzen", nav_contact:"Kontakt",
    tagline:"DIGITALE KREATIVITÄT", headline_before:"Wir gestalten die Zukunft deiner", headline_highlight:"Marke.",
    description:"Wir entwickeln moderne Designs und Websites, damit dein Unternehmen wachsen kann.",
    discover:"Leistungen entdecken", services_title:"Unsere Leistungen",
    web_design:"Webdesign", web_design_desc:"Moderne und professionelle Websites.",
    graphic_design:"Grafikdesign", graphic_design_desc:"Plakate, Logos und Werbung.",
    social_media:"Soziale Medien", social_media_desc:"Visuelle Inhalte für dein Unternehmen.",
    work_title:"Unsere Arbeiten", work_desc:"Einige Beispiele unserer Designs.",
    contact_title:"Kontaktiere uns", contact_desc:"Erzähl uns, was dein Unternehmen benötigt.",
    name_placeholder:"Dein Name", email_placeholder:"Deine E-Mail-Adresse",
    message_placeholder:"Schreibe deine Nachricht", send:"Nachricht senden",
    copyright:"© 2026 Pixel Studio | Alle Rechte vorbehalten", back_top:"↑ Nach oben",
    welcome:"Willkommen bei Pixel Studio!", alt_web:"Webdesign", alt_graphic:"Grafikdesign", alt_social:"Soziale Medien"
  }
};

function setLanguage(language) {
  const selected = translations[language] ? language : "es";
  const words = translations[selected];
  document.documentElement.lang = selected;
  document.documentElement.dir = selected === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (words[key]) element.textContent = words[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    if (words[key]) element.placeholder = words[key];
  });
  document.querySelectorAll("[data-i18n-alt]").forEach(element => {
    const key = element.dataset.i18nAlt;
    if (words[key]) element.alt = words[key];
  });
  localStorage.setItem("pixelstudio-language", selected);
}

function saludar() {
  const language = document.documentElement.lang || "es";
  alert(translations[language].welcome);
}

document.addEventListener("DOMContentLoaded", () => {
  const selector = document.getElementById("language-select");
  const savedLanguage = localStorage.getItem("pixelstudio-language") || "es";
  selector.value = translations[savedLanguage] ? savedLanguage : "es";
  setLanguage(selector.value);
  selector.addEventListener("change", event => setLanguage(event.target.value));
});
