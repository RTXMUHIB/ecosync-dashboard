/**
 * Prepares Stitch-exported HTML pages for local development:
 * - Copies code.html → index.html in each screen folder
 * - Fixes SVG attribute casing
 * - Wires navigation links per design family
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

const FAMILIES = {
  classic: {
    folders: ['main_dashboard', 'usage_history', 'automations', 'settings', 'system_alerts'],
    routes: {
      dashboard: '../main_dashboard/',
      usage: '../usage_history/',
      automations: '../automations/',
      settings: '../settings/',
      alerts: '../system_alerts/',
    },
  },
  premium: {
    folders: [
      'premium_dashboard',
      'premium_usage_history',
      'premium_automations',
    ],
    routes: {
      dashboard: '../premium_dashboard/',
      analytics: '../premium_usage_history/',
      eco: '../premium_automations/',
      person: '../animated_premium_settings/',
    },
  },
  animated1: {
    folders: [
      'animated_premium_dashboard_1',
      'animated_premium_usage_history_1',
      'animated_premium_automations_1',
    ],
    routes: {
      dashboard: '../animated_premium_dashboard_1/',
      analytics: '../animated_premium_usage_history_1/',
      eco: '../animated_premium_automations_1/',
      person: '../animated_premium_settings/',
    },
  },
  animated2: {
    folders: [
      'animated_premium_dashboard_2',
      'animated_premium_usage_history_2',
      'animated_premium_automations_2',
    ],
    routes: {
      dashboard: '../animated_premium_dashboard_2/',
      analytics: '../animated_premium_usage_history_2/',
      eco: '../animated_premium_automations_2/',
      person: '../animated_premium_settings/',
    },
  },
  animatedSettings: {
    folders: ['animated_premium_settings', 'animated_premium_system_alerts'],
    routes: {
      dashboard: '../animated_premium_dashboard_1/',
      analytics: '../animated_premium_usage_history_1/',
      eco: '../animated_premium_automations_1/',
      automations: '../animated_premium_automations_1/',
      settings: '../animated_premium_settings/',
      person: '../animated_premium_settings/',
      alerts: '../animated_premium_system_alerts/',
    },
  },
  ultra: {
    folders: [
      'ecosync_ultra_premium_automations',
      'ecosync_ultra_premium_automations_judge_s_refinement',
    ],
    useJudgeRoutes: {
      'ecosync_ultra_premium_automations': {
        eco: '../ecosync_ultra_premium_automations/',
        person: '../ecosync_ultra_premium_settings_judge_s_refinement/',
      },
    },
    routes: {
      grid: '../premium_dashboard/',
      stats: '../premium_resource_analytics_lab/',
      eco: '../ecosync_ultra_premium_automations_judge_s_refinement/',
      terminal: '../premium_economics_lab_dashboard/',
      person: '../ecosync_ultra_premium_settings_judge_s_refinement/',
    },
  },
  ultraSettings: {
    folders: [
      'ecosync_ultra_premium_settings_judge_s_refinement',
      'ecosync_ultra_premium_alerts_judge_s_refinement',
    ],
    settingsNavLabels: true,
    routes: {
      dashboard: '../premium_dashboard/',
      analytics: '../premium_usage_history/',
      automations: '../ecosync_ultra_premium_automations_judge_s_refinement/',
      settings: '../ecosync_ultra_premium_settings_judge_s_refinement/',
      alerts: '../ecosync_ultra_premium_alerts_judge_s_refinement/',
    },
  },
  lab: {
    folders: ['premium_resource_analytics_lab', 'premium_economics_lab_dashboard'],
    routes: {
      dashboard: '../premium_dashboard/',
      lab: '../premium_resource_analytics_lab/',
      economics: '../premium_economics_lab_dashboard/',
      usage: '../premium_usage_history/',
      automations: '../premium_automations/',
    },
  },
};

function getFamily(folder) {
  for (const [name, family] of Object.entries(FAMILIES)) {
    if (family.folders.includes(folder)) return { name, family };
  }
  return null;
}

function fixSvgAttributes(html) {
  return html
    .replace(/\bviewbox=/gi, 'viewBox=')
    .replace(/\bpreserveaspectratio=/gi, 'preserveAspectRatio=');
}

function setHref(html, pattern, href) {
  return html.replace(pattern, (match, before, after) => `${before}href="${href}"${after}`);
}

function wireClassic(html, folder, routes) {
  const navOrder = ['dashboard', 'usage', 'automations', 'settings'];
  const icons = ['dashboard', 'bar_chart', 'settings_input_component', 'settings'];

  // Bottom nav <a href="#">
  let navIndex = 0;
  html = html.replace(
    /(<nav[^>]*>[\s\S]*?<\/nav>)/gi,
    (navBlock) => {
      if (!navBlock.includes('material-symbols-outlined')) return navBlock;
      icons.forEach((icon) => {
        const route = routes[navOrder[navIndex]];
        if (!route) return;
        const re = new RegExp(
          `(<a[^>]*href="#")([^>]*>[\\s\\S]*?${icon}[\\s\\S]*?</a>)`,
          'i'
        );
        if (re.test(navBlock)) {
          navBlock = navBlock.replace(re, `<a href="${route}"$2`);
          navIndex++;
        }
      });
      return navBlock;
    }
  );

  // usage_history uses <button> in nav
  if (folder === 'usage_history') {
    const btnRoutes = [
      routes.dashboard,
      routes.usage,
      routes.automations,
      routes.settings,
    ];
    let i = 0;
    html = html.replace(
      /<button class="flex flex-col items-center gap-1 p-2([^"]*)"([^>]*)>([\s\S]*?)<\/button>/g,
      (m, cls, rest, inner) => {
        const href = btnRoutes[i];
        i++;
        if (!href) return m;
        return `<a class="flex flex-col items-center gap-1 p-2${cls}" href="${href}"${rest}>${inner}</a>`;
      }
    );
  }

  // automations uses <div> in nav
  if (folder === 'automations') {
    const divRoutes = [
      routes.dashboard,
      routes.usage,
      routes.automations,
      routes.settings,
    ];
    let i = 0;
    html = html.replace(
      /<div class="flex flex-col items-center gap-1 cursor-pointer([^"]*)">/g,
      (m, cls) => {
        const href = divRoutes[i];
        i++;
        if (!href) return m;
        return `<a class="flex flex-col items-center gap-1 cursor-pointer${cls}" href="${href}">`;
      }
    );
    html = html.replace(
      /(<nav class="fixed bottom-0[\s\S]*?)<\/div>\s*<\/nav>/,
      (block) => block.replace(/<\/div>\s*(?=<\/nav>)/g, '</a>\n')
    );
  }

  // Notification button on main dashboard
  if (folder === 'main_dashboard') {
    html = html.replace(
      /<button class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors">\s*<span class="material-symbols-outlined text-on-surface">notifications<\/span>\s*<\/button>/,
      `<a class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors" href="${routes.alerts}" aria-label="System alerts">\n<span class="material-symbols-outlined text-on-surface">notifications</span>\n</a>`
    );
  }

  return html;
}

function wirePremiumNav(html, routes) {
  const order = [
    { key: 'dashboard', match: /data-icon="dashboard"|>dashboard</i },
    { key: 'analytics', match: /data-icon="analytics"|>analytics</i },
    { key: 'eco', match: /data-icon="eco"|>eco</i },
    { key: 'person', match: /data-icon="person"|>person</i },
  ];

  // Mobile pill nav — replace href="#" on anchor tags in order
  html = html.replace(
    /(<nav[^>]*class="[^"]*bottom[^"]*"[^>]*>)([\s\S]*?)(<\/nav>)/gi,
    (full, open, inner, close) => {
      if (!inner.includes('material-symbols-outlined')) return full;
      let updated = inner;
      let linkIndex = 0;
      updated = updated.replace(/<a([^>]*)\shref="#"([^>]*)>/gi, (match, pre, post) => {
        const item = order[linkIndex];
        linkIndex++;
        if (!item || !routes[item.key]) return match;
        return `<a${pre} href="${routes[item.key]}"${post}>`;
      });
      return open + updated + close;
    }
  );

  // Desktop top nav text links (Dashboard, Analytics, Eco-Mode)
  const topLinks = [
    { text: 'Dashboard', href: routes.dashboard },
    { text: 'Analytics', href: routes.analytics },
    { text: 'Eco-Mode', href: routes.eco },
  ];
  topLinks.forEach(({ text, href }) => {
    if (!href) return;
    html = html.replace(
      new RegExp(`<a([^>]*href="#")([^>]*>\\s*${text}\\s*</a>)`, 'i'),
      `<a href="${href}"$2`
    );
  });

  return html;
}

function wireUltraNav(html, routes) {
  const hrefs = [routes.grid, routes.stats, routes.eco, routes.terminal, routes.person];
  return html.replace(/(<nav[^>]*bottom[^>]*>)([\s\S]*?)(<\/nav>)/i, (full, open, inner, close) => {
    let i = 0;
    const updated = inner.replace(/<a([^>]*)\shref="#"([^>]*)>/gi, (match, pre, post) => {
      const href = hrefs[i++];
      return href ? `<a${pre} href="${href}"${post}>` : match;
    });
    return open + updated + close;
  });
}

function wireAnimatedSettingsNav(html, routes) {
  const customRoutes = [
    routes.dashboard,
    routes.analytics,
    routes.eco || routes.automations,
    routes.settings || routes.person,
  ];
  return wireNavAnchorsInOrder(html, /(<nav[^>]*glass-nav[^>]*>)([\s\S]*?)(<\/nav>)/i, customRoutes);
}

function wireNavAnchorsInOrder(html, navPattern, hrefs) {
  return html.replace(navPattern, (full, open, inner, close) => {
    let i = 0;
    const updated = inner.replace(/<a([^>]*)\shref="#"([^>]*)>/gi, (match, pre, post) => {
      const href = hrefs[i++];
      return href ? `<a${pre} href="${href}"${post}>` : match;
    });
    return open + updated + close;
  });
}

function wireUltraPremiumSettingsNav(html, routes) {
  return wireNavAnchorsInOrder(html, /(<nav[^>]*glass-nav[^>]*>)([\s\S]*?)(<\/nav>)/i, [
    routes.dashboard,
    routes.analytics,
    routes.automations,
    routes.settings,
  ]);
}

function wireUltraSettingsNav(html, routes) {
  const links = [
    { icon: 'dashboard', href: routes.dashboard },
    { icon: 'analytics', href: routes.analytics },
    { icon: 'dynamic_feed', href: routes.automations },
    { icon: 'tune', href: routes.settings },
  ];

  let i = 0;
  html = html.replace(/<a([^>]*href="#")([^>]*>[\s\S]*?<\/a>)/gi, (match, pre, rest) => {
    const link = links[i];
    if (link && match.includes(link.icon)) {
      i++;
      return `<a href="${link.href}"${rest}`;
    }
    return match;
  });

  // Side rail buttons on alerts page
  const sideIcons = ['dashboard', 'analytics', 'dynamic_feed', 'tune'];
  let j = 0;
  html = html.replace(
    /<button class="w-10 h-10 flex items-center justify-center([^"]*)"([^>]*)>\s*<span class="material-symbols-outlined">(\w+)<\/span>\s*<\/button>/g,
    (m, cls, rest, icon) => {
      const hrefs = [
        routes.dashboard,
        routes.analytics,
        routes.automations,
        routes.settings,
      ];
      const href = hrefs[j];
      j++;
      return `<a class="w-10 h-10 flex items-center justify-center${cls}" href="${href}"${rest}>\n<span class="material-symbols-outlined">${icon}</span>\n</a>`;
    }
  );

  return html;
}

function wireUsageTopTabs(html, routes) {
  return html
    .replace(/href="#">Usage<\/a>/, `href="${routes.analytics || routes.usage}">Usage</a>`)
    .replace(/href="#">Analytics<\/a>/, `href="${routes.lab || routes.analytics}">Analytics</a>`)
    .replace(/href="#">Optimization<\/a>/, `href="${routes.eco || routes.automations}">Optimization</a>`);
}

function wireLabNav(html, folder, routes) {
  // Top tabs
  html = html.replace(/href="#">Lab<\/a>/, `href="${routes.lab}">Lab</a>`);
  html = html.replace(/href="#">Econometrics<\/a>/, `href="${routes.economics}">Econometrics</a>`);
  html = html.replace(/href="#">Economics<\/a>/, `href="${routes.economics}">Economics</a>`);
  html = html.replace(/href="#">Yield Data<\/a>/, `href="${routes.lab}">Yield Data</a>`);
  html = html.replace(/href="#">Arbitrage<\/a>/, `href="${routes.dashboard}">Arbitrage</a>`);
  html = html.replace(/href="#">Archive<\/a>/, `href="${routes.dashboard}">Archive</a>`);

  if (folder === 'premium_resource_analytics_lab') {
    const labNav = [
      routes.dashboard,
      routes.lab,
      routes.economics,
      routes.usage,
    ];
    let i = 0;
    html = html.replace(
      /(<nav[^>]*bottom-6[\s\S]*?<\/nav>)/,
      (nav) => {
        return nav.replace(/<a([^>]*href="#")/g, () => {
          const href = labNav[i++];
          return href ? `<a href="${href}"` : '<a href="#"';
        });
      }
    );
  }

  if (folder === 'premium_economics_lab_dashboard') {
    const econNav = [
      routes.economics,
      routes.lab,
      routes.automations,
      routes.dashboard,
    ];
    let i = 0;
    html = html.replace(
      /(<nav[^>]*md:hidden[\s\S]*?<\/nav>)/,
      (nav) =>
        nav.replace(/<a([^>]*href="#")/g, () => {
          const href = econNav[i++];
          return href ? `<a href="${href}"` : '<a href="#"';
        })
    );
  }

  return wirePremiumNav(html, routes, null);
}

function processFolder(folder) {
  const src = path.join(ROOT, folder, 'code.html');
  if (!fs.existsSync(src)) return null;

  let html = fs.readFileSync(src, 'utf8');
  html = fixSvgAttributes(html);

  const familyInfo = getFamily(folder);
  if (familyInfo) {
    const { name, family } = familyInfo;
    const { routes } = family;

    switch (name) {
      case 'classic':
        html = wireClassic(html, folder, routes);
        break;
      case 'premium':
      case 'animated1':
      case 'animated2':
        html = wirePremiumNav(html, routes);
        if (folder.includes('usage_history')) {
          html = wireUsageTopTabs(html, {
            usage: routes.analytics,
            analytics: '../premium_resource_analytics_lab/',
            eco: routes.eco,
          });
        }
        break;
      case 'animatedSettings':
        if (folder === 'animated_premium_system_alerts') {
          html = wireUltraSettingsNav(html, routes);
        } else if (folder === 'animated_premium_settings') {
          html = wireAnimatedSettingsNav(html, routes);
        } else {
          html = wirePremiumNav(html, routes);
          html = wireUltraSettingsNav(html, routes);
        }
        break;
      case 'ultra': {
        const r = { ...routes, ...(family.useJudgeRoutes?.[folder] || {}) };
        html = wireUltraNav(html, r);
        break;
      }
      case 'ultraSettings':
        if (folder === 'ecosync_ultra_premium_settings_judge_s_refinement') {
          html = wireUltraPremiumSettingsNav(html, routes);
        } else {
          html = wireUltraSettingsNav(html, routes);
        }
        break;
      case 'lab':
        html = wireLabNav(html, folder, routes);
        break;
      default:
        break;
    }
  }

  const dest = path.join(ROOT, folder, 'index.html');
  fs.writeFileSync(dest, html, 'utf8');
  return folder;
}

function createRootIndex(processed) {
  const screens = [
    {
      title: 'EcoSync Classic (Light)',
      description: 'Main dashboard flow — Dashboard, Usage, Automations, Settings',
      href: 'main_dashboard/',
      badge: 'Recommended start',
    },
    {
      title: 'EcoSync Premium (Dark)',
      description: 'Veridian Flow glass UI — Dashboard, Analytics, Automations, Settings',
      href: 'premium_dashboard/',
    },
    {
      title: 'Animated Premium v1',
      description: 'Enhanced animations — Dashboard, Usage, Automations',
      href: 'animated_premium_dashboard_1/',
    },
    {
      title: 'Animated Premium v2',
      description: 'Alternate animated variant',
      href: 'animated_premium_dashboard_2/',
    },
    {
      title: 'Ultra Premium Automations',
      description: 'Judge-refined luxury automations screen',
      href: 'ecosync_ultra_premium_automations_judge_s_refinement/',
    },
    {
      title: 'Resource Analytics Lab',
      description: 'Premium analytics laboratory view',
      href: 'premium_resource_analytics_lab/',
    },
    {
      title: 'Economics Lab Dashboard',
      description: 'Econometrics and yield data views',
      href: 'premium_economics_lab_dashboard/',
    },
    {
      title: 'System Alerts',
      description: 'Notifications and alert management',
      href: 'system_alerts/',
    },
  ];

  const links = screens
    .filter((s) => processed.includes(s.href.replace(/\/$/, '')) || fs.existsSync(path.join(ROOT, s.href)))
    .map(
      (s) => `
    <a class="screen-card" href="${s.href}">
      <div class="screen-card-header">
        <h2>${s.title}</h2>
        ${s.badge ? `<span class="badge">${s.badge}</span>` : ''}
      </div>
      <p>${s.description}</p>
      <span class="arrow">Open →</span>
    </a>`
    )
    .join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>EcoSync — Local Preview</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet"/>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: Inter, system-ui, sans-serif;
      background: linear-gradient(160deg, #0e1322 0%, #161b2b 40%, #0b1c30 100%);
      color: #dee1f7;
      min-height: 100vh;
      padding: 2.5rem 1.5rem 4rem;
    }
    .wrap { max-width: 720px; margin: 0 auto; }
    h1 {
      font-family: "Space Grotesk", sans-serif;
      font-size: 2rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
      background: linear-gradient(90deg, #60ff99, #98cbff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .subtitle { color: #849585; margin-bottom: 2rem; line-height: 1.6; }
    .screen-list { display: flex; flex-direction: column; gap: 1rem; }
    .screen-card {
      display: block;
      text-decoration: none;
      color: inherit;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 1rem;
      padding: 1.25rem 1.5rem;
      transition: transform 0.2s, border-color 0.2s, background 0.2s;
    }
    .screen-card:hover {
      transform: translateY(-2px);
      border-color: rgba(0,228,121,0.35);
      background: rgba(0,228,121,0.06);
    }
    .screen-card-header { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.35rem; }
    .screen-card h2 { font-family: "Space Grotesk", sans-serif; font-size: 1.1rem; font-weight: 600; }
    .screen-card p { font-size: 0.875rem; color: #b9cbb9; line-height: 1.5; }
    .badge {
      font-size: 0.65rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      padding: 0.2rem 0.5rem;
      border-radius: 999px;
      background: rgba(0,228,121,0.15);
      color: #00e479;
    }
    .arrow { display: inline-block; margin-top: 0.75rem; font-size: 0.8rem; color: #00e479; font-weight: 600; }
    footer { margin-top: 2.5rem; font-size: 0.75rem; color: #6c7b6c; text-align: center; }
    code { background: rgba(255,255,255,0.06); padding: 0.15rem 0.4rem; border-radius: 0.25rem; }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>EcoSync Dashboard</h1>
    <p class="subtitle">Stitch remix export — pick a screen flow to preview. Bottom navigation is wired within each family. Requires internet for Tailwind CDN and Google Fonts.</p>
    <div class="screen-list">
${links}
    </div>
    <footer>Run <code>npm start</code> then open <code>http://localhost:3000</code></footer>
  </div>
</body>
</html>`;

  fs.writeFileSync(path.join(ROOT, 'index.html'), html, 'utf8');
}

// Main
const folders = fs
  .readdirSync(ROOT, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !['node_modules', 'scripts', '.git'].includes(d.name))
  .map((d) => d.name);

const processed = folders.map(processFolder).filter(Boolean);
createRootIndex(processed.map((f) => f));

console.log(`Prepared ${processed.length} screens:`);
processed.forEach((f) => console.log(`  - ${f}/index.html`));
console.log('Root launcher: index.html');
