import { createRequire } from 'node:module';
const icons = createRequire(import.meta.url)('lucide');
export const github = 'https://github.com/tomTom1010-IEE/TomBSDF';
export const suite = 'https://github.com/tomTom1010-IEE/TomRenderInfrastructure';
const site = 'https://tomtom1010-iee.github.io/TomBSDF/';
const suiteRelease = suite + '/releases/download/v0.2.0/TomRenderInfrastructure-KKS-';
const shaderRelease = github + '/releases/download/v0.2.1-infra.2/TomBSDF-KKS-0.2.1.zip';
const h = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const bi = (en, zh) => `<span lang="en">${h(en)}</span><span lang="zh-CN">${h(zh)}</span>`;
const num = n => String(n).padStart(2,'0');
const icon = (name, size=19) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name].map(([tag,attrs])=>`<${tag} ${Object.entries(attrs).map(([k,v])=>`${k}="${v}"`).join(' ')}/>`).join('')}</svg>`;
const button = (name,label,action) => `<button type="button" class="icon-btn" data-act="${action}" title="${h(label)}" aria-label="${h(label)}">${icon(name,21)}</button>`;
const link = (href, en, zh, symbol='ArrowUpRight') => `<a class="arrow" href="${href}">${bi(en,zh)}${icon(symbol)}</a>`;

function navigation(home, file) {
  const prefix = home?'':'index.html';
  const links = [
    [prefix+'#materials','Materials','材质'],
    [prefix+'#reflections','Reflections','反射'],
    ['Gallery.html','Gallery','图集'],
    ['UserManual.html','Manual','手册'],
    ['Reference.html','Parameters','参数']
  ];
  return `<div class="bar"><div class="wrap line">
    <a class="brand" href="${prefix||'#top'}"><i aria-hidden="true"></i>TomBSDF <small>0.2.1</small></a>
    <nav aria-label="Main" id="primary">${links.map(([url,en,zh])=>`<a href="${url}"${file===url?' aria-current="page"':''}>${bi(en,zh)}</a>`).join('')}</nav>
    <div class="actions"><div role="group" aria-label="Language" class="langs"><button lang="en" data-lang="en" aria-pressed="true">EN</button><button lang="zh-CN" data-lang="zh-CN" aria-pressed="false">中文</button></div>
    <a class="download" title="Download" aria-label="Download" href="${prefix}#download">${bi('Download','下载')}${icon('ArrowDownToLine',17)}</a>
    <button class="icon-btn toggle" title="Menu" aria-label="Menu" aria-expanded="false" aria-controls="primary">${icon('Menu')}${icon('X')}</button></div>
  </div></div>`;
}

export function document(title, body, file, {script='', description='TomBSDF physically based materials for Koikatsu Sunshine.'}={}) {
  const home=!file;
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${h(title)}</title><meta name="description" content="${h(description)}"><meta name="theme-color" content="#090a0c">
<meta property="og:title" content="${h(title)}"><meta property="og:description" content="${h(description)}">
<meta property="og:image" content="${site}rainline/street.webp"><meta property="og:type" content="website">
<link rel="canonical" href="${site}${file}"><link rel="stylesheet" href="style.css">
<script src="showcase.js" defer></script>${script?`<script src="${script}" defer></script>`:''}
</head><body class="${home?'home':'inside'}" id="top">
<a class="skip-link" href="#content">Skip to content</a>${navigation(home,file)}${body}
<footer class="wrap"><div class="line"><a class="brand" href="#top"><i aria-hidden="true"></i>TomBSDF</a>
<nav aria-label="Resources"><a href="CaptureNotes.html">${bi('Capture notes','拍摄说明')}</a><a href="Overview.png">${bi('Sphere sheet','材质球总览')}</a><a href="${github}">GitHub</a><a href="${github}/blob/main/LICENSE">License</a><a href="lucide-license.txt">Lucide</a></nav>
<a class="up" href="#top" title="Back to top" aria-label="Back to top">${icon('ArrowUp')}</a></div>
<div class="meta">KOIKATSU SUNSHINE &nbsp; / &nbsp; UNITY 2019.4.9F1 &nbsp; / &nbsp; FORWARD &nbsp; / &nbsp; D3D11</div></footer>
</body></html>\n`;
}

