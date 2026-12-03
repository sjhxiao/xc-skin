/* 星辰 AI 小店 / AI世家 · 💙 SaaS 科技蓝全站主题 v1.0（xc-clean-blue.js）
 * 风格：Stripe / 飞书 / 商务 SaaS 科技蓝（冰蓝浅底 #F4F7FB + 纯白卡片 + 商务钴蓝 #2563EB + 浅蓝招代理 Banner）
 * 特性：通用无域名招代理 Banner + 18 枚纯净官方品牌图标（含 CapCut/Suno/KYC）+ 下单必看弹窗 + 手机四列宫格
 */
(function () {
  if (window.__xc) return;
  window.__xc = 'clean-blue-10';

  try {
    var SID = 'xc-theme-style';
    var old = document.getElementById(SID);
    if (old) old.parentNode.removeChild(old);

    var style = document.createElement('style');
    style.id = SID;
    style.textContent = `
:root{
  --c-bg:#F4F7FB;--c-surface:#FFFFFF;--c-subtle:#EEF2F8;--c-border:#DCE4F0;--c-border-strong:#C5D2E6;
  --c-ink:#0F172A;--c-body:#334155;--c-muted:#64748B;
  --c-accent:#2563EB;--c-accent-hover:#1D4ED8;--c-accent-soft:#EFF6FF;--c-accent-border:#BFDBFE;
}

html,body.tokyo-theme{background:var(--c-bg)!important;color:var(--c-ink)!important;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif!important}
body.tokyo-theme .tokyo-page-frame,body.tokyo-theme #pjax-container,body.tokyo-theme main.tokyo-main,body.tokyo-theme .tokyo-shell{background:transparent!important}
body.tokyo-theme main.tokyo-main{padding-bottom:84px!important}

body.tokyo-theme .tokyo-nav-shell{background:transparent!important;border:0!important;box-shadow:none!important}
body.tokyo-theme .tokyo-nav{background:rgba(255,255,255,.94)!important;border:1px solid var(--c-border)!important;border-radius:14px!important;box-shadow:0 2px 12px rgba(37,99,235,.06)!important;backdrop-filter:blur(12px)!important}
body.tokyo-theme .tokyo-brand-chip{background:transparent!important;border:0!important;box-shadow:none!important;padding:0 4px!important}
body.tokyo-theme .tokyo-brand-chip::after{display:none!important}
body.tokyo-theme .tokyo-brand-name{color:#0F172A!important;font-weight:800!important;white-space:nowrap!important}
body.tokyo-theme .tokyo-nav-links{gap:4px!important;align-items:center!important}
body.tokyo-theme .tokyo-nav a.tokyo-nav-link,body.tokyo-theme .tokyo-nav .nav-link{color:var(--c-body)!important;border-radius:8px!important;font-weight:600!important;white-space:nowrap!important;flex-shrink:0!important;padding:6px 11px!important;font-size:13.5px!important;transition:.15s ease!important}
body.tokyo-theme .tokyo-nav a.tokyo-nav-link:hover{background:var(--c-subtle)!important;color:var(--c-ink)!important}
body.tokyo-theme .tokyo-nav a.tokyo-nav-link.is-active,body.tokyo-theme .tokyo-nav a.tokyo-nav-link.active{color:var(--c-accent)!important;background:var(--c-accent-soft)!important;font-weight:700!important}
body.tokyo-theme .site-language-toggle,body.tokyo-theme .tokyo-nav-toggle,body.tokyo-theme .tokyo-nav a.tokyo-button-light,body.tokyo-theme .tokyo-button.tokyo-button-light{background:#FFFFFF!important;border:1px solid var(--c-border-strong)!important;color:var(--c-ink)!important;border-radius:9px!important;box-shadow:none!important;font-weight:600!important;white-space:nowrap!important;flex-shrink:0!important}
body.tokyo-theme .tokyo-nav-toggle .navbar-toggler-icon{filter:none!important;opacity:.85!important}
body.tokyo-theme .tokyo-nav .tokyo-notice-trigger,body.tokyo-theme button.tokyo-notice-trigger{background:var(--c-accent-soft)!important;border:1px solid var(--c-accent-border)!important;color:var(--c-accent)!important;border-radius:9px!important;font-weight:600!important;white-space:nowrap!important;flex-shrink:0!important;padding:6px 11px!important;box-shadow:none!important}
body.tokyo-theme .tokyo-nav a.tokyo-button-dark,body.tokyo-theme .tokyo-button.tokyo-button-dark,body.tokyo-theme .item-search-trigger{background:var(--c-accent)!important;border:1px solid var(--c-accent)!important;color:#FFFFFF!important;border-radius:9px!important;font-weight:700!important;box-shadow:0 2px 6px rgba(37,99,235,.2)!important;white-space:nowrap!important;flex-shrink:0!important}
body.tokyo-theme .tokyo-nav a.tokyo-button-dark:hover,body.tokyo-theme .tokyo-button.tokyo-button-dark:hover,body.tokyo-theme .item-search-trigger:hover{background:var(--c-accent-hover)!important}
body.tokyo-theme .tokyo-nav a.tokyo-button-dark *,body.tokyo-theme .tokyo-button.tokyo-button-dark *,body.tokyo-theme .item-search-trigger *{color:#FFFFFF!important;fill:#FFFFFF!important}
body.tokyo-theme .tokyo-auth-actions{display:flex!important;align-items:center!important;gap:8px!important;flex-wrap:nowrap!important}

/* 首页 SaaS 科技蓝招代理 Banner */
body.tokyo-theme #xc-agent-banner{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:24px!important;width:100%!important;margin:0 0 18px!important;padding:24px 28px!important;box-sizing:border-box!important;background:linear-gradient(125deg,#EFF6FF 0%,#F5F9FF 55%,#FFFFFF 100%)!important;border:1px solid #BFDBFE!important;border-radius:16px!important;box-shadow:0 4px 16px rgba(37,99,235,.05)!important;color:var(--c-ink)!important}
body.tokyo-theme #xc-agent-banner .xc-ab-left{flex:1 1 auto!important;min-width:0!important;display:flex!important;flex-direction:column!important;gap:10px!important}
body.tokyo-theme #xc-agent-banner .xc-ab-title{margin:0!important;font-size:22px!important;font-weight:800!important;line-height:1.3!important;color:#1E3A8A!important;letter-spacing:-.01em!important}
body.tokyo-theme #xc-agent-banner .xc-ab-sub{margin:0!important;font-size:13px!important;color:#475569!important}
body.tokyo-theme #xc-agent-banner .xc-ab-tags{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:8px!important}
body.tokyo-theme #xc-agent-banner .xc-ab-tag{display:inline-flex!important;align-items:center!important;padding:4px 11px!important;background:#FFFFFF!important;border:1px solid #DBEAFE!important;border-radius:999px!important;color:#1D4ED8!important;font-size:12px!important;font-weight:600!important}
body.tokyo-theme #xc-agent-banner .xc-ab-actions{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:10px!important;margin-top:2px!important}
body.tokyo-theme #xc-agent-banner .xc-ab-cta{display:inline-flex!important;align-items:center!important;padding:7px 16px!important;background:var(--c-accent)!important;border:1px solid var(--c-accent)!important;border-radius:8px!important;color:#FFFFFF!important;font-size:13px!important;font-weight:700!important;text-decoration:none!important}
body.tokyo-theme #xc-agent-banner .xc-ab-cta:hover{background:var(--c-accent-hover)!important;color:#FFFFFF!important}
body.tokyo-theme #xc-agent-banner .xc-ab-copy{display:inline-flex!important;align-items:center!important;padding:7px 14px!important;background:#FFFFFF!important;border:1px solid var(--c-border-strong)!important;border-radius:8px!important;color:var(--c-body)!important;font-size:12.5px!important;font-weight:600!important;cursor:pointer!important}
body.tokyo-theme #xc-agent-banner .xc-ab-copy:hover{border-color:var(--c-accent)!important;color:var(--c-accent)!important}
body.tokyo-theme #xc-agent-banner .xc-ab-grid{display:grid!important;grid-template-columns:repeat(2,minmax(108px,1fr))!important;gap:10px!important;flex:0 0 auto!important}
body.tokyo-theme #xc-agent-banner .xc-ab-brand{display:flex!important;align-items:center!important;justify-content:center!important;padding:11px 16px!important;background:#FFFFFF!important;border:1px solid #DBEAFE!important;border-radius:10px!important;color:#1E293B!important;font-size:13px!important;font-weight:700!important;cursor:pointer!important;box-shadow:0 1px 3px rgba(37,99,235,.05)!important;transition:.15s ease!important}
body.tokyo-theme #xc-agent-banner .xc-ab-brand:hover{border-color:var(--c-accent)!important;color:var(--c-accent)!important;transform:translateY(-1px)!important}

body.tokyo-theme .panel{background:#FFFFFF!important;border:1px solid var(--c-border)!important;border-radius:16px!important;box-shadow:0 2px 8px rgba(15,23,42,.03)!important;color:var(--c-ink)!important}
body.tokyo-theme .panel-header{background:transparent!important;border-bottom:1px solid #EEF2F8!important}
body.tokyo-theme .panel-kicker{color:var(--c-accent)!important;font-weight:700!important;letter-spacing:.08em!important;font-size:11px!important}
body.tokyo-theme .panel-title,body.tokyo-theme .tokyo-current-name{color:var(--c-ink)!important;font-weight:800!important}
body.tokyo-theme .tokyo-catalog-body,body.tokyo-theme .tokyo-table-wrap,body.tokyo-theme .cream-waterfall{background:transparent!important;border-color:transparent!important;box-shadow:none!important}
body.tokyo-theme .tokyo-search-combo{display:flex!important;align-items:center!important;gap:8px!important;background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important}
body.tokyo-theme .tokyo-searchbox,body.tokyo-theme .tokyo-searchbox-combo{display:flex!important;align-items:center!important;gap:8px!important;height:38px!important;min-height:38px!important;margin:0!important;padding:0 12px!important;background:#F8FAFC!important;border:1px solid var(--c-border-strong)!important;border-radius:9px!important;box-shadow:none!important;color:var(--c-ink)!important;box-sizing:border-box!important}
body.tokyo-theme .tokyo-searchbox:focus-within,body.tokyo-theme .tokyo-searchbox-combo:focus-within{background:#FFFFFF!important;border-color:var(--c-accent)!important;box-shadow:0 0 0 3px rgba(37,99,235,.12)!important}
body.tokyo-theme .tokyo-searchbox i,body.tokyo-theme .tokyo-searchbox-combo i{color:#94A3B8!important;margin:0!important;flex-shrink:0!important}
body.tokyo-theme .item-search-input{background:transparent!important;border:0!important;outline:none!important;box-shadow:none!important;color:var(--c-ink)!important;height:100%!important;margin:0!important;padding:0!important}
body.tokyo-theme .item-search-input::placeholder{color:#94A3B8!important;opacity:1!important}
body.tokyo-theme .tokyo-search-combo .item-search-trigger{height:38px!important;min-height:38px!important;margin:0!important;padding:0 15px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:6px!important;box-sizing:border-box!important}

body.tokyo-theme .cream-waterfall-cover:not(.xc-ready),
body.tokyo-theme .tokyo-category-icon:not(.xc-ready),
body.tokyo-theme .tokyo-mobile-category-chip-icon:not(.xc-ready){background-image:none!important}

body.tokyo-theme #tokyo-category-tree.tokyo-category-tree{display:grid!important;grid-template-columns:1fr!important;gap:5px!important;padding:4px 4px 4px 2px!important;max-height:calc(100vh - 150px)!important;scrollbar-width:thin!important;scrollbar-color:#CBD5E1 transparent!important}
body.tokyo-theme #tokyo-category-tree.tokyo-category-tree::-webkit-scrollbar{width:5px!important}
body.tokyo-theme #tokyo-category-tree.tokyo-category-tree::-webkit-scrollbar-thumb{background:#CBD5E1!important;border-radius:999px!important}
body.tokyo-theme .tokyo-category-node,body.tokyo-theme .tokyo-category-row{width:100%!important;margin:0!important}
body.tokyo-theme .tokyo-category-link{display:flex!important;align-items:center!important;gap:10px!important;width:100%!important;height:44px!important;min-height:44px!important;max-height:44px!important;padding:0 10px!important;margin:0!important;box-sizing:border-box!important;background:transparent!important;border:1px solid transparent!important;border-radius:10px!important;color:var(--c-body)!important;box-shadow:none!important;transition:.15s ease!important}
body.tokyo-theme .tokyo-category-link:hover{background:#F8FAFC!important;color:var(--c-ink)!important}
body.tokyo-theme .tokyo-category-icon{display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 30px!important;width:30px!important;height:30px!important;border-radius:8px!important;overflow:hidden!important;background:#EEF2F8!important;border:1px solid rgba(15,23,42,.06)!important}
body.tokyo-theme .tokyo-category-icon.xc-has-svg{background-image:none!important}
body.tokyo-theme .tokyo-category-icon svg{width:100%!important;height:100%!important;display:block!important}
body.tokyo-theme .tokyo-category-copy{display:flex!important;align-items:center!important;justify-content:space-between!important;flex:1 1 auto!important;min-width:0!important;gap:8px!important}
body.tokyo-theme .tokyo-category-name{font-size:13.5px!important;font-weight:600!important;color:inherit!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important}
body.tokyo-theme .tokyo-category-side{display:inline-flex!important;align-items:center!important;flex-shrink:0!important;color:var(--c-muted)!important}
body.tokyo-theme .tokyo-category-count{font-size:11.5px!important;font-weight:600!important;padding:2px 7px!important;border-radius:999px!important;background:#EEF2F8!important;color:var(--c-muted)!important}
body.tokyo-theme .tokyo-category-link.is-active,body.tokyo-theme .tokyo-category-link.active,body.tokyo-theme .tokyo-category-link[aria-selected="true"]{background:var(--c-accent-soft)!important;border-color:var(--c-accent-border)!important;color:#1D4ED8!important}
body.tokyo-theme .tokyo-category-link.is-active .tokyo-category-name{color:#1D4ED8!important;font-weight:700!important}
body.tokyo-theme .tokyo-category-link.is-active .tokyo-category-count{background:#FFFFFF!important;color:var(--c-accent)!important}

body.tokyo-theme .cream-waterfall-card{position:relative!important;overflow:hidden!important;display:flex!important;flex-direction:column!important;background:#FFFFFF!important;border:1px solid var(--c-border)!important;border-radius:14px!important;box-shadow:0 1px 3px rgba(15,23,42,.03)!important;color:var(--c-ink)!important;text-decoration:none!important;transition:.18s ease!important}
body.tokyo-theme .cream-waterfall-card:hover{transform:translateY(-2px)!important;border-color:#93C5FD!important;box-shadow:0 10px 24px rgba(37,99,235,.08)!important}
body.tokyo-theme .cream-waterfall-cover{position:relative!important;display:block!important;width:100%!important;min-width:100%!important;max-width:100%!important;height:auto!important;min-height:142px!important;max-height:260px!important;aspect-ratio:1/.82!important;padding:0!important;margin:0!important;overflow:hidden!important;border:0!important;border-bottom:1px solid #EEF2F8!important;background:#F8FAFC!important}
body.tokyo-theme .cream-waterfall-cover.xc-has-svg{background-image:none!important}
body.tokyo-theme .cream-waterfall-cover .xc-art{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;display:block!important;transition:transform .35s ease!important}
body.tokyo-theme .cream-waterfall-card:hover .cream-waterfall-cover .xc-art{transform:scale(1.03)!important}
body.tokyo-theme .cream-waterfall-card[data-xc-badge]::after{content:attr(data-xc-badge)!important;position:absolute!important;top:10px!important;left:10px!important;z-index:3!important;pointer-events:none!important;padding:3px 8px!important;border-radius:6px!important;font-size:10.5px!important;font-weight:700!important;line-height:1.25!important;background:#1E3A8A!important;color:#FFFFFF!important}
body.tokyo-theme .cream-waterfall-card[data-xc-bt="hot"]::after{background:#DC2626!important}
body.tokyo-theme .cream-waterfall-card[data-xc-bt="cyan"]::after{background:#2563EB!important}
body.tokyo-theme .cream-waterfall-info{display:flex!important;flex-direction:column!important;align-items:stretch!important;flex:1 1 auto!important;width:100%!important;gap:6px!important;padding:12px 14px 14px!important;box-sizing:border-box!important;text-align:left!important}
body.tokyo-theme .cream-waterfall-info::before{content:"自动发货"!important;display:inline-block!important;align-self:flex-start!important;padding:2px 7px!important;border-radius:5px!important;background:var(--c-accent-soft)!important;color:var(--c-accent)!important;font-size:10.5px!important;font-weight:600!important}
body.tokyo-theme .cream-waterfall-card[data-xc-svc="1"] .cream-waterfall-info::before{content:"1V1 人工协助"!important;background:#ECFDF5!important;color:#059669!important}
body.tokyo-theme .cream-waterfall-name{display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:normal!important;word-break:break-word!important;width:100%!important;color:var(--c-ink)!important;font-size:13.5px!important;font-weight:700!important;line-height:1.45!important;min-height:2.9em!important;text-align:left!important}
body.tokyo-theme .cream-waterfall-price{display:flex!important;align-items:center!important;justify-content:space-between!important;width:100%!important;margin-top:auto!important;padding-top:6px!important;color:var(--c-accent)!important;font-size:19px!important;font-weight:800!important;line-height:1.1!important}
body.tokyo-theme .cream-waterfall-price::after{content:"购买"!important;font-size:11.5px!important;font-weight:600!important;padding:4px 12px!important;border-radius:7px!important;background:var(--c-accent)!important;color:#FFFFFF!important}

/* 详情页 */
body.tokyo-theme .panel.tokyo-item-panel>div,body.tokyo-theme .panel.tokyo-item-panel .panel-body{background:transparent!important;color:var(--c-ink)!important}
body.tokyo-theme .tokyo-item-panel .tokyo-item-cover-card,body.tokyo-theme .tokyo-item-panel .tokyo-item-cover-trigger{background:#F8FAFC!important;border:1px solid var(--c-border)!important;border-radius:14px!important;box-shadow:none!important;padding:0!important;overflow:hidden!important;display:flex!important;align-items:center!important;justify-content:center!important;position:relative!important}
body.tokyo-theme .tokyo-item-panel .xc-detail-art{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;pointer-events:none!important;z-index:1!important}
body.tokyo-theme .tokyo-item-panel .xc-detail-art svg{width:100%!important;height:100%!important;display:block!important}
body.tokyo-theme .tokyo-item-panel .tokyo-item-cover-hint{z-index:5!important;background:rgba(255,255,255,.92)!important;border:1px solid var(--c-border-strong)!important;color:var(--c-body)!important;font-weight:600!important}
body.tokyo-theme .tokyo-item-inline-title{color:var(--c-ink)!important;font-weight:800!important}
body.tokyo-theme .tokyo-item-badges .badge-soft,body.tokyo-theme .tokyo-item-badges .badge-soft-success,body.tokyo-theme .tokyo-item-badges .badge-soft-tag,body.tokyo-theme .tokyo-item-badges .badge-soft-info{background:#EEF2F8!important;border:1px solid var(--c-border)!important;color:var(--c-body)!important;border-radius:6px!important;font-weight:600!important}
body.tokyo-theme .tokyo-item-price,body.tokyo-theme .tokyo-item-price .price{color:var(--c-accent)!important;font-weight:800!important;text-shadow:none!important}
body.tokyo-theme .tokyo-item-panel label{color:var(--c-body)!important;font-weight:600!important}
body.tokyo-theme .tokyo-item-panel .form-control,body.tokyo-theme .tokyo-item-panel input,body.tokyo-theme .tokyo-item-panel select,body.tokyo-theme .tokyo-item-panel .qty-group,body.tokyo-theme .tokyo-item-panel .change-num-sub,body.tokyo-theme .tokyo-item-panel .change-num-add{background:#FFFFFF!important;border:1px solid var(--c-border-strong)!important;color:var(--c-ink)!important;border-radius:9px!important}
body.tokyo-theme .tokyo-item-panel .form-control::placeholder,body.tokyo-theme .tokyo-item-panel input::placeholder{color:#94A3B8!important;opacity:1!important}
body.tokyo-theme .tokyo-item-panel .sku-list .tokyo-sku-option,body.tokyo-theme .tokyo-item-panel .sku-list a.sku{background:#F8FAFC!important;border:1.5px solid var(--c-border)!important;color:var(--c-body)!important;box-shadow:none!important;transition:.15s ease!important}
body.tokyo-theme .tokyo-item-panel .sku-list .tokyo-sku-option .tokyo-sku-current-price,body.tokyo-theme .tokyo-item-panel .sku-list a.sku .tokyo-sku-current-price{background:#FFFFFF!important;color:var(--c-muted)!important;border:1px solid var(--c-border)!important}
body.tokyo-theme .tokyo-item-panel .sku-list .tokyo-sku-option .tokyo-sku-name,body.tokyo-theme .tokyo-item-panel .sku-list a.sku .tokyo-sku-name{color:var(--c-body)!important;font-weight:600!important}
body.tokyo-theme .tokyo-item-panel .sku-list .tokyo-sku-option.is-primary,body.tokyo-theme .tokyo-item-panel .sku-list a.sku.is-primary,body.tokyo-theme .tokyo-item-panel .sku-list a.sku.active{background:var(--c-accent-soft)!important;border:2px solid var(--c-accent)!important;color:#1E3A8A!important;box-shadow:0 2px 8px rgba(37,99,235,.14)!important}
body.tokyo-theme .tokyo-item-panel .sku-list .tokyo-sku-option.is-primary .tokyo-sku-current-price,body.tokyo-theme .tokyo-item-panel .sku-list a.sku.is-primary .tokyo-sku-current-price{background:var(--c-accent)!important;color:#FFFFFF!important;border-color:var(--c-accent)!important;font-weight:700!important}
body.tokyo-theme .tokyo-item-panel .sku-list .tokyo-sku-option.is-primary .tokyo-sku-name,body.tokyo-theme .tokyo-item-panel .sku-list a.sku.is-primary .tokyo-sku-name{color:#1E3A8A!important;font-weight:700!important}
body.tokyo-theme .tokyo-item-panel .wholesale-table,body.tokyo-theme .tokyo-item-panel .wholesale-table th,body.tokyo-theme .tokyo-item-panel .wholesale-table td{background:#FFFFFF!important;color:var(--c-body)!important;border-color:var(--c-border)!important}
body.tokyo-theme .tokyo-item-panel .wholesale-table th{background:#F8FAFC!important;color:var(--c-ink)!important;font-weight:700!important}
body.tokyo-theme .tokyo-item-panel .cash-pay{background:#F8FAFC!important;border:1px solid var(--c-border)!important;border-radius:12px!important;padding:12px!important}
body.tokyo-theme .tokyo-item-panel .pay-list a.pay,body.tokyo-theme .tokyo-item-panel .pay-list .pay{background:#FFFFFF!important;border:1.5px solid var(--c-border)!important;color:var(--c-body)!important;border-radius:9px!important;font-weight:600!important}
body.tokyo-theme .tokyo-item-panel .pay-list a.pay.active,body.tokyo-theme .tokyo-item-panel .pay-list a.pay.is-active,body.tokyo-theme .tokyo-item-panel .pay-list a.pay:hover{border-color:var(--c-accent)!important;background:var(--c-accent-soft)!important;color:#1D4ED8!important}
body.tokyo-theme .tokyo-item-panel button[type="submit"],body.tokyo-theme .tokyo-item-panel .btn-primary,body.tokyo-theme .tokyo-item-panel .pay-button,body.tokyo-theme .tokyo-item-panel .tokyo-pay-btn{background:var(--c-accent)!important;border:1px solid var(--c-accent)!important;color:#FFFFFF!important;border-radius:10px!important;font-weight:700!important}

body.tokyo-theme .xc-desc-trigger{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;width:100%!important;margin:12px 0 8px!important;padding:11px 14px!important;background:#FFFBEB!important;border:1.5px solid #F59E0B!important;color:#78350F!important;border-radius:11px!important;cursor:pointer!important;text-align:left!important;box-sizing:border-box!important}
body.tokyo-theme .xc-desc-trigger:hover{background:#FEF3C7!important}
body.tokyo-theme .xc-must-left{display:flex!important;align-items:center!important;gap:10px!important;min-width:0!important;flex:1 1 auto!important}
body.tokyo-theme .xc-must-tag{flex-shrink:0!important;padding:3px 8px!important;background:#DC2626!important;color:#FFFFFF!important;border-radius:6px!important;font-size:11.5px!important;font-weight:700!important}
body.tokyo-theme .xc-must-copy{display:flex!important;flex-direction:column!important;gap:2px!important;min-width:0!important}
body.tokyo-theme .xc-must-title{font-size:13.5px!important;font-weight:700!important;color:#78350F!important}
body.tokyo-theme .xc-must-sub{font-size:12px!important;color:#92400E!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
body.tokyo-theme .xc-must-go{flex-shrink:0!important;padding:5px 11px!important;background:#FFFFFF!important;border:1px solid #F59E0B!important;color:#B45309!important;border-radius:7px!important;font-size:12px!important;font-weight:700!important;white-space:nowrap!important}

#xc-desc-modal-root{display:none!important;position:fixed!important;inset:0!important;z-index:2147483000!important;padding:24px 16px!important;box-sizing:border-box!important;background:rgba(15,23,42,.52)!important;backdrop-filter:blur(6px)!important;align-items:center!important;justify-content:center!important;overflow:auto!important}
#xc-desc-modal-root.xc-open{display:flex!important}
#xc-desc-modal-root .xc-modal-card{width:100%!important;max-width:740px!important;max-height:85vh!important;display:flex!important;flex-direction:column!important;background:#FFFFFF!important;border:1px solid var(--c-border)!important;border-radius:16px!important;box-shadow:0 24px 48px rgba(15,23,42,.18)!important;overflow:hidden!important}
#xc-desc-modal-root .panel-header{display:flex!important;align-items:center!important;justify-content:space-between!important;padding:14px 18px!important;background:#F8FAFC!important;border-bottom:1px solid var(--c-border)!important}
#xc-desc-modal-root .panel-title{color:var(--c-ink)!important;font-weight:800!important;font-size:15px!important;margin:0!important;display:flex!important;align-items:center!important;gap:8px!important}
#xc-desc-modal-root .xc-modal-close{width:32px!important;height:32px!important;border-radius:8px!important;border:1px solid var(--c-border-strong)!important;background:#FFFFFF!important;color:var(--c-body)!important;font-size:14px!important;font-weight:700!important;cursor:pointer!important}
#xc-desc-modal-root .panel-body{overflow-y:auto!important;background:#FFFFFF!important;color:var(--c-ink)!important;padding:18px 20px!important}
body.tokyo-theme .panel.tokyo-description-panel.xc-hidden-src{display:none!important}
body.tokyo-theme #tokyo-notice-popup>div{background:#FFFFFF!important;color:var(--c-ink)!important;border:1px solid var(--c-border)!important;box-shadow:0 24px 48px rgba(15,23,42,.16)!important;border-radius:16px!important}
body.tokyo-theme #online-service .online-service-launcher{background:#1E3A8A!important;color:#FFFFFF!important;border:0!important;font-weight:700!important;box-shadow:0 8px 20px rgba(30,58,138,.25)!important}

@media (max-width:767px){
  body.tokyo-theme #xc-agent-banner{flex-direction:column!important;align-items:stretch!important;gap:12px!important;padding:15px!important;margin:0 0 12px!important}
  body.tokyo-theme #xc-agent-banner .xc-ab-title{font-size:17px!important}
  body.tokyo-theme #xc-agent-banner .xc-ab-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:6px!important;width:100%!important}
  body.tokyo-theme #xc-agent-banner .xc-ab-brand{padding:7px 4px!important;font-size:11.5px!important}
  body.tokyo-theme #tokyo-mobile-category-panel .tokyo-mobile-category-head,body.tokyo-theme #tokyo-mobile-category-panel .tokyo-mobile-category-label{display:none!important}
  body.tokyo-theme #tokyo-mobile-category-panel .tokyo-mobile-category-rail,body.tokyo-theme .xc-mob-list{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:12px 6px!important;overflow:visible!important;width:100%!important;padding:10px 8px 12px!important;box-sizing:border-box!important;margin:0!important}
  body.tokyo-theme #tokyo-mobile-category-panel .tokyo-mobile-category-chip{display:flex!important;flex-direction:column!important;align-items:center!important;width:100%!important;min-width:0!important;height:auto!important;padding:0!important;margin:0!important;gap:6px!important;background:transparent!important;border:0!important;box-shadow:none!important}
  body.tokyo-theme #tokyo-mobile-category-panel .tokyo-mobile-category-chip-icon{width:48px!important;height:48px!important;flex:0 0 48px!important;border-radius:12px!important;overflow:hidden!important;background:#EEF2F8!important;border:1px solid rgba(15,23,42,.08)!important}
  body.tokyo-theme #tokyo-mobile-category-panel .tokyo-mobile-category-chip-icon.xc-has-svg{background-image:none!important}
  body.tokyo-theme #tokyo-mobile-category-panel .tokyo-mobile-category-chip-icon svg{width:100%!important;height:100%!important;display:block!important}
  body.tokyo-theme #tokyo-mobile-category-panel .tokyo-mobile-category-chip-text{display:block!important;width:100%!important;font-size:11px!important;font-weight:600!important;color:var(--c-body)!important;text-align:center!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
  body.tokyo-theme #tokyo-mobile-category-panel .tokyo-mobile-category-chip.is-active .tokyo-mobile-category-chip-icon{border-color:var(--c-accent)!important;box-shadow:0 0 0 2px #FFFFFF,0 0 0 4px var(--c-accent)!important}
  body.tokyo-theme #tokyo-mobile-category-panel .tokyo-mobile-category-chip.is-active .tokyo-mobile-category-chip-text{color:var(--c-accent)!important;font-weight:700!important}
  body.tokyo-theme .cream-waterfall-card{border-radius:12px!important}
  body.tokyo-theme .cream-waterfall-cover{min-height:0!important;aspect-ratio:1/.82!important}
  body.tokyo-theme .cream-waterfall-info{padding:9px 10px 11px!important;gap:5px!important}
  body.tokyo-theme .cream-waterfall-name{font-size:12.5px!important}
  body.tokyo-theme .cream-waterfall-price{font-size:16px!important}
  body.tokyo-theme .cream-waterfall-price::after{display:none!important}
  body.tokyo-theme .xc-must-sub{display:none!important}
}
`;
    (document.head || document.documentElement).appendChild(style);

    var uid = 0;
    function makeArt(key, isTile) {
      var id = 'cb' + (++uid);
      var cfg = {
        kyc: { bg: '#EFF6FF', tile: '#2563EB', mark: '<rect x="52" y="64" width="96" height="70" rx="12" fill="#FFFFFF"/><rect x="61" y="75" width="30" height="38" rx="6" fill="#DBEAFE"/><circle cx="76" cy="88" r="6.5" fill="#2563EB"/><path d="M66 109c0-5.5 4.5-10 10-10s10 4.5 10 10z" fill="#2563EB"/><rect x="100" y="80" width="36" height="7" rx="3.5" fill="#0F172A"/><rect x="100" y="93" width="26" height="6" rx="3" fill="#3B82F6"/><rect x="100" y="105" width="20" height="6" rx="3" fill="#CBD5E1"/><circle cx="138" cy="122" r="22" fill="#10B981" stroke="#FFFFFF" stroke-width="5"/><path d="M128 122l7 7 13-14" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' },
        support: { bg: '#EFF6FF', tile: '#2563EB', mark: '<path d="M58 64h84c9 0 16 7 16 16v38c0 9-7 16-16 16H96l-22 16v-16H58c-9 0-16-7-16-16V80c0-9 7-16 16-16z" fill="#FFFFFF"/><circle cx="80" cy="99" r="6.5" fill="#2563EB"/><circle cx="100" cy="99" r="6.5" fill="#2563EB"/><circle cx="120" cy="99" r="6.5" fill="#2563EB"/>' },
        antigravity: { bg: '#EFF6FF', tile: '#FFFFFF', defs: '<linearGradient id="' + id + 'g" x1="12%" y1="88%" x2="88%" y2="18%"><stop offset="0%" stop-color="#EA4335"/><stop offset="32%" stop-color="#FBBC05"/><stop offset="62%" stop-color="#34A853"/><stop offset="100%" stop-color="#4285F4"/></linearGradient>', mark: '<path transform="translate(46,42) scale(4.5)" d="M19.94 20.59c1.09.82 2.73.27 1.23-1.23C16.67 15 17.62 3 12.03 3S7.39 15 2.89 19.36c-1.64 1.64.14 2.05 1.23 1.23c4.23-2.86 3.95-7.91 7.91-7.91s3.68 5.05 7.91 7.91" fill="url(#' + id + 'g)"/>' },
        gemini: { bg: '#EFF6FF', tile: '#FFFFFF', defs: '<linearGradient id="' + id + 'g" x1="15%" y1="85%" x2="85%" y2="15%"><stop offset="0%" stop-color="#FACC15"/><stop offset="30%" stop-color="#FB7185"/><stop offset="64%" stop-color="#4F86F7"/><stop offset="100%" stop-color="#34D399"/></linearGradient>', mark: '<path transform="translate(44,40) scale(4.65)" d="M12 1C12.7 6.9 17.1 11.3 23 12C17.1 12.7 12.7 17.1 12 23C11.3 17.1 6.9 12.7 1 12C6.9 11.3 11.3 6.9 12 1Z" fill="url(#' + id + 'g)"/>' },
        openai: { bg: '#ECFDF5', tile: '#10A37F', mark: '<path transform="translate(49,45) scale(4.25)" d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z" fill="#FFFFFF"/>' },
        claude: { bg: '#FFF7ED', tile: '#D97757', mark: '<path transform="translate(49,45) scale(4.25)" d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" fill="#FFF7ED"/>' },
        grok: { bg: '#F1F5F9', tile: '#0F172A', mark: '<path transform="translate(49,45) scale(4.25)" d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815" fill="#FFFFFF"/>' },
        gmail: { bg: '#FEF2F2', tile: '#FFFFFF', mark: '<path d="M56 128V74c0-7 8-11 14-6l30 22 30-22c6-5 14-1 14 6v54c0 5-4 8-8 8h-12V94l-24 18-24-18v42H64c-4 0-8-3-8-8z" fill="#EA4335"/>' },
        muse: { bg: '#EFF6FF', tile: '#2563EB', mark: '<path d="M56 126L70 72c2.5-7 11-6 13 1l6 34 16-33c3.5-7 12.5-5.5 13.5 2.5l4 32 10.5-19c3.5-6.5 12.5-2 10.5 5.5l-11 32c-3.5 7-13.5 6-14.5-2l-3.5-20-12.5 24c-4.5 7-13.5 5-15-2.5l-5.5-25-11.5 29c-2.5 7-13 5.5-14-5z" fill="#FFFFFF"/>' },
        perplexity: { bg: '#ECFEFF', tile: '#0E7490', mark: '<path transform="translate(49,45) scale(4.25)" d="M5.735 2l6.265 5.39V2h1.5v5.39L19.765 2v6.22h2.235v7.56h-2.235V22l-6.265-5.39V22H12v-5.39L5.735 22v-6.22H3.5V8.22h2.235V2zm1.5 3.16v3.06h3.55L7.235 5.16zm11.03 0l-3.55 3.06h3.55V5.16zM5 9.72v4.56h1.45l4.38-4.56H5zm14 0h-5.83l4.38 4.56H19V9.72zm-11.765 6.06v3.06l3.55-3.06h-3.55zm11.03 0h-3.55l3.55 3.06v-3.06z" fill="#FFFFFF"/>' },
        autodesk: { bg: '#F0FDFA', tile: '#0F172A', mark: '<path d="M60 134l30-72c3.5-7.5 15-7.5 18.5 0l30 72h-20l-19-43-14 37h22l-8.5 14H60z" fill="#2DD4BF"/>' },
        heygen: { bg: '#EEF2FF', tile: '#4F46E5', mark: '<text x="100" y="109" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="800" font-size="30" fill="#FFFFFF">HeyGen</text>' },
        capcut: { bg: '#F1F5F9', tile: '#FFFFFF', mark: '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M58 108V120Q58 130 68 130H88L142 66" stroke="#0F172A" stroke-width="13"/><path d="M98 78L132 118" stroke="#FFFFFF" stroke-width="20"/><path d="M58 88V76Q58 66 68 66H88L142 130" stroke="#0F172A" stroke-width="13"/></g>' },
        suno: { bg: '#FFF1F2', tile: '#0F172A', defs: '<linearGradient id="' + id + 'g" x1="15%" y1="12%" x2="88%" y2="88%"><stop offset="0%" stop-color="#FACC15"/><stop offset="50%" stop-color="#F97316"/><stop offset="100%" stop-color="#E11D48"/></linearGradient>', mark: '<circle cx="100" cy="98" r="44" fill="url(#' + id + 'g)"/><path d="M64 96A36 36 0 0 1 132 81C121 94 108 98 96 92C83 86 71 89 64 96Z" fill="#FFFFFF"/><path d="M136 100A36 36 0 0 1 68 115C79 102 92 98 104 104C117 110 129 107 136 100Z" fill="#FFFFFF"/>' },
        figma: { bg: '#F8FAFC', tile: '#18181B', mark: '<g transform="translate(49,44) scale(4.3)"><path d="M8.5 2H12v7H8.5a3.5 3.5 0 1 1 0-7z" fill="#F24E1E"/><path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" fill="#FF7262"/><path d="M15.5 9a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z" fill="#1ABCFE"/><path d="M8.5 9H12v7H8.5a3.5 3.5 0 1 1 0-7z" fill="#A259FF"/><path d="M8.5 16H12v3.5a3.5 3.5 0 1 1-3.5-3.5z" fill="#0ACF83"/></g>' },
        media: { bg: '#FEF2F2', tile: '#EF4444', mark: '<rect x="52" y="66" width="96" height="66" rx="16" fill="#FFFFFF"/><path d="M90 84l28 15-28 15z" fill="#EF4444"/>' },
        rec: { bg: '#EFF6FF', tile: '#2563EB', mark: '<path d="M100 48l13 28 31 4-22 21 5 31-27-15-27 15 5-31-22-21 31-4z" fill="#FFFFFF"/>' },
        'new': { bg: '#EFF6FF', tile: '#1D4ED8', mark: '<path d="M100 48l13 28 31 4-22 21 5 31-27-15-27 15 5-31-22-21 31-4z" fill="#FFFFFF"/>' },
        code: { bg: '#EFF6FF', tile: '#2563EB', mark: '<g stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M78 76L54 98l24 22"/><path d="M122 76l24 22-24 22"/><path d="M107 69l-14 58"/></g>' }
      }[key];
      if (!cfg) return '';
      var plate = isTile
        ? '<rect x="10" y="10" width="180" height="180" rx="38" fill="' + cfg.tile + '"/>'
        : '<rect x="38" y="34" width="124" height="124" rx="28" fill="' + cfg.tile + '" stroke="rgba(15,23,42,.07)" stroke-width="2"/>';
      return '<svg class="xc-art" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs>' + (cfg.defs || '') + '</defs><rect width="200" height="200" fill="' + cfg.bg + '"/>' + plate + cfg.mark + '</svg>';
    }

    var MATCHERS = [
      [/kyc|实名认证|身份认证|人脸认证|护照认证|实名代过/i, 'kyc'],
      [/接码|疑难|解惑|答疑|咨询|人工|排查|微信|\bwx\b/i, 'support'],
      [/反重力|antigravity|\bagy\b/i, 'antigravity'],
      [/邮箱|gmail/i, 'gmail'], [/gemini|谷歌|google/i, 'gemini'], [/chatgpt|openai|\bgpt\b/i, 'openai'],
      [/claude/i, 'claude'], [/grok|cursor|推特/i, 'grok'], [/muse/i, 'muse'],
      [/perplexity/i, 'perplexity'], [/autodesk|autocad/i, 'autodesk'], [/heygen/i, 'heygen'],
      [/capcut|剪映/i, 'capcut'], [/suno/i, 'suno'],
      [/figma|设计|绘画|canva|midjourney/i, 'figma'], [/自媒体|youtube|影音|视频|microsoft/i, 'media'],
      [/推荐|热门|精选/, 'rec'], [/新上|新品/, 'new'], [/测试|代码|开发/, 'code']
    ];
    function matchKey(t) { if (!t) return ''; for (var i = 0; i < MATCHERS.length; i++) if (MATCHERS[i][0].test(t)) return MATCHERS[i][1]; return ''; }
    function matchBadge(name) {
      if (/接码|疑难|解惑|答疑|微信|\bwx\b/i.test(name)) return { b: '人工协助', bt: 'cyan' };
      if (/超[级]?低价|特价|最低价|限时/.test(name)) return { b: '特价', bt: 'hot' };
      if (/kyc|实名认证|身份认证|护照认证/i.test(name)) return { b: 'KYC 认证', bt: 'cyan' };
      if (/200\s*美刀/.test(name)) return { b: '直充 $200', bt: 'std' };
      if (/100\s*美刀/.test(name) && /gpt|chatgpt/i.test(name)) return { b: '直充 $100', bt: 'std' };
      if (/\bsuper\b/i.test(name)) return { b: 'SUPER', bt: 'std' };
      if (/\bultra\b/i.test(name)) return { b: 'ULTRA', bt: 'std' };
      if (/\bmax/i.test(name)) return { b: 'MAX', bt: 'std' };
      if (/(?:^|[^a-z])pro(?:$|[^a-z])/i.test(name)) return { b: 'PRO', bt: 'std' };
      if (/\bpremium\b/i.test(name)) return { b: 'PREMIUM', bt: 'std' };
      if (/\bplus\b/i.test(name)) return { b: 'PLUS', bt: 'cyan' };
      if (/官方直充|直充|代充|代开/.test(name)) return { b: /代开/.test(name) ? '代开' : '代充', bt: 'std' };
      if (/成品|普号|邮箱|账号/.test(name)) return { b: '成品号', bt: 'cyan' };
      return null;
    }
    function applyIcon(el, key, isTile) {
      if (!el) return;
      if (key && (el.dataset.xcKey !== key || !el.querySelector('svg.xc-art'))) {
        var svg = makeArt(key, isTile);
        if (svg) { el.innerHTML = svg; el.classList.add('xc-has-svg'); el.dataset.xcKey = key; }
      }
      if (!el.classList.contains('xc-ready')) el.classList.add('xc-ready');
    }

    function setupAgentBanner() {
      var shell = document.querySelector('main.tokyo-main > section.tokyo-shell') || document.querySelector('section.tokyo-shell');
      var shopLayout = shell ? shell.querySelector('.tokyo-shop-layout') : null;
      var exist = document.getElementById('xc-agent-banner');
      if (!shell || !shopLayout) { if (exist && exist.parentNode) exist.parentNode.removeChild(exist); return; }
      if (exist) return;
      var brandEl = document.querySelector('.tokyo-brand-name');
      var brandName = (brandEl && brandEl.textContent ? brandEl.textContent.trim() : '') || 'AI世家';
      var banner = document.createElement('section');
      banner.id = 'xc-agent-banner';
      banner.innerHTML = '<div class="xc-ab-left"><h2 class="xc-ab-title">欢迎来到 ' + brandName + '，本店长期招代理</h2><p class="xc-ab-sub">收藏本站不迷路 · 独立分站 · 代理价拿货 · 无需囤货</p><div class="xc-ab-tags"><span class="xc-ab-tag">官方渠道</span><span class="xc-ab-tag">自动发货</span><span class="xc-ab-tag">支付宝 / USDT</span><span class="xc-ab-tag">售后保障</span></div><div class="xc-ab-actions"><a class="xc-ab-cta" href="/user/group/index">开通代理 →</a><button type="button" class="xc-ab-copy" data-qq="3145296628">代理咨询 QQ：3145296628</button></div></div><div class="xc-ab-grid"><button type="button" class="xc-ab-brand" data-kw="gpt">ChatGPT</button><button type="button" class="xc-ab-brand" data-kw="claude">Claude</button><button type="button" class="xc-ab-brand" data-kw="谷歌|gemini">Gemini</button><button type="button" class="xc-ab-brand" data-kw="grok">Grok</button></div>';
      var copyBtn = banner.querySelector('.xc-ab-copy');
      if (copyBtn) copyBtn.onclick = function () {
        var qq = copyBtn.getAttribute('data-qq') || '3145296628';
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(qq).catch(function () {});
        var orig = copyBtn.textContent; copyBtn.textContent = '已复制 QQ：' + qq + ' ✓';
        setTimeout(function () { copyBtn.textContent = orig; }, 2000);
      };
      var bBtns = banner.querySelectorAll('.xc-ab-brand');
      for (var bi = 0; bi < bBtns.length; bi++) (function (btn) {
        btn.onclick = function () {
          var re = new RegExp(btn.getAttribute('data-kw'), 'i');
          var links = document.querySelectorAll(window.innerWidth <= 767 ? '#tokyo-mobile-category-panel .tokyo-mobile-category-chip' : '#tokyo-category-tree .tokyo-category-link');
          for (var li = 0; li < links.length; li++) if (re.test(links[li].textContent || '')) { links[li].click(); return; }
        };
      })(bBtns[bi]);
      shell.insertBefore(banner, shell.firstChild);
    }

    function setupDescModal() {
      var desc = document.querySelector('.panel.tokyo-description-panel'), formWrap = document.querySelector('.tokyo-item-form-wrap');
      var root = document.getElementById('xc-desc-modal-root');
      if (!desc || !formWrap) { if (root && root.parentNode) root.parentNode.removeChild(root); return; }
      if (!desc.classList.contains('xc-hidden-src')) {
        desc.classList.add('xc-hidden-src');
        if (root && root.parentNode) root.parentNode.removeChild(root);
        root = document.createElement('div'); root.id = 'xc-desc-modal-root';
        var card = document.createElement('div'); card.className = 'xc-modal-card';
        var head = document.createElement('div'); head.className = 'panel-header';
        head.innerHTML = '<div class="panel-title"><span style="padding:2px 8px;background:#DC2626;color:#FFF;border-radius:5px;font-size:11px;font-weight:700">下单必看</span><span>商品详情与售后须知</span></div>';
        var closeBtn = document.createElement('button'); closeBtn.type = 'button'; closeBtn.className = 'xc-modal-close'; closeBtn.textContent = '✕';
        closeBtn.onclick = function () { root.classList.remove('xc-open'); };
        head.appendChild(closeBtn);
        var body = document.createElement('div'); body.className = 'panel-body';
        var srcBody = desc.querySelector('.panel-body'); body.innerHTML = srcBody ? srcBody.innerHTML : desc.innerHTML;
        card.appendChild(head); card.appendChild(body); root.appendChild(card);
        root.addEventListener('click', function (e) { if (e.target === root) root.classList.remove('xc-open'); });
        document.body.appendChild(root);
      }
      if (!formWrap.querySelector('.xc-desc-trigger')) {
        var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'xc-desc-trigger';
        btn.innerHTML = '<span class="xc-must-left"><span class="xc-must-tag">下单必看</span><span class="xc-must-copy"><span class="xc-must-title">查看商品详情 / 使用与售后须知</span><span class="xc-must-sub">下单前请先阅读发货规则、风控与质保说明</span></span></span><span class="xc-must-go">查看详情 ›</span>';
        btn.onclick = function () { var r = document.getElementById('xc-desc-modal-root'); if (r) r.classList.add('xc-open'); };
        var anchor = formWrap.querySelector('.tokyo-item-badges') || formWrap.querySelector('.tokyo-item-inline-title');
        if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(btn, anchor.nextSibling); else formWrap.insertBefore(btn, formWrap.firstChild);
      }
    }

    var inRun = false;
    function run() {
      if (inRun) return; inRun = true;
      try {
        var cards = document.querySelectorAll('.cream-waterfall-card');
        for (var i = 0; i < cards.length; i++) {
          var c = cards[i], n = ((c.querySelector('.cream-waterfall-name') || c).textContent || '').trim(), k0 = matchKey(n);
          applyIcon(c.querySelector('.cream-waterfall-cover'), k0, false);
          if (k0 === 'support') c.setAttribute('data-xc-svc', '1');
          if (!c.dataset.xcBadged) { var info = matchBadge(n); if (info) { c.setAttribute('data-xc-badge', info.b); c.setAttribute('data-xc-bt', info.bt); } c.dataset.xcBadged = '1'; }
        }
        var rows = document.querySelectorAll('.tokyo-commodity-row');
        for (var q = 0; q < rows.length; q++) {
          var row = rows[q], th = row.querySelector('.tokyo-commodity-thumb'); if (!th) continue;
          var rk = matchKey(((row.querySelector('.tokyo-commodity-name') || row).textContent || '').trim());
          if (rk && th.dataset.xcKey !== rk) { th.style.backgroundImage = 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(makeArt(rk, true)) + '")'; th.dataset.xcKey = rk; }
        }
        var cats = document.querySelectorAll('.tokyo-category-link');
        for (var j = 0; j < cats.length; j++) applyIcon(cats[j].querySelector('.tokyo-category-icon'), matchKey(((cats[j].querySelector('.tokyo-category-name') || cats[j]).textContent || '').trim()), true);
        var chips = document.querySelectorAll('.tokyo-mobile-category-chip');
        for (var m = 0; m < chips.length; m++) {
          var p = chips[m].parentElement; if (p && !p.classList.contains('xc-mob-list')) p.classList.add('xc-mob-list');
          applyIcon(chips[m].querySelector('.tokyo-mobile-category-chip-icon'), matchKey(((chips[m].querySelector('.tokyo-mobile-category-chip-text') || chips[m]).textContent || '').trim()), true);
        }
        var dTitle = document.querySelector('.tokyo-item-inline-title'), dWrap = document.querySelector('.tokyo-item-panel .tokyo-item-cover-trigger');
        if (dTitle && dWrap) {
          var dk = matchKey(dTitle.textContent || '');
          if (dk && !dWrap.querySelector('.xc-detail-art')) {
            var img = dWrap.querySelector('.item-cover'); if (img) img.style.opacity = '0';
            var box = document.createElement('span'); box.className = 'xc-detail-art'; box.innerHTML = makeArt(dk, false);
            dWrap.insertBefore(box, dWrap.firstChild);
          }
        }
        setupAgentBanner(); setupDescModal();
      } finally { inRun = false; }
    }

    run();
    var bind = function () {
      var s = document.getElementById(SID); if (s && document.head) document.head.appendChild(s);
      if (document.body) new MutationObserver(run).observe(document.body, { childList: true, subtree: true });
    };
    document.body ? bind() : document.addEventListener('DOMContentLoaded', function () { run(); bind(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var r = document.getElementById('xc-desc-modal-root'); if (r) r.classList.remove('xc-open'); } });
    document.addEventListener('pjax:end', run);
    document.addEventListener('pjax:success', run);
    if (window.jQuery) window.jQuery(document).on('pjax:end pjax:success pjax:complete', run);
  } catch (e) {}
})();
