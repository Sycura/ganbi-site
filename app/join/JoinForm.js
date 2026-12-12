'use client';

import { useEffect, useState } from 'react';
import { SITE, services } from '../data';

export default function JoinForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [pre, setPre] = useState({ shop: '', area: '', claim: false });

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      setPre({ shop: q.get('shop') || '', area: q.get('area') || '', claim: q.get('claim') === '1' });
    } catch (e) {}
  }, []);

  function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const phone = String(f.get('phone') || '').trim();
    if (!/^01[0-9]{9}$/.test(phone)) {
      setError('اكتب رقم موبايل مصري صحيح من 11 رقم يبدأ بـ 01');
      return;
    }
    setError('');
    const msg = [
      pre.claim ? 'طلب توثيق محل موجود على جنبي' : 'طلب تسجيل محل في جنبي',
      `الاسم: ${f.get('name')}`,
      `اسم المحل: ${f.get('shop')}`,
      `النشاط: ${f.get('service')}`,
      `الموبايل: ${phone}`,
      `العنوان: ${f.get('address')}`,
      f.get('notes') ? `ملاحظات: ${f.get('notes')}` : '',
    ].filter(Boolean).join('\n');
    if (SITE.whatsapp) {
      window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      setSent(true);
    } else {
      setError('التسجيل من الموقع هيشتغل قريب. جرّب تاني بعد شوية.');
    }
  }

  if (sent) {
    return (
      <div className="card">
        <h2>شكرًا! 👌</h2>
        <p className="lead">ابعت الرسالة اللي اتفتحت في واتساب، ومندوب جنبي هيكلمك قريب.</p>
      </div>
    );
  }

  return (
    <form className="card form" onSubmit={onSubmit} noValidate key={pre.shop + pre.area}>
      <h2>{pre.claim ? 'وثّق محلك' : 'بياناتك'}</h2>
      {pre.claim ? <p className="note">محلك ظاهر على جنبي ومكتوب عليه "لم يُوثّق بعد". ابعت بياناتك، والمندوب هيزورك ويوثّقه ببلاش.</p> : null}
      <label>
        اسمك
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        اسم المحل أو الورشة
        <input name="shop" required defaultValue={pre.shop} />
      </label>
      <label>
        النشاط
        <select name="service" required defaultValue="">
          <option value="" disabled>اختار النشاط</option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>{s.name}</option>
          ))}
          <option value="أخرى">نشاط تاني</option>
        </select>
      </label>
      <label>
        رقم الموبايل
        <input name="phone" type="tel" inputMode="numeric" required placeholder="01xxxxxxxxx" dir="ltr" autoComplete="tel" />
      </label>
      <label>
        عنوان المحل
        <input name="address" required defaultValue={pre.area} placeholder={`الشارع أو المنطقة في ${SITE.city}`} />
      </label>
      <label>
        ملاحظات (اختياري)
        <textarea name="notes" rows="3" />
      </label>
      {error ? <p className="form-error" role="alert">{error}</p> : null}
      <button type="submit" className="btn btn-primary">ابعت طلب التسجيل</button>
      <p className="note">بإرسال الطلب إنت موافق على <a href="/privacy/">سياسة الخصوصية</a>.</p>
    </form>
  );
}
