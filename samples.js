(function (root) {
  'use strict';

  function svgToDataUrl(svgString) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString.trim());
  }

  var etiquetaV1Svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520" width="800" height="520">',
    '<rect width="800" height="520" fill="#F8F5EE"/>',
    '<rect x="24" y="24" width="752" height="472" rx="12" fill="#FFFFFF" stroke="#2D4A3E" stroke-width="4"/>',
    '<rect x="24" y="24" width="752" height="108" rx="12" fill="#2D4A3E"/>',
    '<rect x="24" y="108" width="752" height="24" fill="#2D4A3E"/>',
    '<text x="400" y="72" text-anchor="middle" font-family="Georgia, serif" font-size="34" font-weight="bold" fill="#F8F5EE">CAFÉ DE VILLA RICA</text>',
    '<text x="400" y="108" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" letter-spacing="3" fill="#D4A373">ORIGEN OXAPAMPA · PERÚ</text>',
    '<circle cx="155" cy="285" r="88" fill="#EFE7DA" stroke="#8C5A3C" stroke-width="3"/>',
    '<path d="M120 270 C135 230, 175 230, 190 270 C175 310, 135 310, 120 270 Z" fill="#6F4E37"/>',
    '<path d="M155 240 C150 265, 160 280, 155 305" stroke="#EFE7DA" stroke-width="3" fill="none"/>',
    '<text x="155" y="348" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#5A3E2B">100% ARÁBICA</text>',
    '<text x="300" y="210" font-family="Arial, sans-serif" font-size="30" font-weight="bold" fill="#1F2937">TOSTADOO MEDIO</text>',
    '<text x="300" y="246" font-family="Arial, sans-serif" font-size="18" fill="#4B5563">Notas de cacao, panela y frutos secos</text>',
    '<rect x="300" y="272" width="420" height="2" fill="#E5E7EB"/>',
    '<text x="300" y="308" font-family="Arial, sans-serif" font-size="17" fill="#1F2937">Peso neto: 250 g · Molido para cafetera</text>',
    '<text x="300" y="340" font-family="Arial, sans-serif" font-size="17" fill="#1F2937">Registro Sanitario: RS-45821-2026</text>',
    '<text x="300" y="372" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#991B1B">Pedidos WhatsApp: 987 000 111</text>',
    '<rect x="52" y="420" width="210" height="44" rx="6" fill="#2D4A3E"/>',
    '<text x="157" y="448" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#FFFFFF">LOTE 2026-12</text>',
    '<rect x="560" y="408" width="180" height="58" fill="#FFFFFF" stroke="#111827" stroke-width="1.5"/>',
    '<g fill="#111827">',
    '<rect x="574" y="416" width="4" height="32"/><rect x="582" y="416" width="2" height="32"/>',
    '<rect x="588" y="416" width="6" height="32"/><rect x="598" y="416" width="3" height="32"/>',
    '<rect x="606" y="416" width="5" height="32"/><rect x="616" y="416" width="2" height="32"/>',
    '<rect x="622" y="416" width="7" height="32"/><rect x="634" y="416" width="3" height="32"/>',
    '<rect x="642" y="416" width="4" height="32"/><rect x="652" y="416" width="6" height="32"/>',
    '<rect x="664" y="416" width="2" height="32"/><rect x="672" y="416" width="5" height="32"/>',
    '<rect x="682" y="416" width="3" height="32"/><rect x="692" y="416" width="6" height="32"/>',
    '<rect x="704" y="416" width="4" height="32"/><rect x="714" y="416" width="3" height="32"/>',
    '</g>',
    '<text x="650" y="460" text-anchor="middle" font-family="monospace" font-size="11" fill="#111827">7751234009812</text>',
    '<text x="40" y="490" font-family="monospace" font-size="11" fill="#6B7280">TROQUEL: 120 x 80 mm · SANGRADO 3 mm</text>',
    '</svg>'
  ].join('');

  var etiquetaV2Svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520" width="800" height="520">',
    '<rect width="800" height="520" fill="#F8F5EE"/>',
    '<rect x="24" y="24" width="752" height="472" rx="12" fill="#FFFFFF" stroke="#2D4A3E" stroke-width="4"/>',
    '<rect x="24" y="24" width="752" height="108" rx="12" fill="#2D4A3E"/>',
    '<rect x="24" y="108" width="752" height="24" fill="#2D4A3E"/>',
    '<text x="400" y="72" text-anchor="middle" font-family="Georgia, serif" font-size="34" font-weight="bold" fill="#F8F5EE">CAFÉ DE VILLA RICA</text>',
    '<text x="400" y="108" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" letter-spacing="3" fill="#D4A373">ORIGEN OXAPAMPA · PERÚ</text>',
    '<circle cx="155" cy="285" r="88" fill="#EFE7DA" stroke="#8C5A3C" stroke-width="3"/>',
    '<path d="M120 270 C135 230, 175 230, 190 270 C175 310, 135 310, 120 270 Z" fill="#6F4E37"/>',
    '<path d="M155 240 C150 265, 160 280, 155 305" stroke="#EFE7DA" stroke-width="3" fill="none"/>',
    '<text x="155" y="348" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#5A3E2B">100% ARÁBICA</text>',
    '<text x="300" y="210" font-family="Arial, sans-serif" font-size="30" font-weight="bold" fill="#1F2937">TOSTADO MEDIO</text>',
    '<text x="300" y="246" font-family="Arial, sans-serif" font-size="18" fill="#4B5563">Notas de cacao, panela y frutos secos</text>',
    '<rect x="300" y="272" width="420" height="2" fill="#E5E7EB"/>',
    '<text x="300" y="308" font-family="Arial, sans-serif" font-size="17" fill="#1F2937">Peso neto: 250 g · Molido para cafetera</text>',
    '<text x="300" y="340" font-family="Arial, sans-serif" font-size="17" fill="#1F2937">Registro Sanitario: RS-45821-2026</text>',
    '<text x="300" y="372" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#2D4A3E">Pedidos WhatsApp: 984 512 390</text>',
    '<rect x="52" y="420" width="210" height="44" rx="6" fill="#2D4A3E"/>',
    '<text x="157" y="448" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#FFFFFF">LOTE 2026-12</text>',
    '<rect x="560" y="408" width="180" height="58" fill="#FFFFFF" stroke="#111827" stroke-width="1.5"/>',
    '<g fill="#111827">',
    '<rect x="574" y="416" width="4" height="32"/><rect x="582" y="416" width="2" height="32"/>',
    '<rect x="588" y="416" width="6" height="32"/><rect x="598" y="416" width="3" height="32"/>',
    '<rect x="606" y="416" width="5" height="32"/><rect x="616" y="416" width="2" height="32"/>',
    '<rect x="622" y="416" width="7" height="32"/><rect x="634" y="416" width="3" height="32"/>',
    '<rect x="642" y="416" width="4" height="32"/><rect x="652" y="416" width="6" height="32"/>',
    '<rect x="664" y="416" width="2" height="32"/><rect x="672" y="416" width="5" height="32"/>',
    '<rect x="682" y="416" width="3" height="32"/><rect x="692" y="416" width="6" height="32"/>',
    '<rect x="704" y="416" width="4" height="32"/><rect x="714" y="416" width="3" height="32"/>',
    '</g>',
    '<text x="650" y="460" text-anchor="middle" font-family="monospace" font-size="11" fill="#111827">7751234009812</text>',
    '<text x="40" y="490" font-family="monospace" font-size="11" fill="#6B7280">TROQUEL: 120 x 80 mm · SANGRADO 3 mm</text>',
    '</svg>'
  ].join('');

  var volanteSvg = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 800" width="640" height="800">',
    '<rect width="640" height="800" fill="#FFF7ED"/>',
    '<rect x="0" y="0" width="640" height="190" fill="#B91C1C"/>',
    '<text x="320" y="78" text-anchor="middle" font-family="Arial, sans-serif" font-size="40" font-weight="bold" fill="#FFFFFF">POLLERÍA EL BRASERO</text>',
    '<text x="320" y="122" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="#FDE68A">AUTÉNTICO POLLO A LA BRASA DESDE 2012</text>',
    '<rect x="170" y="146" width="300" height="32" rx="16" fill="#F59E0B"/>',
    '<text x="320" y="168" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#111827">PROMO FIN DE SEMANA</text>',
    '<rect x="44" y="226" width="552" height="230" rx="16" fill="#FFFFFF" stroke="#F59E0B" stroke-width="3"/>',
    '<text x="320" y="276" text-anchor="middle" font-family="Arial, sans-serif" font-size="30" font-weight="bold" fill="#111827">1 POLLO ENTERO + PAPAS</text>',
    '<text x="320" y="314" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="#4B5563">Ensalada fresca + cremas + Gaseosa 1.5 L</text>',
    '<circle cx="320" cy="390" r="56" fill="#B91C1C"/>',
    '<text x="320" y="384" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" fill="#FDE68A">SOLO</text>',
    '<text x="320" y="414" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#FFFFFF">S/ 59.90</text>',
    '<text x="72" y="510" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#111827">Incluye:</text>',
    '<text x="72" y="546" font-family="Arial, sans-serif" font-size="18" fill="#374151">• 1 Pollo a la brasa dorado al carbón</text>',
    '<text x="72" y="580" font-family="Arial, sans-serif" font-size="18" fill="#374151">• Porción familiar de papas nativas</text>',
    '<text x="72" y="614" font-family="Arial, sans-serif" font-size="18" fill="#374151">• Ají pollero especial y mayonesa de casa</text>',
    '<rect x="44" y="655" width="552" height="96" rx="12" fill="#1F2937"/>',
    '<text x="320" y="694" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#FDE68A">DELIVERY GRATIS: 992 410 880</text>',
    '<text x="320" y="726" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#E5E7EB">Av. Los Próceres 418, Surco · 12:00 m. a 11:00 p.m.</text>',
    '<text x="320" y="780" text-anchor="middle" font-family="monospace" font-size="12" fill="#6B7280">VOLANTE A5 (148 x 210 mm) · COUCHÉ 115 g · TIRO</text>',
    '</svg>'
  ].join('');

  var poloSvg = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 720" width="700" height="720">',
    '<rect width="700" height="720" fill="#E5E7EB"/>',
    '<path d="M180 120 L265 90 Q350 135 435 90 L520 120 L620 220 L555 285 L505 245 L505 630 L195 630 L195 245 L145 285 L80 220 Z" fill="#FFFFFF" stroke="#9CA3AF" stroke-width="3"/>',
    '<path d="M265 90 Q350 150 435 90" fill="none" stroke="#9CA3AF" stroke-width="3"/>',
    '<rect x="225" y="185" width="250" height="310" fill="none" stroke="#0284C7" stroke-width="2" stroke-dasharray="8 6"/>',
    '<text x="350" y="176" text-anchor="middle" font-family="monospace" font-size="11" fill="#0284C7">ÁREA DE SUBLIMACIÓN: 25 x 31 cm</text>',
    '<circle cx="350" cy="295" r="78" fill="#0F4C81"/>',
    '<polygon points="350,235 398,325 302,325" fill="#F59E0B"/>',
    '<text x="350" y="360" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF">LIMA 2026</text>',
    '<text x="350" y="418" text-anchor="middle" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#111827">MARATÓN 10K</text>',
    '<text x="350" y="452" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#0F4C81">CLUB CORREDORES DEL SUR</text>',
    '<rect x="275" y="470" width="150" height="16" rx="4" fill="#DC2626"/>',
    '<text x="350" y="665" text-anchor="middle" font-family="monospace" font-size="12" fill="#4B5563">POLO DRY-FIT BLANCO · TALLA M · SUBLIMADO PECHO</text>',
    '</svg>'
  ].join('');

  var SAMPLES = [
    {
      id: 'etiqueta',
      buttonLabel: 'Etiqueta de producto (v1 → v2)',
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
              imageDataUrl: svgToDataUrl(etiquetaV1Svg),
              pins: [
                {
                  id: 'pin-sample-1',
                  number: 1,
                  xPct: 50.5,
                  yPct: 38.5,
                  category: 'Texto / ortografía',
                  comment: 'Dice "TOSTADOO MEDIO" con doble O; corregir a "TOSTADO MEDIO".',
                  status: 'pending'
                },
                {
                  id: 'pin-sample-2',
                  number: 2,
                  xPct: 58.0,
                  yPct: 70.5,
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
              imageDataUrl: svgToDataUrl(etiquetaV2Svg),
              pins: [
                {
                  id: 'pin-sample-v2-1',
                  number: 1,
                  xPct: 50.5,
                  yPct: 38.5,
                  category: 'Texto / ortografía',
                  comment: 'Ortografía "TOSTADO MEDIO" verificada en v2.',
                  status: 'fixed'
                },
                {
                  id: 'pin-sample-v2-2',
                  number: 2,
                  xPct: 58.0,
                  yPct: 70.5,
                  category: 'Texto / ortografía',
                  comment: 'Número WhatsApp 984 512 390 actualizado y en verde.',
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
      buttonLabel: 'Volante promocional',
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
                  yPct: 50.5,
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
                  yPct: 58.0,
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