const sectionNames=['硬表面材质','金属与粗糙度','各向异性与切线方向','独立清漆层','薄膜干涉','底层、细节与清漆法线','裁切、覆盖与双面透明','微表面闪点','视差与局部自阴影','曲面细分与置换','玻璃与屏幕折射','原生光、环境光与面光','原生实时阴影'];
const studyNotes=[
 '四种硬表面的起始搭配，仅供参考，不会自动套用到角色上。',
 '同一块铜色金属，只改变感知粗糙度。注意高光的宽度和边界。',
 '左图是各向同性对照，后三张只转动拉丝方向。',
 '改变清漆的覆盖率和粗糙度，观察表层高光与底层反射的变化。',
 '深色非金属上使用同一层清漆。左图关闭薄膜，后三张分别改变膜厚。',
 '用方向已知的程序化法线贴图，分开观察底层、细节与清漆表面。',
 '用不透明棋盘格区分裁切和覆盖率。这里展示的是遮挡，不是玻璃透射。',
 '闪点固定在 UV 上，随机种子为 17。只有底层直射光产生闪点，探针和矩形面光的反射仍然平滑。',
 '同一套砖墙高度、颜色和法线贴图，主光以掠射角照入。视差映射不会改变球体轮廓。',
 '白色保持外轮廓，黑色向内置换，深度以米为单位。右图使用独立的 CutoutTess 着色器。',
 '以不透明背景为参照，比较玻璃反射、厚度、吸收和粗糙透射。',
 '分别展示直接光、环境光和矩形面光。面光由场景插件提供，不投射阴影。',
 '用只投影的遮挡物比较方向光和点光源的原生阴影。缺失的阴影图不会额外补绘。'
];
const sampleNames=[
 '着色塑料','暖铜色金属','拉丝银','清漆涂层',
 ...['0.08','0.22','0.45','0.70'].map(v=>'金属粗糙度 '+v),
 '各向同性','各向异性 0°','各向异性 45°','各向异性 90°',
 '无涂层','半覆盖','光滑全覆盖','粗糙全覆盖',
 '关闭薄膜','薄膜 240 nm','薄膜 420 nm','薄膜 680 nm',
 '平坦法线','底层波纹','底层与细节','独立清漆法线',
 '原始 UV 裁切','覆盖 0.35','覆盖 0.70','双面覆盖 0.35',
 '光滑金属','稀疏闪点','密集闪点','清漆与薄膜下的闪点',
 '仅法线','视差深度 0.015 m','视差深度 0.030 m','视差与局部自阴影',
 '零高度','固定细分 4','固定细分 12','裁切细分 12',
 '无偏移玻璃回退','清晰屏幕折射','带色吸收','粗糙屏幕透射',
 '仅方向光','增加点光与聚光','反射探针与 SH','仅无阴影面光',
 '无遮挡','方向光硬阴影','方向光软阴影','点光源阴影'
];

function sphere(image) {
  return `<figure data-sphere="${image.number}">
  <a class="sample" href="${image.file}" aria-label="${h(image.title)}">
    <img loading="lazy" decoding="async" width="768" height="768" src="${image.file}" alt="${h(image.title)}: ${h(image.shader)} sphere">
    <span class="sample-id meta">${num(image.number)}</span><span class="zoom">${icon('Maximize2',17)}</span>
  </a>
  <figcaption><b>${bi(image.title,sampleNames[image.number-1])}</b><span class="shader-name">${h(image.shader)}</span></figcaption>
  <details><summary>${bi('Parameters and light','材质与灯光参数')}${icon('ChevronDown',16)}</summary>
   <p>${h(image.description)}</p><p>${h(image.lighting)}</p>
   <div class="table-scroll"><table><caption>Recorded values · Linear RGB</caption><tbody>${image.properties.map(p=>`<tr><td><code>${h(p.name)}</code></td><td>${h(p.value)}</td></tr>`).join('')}</tbody></table></div>
  </details></figure>`;
}

