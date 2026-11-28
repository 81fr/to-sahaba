/**
 * ============================================================================
 * الأصول البصرية المصممة خصيصًا لتجربة «إلى سحابة… من السَّدَف»
 * ----------------------------------------------------------------------------
 * رسومات متجهية عالية الدقة بخامات لؤلؤية وذهبية وورقية متناسقة،
 * خفيفة الحجم، واضحة على شاشات الريتينا، وبأبعاد محددة مسبقًا لثبات التخطيط.
 * ============================================================================
 */

window.SAHABA_ART = (function () {
  "use strict";

  /**
   * النجمة الذهبية المرشدة (تُستخدم كعنصر رابط في الرحلة)
   */
  function guidingStarSVG(size = 56) {
    return `
      <svg class="art-guiding-star" width="${size}" height="${size}" viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="gStarHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFF9E6" stop-opacity="0.95"/>
            <stop offset="35%" stop-color="#E5C78C" stop-opacity="0.45"/>
            <stop offset="70%" stop-color="#C9A76D" stop-opacity="0.12"/>
            <stop offset="100%" stop-color="#C9A76D" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="gStarGold" x1="20%" y1="15%" x2="80%" y2="85%">
            <stop offset="0%" stop-color="#FFFDF8"/>
            <stop offset="45%" stop-color="#F2D8A2"/>
            <stop offset="100%" stop-color="#C9A76D"/>
          </linearGradient>
        </defs>
        <circle cx="40" cy="40" r="38" fill="url(#gStarHalo)"/>
        <!-- أشعة دقيقة مائلة -->
        <path d="M40 16L42.5 37.5L64 40L42.5 42.5L40 64L37.5 42.5L16 40L37.5 37.5Z" fill="#FFFDF8" opacity="0.55" transform="rotate(45 40 40) scale(0.62) translate(24.5 24.5)"/>
        <!-- النجمة الرئيسية الرباعية -->
        <path d="M40 7C41.8 26.5 53.5 38.2 73 40C53.5 41.8 41.8 53.5 40 73C38.2 53.5 26.5 41.8 7 40C26.5 38.2 38.2 26.5 40 7Z" fill="url(#gStarGold)"/>
        <!-- قلب مضيء -->
        <circle cx="40" cy="40" r="5.5" fill="#FFFDF8"/>
      </svg>
    `;
  }

  /**
   * شعار وعنوان التجربة المصمّم بعناية: «سحابة والسَّدَف»
   */
  function emblemSVG() {
    return `
      <div class="brand-emblem" aria-label="سحابة والسَّدَف">
        <svg class="brand-emblem-ornament" width="180" height="44" viewBox="0 0 180 44" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="emblemGold" x1="0" y1="0" x2="180" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#C9A76D" stop-opacity="0"/>
              <stop offset="30%" stop-color="#E7CCA0" stop-opacity="0.85"/>
              <stop offset="50%" stop-color="#FFF7E2" stop-opacity="1"/>
              <stop offset="70%" stop-color="#E7CCA0" stop-opacity="0.85"/>
              <stop offset="100%" stop-color="#C9A76D" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <!-- خطان ذهبيان ناعمان -->
          <path d="M10 30 Q52 24 72 28" stroke="url(#emblemGold)" stroke-width="1" stroke-linecap="round"/>
          <path d="M170 30 Q128 24 108 28" stroke="url(#emblemGold)" stroke-width="1" stroke-linecap="round"/>
          <!-- سحابة رمزية مصغّرة مضاءة من طرفها -->
          <path d="M77 31C72.5 31 69 27.9 69 24.2C69 21 71.5 18.3 74.8 17.8C76.2 13.7 80.2 10.8 85 10.8C90.6 10.8 95.3 14.9 96.1 20.1C99.5 20.5 102 23.1 102 26.3C102 29.1 99.6 31 96.4 31H77Z" fill="rgba(255,253,248,0.12)" stroke="#E4C893" stroke-width="1.2"/>
          <!-- نجمة السَّدَف فوق السحابة -->
          <path d="M98 6C98.7 11.4 101.6 14.3 107 15C101.6 15.7 98.7 18.6 98 24C97.3 18.6 94.4 15.7 89 15C94.4 14.3 97.3 11.4 98 6Z" fill="#F5DFB0"/>
          <circle cx="63" cy="18" r="1.5" fill="#C9A76D" opacity="0.8"/>
          <circle cx="116" cy="19" r="1.3" fill="#C9A76D" opacity="0.7"/>
        </svg>
        <div class="brand-emblem-title">سحابة <span>و</span>السَّدَف</div>
      </div>
    `;
  }

  /**
   * سحابة لؤلؤية مضاءة من أطرافها (بثلاثة تكوينات مختلفة)
   */
  function pearlCloudSVG(variant = 1) {
    const id = `pc${variant}_${Math.floor(Math.random() * 9000 + 1000)}`;
    if (variant === 2) {
      return `
        <svg class="art-cloud art-cloud--v2" width="260" height="110" viewBox="0 0 260 110" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_fill" x1="130" y1="12" x2="130" y2="98" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#FFFDF8" stop-opacity="0.96"/>
              <stop offset="55%" stop-color="#F7F2EA" stop-opacity="0.88"/>
              <stop offset="100%" stop-color="#B9CAD6" stop-opacity="0.58"/>
            </linearGradient>
            <linearGradient id="${id}_rim" x1="40" y1="10" x2="220" y2="55" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F4DBA6" stop-opacity="0.1"/>
              <stop offset="50%" stop-color="#FFF4D8" stop-opacity="0.95"/>
              <stop offset="100%" stop-color="#C9A76D" stop-opacity="0.25"/>
            </linearGradient>
          </defs>
          <path d="M44 92C25 92 12 80 12 65C12 52 22 41 36 39C42 22 59 12 79 12C95 12 109 19 117 30C125 22 137 17 151 17C175 17 195 33 199 54C219 54 236 65 236 77C236 86 225 92 210 92H44Z" fill="url(#${id}_fill)" stroke="url(#${id}_rim)" stroke-width="1.6"/>
        </svg>
      `;
    }
    if (variant === 3) {
      return `
        <svg class="art-cloud art-cloud--v3" width="210" height="92" viewBox="0 0 210 92" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="${id}_fill" x1="105" y1="10" x2="105" y2="85" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#FFFDF8" stop-opacity="0.95"/>
              <stop offset="60%" stop-color="#F7F2EA" stop-opacity="0.82"/>
              <stop offset="100%" stop-color="#9DB6C4" stop-opacity="0.45"/>
            </linearGradient>
          </defs>
          <path d="M35 78C19 78 8 68 8 56C8 45 17 36 29 35C35 20 50 11 69 11C86 11 100 19 107 31C114 25 124 22 134 22C152 22 167 33 170 48C185 49 198 58 198 67C198 74 189 78 176 78H35Z" fill="url(#${id}_fill)" stroke="#F4DEB0" stroke-opacity="0.55" stroke-width="1.3"/>
        </svg>
      `;
    }
    return `
      <svg class="art-cloud art-cloud--v1" width="320" height="136" viewBox="0 0 320 136" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${id}_fill" x1="160" y1="16" x2="160" y2="122" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFDF8" stop-opacity="0.97"/>
            <stop offset="52%" stop-color="#F7F2EA" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#A8BECB" stop-opacity="0.58"/>
          </linearGradient>
          <linearGradient id="${id}_rim" x1="60" y1="12" x2="260" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#C9A76D" stop-opacity="0.2"/>
            <stop offset="50%" stop-color="#FFF5DC" stop-opacity="0.98"/>
            <stop offset="100%" stop-color="#C9A76D" stop-opacity="0.2"/>
          </linearGradient>
          <radialGradient id="${id}_glow" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stop-color="#F5DBA6" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#F5DBA6" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <ellipse cx="160" cy="70" rx="145" ry="52" fill="url(#${id}_glow)" class="cloud-edge-aura"/>
        <path d="M58 112C32 112 14 97 14 78C14 62 27 49 46 47C54 26 76 14 102 14C122 14 139 22 150 35C162 21 181 13 202 13C234 13 261 34 266 61C289 62 306 75 306 91C306 104 292 112 271 112H58Z" fill="url(#${id}_fill)" stroke="url(#${id}_rim)" stroke-width="1.8"/>
        <!-- لمسة ضوء داخلية ناعمة -->
        <path d="M74 52C82 35 100 26 122 28M168 35C184 24 208 24 226 36" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round" opacity="0.65"/>
      </svg>
    `;
  }

  /**
   * المشهد الثاني: البرعم الذي يتفتح إلى زهرة عاجية مضاءة بانعكاس النجمة
   */
  function flowerBloomSVG() {
    return `
      <svg class="art-flower" width="240" height="230" viewBox="0 0 240 230" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="flGlow" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stop-color="#FFF5D6" stop-opacity="0.85"/>
            <stop offset="48%" stop-color="#E4C488" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="#C9A76D" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="flPetalOuter" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFFDF8"/>
            <stop offset="65%" stop-color="#F7F2EA"/>
            <stop offset="100%" stop-color="#DFD2BE"/>
          </linearGradient>
          <linearGradient id="flPetalInner" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stop-color="#FFFDF8"/>
            <stop offset="70%" stop-color="#FAF3E4"/>
            <stop offset="100%" stop-color="#E4C892"/>
          </linearGradient>
          <linearGradient id="flStem" x1="120" y1="130" x2="120" y2="225" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#8AA89C"/>
            <stop offset="100%" stop-color="#4A6B66"/>
          </linearGradient>
          <radialGradient id="flCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFFDF8"/>
            <stop offset="50%" stop-color="#F2D496"/>
            <stop offset="100%" stop-color="#C9A76D"/>
          </radialGradient>
        </defs>

        <!-- هالة الضوء المنعكس من النجمة -->
        <circle class="flower-aura" cx="120" cy="108" r="96" fill="url(#flGlow)"/>

        <!-- قطرة الغيث الواصلة إلى البرعم -->
        <g class="flower-drop">
          <path d="M120 12C120 12 130 27 130 34C130 39.5 125.5 44 120 44C114.5 44 110 39.5 110 34C110 27 120 12 120 12Z" fill="#FFFDF8" stroke="#E5C890" stroke-width="1.2"/>
          <ellipse cx="117" cy="33" rx="2.2" ry="4" fill="#FFFDF8" opacity="0.9"/>
        </g>

        <!-- الساق والأوراق -->
        <path d="M120 126C119 156 121 186 118 220" stroke="url(#flStem)" stroke-width="3.6" stroke-linecap="round"/>
        <path class="flower-leaf flower-leaf--left" d="M119 182C96 176 77 162 72 146C92 147 109 158 119 174Z" fill="#6D9087" stroke="#9DB6C4" stroke-opacity="0.35" stroke-width="1"/>
        <path class="flower-leaf flower-leaf--right" d="M120 172C142 164 160 150 166 135C147 136 131 148 120 165Z" fill="#7CA097" stroke="#9DB6C4" stroke-opacity="0.35" stroke-width="1"/>

        <!-- البتلات (تتفتح بانسيابية عند التفتح) -->
        <g class="flower-petals" transform="translate(120, 118)">
          <!-- بتلات خلفية خارجية -->
          <path class="petal petal-back-l" d="M0 0 C-26 -14 -58 -42 -42 -68 C-24 -78 -4 -44 0 0Z" fill="url(#flPetalOuter)" stroke="#E3CCA0" stroke-width="0.9"/>
          <path class="petal petal-back-r" d="M0 0 C26 -14 58 -42 42 -68 C24 -78 4 -44 0 0Z" fill="url(#flPetalOuter)" stroke="#E3CCA0" stroke-width="0.9"/>
          <!-- بتلات جانبية واسعة -->
          <path class="petal petal-side-l" d="M0 4 C-32 8 -74 -4 -76 -28 C-74 -48 -36 -38 0 -4Z" fill="url(#flPetalOuter)" stroke="#E6D2AC" stroke-width="1"/>
          <path class="petal petal-side-r" d="M0 4 C32 8 74 -4 76 -28 C74 -48 36 -38 0 -4Z" fill="url(#flPetalOuter)" stroke="#E6D2AC" stroke-width="1"/>
          <!-- بتلات داخلية لؤلؤية -->
          <path class="petal petal-mid-l" d="M0 4 C-22 -8 -44 -36 -28 -60 C-12 -64 -2 -32 0 4Z" fill="url(#flPetalInner)" stroke="#E8D2A4" stroke-width="1"/>
          <path class="petal petal-mid-r" d="M0 4 C22 -8 44 -36 28 -60 C12 -64 2 -32 0 4Z" fill="url(#flPetalInner)" stroke="#E8D2A4" stroke-width="1"/>
          <!-- البتلة الوسطى -->
          <path class="petal petal-center" d="M0 6 C-20 -18 -20 -56 0 -74 C20 -56 20 -18 0 6Z" fill="url(#flPetalInner)" stroke="#EED9AF" stroke-width="1.1"/>
          <!-- قلب الزهرة الذهبي المضيء -->
          <circle class="flower-core" cx="0" cy="-16" r="11" fill="url(#flCore)"/>
          <!-- لمعان النجمة فوق البتلات -->
          <path class="flower-shimmer" d="M-24 -42 L-22.5 -36.5 L-17 -35 L-22.5 -33.5 L-24 -28 L-25.5 -33.5 L-31 -35 L-25.5 -36.5 Z" fill="#FFFDF8"/>
          <path class="flower-shimmer" d="M26 -30 L27 -26.5 L30.5 -25.5 L27 -24.5 L26 -21 L25 -24.5 L21.5 -25.5 L25 -26.5 Z" fill="#FFF7DF"/>
        </g>

        <!-- كأس الزهرة -->
        <path d="M108 124 Q120 134 132 124 Q126 116 120 119 Q114 116 108 124Z" fill="#6C8F85"/>
      </svg>
    `;
  }

  /**
   * هيلو كيتي بملامحها الصحيحة وهويتها المعروفة وبخلفية شفافة تمامًا
   * mode: "cake" (تحمل نجمة ذهبية بجانب الكعكة) | "hug" (تحتضن نجمة ذهبية في الهدية الأولى)
   */
  function helloKittySVG(mode = "cake") {
    const customUrl =
      mode === "hug"
        ? window.SAHABA_CONTENT?.media?.helloKittyGiftImageUrl
        : window.SAHABA_CONTENT?.media?.helloKittyCakeImageUrl;

    if (customUrl) {
      return `<img class="art-kitty-img" src="${customUrl}" alt="هيلو كيتي" width="160" height="190" loading="eager" />`;
    }

    const isHug = mode === "hug";
    const id = isHug ? "hkHug" : "hkCake";

    return `
      <svg class="art-kitty art-kitty--${mode}" width="${isHug ? 190 : 158}" height="${isHug ? 210 : 178}" viewBox="0 0 ${isHug ? 200 : 220} 228" fill="none" role="img" aria-label="هيلو كيتي تحمل نجمة ذهبية">
        <defs>
          <radialGradient id="${id}_head" cx="44%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#FFFFFF"/>
            <stop offset="76%" stop-color="#FFFDF8"/>
            <stop offset="100%" stop-color="#EFE8DE"/>
          </radialGradient>
          <linearGradient id="${id}_bow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#F25468"/>
            <stop offset="55%" stop-color="#E0364D"/>
            <stop offset="100%" stop-color="#B82338"/>
          </linearGradient>
          <linearGradient id="${id}_dress" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stop-color="#F9C5D1"/>
            <stop offset="100%" stop-color="#EA98AD"/>
          </linearGradient>
          <linearGradient id="${id}_star" x1="20%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stop-color="#FFFDF5"/>
            <stop offset="45%" stop-color="#F7DB9C"/>
            <stop offset="100%" stop-color="#C9A76D"/>
          </linearGradient>
          <radialGradient id="${id}_starGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFF4CF" stop-opacity="0.9"/>
            <stop offset="55%" stop-color="#E6C37E" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#C9A76D" stop-opacity="0"/>
          </radialGradient>
        </defs>

        <!-- ظل ناعم تحت القدمين -->
        <ellipse cx="100" cy="214" rx="44" ry="8" fill="#121D2B" opacity="0.2"/>

        <!-- القدمان -->
        <ellipse cx="81" cy="204" rx="15" ry="10" fill="url(#${id}_head)" stroke="#35414D" stroke-width="2.6"/>
        <ellipse cx="119" cy="204" rx="15" ry="10" fill="url(#${id}_head)" stroke="#35414D" stroke-width="2.6"/>

        <!-- الفستان اللطيف بلمسة هيلو كيتي الوردية والحمراء -->
        <path d="M68 142 C62 162 56 184 58 197 C76 204 124 204 142 197 C144 184 138 162 132 142 Z" fill="url(#${id}_dress)" stroke="#35414D" stroke-width="2.6" stroke-linejoin="round"/>
        <!-- تفاصيل حمراء ناعمة على طرف الفستان وياقة بيضاء -->
        <path d="M60 190 C78 196 122 196 140 190" stroke="#E0364D" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M81 140 C86 150 96 151 100 144 C104 151 114 150 119 140" fill="#FFFDF8" stroke="#35414D" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- زر قلب/فيونكة صغيرة على الفستان -->
        <circle cx="100" cy="154" r="3.4" fill="#E0364D"/>

        ${
          !isHug
            ? `
          <!-- الذراع اليمنى (تستريح بلطف) -->
          <path d="M69 146 C52 152 46 167 54 176 C61 183 72 176 76 166" fill="url(#${id}_head)" stroke="#35414D" stroke-width="2.6" stroke-linecap="round"/>
          <!-- الذراع اليسرى ممدودة للخارج ترفع النجمة الذهبية بعيدًا عن الوجه -->
          <path d="M132 148 C154 148 175 138 179 124 C182 115 170 112 160 124 C152 133 142 138 134 138" fill="url(#${id}_head)" stroke="#35414D" stroke-width="2.6" stroke-linecap="round"/>
        `
            : `
          <!-- هالة النجمة المحتضنة -->
          <circle cx="100" cy="168" r="44" fill="url(#${id}_starGlow)" class="kitty-star-halo"/>
          <!-- نجمة ذهبية كبيرة دافئة تحتضنها -->
          <path class="kitty-held-star" d="M100 130 L109.5 154 L135 155.5 L115 171 L122 196 L100 181.5 L78 196 L85 171 L65 155.5 L90.5 154 Z" fill="url(#${id}_star)" stroke="#B8914F" stroke-width="1.8" stroke-linejoin="round"/>
          <circle cx="94" cy="158" r="3.6" fill="#FFFDF8" opacity="0.9"/>
          <!-- الذراعان تحتضنان النجمة بحنان -->
          <path d="M68 148 C58 158 63 176 80 175 C87 174 88 166 83 160" fill="url(#${id}_head)" stroke="#35414D" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M132 148 C142 158 137 176 120 175 C113 174 112 166 117 160" fill="url(#${id}_head)" stroke="#35414D" stroke-width="2.6" stroke-linecap="round"/>
        `
        }

        <!-- الرأس الكلاسيكي لهيلو كيتي مع الأذنين متصلتين بانسيابية -->
        <path d="
          M46 72
          C44 48 49 32 58 29
          C68 26 81 36 88 45
          C96 43 104 43 112 45
          C119 36 132 26 142 29
          C151 32 156 48 154 72
          C162 84 164 102 156 118
          C146 136 125 144 100 144
          C75 144 54 136 44 118
          C36 102 38 84 46 72 Z
        " fill="url(#${id}_head)" stroke="#35414D" stroke-width="2.8" stroke-linejoin="round"/>

        <!-- خدود وردية ناعمة -->
        <ellipse cx="62" cy="112" rx="9" ry="5.5" fill="#F5A4B8" opacity="0.45"/>
        <ellipse cx="138" cy="112" rx="9" ry="5.5" fill="#F5A4B8" opacity="0.45"/>

        <!-- العينان البيضاويتان السوداوان الأصيلتان -->
        <g class="kitty-eyes">
          <ellipse cx="72" cy="100" rx="5.2" ry="6.8" fill="#252A30"/>
          <ellipse cx="128" cy="100" rx="5.2" ry="6.8" fill="#252A30"/>
          <circle cx="70.5" cy="97.5" r="1.5" fill="#FFFFFF" opacity="0.85"/>
          <circle cx="126.5" cy="97.5" r="1.5" fill="#FFFFFF" opacity="0.85"/>
        </g>

        <!-- الأنف الأصفر البيضاوي الأفقي المميز (وبدون فم كما في هويتها الأصلية) -->
        <ellipse cx="100" cy="111" rx="7.2" ry="5.2" fill="#F7C948" stroke="#35414D" stroke-width="2.2"/>
        <ellipse cx="98.5" cy="109.5" rx="2.4" ry="1.3" fill="#FFF7D6" opacity="0.8"/>

        <!-- الشوارب الثلاثة على كل جانب (بدقة متوازنة) -->
        <g stroke="#35414D" stroke-width="2.5" stroke-linecap="round">
          <!-- يسار -->
          <path d="M46 95 L24 91"/>
          <path d="M44 106 L22 106"/>
          <path d="M47 117 L26 122"/>
          <!-- يمين -->
          <path d="M154 95 L176 91"/>
          <path d="M156 106 L178 106"/>
          <path d="M153 117 L174 122"/>
        </g>

        <!-- الفيونكة الحمراء الأيقونية على أذنها اليسرى (يمين المشاهد) -->
        <g transform="translate(132, 49) rotate(22)">
          <!-- الجناح الأيسر للفيونكة -->
          <path d="M-4 0 C-14 -16 -32 -14 -32 0 C-32 14 -14 16 -4 0 Z" fill="url(#${id}_bow)" stroke="#35414D" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- الجناح الأيمن للفيونكة -->
          <path d="M4 0 C14 -16 32 -14 32 0 C32 14 14 16 4 0 Z" fill="url(#${id}_bow)" stroke="#35414D" stroke-width="2.4" stroke-linejoin="round"/>
          <!-- طيات داخلية -->
          <ellipse cx="-12" cy="0" rx="4.2" ry="5.2" fill="#C4253B" stroke="#35414D" stroke-width="1.6"/>
          <ellipse cx="12" cy="0" rx="4.2" ry="5.2" fill="#C4253B" stroke="#35414D" stroke-width="1.6"/>
          <!-- عقدة الفيونكة الوسطى -->
          <circle cx="0" cy="0" r="8.2" fill="url(#${id}_bow)" stroke="#35414D" stroke-width="2.4"/>
          <circle cx="-2.2" cy="-2.2" r="2.2" fill="#FF9CA8" opacity="0.65"/>
        </g>

        ${
          !isHug
            ? `
          <!-- النجمة الذهبية التي ترفعها (مرسومة فوق الشوارب وبوضوح تام خارج الوجه) -->
          <circle cx="192" cy="96" r="26" fill="url(#${id}_starGlow)" class="kitty-star-halo"/>
          <path class="kitty-held-star" d="M192 72 L197.4 87.2 L213.5 88.2 L200.8 98.2 L205.2 113.5 L192 104.8 L178.8 113.5 L183.2 98.2 L170.5 88.2 L186.6 87.2 Z" fill="url(#${id}_star)" stroke="#B8914F" stroke-width="1.5" stroke-linejoin="round"/>
          <circle cx="188.5" cy="90" r="2.6" fill="#FFFDF8" opacity="0.9"/>
        `
            : ""
        }

        <!-- بريق نجوم صغيرة حول هيلو كيتي -->
        <path d="M30 48 L31.6 53.4 L37 55 L31.6 56.6 L30 62 L28.4 56.6 L23 55 L28.4 53.4 Z" fill="#F2D79B" opacity="0.9"/>
        ${
          isHug
            ? `<path d="M172 138 L173.4 142.6 L178 144 L173.4 145.4 L172 150 L170.6 145.4 L166 144 L170.6 142.6 Z" fill="#F2D79B" opacity="0.9"/>
               <path d="M36 146 C36 142.5 40.5 141 42.5 144.5 C44.5 141 49 142.5 49 146 C49 150.5 42.5 154.5 42.5 154.5 C42.5 154.5 36 150.5 36 146 Z" fill="#F4A6B8" opacity="0.85"/>`
            : ""
        }
      </svg>
    `;
  }

  /**
   * المشهد الثالث: الكعكة الكريمية المزينة بالنجوم الذهبية وقوس النجوم والشموع الخمس
   */
  function cakeSVG() {
    const candleX = [110, 130, 150, 170, 190];
    const candleHeights = [30, 36, 40, 36, 30];

    const candlesMarkup = candleX
      .map((x, idx) => {
        const h = candleHeights[idx];
        const yTop = 104 - h;
        return `
          <g class="cake-candle" data-candle-index="${idx}">
            <!-- جسم الشمعة الكريمي بخط ذهبي حلزوني -->
            <rect x="${x - 4.5}" y="${yTop}" width="9" height="${h}" rx="3.5" fill="url(#cakeCandleBody)" stroke="#D9BC84" stroke-width="0.9"/>
            <path d="M${x - 4} ${yTop + 8} L${x + 4} ${yTop + 14} M${x - 4} ${yTop + 18} L${x + 4} ${yTop + 24}" stroke="#C9A76D" stroke-width="1.3" opacity="0.7"/>
            <!-- الفتيل -->
            <line x1="${x}" y1="${yTop}" x2="${x}" y2="${yTop - 5}" stroke="#5A4A3A" stroke-width="1.3" stroke-linecap="round"/>
            <!-- اللهب المضيء داخل غلاف تموضع ثابت حتى لا يتعارض مع حركة CSS -->
            <g transform="translate(${x}, ${yTop - 16})">
              <g class="candle-flame" style="--delay: ${idx * 0.14}s">
                <circle cx="0" cy="4" r="14" fill="url(#flameHalo)" class="flame-halo"/>
                <path d="M0 -10 C5.5 -2 6.5 5 0 11 C-6.5 5 -5.5 -2 0 -10 Z" fill="url(#flameOuter)"/>
                <path d="M0 -4 C3 1 3.2 5.5 0 9 C-3.2 5.5 -3 1 0 -4 Z" fill="#FFFDF8"/>
              </g>
            </g>
            <!-- دخان خفيف يرتفع عند إطفاء الشمعة -->
            <g transform="translate(${x}, ${yTop - 8})">
              <g class="candle-smoke">
                <path class="smoke-wisp smoke-wisp--1" d="M0 0 C-5 -12 7 -22 -2 -36 C-8 -46 4 -58 0 -70" stroke="#EEF3F7" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0"/>
                <path class="smoke-wisp smoke-wisp--2" d="M1 -2 C7 -15 -6 -26 4 -42 C9 -52 -3 -62 2 -74" stroke="#F7F2EA" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0"/>
              </g>
            </g>
          </g>
        `;
      })
      .join("");

    return `
      <svg class="art-cake" width="300" height="270" viewBox="0 0 300 270" fill="none" role="img" aria-label="كعكة ميلاد كريمية مزينة بالنجوم الذهبية والشموع">
        <defs>
          <linearGradient id="cakeCreamTop" x1="150" y1="95" x2="150" y2="155" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFDF8"/>
            <stop offset="65%" stop-color="#F7F2EA"/>
            <stop offset="100%" stop-color="#E7DAC6"/>
          </linearGradient>
          <linearGradient id="cakeCreamBase" x1="150" y1="145" x2="150" y2="215" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFDF8"/>
            <stop offset="55%" stop-color="#F5EDE1"/>
            <stop offset="100%" stop-color="#E2D1B8"/>
          </linearGradient>
          <linearGradient id="cakeGoldStand" x1="70" y1="210" x2="230" y2="255" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F4DFAF"/>
            <stop offset="45%" stop-color="#C9A76D"/>
            <stop offset="100%" stop-color="#9A783F"/>
          </linearGradient>
          <linearGradient id="cakeCandleBody" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#FFFDF8"/>
            <stop offset="100%" stop-color="#EFE4D2"/>
          </linearGradient>
          <radialGradient id="flameHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFE6A3" stop-opacity="0.72"/>
            <stop offset="60%" stop-color="#E6B25C" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#C9A76D" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="flameOuter" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFF5C8"/>
            <stop offset="55%" stop-color="#F8B952"/>
            <stop offset="100%" stop-color="#E07C38"/>
          </linearGradient>
        </defs>

        <!-- قوس من النجوم الذهبية خلف الكعكة -->
        <g class="cake-star-arch">
          <path d="M36 168 C42 62 258 62 264 168" stroke="#C9A76D" stroke-width="1" stroke-dasharray="3 6" opacity="0.45"/>
          <path class="arch-star" d="M52 126 L54 132 L60 134 L54 136 L52 142 L50 136 L44 134 L50 132 Z" fill="#F2D79B"/>
          <path class="arch-star" d="M84 78 L86.5 85.5 L94 88 L86.5 90.5 L84 98 L81.5 90.5 L74 88 L81.5 85.5 Z" fill="#FFF4D6"/>
          <path class="arch-star" d="M150 38 L153 47 L162 50 L153 53 L150 62 L147 53 L138 50 L147 47 Z" fill="#F4DC9F"/>
          <path class="arch-star" d="M216 78 L218.5 85.5 L226 88 L218.5 90.5 L216 98 L213.5 90.5 L206 88 L213.5 85.5 Z" fill="#FFF4D6"/>
          <path class="arch-star" d="M248 126 L250 132 L256 134 L250 136 L248 142 L246 136 L240 134 L246 132 Z" fill="#F2D79B"/>
          <circle cx="64" cy="104" r="2" fill="#E8CE96" opacity="0.8"/>
          <circle cx="116" cy="56" r="1.8" fill="#FFFDF8" opacity="0.8"/>
          <circle cx="184" cy="56" r="1.8" fill="#FFFDF8" opacity="0.8"/>
          <circle cx="236" cy="104" r="2" fill="#E8CE96" opacity="0.8"/>
        </g>

        <!-- الشموع -->
        ${candlesMarkup}

        <!-- الطبقة العلوية من الكعكة -->
        <rect x="94" y="104" width="112" height="50" rx="14" fill="url(#cakeCreamTop)" stroke="#E4D4BA" stroke-width="1.2"/>
        <!-- كريمة متموجة لؤلؤية على الطبقة العلوية -->
        <path d="M94 116 C104 128 114 128 122 117 C131 129 143 129 150 118 C158 130 170 130 178 117 C186 127 197 127 206 116 L206 108 C206 105 200 103 194 103 L106 103 C100 103 94 105 94 108 Z" fill="#FFFDF8"/>

        <!-- الطبقة السفلية من الكعكة -->
        <rect x="64" y="150" width="172" height="62" rx="16" fill="url(#cakeCreamBase)" stroke="#DFCCB0" stroke-width="1.3"/>
        <!-- شريط ذهبي رفيع حول الطبقتين -->
        <line x1="95" y1="149" x2="205" y2="149" stroke="#C9A76D" stroke-width="2.4" opacity="0.75"/>
        <line x1="66" y1="208" x2="234" y2="208" stroke="#C9A76D" stroke-width="2.4" opacity="0.8"/>

        <!-- كريمة متموجة على الطبقة السفلية -->
        <path d="M64 164 C76 178 88 178 98 166 C110 180 124 180 134 166 C146 181 158 181 168 166 C180 180 194 180 204 166 C214 178 226 178 236 164 L236 155 C236 151 230 149 222 149 L78 149 C70 149 64 151 64 155 Z" fill="#FFFDF8"/>

        <!-- نجوم ذهبية صغيرة تزين الكعكة -->
        <g fill="#C9A76D">
          <path d="M122 132 L123.5 136.5 L128 138 L123.5 139.5 L122 144 L120.5 139.5 L116 138 L120.5 136.5 Z"/>
          <path d="M150 129 L152 134.5 L157.5 136.5 L152 138.5 L150 144 L148 138.5 L142.5 136.5 L148 134.5 Z" fill="#D8B372"/>
          <path d="M178 132 L179.5 136.5 L184 138 L179.5 139.5 L178 144 L176.5 139.5 L172 138 L176.5 136.5 Z"/>

          <path d="M92 184 L94 189.5 L99.5 191.5 L94 193.5 L92 199 L90 193.5 L84.5 191.5 L90 189.5 Z"/>
          <path d="M150 181 L152.5 188 L159.5 190.5 L152.5 193 L150 200 L147.5 193 L140.5 190.5 L147.5 188 Z" fill="#D8B372"/>
          <path d="M208 184 L210 189.5 L215.5 191.5 L210 193.5 L208 199 L206 193.5 L200.5 191.5 L206 189.5 Z"/>
          <!-- حبات لؤلؤ دقيقة -->
          <circle cx="122" cy="192" r="2.6" fill="#FFFDF8" stroke="#D7BC8A" stroke-width="0.8"/>
          <circle cx="178" cy="192" r="2.6" fill="#FFFDF8" stroke="#D7BC8A" stroke-width="0.8"/>
        </g>

        <!-- قاعدة الكعكة الأنيقة -->
        <ellipse cx="150" cy="214" rx="108" ry="12" fill="url(#cakeGoldStand)"/>
        <ellipse cx="150" cy="212" rx="102" ry="9" fill="#FFFDF8" opacity="0.72"/>
        <path d="M132 224 C132 238 118 244 106 248 L194 248 C182 244 168 238 168 224 Z" fill="url(#cakeGoldStand)"/>
        <ellipse cx="150" cy="249" rx="48" ry="6.5" fill="#B69153"/>
      </svg>
    `;
  }

  /**
   * الختم الذهبي الخاص الذي يجمع السحابة والنجمة (للظرف في المشهد الرابع)
   */
  function waxSealSVG() {
    return `
      <svg class="art-wax-seal" width="76" height="76" viewBox="0 0 80 80" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="waxGoldOuter" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#F7E2B4"/>
            <stop offset="50%" stop-color="#C9A76D"/>
            <stop offset="100%" stop-color="#8C6B35"/>
          </radialGradient>
          <radialGradient id="waxGoldInner" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#EBD09B"/>
            <stop offset="65%" stop-color="#B99354"/>
            <stop offset="100%" stop-color="#8A6832"/>
          </radialGradient>
        </defs>
        <!-- حافة شمع عضوية واقعية -->
        <path d="M40 5 C51 4 63 10 69 20 C75 29 76 42 72 53 C68 64 57 73 45 75 C33 77 19 72 12 62 C5 52 4 38 9 26 C14 14 27 6 40 5 Z" fill="url(#waxGoldOuter)"/>
        <!-- إطار داخلي محفور -->
        <circle cx="40" cy="40" r="26" fill="url(#waxGoldInner)" stroke="#F6E3BC" stroke-opacity="0.55" stroke-width="1.4"/>
        <!-- نقش السحابة والنجمة -->
        <path d="M30 49 C26.2 49 23.5 46.6 23.5 43.4 C23.5 40.7 25.5 38.5 28.2 38 C29.4 34.4 32.8 32 36.8 32 C41.6 32 45.5 35.5 46.2 39.8 C49 40.2 51.2 42.4 51.2 45 C51.2 47.4 49.2 49 46.5 49 H30 Z" fill="none" stroke="#FFF6DF" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M51 24 L52.4 29.6 L58 31 L52.4 32.4 L51 38 L49.6 32.4 L44 31 L49.6 29.6 Z" fill="#FFF6DF"/>
      </svg>
    `;
  }

  /**
   * صندوق هدية لؤلؤي بشريط ساتان ذهبي (المشهد السادس)
   */
  function giftBoxSVG(index = 0) {
    const accents = [
      { tag: "#F2A8BA", icon: "kitty" }, // نجمة الابتسامة
      { tag: "#9DB6C4", icon: "sky" },   // سماء لكِ
      { tag: "#E2C38B", icon: "heart" }, // كلمة لكِ
    ];
    const accent = accents[index] || accents[0];
    const id = `gb${index}`;

    return `
      <svg class="art-gift-box" width="128" height="140" viewBox="0 0 130 142" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${id}_pearl" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFFDF8"/>
            <stop offset="60%" stop-color="#F7F2EA"/>
            <stop offset="100%" stop-color="#E3D7C4"/>
          </linearGradient>
          <linearGradient id="${id}_satin" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#B08B4D"/>
            <stop offset="38%" stop-color="#F2DBA8"/>
            <stop offset="68%" stop-color="#C9A76D"/>
            <stop offset="100%" stop-color="#9A783F"/>
          </linearGradient>
        </defs>

        <!-- خيط ذهبي يربط الهدية بنجمتها في الأعلى -->
        <line x1="65" y1="0" x2="65" y2="36" stroke="#D9BC84" stroke-width="1.2" stroke-dasharray="2 3" opacity="0.75"/>

        <!-- جسم الصندوق اللؤلؤي -->
        <rect x="22" y="64" width="86" height="66" rx="10" fill="url(#${id}_pearl)" stroke="#D9C7AE" stroke-width="1.2"/>
        <!-- شريط الساتان الذهبي العمودي والأفقي -->
        <rect x="57" y="64" width="16" height="66" fill="url(#${id}_satin)"/>
        <rect x="22" y="90" width="86" height="12" fill="url(#${id}_satin)" opacity="0.88"/>

        <!-- الغطاء (يرتفع بلطف عند التفاعل أو الفتح) -->
        <g class="gift-lid">
          <rect x="16" y="48" width="98" height="22" rx="7" fill="url(#${id}_pearl)" stroke="#D9C7AE" stroke-width="1.2"/>
          <rect x="57" y="48" width="16" height="22" fill="url(#${id}_satin)"/>
          <!-- فيونكة الساتان الذهبية -->
          <path d="M65 49 C50 32 32 34 36 46 C40 53 56 51 65 49 Z" fill="url(#${id}_satin)" stroke="#9B773E" stroke-width="0.8"/>
          <path d="M65 49 C80 32 98 34 94 46 C90 53 74 51 65 49 Z" fill="url(#${id}_satin)" stroke="#9B773E" stroke-width="0.8"/>
          <circle cx="65" cy="48" r="5.5" fill="#F3DCAA" stroke="#A68245" stroke-width="0.9"/>
        </g>

        <!-- بطاقة رقيقة معلقة بجانب العقدة -->
        <circle cx="84" cy="77" r="6" fill="${accent.tag}" stroke="#FFFDF8" stroke-width="1.4" opacity="0.92"/>
      </svg>
    `;
  }

  /**
   * المشهد الثامن: كوكبة حكاية سحابة والسَّدَف التفاعلية (ثماني نجوم متصلة بخيوط ذهبية)
   */
  function constellationSVG(stars) {
    // إحداثيات متوازنة لثماني نجوم تحيط بسحابة مضاءة في الوسط
    const coords = [
      { x: 495, y: 112, lx: 495, ly: 82 },   // 1: البداية
      { x: 432, y: 66, lx: 432, ly: 40 },    // 2: الغيث
      { x: 332, y: 50, lx: 332, ly: 24 },    // 3: الأمنية
      { x: 215, y: 68, lx: 215, ly: 42 },    // 4: الظرف
      { x: 112, y: 120, lx: 112, ly: 90 },   // 5: الضوء
      { x: 126, y: 234, lx: 126, ly: 270 },  // 6: الهدايا
      { x: 298, y: 278, lx: 298, ly: 312 },  // 7: الرسالة
      { x: 472, y: 232, lx: 472, ly: 268 },  // 8: الذكرى
    ];

    const polyPoints = coords.map((c) => `${c.x},${c.y}`).join(" ");

    const starNodes = stars
      .map((s, idx) => {
        const c = coords[idx];
        return `
          <g class="constellation-node" data-scene="${s.id}" role="button" tabindex="0" aria-label="العودة إلى مشهد ${s.name}: ${s.subtitle}">
            <circle class="node-hit" cx="${c.x}" cy="${c.y}" r="28" fill="transparent"/>
            <circle class="node-ring" cx="${c.x}" cy="${c.y}" r="14" fill="url(#cNodeGlow)"/>
            <path class="node-star" d="M${c.x} ${c.y - 11} L${c.x + 2.6} ${c.y - 2.6} L${c.x + 11} ${c.y} L${c.x + 2.6} ${c.y + 2.6} L${c.x} ${c.y + 11} L${c.x - 2.6} ${c.y + 2.6} L${c.x - 11} ${c.y} L${c.x - 2.6} ${c.y - 2.6} Z" fill="#FFF7E2"/>
            <circle cx="${c.x}" cy="${c.y}" r="2.6" fill="#FFFFFF"/>
            <text class="node-label" x="${c.lx}" y="${c.ly}" text-anchor="middle">${s.name}</text>
          </g>
        `;
      })
      .join("");

    return `
      <svg class="art-constellation" viewBox="0 0 600 330" width="600" height="330" fill="none" role="group" aria-label="كوكبة حكاية سحابة والسَّدَف التفاعلية">
        <defs>
          <radialGradient id="cNodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFF5D9" stop-opacity="0.9"/>
            <stop offset="55%" stop-color="#C9A76D" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#C9A76D" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="cSunbeam" x1="460" y1="20" x2="170" y2="290" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFE9B5" stop-opacity="0"/>
            <stop offset="35%" stop-color="#F6DC9E" stop-opacity="0.28"/>
            <stop offset="65%" stop-color="#FFF4D6" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#C9A76D" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="cCloudGrad" x1="300" y1="126" x2="300" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFDF8" stop-opacity="0.94"/>
            <stop offset="60%" stop-color="#F7F2EA" stop-opacity="0.8"/>
            <stop offset="100%" stop-color="#9DB6C4" stop-opacity="0.45"/>
          </linearGradient>
        </defs>

        <!-- شعاع السَّدَف الدافئ يمر عبر السحابة -->
        <polygon class="constellation-beam" points="395,12 520,12 275,320 115,320" fill="url(#cSunbeam)"/>

        <!-- خيوط ذهبية رفيعة تصل النجوم الثماني -->
        <polygon class="constellation-lines" points="${polyPoints}" stroke="#C9A76D" stroke-opacity="0.58" stroke-width="1.35" stroke-linejoin="round" fill="rgba(201, 167, 109, 0.035)"/>
        <!-- خيوط داخلية لطيفة تتجه نحو السحابة -->
        <g stroke="#E7CCA0" stroke-opacity="0.22" stroke-width="0.9" stroke-dasharray="3 5">
          <line x1="332" y1="50" x2="300" y2="168"/>
          <line x1="112" y1="120" x2="300" y2="168"/>
          <line x1="495" y1="112" x2="300" y2="168"/>
          <line x1="298" y1="278" x2="300" y2="168"/>
        </g>

        <!-- السحابة المركزية المضاءة -->
        <path class="constellation-cloud" d="M236 196 C218 196 206 186 206 173 C206 162 215 153 228 151 C234 136 250 128 269 128 C283 128 295 134 303 143 C312 133 326 127 341 127 C364 127 383 142 387 161 C403 162 414 171 414 182 C414 191 404 196 389 196 H236 Z" fill="url(#cCloudGrad)" stroke="#F4DEB0" stroke-opacity="0.82" stroke-width="1.5"/>

        <!-- النجوم الثماني التفاعلية -->
        ${starNodes}
      </svg>
    `;
  }

  return {
    guidingStarSVG,
    emblemSVG,
    pearlCloudSVG,
    flowerBloomSVG,
    helloKittySVG,
    cakeSVG,
    waxSealSVG,
    giftBoxSVG,
    constellationSVG,
  };
})();
