'use client';

import { useEffect, useState } from 'react';
import { GOVERNORATES, DEFAULT_AREA, isActive } from './places';
import { SITE, whatsappLink } from './data';

const KEY = 'ganbi_area';

export default function LocationPicker() {
  const [gov, setGov] = useState(DEFAULT_AREA.gov);
  const [markaz, setMarkaz] = useState(DEFAULT_AREA.markaz);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (saved && GOVERNORATES.some((g) => g.name === saved.gov && g.marakiz.includes(saved.markaz))) {
        setGov(saved.gov);
        setMarkaz(saved.markaz);
      }
    } catch (e) {}
  }, []);

  function save(g, m) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ gov: g, markaz: m }));
    } catch (e) {}
  }

  function onGov(e) {
    const g = e.target.value;
    const first = GOVERNORATES.find((x) => x.name === g).marakiz[0];
    setGov(g);
    setMarkaz(first);
    save(g, first);
  }

  function onMarkaz(e) {
    setMarkaz(e.target.value);
    save(gov, e.target.value);
  }

  const marakiz = GOVERNORATES.find((x) => x.name === gov)?.marakiz || [];
  const active = isActive(gov, markaz);
  const notify = whatsappLink(`أهلًا، عايز جنبي يوصل ${markaz} (${gov}). بلّغوني أول ما تفتحوا.`);
  const joinHref = `/join/?area=${encodeURIComponent(`${markaz}، ${gov}`)}`;

  return (
    <div className="area-picker">
      <div className="area-row">
        <label>
          <span>المحافظة</span>
          <select value={gov} onChange={onGov}>
            {GOVERNORATES.map((g) => (
              <option key={g.name} value={g.name}>{g.name}</option>
            ))}
          </select>
        </label>
        <label>
          <span>المركز</span>
          <select value={markaz} onChange={onMarkaz}>
            {marakiz.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </label>
      </div>
      {active ? (
        <p className="area-note ok">جنبي شغال في {markaz}. اختار الخدمة اللي محتاجها تحت.</p>
      ) : (
        <div className="area-note soon">
          <p>جنبي لسه مش موجود في {markaz}، وبنبدأ من {SITE.city}. ممكن تبلّغنا تحب نيجي عندكم، أو تسجّل محلك من دلوقتي.</p>
          <div className="btn-row">
            {notify ? <a className="btn btn-dark btn-small" href={notify} target="_blank" rel="noopener">بلّغني أول ما تفتحوا</a> : null}
            <a className="btn btn-outline btn-small" href={joinHref}>سجّل محلك في {markaz}</a>
          </div>
        </div>
      )}
    </div>
  );
}
