function generateSaveTagHTML(pkg) {
    return pkg.priceOff ? `<span class="badge bg-danger ms-2">SAVE ${pkg.priceOff}</span>` : '';
}

function generateTagsHTML(pkg) {
    const newPlanText = pkg.newPlan
        ? `<span class="badge bg-success ms-2 hero-animate">New Plan</span>`
        : '';

    const lastSlotText = pkg.lastSlot
        ? `<span class="badge bg-danger ms-2 hero-animate">Last Slot Available</span>`
        : '';

    const installmentText = pkg.installmentPlan
        ? `<span class="badge bg-warning ms-2">Installments Available</span>`
        : '';

    const upfrontText = pkg.upfrontPayment
        ? `<span class="badge bg-primary ms-2"
                 data-bs-toggle="tooltip"
                 data-bs-placement="top"
                 data-bs-title="Pay the full amount upfront and get an extra $300 off the price, instead of paying in installments."
                 style="cursor: help;">
               Get $300 Off on Upfront Payment
           </span>`
        : '';

    return `
      ${newPlanText}
      ${lastSlotText}
      ${installmentText}
      ${upfrontText}
    `;
}

function generateStaticPriceHTML(price, discountedPrice) {
    return `
      <div class="coaching-card__price space-grotesk-notice">
        ${discountedPrice
            ? `${discountedPrice}<div class="original-price">${price}</div>`
            : price
        }
      </div>
    `;
}

function renderFeatureList(pkg) {
    return pkg.features.map(feature => {
        if (typeof feature === 'string' || !feature.href) {
            return `<li>${typeof feature === 'string' ? feature : feature.text}</li>`;
        }
        return `
            <li>
                <a href="${feature.href}" target="_blank" rel="noopener noreferrer" class="feature-link">${feature.text}</a>
            </li>`;
    }).join('');
}

function populateStaticCoachingEntry() {
    const entryColumn = document.getElementById('static-coaching-entry');
    if (!entryColumn) return;

    const featuresList = entryPackage.features.map(feature => `<li>${feature}</li>`).join('');

    entryColumn.innerHTML = `
        <h6 class="entry-tag">${entryPackage.tag}</h6>
        <div class="coaching-card">
            <div>
                <h4 class="inter-heading-bold">Entry
                ${generateSaveTagHTML(entryPackage)}
                </h4>
                ${generateTagsHTML(entryPackage)}
                ${generateStaticPriceHTML(entryPackage.price, entryPackage.discountedPrice)}
            </div>
            <ul class="inter-body-medium">
                ${featuresList}
            </ul>
            <a href="https://forms.gle/hvKt8N4WvEE1pvF27" target="_blank" class="text-decoration-none">
                <div class="coaching-card__button-container">
                    <button class="btn-custom">Avail Entry</button>
                </div>
            </a>
        </div>
    `;
}

function populateStaticCoachingBasic() {
    const basicColumn = document.getElementById('static-coaching-basic');
    if (!basicColumn) return;

    const featuresList = renderFeatureList(basicPackage);

    basicColumn.innerHTML = `
        <h6 class="tag basic-tag">${basicPackage.tag}</h6>
        <div class="coaching-card coaching-card--basic">
            <div>
                <h4 class="inter-heading-bold">Basic
                ${generateSaveTagHTML(basicPackage)}
                </h4>
                ${generateTagsHTML(basicPackage)}
                ${generateStaticPriceHTML(basicPackage.price, basicPackage.discountedPrice)}
            </div>
            <ul class="inter-body-medium">
                ${featuresList}
            </ul>
            <a href="https://forms.gle/hvKt8N4WvEE1pvF27" target="_blank" class="text-decoration-none">
                <div class="coaching-card__button-container">
                    <button class="btn-custom">Avail Basic</button>
                </div>
            </a>
        </div>
    `;
}

function populateStaticCoachingPro() {
    const proColumn = document.getElementById('static-coaching-pro');
    if (!proColumn) return;

    const featuresList = renderFeatureList(proPackage);

    proColumn.innerHTML = `
        <h6 class="tag pro-tag">${proPackage.tag}</h6>
        <div class="coaching-card coaching-card--pro">
            <div>
                <h4 class="inter-heading-bold">Pro 
                ${generateSaveTagHTML(proPackage)}
                </h4>
                ${generateTagsHTML(proPackage)}
                ${generateStaticPriceHTML(proPackage.price, proPackage.discountedPrice)}
            </div>
            <ul class="inter-body-medium">
                ${featuresList}
            </ul>
            <a href="https://forms.gle/hvKt8N4WvEE1pvF27" target="_blank" class="text-decoration-none">
                <div class="coaching-card__button-container">
                    <button class="btn-custom">Avail Pro</button>
                </div>
            </a>
        </div>
    `;
}

