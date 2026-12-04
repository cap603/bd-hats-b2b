import fs from "fs";
import path from "path";

const pagePath = path.join(process.cwd(), "app/[locale]/page.tsx");
let content = fs.readFileSync(pagePath, "utf8");

// English
content = content.replace(
  "testing to OEKO-TEX Standard 100, REACH, RoHS and GRS per order",
  "testing to OEKO-TEX Standard 100, REACH SVHC and GRS per order"
);
content = content.replace(
  "often require REACH, RoHS, OEKO-TEX Standard 100 or GRS.",
  "often require REACH SVHC, OEKO-TEX Standard 100 or GRS."
);
content = content.replace(
  "REACH restricts hazardous substances in textiles and accessories — relevant for dye packages and metal hardware. RoHS limits specific heavy metals in coated components. OEKO-TEX Standard 100",
  "REACH restricts hazardous substances in textiles and accessories — relevant for dye packages and metal hardware. OEKO-TEX Standard 100"
);
content = content.replace(
  "None of these are automatic: REACH, RoHS, OEKO-TEX and GRS testing is arranged per order",
  "None of these are automatic: REACH SVHC, OEKO-TEX and GRS testing is arranged per order"
);

// Spanish
content = content.replace(
  "según OEKO-TEX Standard 100, REACH, RoHS y GRS por pedido:",
  "según OEKO-TEX Standard 100, REACH SVHC y GRS por pedido:"
);
content = content.replace(
  "suele requerir REACH, RoHS, OEKO-TEX Standard 100 o GRS.",
  "suele requerir REACH SVHC, OEKO-TEX Standard 100 o GRS."
);
content = content.replace(
  "relevante para paquetes de tintes y herrajes metálicos. RoHS limita metales pesados específicos en componentes recubiertos. OEKO-TEX Standard 100",
  "relevante para paquetes de tintes y herrajes metálicos. OEKO-TEX Standard 100"
);
content = content.replace(
  "Ninguno de estos es automático: las pruebas REACH, RoHS, OEKO-TEX y GRS se gestionan por pedido",
  "Ninguno de estos es automático: las pruebas REACH SVHC, OEKO-TEX y GRS se gestionan por pedido"
);

// Portuguese
content = content.replace(
  "segundo OEKO-TEX Standard 100, REACH, RoHS e GRS por pedido —",
  "segundo OEKO-TEX Standard 100, REACH SVHC e GRS por pedido —"
);
content = content.replace(
  "exige REACH, RoHS, OEKO-TEX Standard 100 ou GRS.",
  "exige REACH SVHC, OEKO-TEX Standard 100 ou GRS."
);
content = content.replace(
  "relevante para pacotes de corantes e ferragens metálicas. RoHS limita metais pesados específicos em componentes revestidos. OEKO-TEX Standard 100",
  "relevante para pacotes de corantes e ferragens metálicas. OEKO-TEX Standard 100"
);
content = content.replace(
  "Nenhum desses é automático: os testes REACH, RoHS, OEKO-TEX e GRS são organizados por pedido",
  "Nenhum desses é automático: os testes REACH SVHC, OEKO-TEX e GRS são organizados por pedido"
);

// Italian
content = content.replace(
  "secondo OEKO-TEX Standard 100, REACH, RoHS e GRS per ordine:",
  "secondo OEKO-TEX Standard 100, REACH SVHC e GRS per ordine:"
);
content = content.replace(
  "richiede spesso REACH, RoHS, OEKO-TEX Standard 100 o GRS.",
  "richiede spesso REACH SVHC, OEKO-TEX Standard 100 o GRS."
);
content = content.replace(
  "rilevante per pacchi tintori e hardware metallico. RoHS limita specifici metalli pesanti nei componenti rivestiti. OEKO-TEX Standard 100",
  "rilevante per pacchi tintori e hardware metallico. OEKO-TEX Standard 100"
);
content = content.replace(
  "Nessuno di questi è automatico: le prove REACH, RoHS, OEKO-TEX e GRS sono organizzate per ordine",
  "Nessuno di questi è automatico: le prove REACH SVHC, OEKO-TEX e GRS sono organizzate per ordine"
);

// Japanese
content = content.replace(
  "完成品は欧州市場向けにCE認証を取得しています。ご社の市場や小売業者の要件に応じて、REACH・RoHS・OEKO-TEX Standard 100・GRSの第三者検査を案件ごとに手配します。",
  "ご社の市場や小売業者の要件に応じて、REACH SVHC・OEKO-TEX Standard 100・GRSの第三者検査を案件ごとに手配します。"
);
content = content.replace(
  "EU・米国の小売ではCE・REACH・RoHS・OEKO-TEX・GRSが求められる場合があります。",
  "EU・米国の小売ではREACH SVHC・OEKO-TEX・GRSが求められる場合があります。"
);
content = content.replace(
  "当社の成品は欧州市場向けにCE認証を取得しています。REACHはテキスタイル・アクセサリーの有害物質を制限し、染料・金具に関係します。RoHSはコーティング部品の特定重金属を制限します。OEKO-TEX Standard 100",
  "REACHはテキスタイル・アクセサリーの有害物質を制限し、染料・金具に関係します。OEKO-TEX Standard 100"
);
content = content.replace(
  "REACH・RoHS・OEKO-TEX・GRSの検査は案件ごとに第三者検査機関を手配し、",
  "REACH SVHC・OEKO-TEX・GRSの検査は案件ごとに第三者検査機関を手配し、"
);
content = content.replace(
  "当社の成品はCE認証を取得しており、貴社が対象とする市場や小売チェーンの要件に応じて、REACH・RoHS・OEKO-TEX Standard 100・GRSの第三者検査を案件ごとに手配します。",
  "貴社が対象とする市場や小売チェーンの要件に応じて、REACH SVHC・OEKO-TEX Standard 100・GRSの第三者検査を案件ごとに手配します。"
);
content = content.replace(
  "環境・規制対応としては、成品はCE認証を取得しており、REACH・RoHS・OEKO-TEX Standard 100・GRSの第三者検査は案件ごとに手配し、",
  "環境・規制対応としては、REACH SVHC・OEKO-TEX Standard 100・GRSの第三者検査は案件ごとに手配し、"
);

fs.writeFileSync(pagePath, content, "utf8");
console.log("Updated app/[locale]/page.tsx successfully.");
