(() => {
  'use strict';

  const GALLERY_ITEMS = [
    {
      src: 'assets/cleanup-banner.jpg',
      title: 'SEAnergy Studio 沙灘清潔日',
      category: 'cleanup',
      caption: '團隊與參加者於海灘合照，為海洋減去數袋垃圾',
    },
    {
      src: 'assets/cleanup-group-trays.jpg',
      title: '海玻璃採集與分類盒',
      category: 'cleanup',
      caption: '參加者親手展示從沙灘收集分類的海玻璃',
    },
    {
      src: 'assets/cleanup-family.jpg',
      title: '社區親子淨灘體驗',
      category: 'cleanup',
      caption: '大小朋友攜手清理海岸線並填寫海廢監察紀錄',
    },
    {
      src: 'assets/activity-beach.jpg',
      title: '沙灘海廢監察行動',
      category: 'cleanup',
      caption: '生態導師帶領細心觀察海岸線上的塑膠與玻璃碎片',
    },
    {
      src: 'assets/activity-indoor.jpg',
      title: '室內升級再造工作坊',
      category: 'workshop',
      caption: '把收集到的材料帶回室內，轉化為療癒創作時光',
    },
    {
      src: 'assets/creation-keychain.jpg',
      title: '海玻璃鑰匙圈',
      category: 'creations',
      caption: '以清澈樹脂封存天然磨砂海玻璃，打造專屬海洋紀念',
    },
    {
      src: 'assets/creation-nightlight.jpg',
      title: '海玻璃馬賽克夜燈',
      category: 'creations',
      caption: '柔和燈光穿透不同色澤的海玻璃，點亮溫暖空間',
    },
    {
      src: 'assets/creation-necklace.jpg',
      title: '海洋風頸鏈編織',
      category: 'creations',
      caption: '以細緻手工編織包覆海玻璃，成為日常配戴飾物',
    },
    {
      src: 'assets/creation-painting.jpg',
      title: '海玻璃手繪創作',
      category: 'creations',
      caption: '在平滑的海玻璃碎片上繪畫可愛海洋生物',
    },
    {
      src: 'assets/plastic-workshop.jpg',
      title: '校園回收塑膠工作坊',
      category: 'workshop',
      caption: '學生專注學習塑膠分類與熱壓塑形步驟',
    },
    {
      src: 'assets/plastic-shreds.jpg',
      title: '膠樽蓋碎片再生',
      category: 'creations',
      caption: '將清洗切碎的膠樽蓋燙製成色彩斑斕的再生小品',
    },
    {
      src: 'assets/plastic-art.jpg',
      title: '回收塑膠燙製藝術品',
      category: 'creations',
      caption: '獨一無二的雲石紋再生塑膠獎座與擺設',
    },
  ];

  const CATEGORY_LABELS = {
    cleanup: '淨灘行動',
    workshop: '工作坊實況',
    creations: '參加者作品',
  };

  let activeFilter = 'all';
  let toastTimer = null;

  const galleryGrid = document.getElementById('galleryGrid');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function openLightbox(src, caption = '') {
    lightboxImg.src = src;
    lightboxCaption.textContent = caption;
    lightboxModal.classList.add('open');
  }

  function closeLightbox() {
    lightboxModal.classList.remove('open');
  }

  function renderGallery() {
    galleryGrid.innerHTML = '';
    const filtered = GALLERY_ITEMS.filter((item) =>
      activeFilter === 'all' ? true : item.category === activeFilter
    );

    filtered.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'gallery-card';

      const thumb = document.createElement('div');
      thumb.className = 'gallery-thumb';
      thumb.addEventListener('click', () => openLightbox(item.src, `${item.title} — ${item.caption}`));

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.title;
      img.loading = 'lazy';
      thumb.appendChild(img);

      const meta = document.createElement('div');
      meta.className = 'gallery-meta';

      const catPill = document.createElement('span');
      catPill.className = 'gallery-cat-pill';
      catPill.textContent = CATEGORY_LABELS[item.category] || '活動花絮';

      const title = document.createElement('h4');
      title.className = 'gallery-title';
      title.textContent = item.title;

      const caption = document.createElement('p');
      caption.className = 'gallery-caption';
      caption.textContent = item.caption;

      meta.append(catPill, title, caption);
      card.append(thumb, meta);
      galleryGrid.appendChild(card);
    });
  }

  function bindEvents() {
    // 行動裝置選單
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    mobileMenuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });

    // 相簿分類篩選
    document.querySelectorAll('#galleryFilters .filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#galleryFilters .filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.dataset.filter;
        renderGallery();
      });
    });

    // 工作坊圖片點擊燈箱
    document.querySelectorAll('[data-lightbox="true"]').forEach((tile) => {
      tile.addEventListener('click', () => {
        const img = tile.querySelector('img');
        const cap = tile.querySelector('.media-caption, .creation-label');
        if (img) openLightbox(img.src, cap ? cap.textContent : img.alt);
      });
    });

    document.getElementById('lightboxCloseBtn').addEventListener('click', closeLightbox);
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });

    // 預約工作坊按鈕自動帶入表單
    document.querySelectorAll('.book-workshop-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const select = document.getElementById('inqWorkshop');
        select.value = btn.dataset.workshopName;
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        showToast('📋 已為您帶入選擇的工作坊方案');
      });
    });

    // 一鍵複製聯絡資訊
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const val = btn.dataset.copyValue || '';
        try {
          await navigator.clipboard.writeText(val);
          showToast(`📋 已複製：${val}`);
        } catch {
          showToast(`請手動複製：${val}`);
        }
      });
    });

    // 合作與工作坊查詢表單
    document.getElementById('inquiryForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const org = document.getElementById('inqOrg').value.trim();
      const contact = document.getElementById('inqContact').value.trim();
      const type = document.getElementById('inqType').value;
      const workshop = document.getElementById('inqWorkshop').value;
      const schedule = document.getElementById('inqSchedule').value.trim();
      const notes = document.getElementById('inqNotes').value.trim();

      const summary = [
        '【SEAnergy Studio 合作與工作坊查詢】',
        `機構 / 姓名：${org}`,
        `聯絡方式：${contact}`,
        `合作類型：${type}`,
        `希望方案：${workshop}`,
        `預計人數與日期：${schedule || '待定'}`,
        `備註：${notes || '無'}`,
      ].join('\n');

      document.getElementById('inquirySummaryText').textContent = summary;
      document.getElementById('sendViaWaBtn').href =
        `https://wa.me/85255980823?text=${encodeURIComponent(summary)}`;
      document.getElementById('sendViaEmailBtn').href =
        `mailto:seanergystudio.hk@gmail.com?subject=${encodeURIComponent(`工作坊與合作查詢 - ${org}`)}&body=${encodeURIComponent(summary)}`;

      document.getElementById('inquirySuccessBox').style.display = 'block';
      showToast('✅ 已整理查詢內容，可選擇 WhatsApp 或 Email 傳送！');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderGallery();
    bindEvents();
  });
})();