function populateStaticCoachingImmortal() {
    const immortalColumn = document.getElementById('static-coaching-immortal');
    if (!immortalColumn) return;

    const featuresList = renderFeatureList(immortalPackage);

    immortalColumn.innerHTML = `
        <img src="images/icons/heroicons_fire-20-solid.svg" alt="Teach Icon" style="position: absolute; top: -30px; left: -15px; width: 60px; height: auto;">
        <h6 class="tag immortal-tag">${immortalPackage.tag}</h6>
        <div class="coaching-card immortal-card">
            <div>
                <h4 class="inter-heading-bold">Immortal
                ${generateSaveTagHTML(immortalPackage)}
                </h4>
                ${generateTagsHTML(immortalPackage)}
                ${generateStaticPriceHTML(immortalPackage.price, immortalPackage.discountedPrice)}
            </div>
            <ul class="inter-body-medium">
                ${featuresList}
            </ul>
            <a href="https://forms.gle/hvKt8N4WvEE1pvF27" target="_blank" class="text-decoration-none">
                <div class="coaching-card__button-container">
                    <button class="btn-custom">Avail Immortal</button>
                </div>
            </a>
        </div>
    `;
}

function populateStaticCoachingTenK() {
    const tenKColumn = document.getElementById('static-coaching-ten-k');
    if (!tenKColumn) return;

    const featuresList = renderFeatureList(tenKPackage);

    tenKColumn.innerHTML = `
        <h6 class="tag immortal-plus-tag">${tenKPackage.tag}</h6>
        <div class="coaching-card immortal-plus-card">
            <div>
                <h4 class="inter-heading-bold">Beyond Immortal
                ${generateSaveTagHTML(tenKPackage)}
                </h4>
                ${generateTagsHTML(tenKPackage)}
                ${generateStaticPriceHTML(tenKPackage.price, tenKPackage.discountedPrice)}
            </div>
            <ul class="inter-body-medium">
                ${featuresList}
            </ul>
            <a href="https://forms.gle/hvKt8N4WvEE1pvF27" target="_blank" class="text-decoration-none">
                <div class="coaching-card__button-container">
                    <button class="btn-custom">Avail Immortal Plus</button>
                </div>
            </a>
        </div>
    `;
}

function populateStaticCoachingMonthly() {
    const monthlyColumn = document.getElementById('static-coaching-monthly');
    if (!monthlyColumn) return;

    const featuresList = renderFeatureList(monthlyPackage);

    monthlyColumn.innerHTML = `
        <h6 class="tag monthly-tag">${monthlyPackage.tag}</h6>
        <div class="coaching-card monthly-card">
            <div>
                <h4 class="inter-heading-bold">${monthlyPackage.title} ${generateSaveTagHTML(monthlyPackage)}</h4>
                ${generateTagsHTML(monthlyPackage)}
                <div class="d-flex align-items-baseline gap-1">
                    ${generateStaticPriceHTML(monthlyPackage.price)}
                    <small>${monthlyPackage.billingPeriod}</small>
                </div>
            </div>
            <ul class="inter-body-medium">
                ${featuresList}
            </ul>
            <small class="d-block mb-3">${monthlyPackage.footnote}</small>
            <a href="https://whop.com/paindota/dota-2-monthly-coaching/" target="_blank" class="text-decoration-none">
                <div class="coaching-card__button-container">
                    <button class="btn-custom">${monthlyPackage.buttonLabel}</button>
                </div>
            </a>
        </div>
    `;
}

function populateStaticDota2ImprovementCamp() {
    const campColumn = document.getElementById('static-dota-2-improvement-camp');
    if (!campColumn) return;

    const featuresList = renderFeatureList(improvementCampPackage);

    campColumn.innerHTML = `
        <h6 class="tag dota-2-improvement-camp-tag">${improvementCampPackage.tag}</h6>
        <div class="coaching-card dota-2-improvement-camp-card">
            <div>
                <h4 class="inter-heading-bold">${improvementCampPackage.title} ${generateSaveTagHTML(improvementCampPackage)}</h4>
                ${generateTagsHTML(improvementCampPackage)}
                <div class="d-flex align-items-baseline gap-1">
                    ${generateStaticPriceHTML(improvementCampPackage.price)}
                    <small>${improvementCampPackage.billingPeriod}</small>
                </div>
            </div>
            <ul class="inter-body-medium">
                ${featuresList}
            </ul>
            <a href="https://www.skool.com/dota-2-improvement-camp-9753" target="_blank" class="text-decoration-none">
                <div class="coaching-card__button-container">
                    <button class="btn-custom">${improvementCampPackage.buttonLabel}</button>
                </div>
            </a>
        </div>
    `;
}

