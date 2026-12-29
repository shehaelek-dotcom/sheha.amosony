const records = {
  '13.00': { title: 'معلومة GoldHEN منشورة لهذا الإصدار', detail: 'أشار SiSTRo إلى دعم 13.00 في الإصدار التجريبي v2.4b18.9. هذا لا يثبت وحده جاهزية مسار التشغيل في هذه الصفحة.', state: 'good' },
  '13.02': { title: 'معلومة GoldHEN منشورة لهذا الإصدار', detail: 'أشار SiSTRo إلى دعم 13.02 ضمن v2.4b18.12. يلزم التحقق المنفصل من مسار الاستغلال.', state: 'good' },
  '13.04': { title: 'معلومة GoldHEN منشورة لهذا الإصدار', detail: 'أشار SiSTRo إلى دعم 13.04 ضمن v2.4b18.12. يلزم التحقق المنفصل من مسار الاستغلال.', state: 'good' },
  '13.50': { title: 'معلومة GoldHEN منشورة لهذا الإصدار', detail: 'أشار SiSTRo إلى دعم 13.50 ضمن v2.4b18.12. يلزم التحقق المنفصل من مسار الاستغلال.', state: 'good' },
  '13.52': { title: 'معلومة GoldHEN منشورة لهذا الإصدار', detail: 'أشار SiSTRo إلى دعم 13.52 ضمن v2.4b18.11. يلزم التحقق المنفصل من مسار الاستغلال.', state: 'good' },
  '14.00': { title: 'معلومة GoldHEN منشورة لهذا الإصدار', detail: 'أشار SiSTRo إلى دعم 14.00 ضمن v2.4b18.13. يلزم التحقق المنفصل من مسار الاستغلال.', state: 'good' },
   '14.02': { title: 'متوافق مع GoldHEN', detail: 'يدعم هذا الإصدار GoldHEN v2.4b18.14، لكن يجب التحقق من مسار الاستغلال قبل تفعيل الجيلبريك.', state: 'good' },
  '14.04': { title: 'التوافق غير مثبت لدينا بعد', detail: 'توجد إشارات إلى حلول مجتمعية، لكن لم نثبت إصدار GoldHEN رسميّاً ومساراً موثوقاً متكاملاً. لن نفعّل التشغيل.', state: 'warn' },
  '14.05': { title: 'التوافق غير مثبت لدينا بعد', detail: 'لم نعتمد مساراً موثوقاً ومتكاملاً لهذا الإصدار. لا تضغط على أي تشغيل أو تحدّث جهازك اعتماداً على هذه الصفحة.', state: 'warn' }
};
const firmware = document.getElementById('firmware');
const button = document.getElementById('checkBtn');
const result = document.getElementById('result');
const jailbreakBtn = document.getElementById('jailbreakBtn');
button.addEventListener('click', () => {
  const version = firmware.value;
  jailbreakBtn.hidden = version !== '14.02';
  if (!version) {
    result.className = 'result warn';
    result.querySelector('.result-icon').textContent = '!';
    result.querySelector('b').textContent = 'اختر إصدار النظام أولاً';
    result.querySelector('p').textContent = 'حدد إصدار جهازك من القائمة ثم أعد الفحص.';
    return;
  }
  const item = records[version];
  result.className = `result ${item.state}`;
  result.querySelector('.result-icon').textContent = item.state === 'good' ? '✓' : '!';
  result.querySelector('b').textContent = `${version} — ${item.title}`;
  result.querySelector('p').textContent = item.detail;
});
