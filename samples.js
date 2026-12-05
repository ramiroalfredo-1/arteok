(function (root) {
  'use strict';

  function svgToDataUrl(svgString) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString.trim());
  }

  function buildEtiquetaSvg(isV2) {
    var roastText = isV2 ? 'TOSTADO MEDIO' : 'TOSTADOO MEDIO';
    var phoneText = isV2 ? '984 512 390' : '987 000 111';
    var phoneColor = isV2 ? '#1B4332' : '#9B1C1C';
    var badgeText = isV2 ? 'VERSIÓN CORREGIDA V2' : 'PRUEBA DE IMPRENTA V1';

    return [
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 580" width="900" height="580">',
      '<defs>',
      '  <linearGradient id="bgPaper" x1="0" y1="0" x2="1" y2="1">',
      '    <stop offset="0%" stop-color="#FCF9F2"/>',
      '    <stop offset="100%" stop-color="#F2E9D8"/>',
      '  </linearGradient>',
      '  <linearGradient id="forestBand" x1="0" y1="0" x2="1" y2="0">',
      '    <stop offset="0%" stop-color="#16302B"/>',
      '    <stop offset="60%" stop-color="#1E3F35"/>',
      '    <stop offset="100%" stop-color="#294E41"/>',
      '  </linearGradient>',
      '  <linearGradient id="goldAccent" x1="0" y1="0" x2="1" y2="0">',
      '    <stop offset="0%" stop-color="#C89B54"/>',
      '    <stop offset="50%" stop-color="#E0B973"/>',
      '    <stop offset="100%" stop-color="#B8863B"/>',
      '  </linearGradient>',
      '</defs>',
      '<rect width="900" height="580" fill="#E5E0D5"/>',
      '<!-- Crop marks -->',
      '<g stroke="#6B7280" stroke-width="1.2">',
      '  <line x1="28" y1="12" x2="28" y2="26"/><line x1="12" y1="28" x2="26" y2="28"/>',
      '  <line x1="872" y1="12" x2="872" y2="26"/><line x1="874" y1="28" x2="888" y2="28"/>',
      '  <line x1="28" y1="554" x2="28" y2="568"/><line x1="12" y1="552" x2="26" y2="552"/>',
      '  <line x1="872" y1="554" x2="872" y2="568"/><line x1="874" y1="552" x2="888" y2="552"/>',
      '</g>',
      '<!-- Label substrate -->',
      '<rect x="28" y="28" width="844" height="524" rx="14" fill="url(#bgPaper)" stroke="#C89B54" stroke-width="2.5"/>',
      '<rect x="40" y="40" width="820" height="500" rx="10" fill="none" stroke="#1E3F35" stroke-width="1.5" stroke-opacity="0.35"/>',
      '<!-- Left botanical/emblem panel -->',
      '<rect x="40" y="40" width="280" height="500" rx="10" fill="url(#forestBand)"/>',
      '<rect x="304" y="40" width="16" height="500" fill="url(#forestBand)"/>',
      '<rect x="320" y="40" width="5" height="500" fill="url(#goldAccent)"/>',
      '<!-- Mountain & coffee crest -->',
      '<circle cx="180" cy="215" r="96" fill="#122723" stroke="#D4A359" stroke-width="2.5"/>',
      '<circle cx="180" cy="215" r="86" fill="none" stroke="#D4A359" stroke-width="0.8" stroke-dasharray="3 3"/>',
      '<path d="M105 245 L148 188 L178 218 L212 172 L255 245 Z" fill="#2A5446"/>',
      '<path d="M105 245 L255 245" stroke="#D4A359" stroke-width="1.5"/>',
      '<ellipse cx="180" cy="240" rx="22" ry="30" transform="rotate(-18 180 240)" fill="#7C4D2B" stroke="#F4E7D3" stroke-width="1.5"/>',
      '<path d="M174 214 Q184 240 176 266" stroke="#F4E7D3" stroke-width="2" fill="none"/>',
      '<text x="180" y="102" text-anchor="middle" font-family="Georgia, serif" font-size="15" letter-spacing="3.5" fill="#E0B973">COSECHA SELECTA</text>',
      '<text x="180" y="352" text-anchor="middle" font-family="Georgia, serif" font-size="25" font-weight="bold" fill="#FCF9F2">VILLA RICA</text>',
      '<text x="180" y="378" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" letter-spacing="2.5" fill="#B7D1C6">OXAPAMPA · 1,650 M.S.N.M.</text>',
      '<rect x="86" y="408" width="188" height="32" rx="16" fill="#122723" stroke="#D4A359" stroke-width="1.2"/>',
      '<text x="180" y="429" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" letter-spacing="1.5" fill="#E0B973">100% ARÁBICA</text>',
      '<text x="180" y="494" text-anchor="middle" font-family="monospace" font-size="11" fill="#8FB3A5">' + badgeText + '</text>',
      '<!-- Right editorial content -->',
      '<text x="366" y="96" font-family="Arial, sans-serif" font-size="12" font-weight="bold" letter-spacing="2.5" fill="#8C5A3C">CAFÉ DE ESPECIALIDAD PERUANO</text>',
      '<text x="366" y="142" font-family="Georgia, serif" font-size="38" font-weight="bold" fill="#16302B">CAFÉ DE ALTURA</text>',
      '<rect x="366" y="164" width="452" height="3" fill="url(#goldAccent)"/>',
      '<text x="366" y="216" font-family="Arial, sans-serif" font-size="31" font-weight="bold" fill="#111827">' + roastText + '</text>',
      '<text x="366" y="248" font-family="Arial, sans-serif" font-size="15.5" fill="#4B5563">Perfil en taza: cacao bitter, panela y nuez tostada.</text>',
      '<!-- Tasting intensity bar -->',
      '<text x="366" y="294" font-family="Arial, sans-serif" font-size="12" font-weight="bold" letter-spacing="1.2" fill="#6B7280">CUERPO</text>',
      '<rect x="440" y="284" width="130" height="8" rx="4" fill="#E5DCCB"/><rect x="440" y="284" width="95" height="8" rx="4" fill="#7C4D2B"/>',
      '<text x="605" y="294" font-family="Arial, sans-serif" font-size="12" font-weight="bold" letter-spacing="1.2" fill="#6B7280">ACIDEZ</text>',
      '<rect x="674" y="284" width="130" height="8" rx="4" fill="#E5DCCB"/><rect x="674" y="284" width="76" height="8" rx="4" fill="#7C4D2B"/>',
      '<line x1="366" y1="322" x2="818" y2="322" stroke="#DFD5C3" stroke-width="1.5"/>',
      '<!-- Specs -->',
      '<text x="366" y="356" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#1F2937">Peso neto: 250 g</text>',
      '<text x="545" y="356" font-family="Arial, sans-serif" font-size="16" fill="#374151">Molienda media (cafetera / prensa)</text>',
      '<text x="366" y="388" font-family="Arial, sans-serif" font-size="15" fill="#4B5563">Registro Sanitario DIGESA: Q-45821-2026 · Lote VR-2612</text>',
      '<rect x="366" y="408" width="300" height="42" rx="8" fill="#FFFFFF" stroke="' + phoneColor + '" stroke-width="1.8"/>',
      '<text x="384" y="434" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="' + phoneColor + '">Pedidos WhatsApp: ' + phoneText + '</text>',
      '<!-- Barcode -->',
      '<rect x="688" y="406" width="130" height="62" rx="4" fill="#FFFFFF" stroke="#1F2937" stroke-width="1"/>',
      '<g fill="#111827">',
      '  <rect x="700" y="414" width="3" height="36"/><rect x="706" y="414" width="1.5" height="36"/>',
      '  <rect x="711" y="414" width="4" height="36"/><rect x="718" y="414" width="2" height="36"/>',
      '  <rect x="724" y="414" width="5" height="36"/><rect x="732" y="414" width="2" height="36"/>',
      '  <rect x="738" y="414" width="3" height="36"/><rect x="744" y="414" width="4" height="36"/>',
      '  <rect x="752" y="414" width="1.5" height="36"/><rect x="757" y="414" width="5" height="36"/>',
      '  <rect x="766" y="414" width="2" height="36"/><rect x="772" y="414" width="3" height="36"/>',
      '  <rect x="779" y="414" width="4" height="36"/><rect x="787" y="414" width="2" height="36"/>',
      '  <rect x="793" y="414" width="3" height="36"/><rect x="800" y="414" width="4" height="36"/>',
      '</g>',
      '<text x="753" y="462" text-anchor="middle" font-family="monospace" font-size="10" fill="#111827">7751234009812</text>',
      '<text x="366" y="510" font-family="monospace" font-size="11" fill="#6B7280">TROQUEL 120×80 mm · COUCHÉ ADHESIVO MATE + BARNIZ UV · CMYK</text>',
      '</svg>'
    ].join('');
  }

  var volanteSvg = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 880" width="680" height="880">',
    '<defs>',
    '  <linearGradient id="fireHeader" x1="0" y1="0" x2="1" y2="1">',
    '    <stop offset="0%" stop-color="#881313"/>',
    '    <stop offset="55%" stop-color="#B91C1C"/>',
    '    <stop offset="100%" stop-color="#DC2626"/>',
    '  </linearGradient>',
    '  <linearGradient id="goldBadge" x1="0" y1="0" x2="0" y2="1">',
    '    <stop offset="0%" stop-color="#FBBF24"/>',
    '    <stop offset="100%" stop-color="#D97706"/>',
    '  </linearGradient>',
    '</defs>',
    '<rect width="680" height="880" fill="#FFF8F0"/>',
    '<rect x="18" y="18" width="644" height="844" rx="16" fill="#FFFFFF" stroke="#F3D9B1" stroke-width="2"/>',
    '<!-- Header band -->',
    '<path d="M18 34 Q18 18 34 18 L646 18 Q662 18 662 34 L662 230 Q340 272 18 230 Z" fill="url(#fireHeader)"/>',
    '<text x="340" y="68" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" letter-spacing="3.5" fill="#FDE68A">TRADICIÓN PERUANA AL CARBÓN</text>',
    '<text x="340" y="122" text-anchor="middle" font-family="Georgia, serif" font-size="44" font-weight="bold" fill="#FFFFFF">POLLERÍA EL BRASERO</text>',
    '<rect x="200" y="148" width="280" height="36" rx="18" fill="url(#goldBadge)"/>',
    '<text x="340" y="172" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" letter-spacing="1.2" fill="#1F2937">FESTIVAL DEL FIN DE SEMANA</text>',
    '<!-- Main offer card -->',
    '<rect x="48" y="268" width="584" height="276" rx="18" fill="#FFFBF5" stroke="#F59E0B" stroke-width="2.5"/>',
    '<text x="340" y="316" text-anchor="middle" font-family="Arial, sans-serif" font-size="31" font-weight="bold" fill="#111827">1 POLLO A LA BRASA ENTERO</text>',
    '<text x="340" y="352" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#4B5563">Papas fritas familiares + ensalada clásica + cremas + 1.5 L</text>',
    '<!-- Price seal -->',
    '<circle cx="340" cy="442" r="74" fill="#B91C1C" stroke="#FDE68A" stroke-width="4"/>',
    '<circle cx="340" cy="442" r="65" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-dasharray="4 3"/>',
    '<text x="340" y="416" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" letter-spacing="1.5" fill="#FDE68A">PRECIO PACK</text>',
    '<text x="340" y="458" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" font-weight="bold" fill="#FFFFFF">S/ 59.90</text>',
    '<text x="340" y="484" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="#FEE2E2">Antes S/ 72.00</text>',
    '<!-- Bullet list -->',
    '<text x="68" y="592" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#991B1B">¿Qué incluye tu pedido?</text>',
    '<g font-family="Arial, sans-serif" font-size="17" fill="#374151">',
    '  <circle cx="76" cy="624" r="4" fill="#D97706"/><text x="92" y="630">1 Pollo entero marinado 24 h en especias andinas</text>',
    '  <circle cx="76" cy="658" r="4" fill="#D97706"/><text x="92" y="664">Porción familiar de papa amarilla crocante</text>',
    '  <circle cx="76" cy="692" r="4" fill="#D97706"/><text x="92" y="698">Ají pollero de casa, vinagreta y mayonesa</text>',
    '</g>',
    '<!-- Footer CTA -->',
    '<rect x="48" y="732" width="584" height="94" rx="14" fill="#18181B"/>',
    '<text x="340" y="772" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#FBBF24">DELIVERY GRATIS: 992 410 880</text>',
    '<text x="340" y="804" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" fill="#E4E4E7">Av. Los Próceres 418, Santiago de Surco · Lun a Dom 12 m – 11 pm</text>',
    '<text x="340" y="848" text-anchor="middle" font-family="monospace" font-size="11" fill="#6B7280">VOLANTE A5 (148×210 mm) · COUCHÉ 115 g · FULL COLOR TIRO</text>',
    '</svg>'
  ].join('');

  var poloSvg = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 760" width="740" height="760">',
    '<defs>',
    '  <linearGradient id="fabricGrad" x1="0" y1="0" x2="1" y2="1">',
    '    <stop offset="0%" stop-color="#FFFFFF"/>',
    '    <stop offset="100%" stop-color="#F1F5F9"/>',
    '  </linearGradient>',
    '  <linearGradient id="crestGrad" x1="0" y1="0" x2="0" y2="1">',
    '    <stop offset="0%" stop-color="#0C4A6E"/>',
    '    <stop offset="100%" stop-color="#0369A1"/>',
    '  </linearGradient>',
    '</defs>',
    '<rect width="740" height="760" fill="#CBD5E1"/>',
    '<!-- Jersey silhouette -->',
    '<path d="M185 125 L275 88 Q370 138 465 88 L555 125 L665 232 L592 304 L536 254 L536 668 L204 668 L204 254 L148 304 L75 232 Z" fill="url(#fabricGrad)" stroke="#64748B" stroke-width="2.5"/>',
    '<path d="M275 88 Q370 156 465 88" fill="none" stroke="#475569" stroke-width="3.5"/>',
    '<path d="M286 94 Q370 144 454 94" fill="none" stroke="#0284C7" stroke-width="2"/>',
    '<!-- Print safety box -->',
    '<rect x="235" y="190" width="270" height="330" fill="none" stroke="#0284C7" stroke-width="1.5" stroke-dasharray="7 5"/>',
    '<text x="370" y="178" text-anchor="middle" font-family="monospace" font-size="11" fill="#0369A1">ÁREA SUBLIMADO PECHO: 25 × 31 cm</text>',
    '<!-- Graphic artwork -->',
    '<path d="M245 360 L495 270 L495 305 L245 395 Z" fill="#E0F2FE"/>',
    '<path d="M245 405 L495 315 L495 332 L245 422 Z" fill="#BAE6FD"/>',
    '<circle cx="370" cy="298" r="82" fill="url(#crestGrad)" stroke="#F59E0B" stroke-width="4"/>',
    '<polygon points="370,234 422,330 318,330" fill="#F59E0B"/>',
    '<polygon points="370,256 402,318 338,318" fill="#0C4A6E"/>',
    '<text x="370" y="362" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" letter-spacing="2" fill="#FFFFFF">LIMA · 2026</text>',
    '<text x="370" y="438" text-anchor="middle" font-family="Arial, sans-serif" font-size="35" font-weight="bold" letter-spacing="1" fill="#0F172A">MARATÓN 10K</text>',
    '<text x="370" y="472" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="bold" letter-spacing="2" fill="#0369A1">CLUB CORREDORES DEL SUR</text>',
    '<rect x="295" y="488" width="150" height="10" rx="5" fill="#DC2626"/>',
    '<text x="370" y="708" text-anchor="middle" font-family="monospace" font-size="12" fill="#334155">POLO DRY-FIT MICROPERFORADO · TALLA M · SUBLIMADO FULL COLOR</text>',
    '</svg>'
  ].join('');

  var SAMPLES = [
    {
      id: 'etiqueta',
      buttonLabel: 'Etiqueta de café (v1 → v2)',
      description: 'Etiqueta adhesiva con transición de correcciones v1 a v2 lista para aprobar.',
      buildState: function () {
        return {
          schemaVersion: 1,
          activeSampleId: 'etiqueta',
          meta: {
            workshop: 'Taller Gráfico San Borja',
            client: 'Tostaduría Villa Rica S.A.C.',
            jobSku: 'ETQ-CAF-250G',
            finish: '120 × 80 mm · Couche adhesivo UV'
          },
          activeVersionId: 'v1',
          versionOrder: ['v1', 'v2'],
          versions: {
            v1: {
              id: 'v1',
              label: 'v1',
              imageName: 'etiqueta-cafe-v1.svg',
              imageDataUrl: svgToDataUrl(buildEtiquetaSvg(false)),
              pins: [
                {
                  id: 'pin-sample-1',
                  number: 1,
                  xPct: 54.0,
                  yPct: 36.0,
                  category: 'Texto / ortografía',
                  comment: 'Dice "TOSTADOO MEDIO" con doble O; corregir a "TOSTADO MEDIO".',
                  status: 'pending'
                },
                {
                  id: 'pin-sample-2',
                  number: 2,
                  xPct: 57.5,
                  yPct: 73.5,
                  category: 'Texto / ortografía',
                  comment: 'Actualizar WhatsApp comercial al 984 512 390.',
                  status: 'fixed'
                }
              ],
              approved: false,
              approval: null
            },
            v2: {
              id: 'v2',
              label: 'v2',
              imageName: 'etiqueta-cafe-v2.svg',
              imageDataUrl: svgToDataUrl(buildEtiquetaSvg(true)),
              pins: [
                {
                  id: 'pin-sample-v2-1',
                  number: 1,
                  xPct: 54.0,
                  yPct: 36.0,
                  category: 'Texto / ortografía',
                  comment: 'Ortografía "TOSTADO MEDIO" verificada en v2.',
                  status: 'fixed'
                },
                {
                  id: 'pin-sample-v2-2',
                  number: 2,
                  xPct: 57.5,
                  yPct: 73.5,
                  category: 'Texto / ortografía',
                  comment: 'Número WhatsApp 984 512 390 actualizado.',
                  status: 'fixed'
                }
              ],
              approved: false,
              approval: null
            }
          },
          selectedPinId: 'pin-sample-1'
        };
      }
    },
    {
      id: 'volante',
      buttonLabel: 'Volante pollería',
      description: 'Volante A5 de pollería para verificar precio, teléfono y texto de combo.',
      buildState: function () {
        return {
          schemaVersion: 1,
          activeSampleId: 'volante',
          meta: {
            workshop: 'Imprenta Rápida Centro',
            client: 'Pollería El Brasero',
            jobSku: 'VOL-A5-BRASERO',
            finish: 'A5 (148 × 210 mm) · Couché 115 g · 2 millares'
          },
          activeVersionId: 'v1',
          versionOrder: ['v1'],
          versions: {
            v1: {
              id: 'v1',
              label: 'v1',
              imageName: 'volante-brasero-v1.svg',
              imageDataUrl: svgToDataUrl(volanteSvg),
              pins: [
                {
                  id: 'pin-vol-1',
                  number: 1,
                  xPct: 50.0,
                  yPct: 51.0,
                  category: 'Texto / ortografía',
                  comment: 'Confirmar si el precio del combo queda en S/ 59.90 o S/ 54.90.',
                  status: 'pending'
                }
              ],
              approved: false,
              approval: null
            }
          },
          selectedPinId: 'pin-vol-1'
        };
      }
    },
    {
      id: 'polo',
      buttonLabel: 'Polo sublimado',
      description: 'Diseño frontal para polo deportivo Dry-Fit con guía de área de sublimación.',
      buildState: function () {
        return {
          schemaVersion: 1,
          activeSampleId: 'polo',
          meta: {
            workshop: 'Sublimados & Bordados Perú',
            client: 'Club Corredores del Sur',
            jobSku: 'POLO-10K-2026',
            finish: 'Sublimado pecho 25 × 31 cm · Dry-Fit Blanco'
          },
          activeVersionId: 'v1',
          versionOrder: ['v1'],
          versions: {
            v1: {
              id: 'v1',
              label: 'v1',
              imageName: 'polo-maraton-v1.svg',
              imageDataUrl: svgToDataUrl(poloSvg),
              pins: [
                {
                  id: 'pin-polo-1',
                  number: 1,
                  xPct: 50.0,
                  yPct: 57.5,
                  category: 'Medidas / corte',
                  comment: 'Centrar "MARATÓN 10K" dentro del marco punteado de 25 cm.',
                  status: 'pending'
                }
              ],
              approved: false,
              approval: null
            }
          },
          selectedPinId: 'pin-polo-1'
        };
      }
    }
  ];

  root.ArteOKSamples = {
    SAMPLES: SAMPLES,
    getSampleById: function (id) {
      for (var i = 0; i < SAMPLES.length; i++) {
        if (SAMPLES[i].id === id) return SAMPLES[i];
      }
      return null;
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