function populateStaticCoachingImmortalPlus() {
    const immortalColumn = document.getElementById('static-coaching-immortal-plus');
    if (!immortalColumn) return;

    const featuresList = plusPackage.features.map(feature => `<li>${feature}</li>`).join('');
    const requirementsList = plusPackage.requirements.map(requirement => `<li>${requirement}</li>`).join('');

    immortalColumn.innerHTML = `
        <h6 class="tag immortal-plus-tag">${plusPackage.tag}</h6>
        <div class="coaching-card immortal-plus-card">
            <div>
                <h4 class="inter-heading-bold">
                    Immortal Plus
                    ${generateSaveTagHTML(plusPackage)}
                </h4>
                ${generateTagsHTML(plusPackage)}
                ${generateStaticPriceHTML(plusPackage.price, plusPackage.discountedPrice)}
            </div>

            <ul class="inter-body-medium">
                ${featuresList}
                <div class="procedure">
                <button class="btn btn-link collapsible" data-bs-toggle="collapse" data-bs-target="#requirements" aria-expanded="false" aria-controls="requirements">
                    <i class="fas fa-info-circle"></i> Requirements
                </button>
                <ul id="requirements" class="collapse">
                    ${requirementsList}
                </ul>
            </div>
            </ul>
            <a href="https://forms.gle/hvKt8N4WvEE1pvF27" target="_blank" class="text-decoration-none">
                <div class="coaching-card__button-container">
                    <button class="btn-custom">${plusPackage.buttonLabel}</button>
                </div>
            </a>
        </div>
    `;
}

function populateStaticCoachingMini() {
    const miniColumn = document.getElementById('static-coaching-mini-basic');
    if (!miniColumn) return;

    const basicFeaturesList = miniPackage.basicFeatures.map(feature => `<li>${feature}</li>`).join('');
    const proFeaturesList = miniPackage.proFeatures.map(feature => `<li>${feature}</li>`).join('');

    miniColumn.innerHTML = `
        <h6 class="entry-tag">${miniPackage.tag}</h6>
        <div class="coaching-card">
            <div>
                ${generateSaveTagHTML(miniPackage)}
                ${generateTagsHTML(miniPackage)}
                <h4 class="inter-heading-bold">Basic</h4>
                <div class="coaching-card__price space-grotesk-notice">
                    <div class="mb-3">
                        ${miniPackage.basicPrice}
                    </div>
                </div>
                <div class="mb-4">
                    <ul class="inter-body-medium">
                        ${basicFeaturesList}
                    </ul>
                </div>
                <h4 class="inter-heading-bold">Pro</h4>
                <div class="coaching-card__price space-grotesk-notice">
                    <div class="mb-3">
                        ${miniPackage.proPrice}
                    </div>
                </div>
                <div class="mb-4">
                    <ul class="inter-body-medium">
                        ${proFeaturesList}
                    </ul>
                </div>
            </div>
            <a href="https://forms.gle/hvKt8N4WvEE1pvF27" target="_blank" class="text-decoration-none">
                <div class="coaching-card__button-container">
                    <button class="btn-custom">Avail Mini</button>
                </div>
            </a>
        </div>
    `;
}

let isVisible = false;

function toggleSection() {
    const section = document.getElementById("mySection");

    isVisible = !isVisible;
    section.classList.toggle("hidden", !isVisible);
}

function initTooltips() {
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => {
        bootstrap.Tooltip.getOrCreateInstance(el);
    });
}

function loadCoachingPackages() {
    populateStaticCoachingEntry();
    populateStaticCoachingBasic();
    populateStaticCoachingPro();
    populateStaticCoachingImmortal();
    populateStaticCoachingTenK();
    populateStaticCoachingMonthly();
    populateStaticDota2ImprovementCamp();
    initTooltips();
}

document.addEventListener('DOMContentLoaded', loadCoachingPackages);