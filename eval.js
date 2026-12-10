(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const random = arr => arr[Math.floor(Math.random() * arr.length)];
  const label = li => (li.getAttribute("aria-label") || li.textContent).trim();

  const pick = opts => {
    const texts = opts.map(label);
    const find = t => opts[texts.findIndex(x => x.toLowerCase() === t.toLowerCase())];
    if (find("Good")) return find("Good");
    if (find("100%")) return find("100%");
    return random(opts); // yes/no, lecturer names, anything else
  };

  const docs = [document];
  document.querySelectorAll("iframe").forEach(f => {
    try { if (f.contentDocument) docs.push(f.contentDocument); } catch (e) {}
  });

  let total = 0, filled = 0, failed = 0;
  for (const doc of docs) {
    const dropdowns = [...doc.querySelectorAll('[data-pc-name="dropdown"], [data-pc-name="select"], .p-dropdown, .p-select')];
    total += dropdowns.length;

    for (const dd of dropdowns) {
      dd.scrollIntoView({ block: "center" });
      dd.click();

      let opts = [];
      for (let i = 0; i < 20 && !opts.length; i++) {
        await sleep(50);
        const listId = dd.querySelector("[aria-controls]")?.getAttribute("aria-controls");
        const scope = (listId && doc.getElementById(listId)) || doc;
        opts = [...scope.querySelectorAll('li[role="option"]')]
          .filter(li => li.getAttribute("data-pc-section") !== "emptymessage" && label(li));
      }

      const choice = opts.length ? pick(opts) : null;
      if (choice) {
        console.log(`→ ${label(choice)}`);
        choice.click();
        filled++;
      } else {
        failed++;
        doc.body.click();
      }
      await sleep(250);
    }
  }
  console.log(`found ${total} dropdowns, filled ${filled}, failed ${failed}`);
})();