function atlas(groups,images,home){
  const sets=groups.map(([id,title,desc],i)=>`<section class="study" id="${id}" data-set="${i}">
   <div class="study-title"><h3><span class="meta">${num(i+1)} / 13</span>${bi(title,sectionNames[i])}</h3>
   <a title="Comparison sheet" href="${id}-board.png">${bi('Comparison sheet','整组原图')}${icon('ArrowUpRight',16)}</a></div>
${home?'':`   <p class="scope">${bi(desc,studyNotes[i])}</p>`}
   <div class="grid">${images.filter(m=>m.group===i+1).map(sphere).join('')}</div>
  </section>`).join('');
  return `<section id="materials" class="atlas wrap">
    <div class="chapter-head"><div><div class="kicker">${bi('Material studies','材质研究')} · 52 ${bi('RENDERS','张渲染图')}</div>
     <${home?'h2':'h1'}>${bi(home?'Material atlas':'Sphere gallery',home?'材质图谱':'材质球图集')}</${home?'h2':'h1'}></div>
     <div class="browse">${button('ArrowLeft','Previous set','previous-set')}
     <label class="choose"><select aria-label="Material study" id="pick">${groups.map(([,title],i)=>`<option value="${i}" data-en="${h(title)}" data-zh="${sectionNames[i]}">${num(i+1)} &nbsp; ${h(title)}</option>`).join('')}</select>${icon('ChevronDown',16)}</label>
     ${button('ArrowRight','Next set','next-set')}</div>
    </div>
    ${sets}
    <div class="atlas-end">${link(home?'Gallery.html':'Overview.png',home?'All 52 renders':'Overview sheet',home?'全部 52 张渲染图':'总览图')}
     <p>${bi('0.2.0 RC1 · Unity Editor · Fixed exposure','0.2.0 RC1 · Unity 编辑器渲染 · 固定曝光')}</p>
     ${link('CaptureNotes.html','Capture notes','拍摄说明')}</div>
    <dialog aria-label="Material preview"><div class="preview"><div class="preview-pic"><img alt="" width="768" height="768"></div>
      <div class="readout"><div class="dialog-nav">${button('ArrowLeft','Previous sample','prev-sphere')}${button('ArrowRight','Next sample','next-sphere')}
        <a class="raw" target="_blank" rel="noopener">PNG ${icon('ArrowUpRight',15)}</a>${button('X','Close','close')}</div>
      <div class="preview-notes"></div></div></div></dialog>
  </section>`;
}

const scenes=[
 ['street','Rainline','雨夜街景','STOREFRONT / F','4K · 2× SS'],
 ['gallery','Storefront','店面倒影','STREET VIEW / A','4K · 1×'],
 ['asphalt','Wet asphalt','沥青颗粒','ROAD DETAIL','4K · 2× SS'],
 ['puddle','Rain ripples','雨滴涟漪','PUDDLE DETAIL','4K · CROP']
];

function masthead(){
  return `<header class="hero" aria-label="Rainline">
    ${scenes.map(([src,en],i)=>`<picture class="plate" ${i?'hidden':''}><source media="(max-width: 680px)" srcset="rainline/${src}-sm.webp">
    <img src="rainline/${src}.webp" alt="${en} in KKS Studio" ${i?'loading="lazy"':'fetchpriority="high"'}></picture>`).join('')}
    <div class="wrap hero-layout">
     <div class="hero-copy"><div class="kicker">${bi('KOIKATSU SUNSHINE','恋活 Sunshine')} &nbsp; / &nbsp; STUDIO</div>
     <h1>TomBSDF</h1>
     <p>${bi('Physically based materials and layered reflections.','基于物理的材质与分层反射。')}</p></div>
     <div class="reel"><div class="frame-meta" aria-live="polite">
     ${scenes.map(([,en,zh,cam,res],i)=>`<div ${i?'hidden':''}><strong>${bi(en,zh)}</strong><span class="meta">${cam} &nbsp; · &nbsp; ${res}</span></div>`).join('')}</div>
     <div class="frame-actions">${button('ArrowLeft','Previous view','prev-frame')}
       <div class="frame-steps">${scenes.map(([,en],i)=>`<button title="${en}" aria-label="${en}" aria-pressed="${i===0}" data-frame="${i}">${num(i+1)}</button>`).join('')}</div>
       ${button('ArrowRight','Next view','next-frame')}</div></div>
    </div>
  </header>`;
}

function flowchart(lang) {
  const zh = lang==='zh-CN';
  const file = `diagrams/TomBSDF-Reflection-Flowchart.dark.${lang}.svg`;
  const alt = zh ? '逐像素反射流程：平面、SSR、局部探针和天空依次分配剩余份额，最后加权合成。'
    : 'Per-pixel reflection flow: planar, SSR, local probes and sky each take a share of the remainder before blending.';
  return `<figure class="flowchart" lang="${lang}">
    <a class="chart-image" href="${file}" target="_blank" rel="noopener">
      <img loading="lazy" width="2180" height="1600" src="${file}" alt="${alt}">
    </a>
    <figcaption>
      <a class="arrow" href="${file}" target="_blank" rel="noopener">${icon('Maximize2',16)}${zh?'查看原图':'View full size'}</a>
      <a class="arrow" href="${file}" download target="_blank" rel="noopener">${icon('Download',16)}${zh?'下载 SVG':'Download SVG'}</a>
    </figcaption>
  </figure>`;
}

