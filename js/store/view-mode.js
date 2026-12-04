/* ══════════════════════════════════════════════════════════════════════
 * طريقة عرض المنتجات: شبكة (الافتراضي) أو قائمة (صورة صغيرة يميناً + الاسم والسعر يساراً)
 * يختارها الزبون بزر فوق المنتجات، وتُحفظ على جهازه.
 * في وضع القائمة: الضغط على المنتج يفتح نافذة التفاصيل (وفيها زر الطلب) كما هي.
 * ══════════════════════════════════════════════════════════════════════ */
(function () {
    'use strict';
    var KEY = 'zoodnyView';
    var mode = 'grid';
    try { mode = localStorage.getItem(KEY) === 'list' ? 'list' : 'grid'; } catch (e) {}

    function apply() {
        var grid = document.getElementById('productsGrid');
        if (grid) grid.classList.toggle('view-list', mode === 'list');
        document.querySelectorAll('#viewToggle button').forEach(function (b) {
            var on = b.dataset.view === mode;
            b.classList.toggle('active', on);
            b.setAttribute('aria-checked', on ? 'true' : 'false');
        });
        var t = document.getElementById('viewToggle');
        if (t) t.setAttribute('data-view', mode);
    }

    function init() {
        apply();
        document.querySelectorAll('#viewToggle button').forEach(function (b) {
            b.addEventListener('click', function () {
                if (mode === b.dataset.view) return;
                mode = b.dataset.view;
                try { localStorage.setItem(KEY, mode); } catch (e) {}
                apply();
                if (window.AOS && AOS.refreshHard) { try { AOS.refreshHard(); } catch (e) {} }
            });
        });
        // وضع القائمة: الضغط في أي مكان على بطاقة المنتج ← تفاصيل المنتج
        var grid = document.getElementById('productsGrid');
        if (grid) grid.addEventListener('click', function (e) {
            if (mode !== 'list') return;
            var card = e.target.closest && e.target.closest('.product-card');
            if (!card || !grid.contains(card) || card.classList.contains('pmg-add-card')) return;
            if (e.target.closest('button, a, input, select, textarea, label, .pmg-edit-pencil')) return;
            var det = card.querySelector('.product-details-btn');
            if (det) det.click();
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
}());
