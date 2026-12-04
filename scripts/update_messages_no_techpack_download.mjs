import fs from 'node:fs';

const translations = {
  en: {
    techpackTitle: "Free Spec & Artwork Review (2h)",
    techpackSub: "Send your logo or sketch for feasibility check",
    intentTechpack: "Hi Baoding Junyang! I would like to request an engineering review and quotation for our cap design. My brand/company is: "
  },
  es: {
    techpackTitle: "Revisión de Diseño y Ficha (2h)",
    techpackSub: "Envía tu logo o boceto para análisis técnico",
    intentTechpack: "¡Hola Baoding Junyang! Me gustaría solicitar una revisión técnica y cotización para nuestro diseño de gorras. Mi marca/empresa es: "
  },
  fr: {
    techpackTitle: "Revue Technique & Fichier (2h)",
    techpackSub: "Envoyez votre logo ou esquisse pour étude",
    intentTechpack: "Bonjour Baoding Junyang ! Je souhaite demander une étude technique et un devis pour notre projet de casquettes. Ma marque/société est : "
  },
  de: {
    techpackTitle: "Kostenlose Designprüfung (2h)",
    techpackSub: "Senden Sie Ihr Logo oder Skizze zur Prüfung",
    intentTechpack: "Hallo Baoding Junyang! Ich möchte eine technische Machbarkeitsprüfung und ein Angebot für unser Cap-Design anfordern. Meine Marke/Firma ist: "
  },
  it: {
    techpackTitle: "Revisione Grafica e Tecnica (2h)",
    techpackSub: "Invia il tuo logo o bozzetto per verifica",
    intentTechpack: "Salve Baoding Junyang! Vorrei richiedere una verifica tecnica e un preventivo per il nostro design di cappellini. Il mio brand è: "
  },
  pt: {
    techpackTitle: "Revisão Técnica de Arte (2h)",
    techpackSub: "Envie seu logo ou esboço para análise",
    intentTechpack: "Olá Baoding Junyang! Gostaria de solicitar uma análise técnica e cotação para nosso design de bonés. Minha marca é: "
  },
  ja: {
    techpackTitle: "デザイン・仕様の無料診断（2時間）",
    techpackSub: "ロゴやラフ画を送って実現性を事前確認",
    intentTechpack: "保定駿陽様、キャップデザインの技術的実現性の確認とお見積りを依頼したく存じます。ブランド名/会社名は以下の通りです："
  }
};

for (const [lang, t] of Object.entries(translations)) {
  const file = `messages/${lang}.json`;
  if (!fs.existsSync(file)) continue;
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));

  if (data.home && data.home.intents) {
    data.home.intents.techpackTitle = t.techpackTitle;
    data.home.intents.techpackSub = t.techpackSub;
  }

  if (data.form) {
    data.form.intentTechpack = t.intentTechpack;
  }

  // Clean up unused techpack keys from product section if present
  if (data.product) {
    delete data.product.techpackTitle;
    delete data.product.techpackDesc;
    delete data.product.techpackBtn;
  }

  // Clean up unused asset1 keys from home.assets if present
  if (data.home && data.home.assets) {
    delete data.home.assets.badge1a;
    delete data.home.assets.badge1b;
    delete data.home.assets.title1;
    delete data.home.assets.desc1;
    delete data.home.assets.cta1;
  }
  if (data.home) {
    delete data.home.freeBadge;
  }

  fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
  console.log(`Updated ${file}`);
}
