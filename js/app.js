(function () {
  'use strict';

  const previewCard = document.getElementById('preview-card');
  const qrPlaceholder = document.getElementById('qr-placeholder');
  const qrOutput = document.getElementById('qr-output');
  const btnDownloadVcf = document.getElementById('btn-download-vcf');
  const photoInput = document.getElementById('photo');
  const photoPreview = document.getElementById('photo-preview');
  const photoPreviewWrap = document.getElementById('photo-preview-wrap');
  const photoRemove = document.getElementById('photo-remove');

  let photoBase64 = '';
  let updateTimeout = null;
  const DEBOUNCE_MS = 250;

  const fields = {
    name: 'name',
    tel: 'tel',
    telCountry: 'tel-country',
    email: 'email',
    instagram: 'instagram',
    linkedin: 'linkedin',
    twitter: 'twitter',
    github: 'github',
    whatsapp: 'whatsapp',
  };

  function getFormData() {
    const data = {};
    for (const [key, id] of Object.entries(fields)) {
      if (key === 'telCountry') continue;
      const el = document.getElementById(id);
      data[key] = el ? el.value.trim() : '';
    }
    const countryEl = document.getElementById(fields.telCountry);
    const countryCode = countryEl ? countryEl.value : '+90';
    const telNumber = data.tel;
    
    data.telFull = (countryCode && telNumber) ? (countryCode + " " + telNumber) : telNumber;
    data.photoBase64 = photoBase64;
    return data;
  }

  function buildVcf(data, includePhoto) {
    let vcf = "BEGIN:VCARD\r\nVERSION:3.0\r\n";
    vcf += "FN:" + (data.name || "Isimsiz") + "\r\n";
    vcf += "N:;" + (data.name || "Isimsiz") + ";;;\r\n";
    if (includePhoto && data.photoBase64) {
      vcf += "PHOTO;ENCODING=b;TYPE=JPEG:" + data.photoBase64 + "\r\n";
    }
    if (data.telFull) vcf += "TEL;TYPE=CELL:" + data.telFull.replace(/\s+/g, '') + "\r\n";
    if (data.email) vcf += "EMAIL:" + data.email + "\r\n";
    if (data.instagram) vcf += "URL:" + data.instagram + "\r\n";
    if (data.linkedin) vcf += "URL:" + data.linkedin + "\r\n";
    if (data.twitter) vcf += "URL:" + data.twitter + "\r\n";
    if (data.github) vcf += "URL:" + data.github + "\r\n";
    if (data.whatsapp) vcf += "URL:" + data.whatsapp + "\r\n";
    vcf += "END:VCARD";
    return vcf;
  }

  function renderPreview(data) {
    let html = '';
    if (data.photoBase64) {
      html += `<div class="mb-3"><img src="data:image/jpeg;base64,${data.photoBase64}" class="w-16 h-16 rounded-full object-cover border-2 border-slate-200"></div>`;
    }
    if (data.name) html += `<div><span class="font-bold text-slate-700">Ad Soyad:</span> ${data.name}</div>`;
    if (data.telFull) html += `<div><span class="font-bold text-slate-700">Telefon:</span> ${data.telFull}</div>`;
    if (data.email) html += `<div><span class="font-bold text-slate-700">E-posta:</span> ${data.email}</div>`;
    if (data.instagram) html += `<div><span class="font-bold text-slate-700">Instagram:</span> Link Eklendi</div>`;
    
    previewCard.innerHTML = html || '<p class="text-slate-500">Bir alan doldurduğunuzda önizleme ve QR kod burada görünecek.</p>';
  }

  function update() {
    const data = getFormData();
    renderPreview(data);

    const hasAnyData = data.name || data.tel || data.email || data.photoBase64 || data.instagram;

    if (!hasAnyData) {
      qrPlaceholder.classList.remove('hidden');
      qrOutput.classList.add('hidden');
      qrOutput.innerHTML = '';
      btnDownloadVcf.classList.add('opacity-50', 'pointer-events-none');
      return;
    }

    qrPlaceholder.classList.add('hidden');
    qrOutput.classList.remove('hidden');
    btnDownloadVcf.classList.remove('opacity-50', 'pointer-events-none');

    const vcfString = buildVcf(data, false);
    qrOutput.innerHTML = ''; 
    const canvas = document.createElement('canvas');
    qrOutput.appendChild(canvas);

    if (window.QRCode) {
      QRCode.toCanvas(canvas, vcfString, {
        width: 260,
        margin: 1,
        errorCorrectionLevel: 'M',
        color: { dark: '#1e293b', light: '#ffffff' }
      }, function (error) {
        if (error) console.error("QR Hatası:", error);
      });
    }
  }

  function scheduleUpdate() {
    clearTimeout(updateTimeout);
    updateTimeout = setTimeout(update, DEBOUNCE_MS);
  }

  Object.values(fields).forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', scheduleUpdate);
      if (el.tagName === 'SELECT') el.addEventListener('change', scheduleUpdate);
    }
  });

  photoInput.addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (re) => {
      const img = new Image();
      img.src = re.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX = 150;
        let w = img.width, h = img.height;
        if (w > h) { h *= MAX/w; w = MAX; } else { w *= MAX/h; h = MAX; }
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        photoBase64 = canvas.toDataURL('image/jpeg', 0.8).split(',')[1];
        photoPreview.src = 'data:image/jpeg;base64,' + photoBase64;
        photoPreviewWrap.classList.remove('hidden');
        photoRemove.classList.remove('hidden');
        update();
      };
    };
    reader.readAsDataURL(file);
  });

  photoRemove.addEventListener('click', () => {
    photoBase64 = '';
    photoInput.value = '';
    photoPreviewWrap.classList.add('hidden');
    photoRemove.classList.add('hidden');
    update();
  });

  btnDownloadVcf.addEventListener('click', (e) => {
    e.preventDefault();
    const data = getFormData();
    const vcfContent = buildVcf(data, true);
    const blob = new Blob([vcfContent], { type: 'text/vcard;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', (data.name || 'kartvizit') + '.vcf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

  update();
})();