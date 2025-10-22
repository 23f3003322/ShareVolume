(() => {
  // Helper to pad CIK to 10 digits
  function padCIK(cik){ return cik.toString().padStart(10, '0'); }

  // DOM helpers
  const el = (id) => document.getElementById(id);
  const setText = (id, text) => { const e = el(id); if(e) e.textContent = text; };

  // Default endpoint for BDX
  const DEFAULT_CIK = '0000010795';
  let endpointBase = `https://data.sec.gov/api/xbrl/companyconcept/CIK${padCIK(DEFAULT_CIK)}/dei/EntityCommonStockSharesOutstanding.json`;

  // Update UI with loaded data
  function applyData(data){
    const entityName = data?.entityName ?? 'Becton Dickinson';
    let maxVal = data?.max?.val;
    let maxFy = data?.max?.fy;
    let minVal = data?.min?.val;
    let minFy = data?.min?.fy;

    // Update DOM
    document.title = entityName + ' - Shares Outstanding';
    setText('share-entity-name', entityName);
    setText('share-max-value', typeof maxVal === 'number' ? maxVal.toFixed(2) : '-');
    setText('share-max-fy', maxFy ?? '-');
    setText('share-min-value', typeof minVal === 'number' ? minVal.toFixed(2) : '-');
    setText('share-min-fy', minFy ?? '-');
  }

  // Try to fetch SEC data; fall back to local data.json on error
  async function loadData(){
    // Check for ?CIK= param
    const urlParams = new URLSearchParams(window.location.search);
    const cikParam = urlParams.get('CIK');

    let fetchUrl = endpointBase;
    if (cikParam && /^\d{10}$/.test(cikParam)){
      // Use a simple proxy to bypass CORS if needed. Example proxy via jina.ai.
      const proxyUrl = `https://r.jina.ai/http://data.sec.gov/api/xbrl/companyconcept/CIK${padCIK(cikParam)}/dei/EntityCommonStockSharesOutstanding.json`;
      fetchUrl = proxyUrl;
      // Also update endpoint for title/heading without reloading
    }

    try {
      const resp = await fetch(fetchUrl, {
        // Headers are often ignored by browsers for CORS, but we include a descriptive UA per SEC guidance
        headers: { 'User-Agent': 'BDX-StaticSite/1.0 (security tests)'}
      });
      if (resp.ok){
        const json = await resp.json();
        // SEC structure exposes entityName at json.entityName and a nested units.shares array
        if (json && (json.entityName || json.ENTITY_NAME || json['entityName'])) {
          applyData(json);
          return;
        }
        // If structure isn't as expected, fall back to data.json
      }
    } catch (e){
      // console.error(e);
    }

    // Fallback: load local data.json
    try {
      const local = await fetch('./data.json').then(r => r.json());
      applyData(local);
    } catch (e){
      // As a last resort, show a basic placeholder
      setText('share-entity-name', 'Becton Dickinson');
      setText('share-max-value', '-');
      setText('share-max-fy', '-');
      setText('share-min-value', '-');
      setText('share-min-fy', '-');
    }
  }

  // Kick off
  loadData();
})();
