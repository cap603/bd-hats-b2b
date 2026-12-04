import fs from "fs";
import path from "path";

const rootDir = process.cwd();
const targetDirs = [path.join(rootDir, "app"), path.join(rootDir, "messages")];

const replacements = [
  // 1. Company Name
  {
    from: /Baoding Junyang Hat Manufacturing Co\., Ltd\./g,
    to: "Baoding Junyang Import and Export Trade Co., Ltd.",
  },
  {
    from: /Baoding Junyang Hat Manufacturing/g,
    to: "Baoding Junyang Import and Export Trade",
  },
  {
    from: /保定俊阳制帽/g,
    to: "保定骏阳进出口贸易有限公司",
  },
  {
    from: /保定俊阳/g,
    to: "保定骏阳",
  },

  // 2. RoHS
  {
    from: /meet OEKO-TEX Standard 100, REACH, and RoHS environmental standards/g,
    to: "meet OEKO-TEX Standard 100 and REACH environmental standards",
  },
  {
    from: /REACH & RoHS compliance/g,
    to: "REACH SVHC compliance",
  },
  {
    from: /REACH y RoHS/g,
    to: "REACH SVHC",
  },
  {
    from: /REACH\/RoHS compliance/g,
    to: "REACH SVHC compliance",
  },
  {
    from: /REACH\/RoHS/g,
    to: "REACH SVHC",
  },

  // 3. CE
  {
    from: /100\+ Barudan embroidery machines, SGS\/CE certified\./g,
    to: "precision multi-head embroidery lines, SGS audited partner facilities.",
  },
  {
    from: /Más de 100 máquinas Barudan, certificación SGS\/CE\./g,
    to: "líneas de bordado multicabezal de precisión, auditoría de instalaciones SGS.",
  },
  {
    from: /SGS factory verification, CE product certification and REACH\/RoHS compliance documents available/g,
    to: "SGS facility audit verification and REACH SVHC compliance documents available",
  },
  {
    from: /Verificación de fábrica SGS, certificación de producto CE y documentos de cumplimiento REACH\/RoHS a disposición/g,
    to: "Verificación de instalaciones por SGS y documentos de cumplimiento REACH SVHC a disposición",
  },

  // 4. 50,000 sqm / 200 tailors / 100 Barudan / 5M
  {
    from: /50,000 sqm of production space, 200\+ tailors and 100\+ precision Barudan embroidery machines, with annual output above 5 million caps\./g,
    to: "Vetted partner production network, multi-head computerized embroidery, piece-by-piece in-house QC, and scalable capacity for volume export.",
  },
  {
    from: /50\.000 m² de superficie productiva, más de 200 costureros y más de 100 máquinas de bordado japonesas Barudan, con una producción anual superior a 5 millones de gorras\./g,
    to: "Red de fabricantes asociados auditados, bordado computarizado multicabezal, control de calidad propio pieza a pieza y capacidad escalable para exportación masiva.",
  },
  {
    from: /running 100\+ precision Barudan embroidery machines and a 200-person production team, with capacity above 5M caps per year and SGS verification\./g,
    to: "coordinating audited partner lines with precision multi-head embroidery, piece-by-piece in-house QC, container export capability and SGS verification.",
  },
  {
    from: /con más de 100 máquinas de bordado japonesas Barudan, un equipo de producción de 200 personas, capacidad superior a 5 millones de gorras al año y verificación SGS\./g,
    to: "coordinando líneas de fabricación auditadas con bordado multicabezal de precisión, control de calidad propio pieza a pieza, capacidad de exportación por contenedor y verificación SGS.",
  },
  {
    from: /running 100\+ precision Barudan embroidery machines and a 200-person production team, with SGS verification\./g,
    to: "coordinating audited partner lines with precision multi-head embroidery, piece-by-piece in-house QC, and SGS verification.",
  },
  {
    from: /con más de 100 máquinas de bordado japonesas Barudan, un equipo de producción de 200 personas y verificación SGS\./g,
    to: "coordinando líneas de fabricación auditadas con bordado multicabezal de precisión, control de calidad propio pieza a pieza y verificación SGS.",
  },
  {
    from: /running 100\+ precision Barudan embroidery machines and a 200-person production team\. The factory is SGS verified, ships 5M\+ caps a year, and sends 70% of that output to North America\./g,
    to: "coordinating audited partner lines with precision multi-head embroidery and in-house QC teams. Partner facilities are SGS audited, with 70% of shipments sent to North America.",
  },
  {
    from: /con más de 100 máquinas de bordado japonesas Barudan y un equipo de producción de 200 personas\. La fábrica está verificada por SGS, produce más de 5 millones de gorras al año y envía el 70% de esa producción a Norteamérica\./g,
    to: "coordinando líneas de fabricación auditadas con bordado multicabezal de precisión y equipo propio de control de calidad. Las instalaciones están auditadas por SGS y el 70% de los envíos se destina a Norteamérica.",
  },

  // 5. Barudan Tolerances & Machines
  {
    from: /precision Barudan machine tolerances/g,
    to: "precision multi-head embroidery tolerances",
  },
  {
    from: /máquinas japonesas Barudan:/g,
    to: "máquinas de bordado computarizado de precisión:",
  },
  {
    from: /automated Barudan embroidery machines/g,
    to: "automated precision embroidery machines",
  },
  {
    from: /máquinas Barudan\./g,
    to: "máquinas de bordado de precisión.",
  },
  {
    from: /multi-head Barudan run/g,
    to: "multi-head precision embroidery run",
  },
  {
    from: /máquina Barudan multi-cabeza/g,
    to: "máquina de bordado multi-cabezal",
  },
  {
    from: /Dedicated multi-head Barudan line allocation/g,
    to: "Dedicated multi-head precision line allocation",
  },
  {
    from: /Barudan embroidery techniques/g,
    to: "precision embroidery techniques",
  },
  {
    from: /automated Barudan embroidery lines/g,
    to: "automated precision embroidery lines",
  },
  {
    from: /stitch density run time on Barudan machines/g,
    to: "stitch density run time on multi-head embroidery machines",
  },
  {
    from: /Our facility runs 100\+ precision Barudan multi-head automated embroidery machines\. A 200-piece production run ensures optimal fabric cutting yields from standard textile bolts and amortizes thread setup time without excessive overhead\./g,
    to: "Our partner network operates high-speed multi-head automated embroidery lines. A 200-piece production run ensures optimal fabric cutting yields from standard textile bolts and amortizes thread setup time without excessive overhead.",
  },
  {
    from: /Nuestras instalaciones cuentan con más de 100 máquinas de bordado automatizadas Barudan de precisión japonesa\. Un lote de 200 unidades asegura un aprovechamiento óptimo de la tela cortada de rollos estándar y amortiza los tiempos de preparación de hilos sin sobrecostes innecesarios\./g,
    to: "Nuestra red de fabricantes opera líneas de bordado automatizadas multicabezal de alta precisión. Un lote de 200 unidades asegura un aprovechamiento óptimo de la tela cortada de rollos estándar y amortiza los tiempos de preparación de hilos sin sobrecostes innecesarios.",
  },

  // 6. Factory labels in headings / footers
  {
    from: /12-year direct custom hat factory/g,
    to: "12-year custom hat sourcing and quality partner",
  },
  {
    from: /premium custom hat factory since 2014/g,
    to: "headwear sourcing and quality partner since 2014",
  },
  {
    from: /custom hat factory since 2014/g,
    to: "custom headwear sourcing partner since 2014",
  },
  {
    from: /Unit FOB Factory Cost/g,
    to: "Unit FOB Wholesale Cost",
  },
  {
    from: /Coste Unitario FOB Fábrica/g,
    to: "Coste Unitario FOB Mayorista",
  },
  {
    from: /Custom Hat Manufacturing Guide for B2B Buyers/g,
    to: "Custom Hat Sourcing Guide for B2B Buyers",
  },
  {
    from: /2026 Custom Hat Manufacturing Cost Index/g,
    to: "2026 Custom Hat Sourcing Cost Index",
  },
  {
    from: /2026 Custom Hat Manufacturing Cost Breakdown Index/g,
    to: "2026 Custom Hat Cost Breakdown Index",
  },
  {
    from: /Private Label Hat Manufacturing FAQs/g,
    to: "Private Label Headwear Sourcing FAQs",
  },
];

let filesModified = 0;

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      if (file !== "node_modules" && file !== ".next") {
        walkDir(fullPath);
      }
    } else if (/\.(tsx|ts|js|mjs|json)$/.test(file)) {
      let content = fs.readFileSync(fullPath, "utf8");
      let original = content;

      for (const r of replacements) {
        content = content.replace(r.from, r.to);
      }

      if (content !== original) {
        fs.writeFileSync(fullPath, content, "utf8");
        console.log(`Updated: ${path.relative(rootDir, fullPath)}`);
        filesModified++;
      }
    }
  }
}

for (const dir of targetDirs) {
  if (fs.existsSync(dir)) {
    walkDir(dir);
  }
}

console.log(`Finished. Modified ${filesModified} files.`);