function architecture() {
  const stages = [
    ['Planar','平面反射','A mirror or puddle can reflect objects outside the main view.','镜面和水洼可以映出主视图之外的物体。'],
    ['Screen space (SSR)','屏幕空间反射（SSR）','Screen traces pick up visible opaque surfaces.','沿屏幕深度追踪，采样当前画面可见的不透明表面。'],
    ['Local probes','局部反射探针','A captured room fills the gaps left by screen traces.','探针捕获的周围环境填补屏幕追踪的空缺。'],
    ['Sky','天空环境','The sky supplies the remaining share.','最后由天空提供剩下的环境反射。']
  ];
  return `<section class="architecture" id="architecture" aria-labelledby="architecture-title">
    <div class="architecture-intro">
      <h3 id="architecture-title">${bi('Reflection architecture','反射架构')}</h3>
      <p class="scope">${bi('Each stage takes a fraction of the pixel’s remaining reflection. A miss leaves the full remainder for the next stage.','反射份额按像素逐级分配。每一级只取剩余份额的一部分，未命中时全部留给下一级。')}</p>
    </div>
    ${flowchart('en')}
    ${flowchart('zh-CN')}
    <ol class="tiers">${stages.map(([en,zh,a,b],i)=>`<li><span class="meta" aria-hidden="true">${num(i+1)}</span><h4>${bi(en,zh)}</h4><p>${bi(a,b)}</p></li>`).join('')}</ol>
  </section>`;
}

function comparison(){
  return `<section id="reflections" class="chapter">
   <div class="wrap"><div class="chapter-head"><div><div class="kicker">KKS STUDIO &nbsp; / &nbsp; RAINLINE</div><h2>${bi('Reflections','分层反射')}</h2></div>
     <div class="views" role="group" aria-label="Camera">
       ${[['wide','Wide','全景'],['low','Street','低机位'],['close','Close','近景']].map(([v,en,zh])=>`<button data-view="${v}" aria-pressed="${v==='low'}">${bi(en,zh)}</button>`).join('')}
     </div></div>
    <div class="wipe" style="--split:50%">
      <img width="1920" height="1080" loading="lazy" src="rainline/low-both.webp" alt="Planar and screen-space reflections">
      <img width="1920" height="1080" loading="lazy" src="rainline/low-base.webp" alt="Probes and sky">
      <div class="divider">${icon('ChevronsLeftRight',24)}</div>
      <span class="tag left" id="baseline">0.1.1 · ${bi('Probes','探针')}</span><span class="tag right">${bi('Planar + SSR','平面 + SSR')}</span>
      <input type="range" aria-label="Comparison split" min="0" max="100" value="50">
    </div>
    <div class="legend"><div class="views"><button data-arm="base" aria-pressed="true">${bi('Previous release','上一发行版')}</button><button data-arm="ssr" aria-pressed="false">${bi('SSR only','仅开启 SSR')}</button></div>
    ${link('UserManual.html#reflections-in-studio','Scene setup','场景设置')}</div>
    <p class="scope">${bi('Same road, camera and exposure. Falling rain hidden in these comparison shots.','对照使用相同的路面材质、机位和曝光，临时隐藏了雨粒子。')}</p>
    ${architecture()}
   </div>
  </section>`;
}

function setup(){
 return `<section id="download" class="wrap install">
 <div id="infrastructure-install"><div class="kicker">WINDOWS &nbsp; / &nbsp; D3D11</div><h2>${bi('Get TomBSDF','下载与安装')}</h2>
 <p>${bi('Install the shared runtime once, then add the shader pack. Planar reflections and SSR are optional.','先安装一次共享运行库，再装着色器包。平面反射和 SSR 可以按需安装。')}</p>
 ${link('UserManual.html#reflections-in-studio','Installation guide','安装说明')} &nbsp; ${link(suite+'/blob/main/docs/Reflections-Studio-Guide.zh-CN.md','Chinese guide','中文指南')}</div>
 <div class="downloads">${[[suiteRelease+'0.2.0.zip','Infrastructure','共享运行库','0.2.0'],[shaderRelease,'TomBSDF','材质着色器','0.2.1'],[suiteRelease+'Reflections-0.2.0.zip','Reflections (optional)','平面与 SSR（可选）','0.2.0']].map(([url,en,zh,ver],i)=>`<a href="${url}"><span class="meta">${num(i+1)}</span>${bi(en,zh)}<small>${ver}</small>${icon('ArrowDownToLine')}</a>`).join('')}</div>
 </section>`;
}

export function showcase(groups,images,home){
 const page=home?masthead():'';
 const body=page+'<main id="content">'+atlas(groups,images,home)+(home?comparison()+setup():'')+'</main>';
 return document(home?'TomBSDF · Materials and reflections':'TomBSDF · Sphere gallery',body,home?'':'Gallery.html',
 {description:'Rainline in KKS Studio and 52 fixed-exposure material renders. Compare reflection tiers, explore material settings and install TomBSDF.'});
}
