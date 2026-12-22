/* Check the bilingual reader and shared language controls in a real browser. */
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdir, realpath, stat } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.join(root, 'slides/package.json'));
const { chromium } = require('playwright');
const output = path.join(root, 'slides/.checks/notes');
await mkdir(output, { recursive: true });
const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.md': 'text/plain', '.mmd': 'text/plain', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf' };
const server = createServer(async (request, response) => {
  try {
    let target = path.resolve(root, '.' + decodeURIComponent(new URL(request.url, 'http://localhost').pathname));
    const relative = path.relative(root, target);
    if (relative.startsWith('..') || relative.split(path.sep).some(part => part.startsWith('.') || ['workspace', 'node_modules'].includes(part))) throw new Error('Not found');
    if ((await stat(target)).isDirectory()) target = path.join(target, 'index.html');
    target = await realpath(target);
    if (!target.startsWith(root + path.sep)) throw new Error('Not found');
    response.writeHead(200, { 'Content-Type': mime[path.extname(target)] || 'application/octet-stream' });
    response.end(await readFile(target));
  } catch { response.writeHead(404); response.end('Not found'); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
const notePath = '/docs/lecture-01-pre-tokenization.html';
let browser;
try {
  browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1050 }, permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  await context.route('**/*', route => {
    if (route.request().url().startsWith(`file://${root}/`)) return route.continue();
    if (new URL(route.request().url()).origin !== origin) {
      errors.push(`External runtime request: ${route.request().url()}`);
      return route.abort();
    }
    if (route.request().url().endsWith('/_course/notebook')) return route.fulfill({ status: 200, contentType: 'text/plain', body: 'Static preview' });
    return route.continue();
  });
  await page.goto(origin + notePath, { waitUntil: 'networkidle' });
  const ids = await page.locator('[id]').evaluateAll(elements => elements.map(element => element.id));
  assert.equal(new Set(ids).size, ids.length, 'Duplicate HTML/SVG IDs.');
  const brokenAnchors = await page.locator('a[href^="#"]').evaluateAll(links => links.filter(link => !document.getElementById(decodeURIComponent(link.hash.slice(1)))).map(link => link.hash));
  assert.deepEqual(brokenAnchors, [], 'Broken section links.');
  const localLinks = await page.locator('a[href]:not([href^="#"])').evaluateAll(links => links.map(link => link.href).filter(href => new URL(href).origin === location.origin));
  for (const href of new Set(localLinks)) assert.ok((await context.request.get(href)).ok(), `Missing local link: ${href}`);
  assert.equal(await page.locator('.pipeline-panel svg').count(), 6);
  assert.equal(await page.locator('svg foreignObject').count(), 0, 'Use portable SVG text.');
  for (const lang of ['en', 'zh']) {
    await page.locator(`.lang-toggle [data-lang="${lang}"]`).click();
    assert.equal(await page.locator('html').getAttribute('lang'), lang === 'en' ? 'en' : 'zh-CN');
    assert.equal(await page.locator('.reading-article:visible').count(), 1);
    assert.equal(await page.locator('.reading-article:visible').getAttribute('data-note-language'), lang);
    assert.equal(await page.locator('.reading-sidebar ol:visible a').count(), 9);
    for (const view of ['corpus', 'learning', 'encoding']) {
      await page.locator(`#tab-${view}`).click();
      assert.equal(await page.locator('.pipeline-panel:visible').count(), 1);
      assert.equal(await page.locator('.pipeline-panel:visible').getAttribute('id'), `panel-${view}-${lang}`);
      const diagram = page.locator('.pipeline-panel:visible svg');
      assert.ok(await diagram.locator('title').textContent(), 'Diagram needs accessible title.');
      assert.ok(await diagram.locator('desc').textContent(), 'Diagram needs accessible description.');
      await page.locator('#pipeline').screenshot({ path: path.join(output, `pipeline-${view}-${lang}.png`) });
    }
    await page.locator('#tab-corpus').click();
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.locator('#tab-learning').getAttribute('aria-selected'), 'true');
    await page.keyboard.press('End');
    assert.equal(await page.locator('#tab-encoding').getAttribute('aria-selected'), 'true');
    await page.keyboard.press('Home');
    assert.equal(await page.locator('#tab-corpus').getAttribute('aria-selected'), 'true');
    await page.evaluate(() => scrollTo(0, 0));
    await page.screenshot({ path: path.join(output, `reader-desktop-${lang}.png`) });
    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 844 });
      await page.waitForFunction(() => !document.querySelector('.reading-sidebar details').open);
      assert.equal(await page.locator('.reading-sidebar details').getAttribute('open'), null);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      assert.equal(overflow, false, `Reader overflows at ${width}px in ${lang}.`);
      for (const view of ['corpus', 'learning', 'encoding']) {
        await page.locator(`#tab-${view}`).click();
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      }
      await page.locator('.reading-sidebar summary').click();
      assert.equal(await page.locator('.reading-sidebar ol:visible a').count(), 9);
      await page.locator('.reading-sidebar summary').click();
      await page.locator('#tab-corpus').click();
      await page.evaluate(() => scrollTo(0, 0));
      if (width === 390) await page.screenshot({ path: path.join(output, `reader-mobile-${lang}.png`) });
    }
    await page.setViewportSize({ width: 1440, height: 1050 });
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('.pipeline-panel:visible').count(), 3, 'Print all three diagrams in only the chosen language.');
    assert.equal(await page.locator('.reading-article:visible').count(), 1);
    await page.emulateMedia({ media: 'screen' });
  }
  const section = '5-which-steps-repeat-during-encoding';
  await page.goto(`${origin}${notePath}?lang=en#en-${section}`, { waitUntil: 'networkidle' });
  const before = await page.locator(`#en-${section}`).evaluate(element => element.getBoundingClientRect().top);
  await page.evaluate(() => {
    window.languageTrace = [];
    for (const type of ['course:before-language', 'course:language']) window.addEventListener(type, () => {
      const article = document.querySelector('.reading-article:not([hidden])');
      window.languageTrace.push({ type, scroll: scrollY, anchor: [...article.querySelectorAll('h2,h3')].filter(h => h.getBoundingClientRect().top <= 120).at(-1)?.id });
    });
  });
  // Click the visible sticky control without Playwright's automatic scrolling:
  // scrollIntoView can move the article before the language handler sees it.
  const languageButton = await page.locator('.lang-toggle [data-lang="zh"]').boundingBox();
  assert.ok(languageButton && languageButton.y >= 0 && languageButton.y + languageButton.height <= 1050);
  await page.mouse.click(languageButton.x + languageButton.width / 2, languageButton.y + languageButton.height / 2);
  const after = await page.locator(`#zh-${section}`).evaluate(element => element.getBoundingClientRect().top);
  assert.ok(Math.abs(before - after) <= 2, `Language switch should preserve reading position (${before} → ${after}). ${JSON.stringify(await page.evaluate(() => window.languageTrace))}`);
  assert.ok(page.url().endsWith(`#zh-${section}`));
  const code = page.locator('[data-note-language="zh"] pre code.language-python').first();
  const expectedCode = await code.textContent();
  await code.locator('xpath=../..').locator('.copy-code').click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), expectedCode);
  await page.goto(origin + '/index.html', { waitUntil: 'networkidle' });
  assert.equal(await page.locator('html').getAttribute('lang'), 'zh-CN', 'Remember preference across course pages.');
  await page.screenshot({ path: path.join(output, 'course-zh.png') });
  const readingTabPromise = page.waitForEvent('popup');
  await page.locator('a[href="docs/lecture-01-pre-tokenization.html"]').click();
  const readingTab = await readingTabPromise;
  await readingTab.waitForLoadState('networkidle');
  assert.equal(await readingTab.locator('.reading-article:visible').getAttribute('data-note-language'), 'zh');
  assert.equal(page.url(), origin + '/index.html', 'Keep the course homepage open.');
  await readingTab.close();
  await page.goto(origin + '/slides/example/', { waitUntil: 'networkidle' });
  await page.evaluate(() => window.courseReady);
  assert.equal(await page.locator('html').getAttribute('lang'), 'zh-CN');
  assert.equal(await page.locator('.slides').getAttribute('lang'), 'en');
  assert.equal(await page.locator('.course-language-note').isVisible(), true);
  assert.equal(await page.locator('#help-button').textContent(), '帮助');
  await page.locator('#help-button').click();
  assert.equal(await page.locator('#course-help h2').textContent(), '课件使用说明');
  await page.locator('#course-help button').click();
  await page.screenshot({ path: path.join(output, 'slide-shell-zh.png') });
  await page.locator('.lang-toggle [data-lang="en"]').click();
  assert.equal(await page.locator('.course-language-note').isVisible(), false);
  await page.goto(origin + '/slides/shared/notebook.html?lecture=example&lang=zh', { waitUntil: 'networkidle' });
  assert.equal(await page.locator('#notebook-title').textContent(), 'JupyterLab 尚未就绪');
  assert.equal(await page.locator('#notebook-status').textContent(), '请使用下方的课程预览命令启动 JupyterLab。');
  await page.locator('.lang-toggle [data-lang="en"]').click();
  assert.equal(await page.locator('#notebook-title').textContent(), 'JupyterLab is not ready');
  await page.goto(origin + '/slides/shared/notebook.html?lang=zh', { waitUntil: 'networkidle' });
  assert.equal(await page.locator('#notebook-title').textContent(), '请先选择一讲课件');
  await page.goto(origin + '/slides/example/?print-pdf&lang=zh', { waitUntil: 'networkidle' });
  await page.evaluate(() => window.courseReady);
  assert.equal(await page.locator('.print-preview-toolbar span').textContent(), '预览');
  assert.equal(await page.getByRole('button', { name: '适合页面', exact: true }).count(), 1);
  // The reading HTML also works directly from disk without a build server or CDN.
  await page.goto(`file://${path.join(root, 'docs', path.basename(notePath))}`);
  await page.locator('.lang-toggle [data-lang="zh"]').click();
  assert.equal(await page.locator('.reading-article:visible').getAttribute('data-note-language'), 'zh');
  await page.locator('#tab-learning').click();
  assert.equal(await page.locator('#panel-learning-zh').isVisible(), true);
  // Use real reset-button clicks: calling form.reset() from evaluate() misses
  // the browser's event/default-action ordering that previously hid cards.
  await page.goto(origin + '/docs/project-candidates.html');
  await page.locator('.lang-toggle [data-lang="en"]').click();
  const projectCards = page.locator('#project-list .project-card:visible');
  assert.equal(await projectCards.count(), 48);
  for (const [selector, value] of [
    ['#project-category', 'Research problem'],
    ['#project-topic', 'Retrieval and evidence'],
    ['#project-compute', 'CPU'],
  ]) {
    await page.locator(selector).selectOption(value);
    assert.ok(await projectCards.count() < 48);
    await page.locator('#catalog-filters button[type="reset"]').click();
    await page.waitForFunction(() => document.querySelector('#result-count').textContent === '48 of 48 projects');
    assert.equal(await projectCards.count(), 48, 'Reset restores the complete candidate list.');
  }
  await page.locator('#project-search').fill('no-such-project-xyz');
  assert.equal(await projectCards.count(), 0);
  assert.equal(await page.locator('#no-results').isVisible(), true);
  await page.locator('#catalog-filters button[type="reset"]').click();
  await page.waitForFunction(() => document.querySelector('#result-count').textContent === '48 of 48 projects');
  assert.equal(await projectCards.count(), 48, 'Reset recovers from an empty search.');
  assert.equal(await page.locator('#no-results').isVisible(), false);
  assert.equal(await page.locator('#expand-projects').isDisabled(), false);
  const topicLinks = page.locator('.toc-topics a');
  for (let i = 0; i < await topicLinks.count(); i++) {
    const link = topicLinks.nth(i);
    const href = await link.getAttribute('href');
    const topicName = await page.locator(href).getAttribute('data-topic');
    for (let repeat = 0; repeat < 2; repeat++) {
      await page.locator('#project-search').fill('no-such-project-xyz');
      await link.click();
      await page.waitForFunction(topic => document.querySelector('#project-topic').value === topic && document.querySelector('#project-search').value === '', topicName);
      assert.deepEqual(await projectCards.evaluateAll(cards => [...new Set(cards.map(card => card.dataset.topic))]), [topicName]);
    }
  }
  await page.locator('.catalog-sidebar a[href="#catalog"]').click();
  await page.waitForFunction(() => document.querySelector('#result-count').textContent === '48 of 48 projects');
  assert.equal(await projectCards.count(), 48);
  await page.evaluate(() => scrollTo(0, 0));
  await page.screenshot({ path: path.join(output, 'project-catalog-desktop.png') });
  // Lecture notes and the remaining course plan keep English text with bilingual navigation.
  for (const slug of ['lecture-08-instructgpt', 'lecture-09-policy-optimization', 'lecture-10-data-evaluation', 'lecture-16-final-project', 'course-revision']) {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${origin}/docs/${slug}.html?lang=en`, { waitUntil: 'networkidle' });
    assert.equal(await page.locator('article').getAttribute('lang'), 'en');
    if (slug === 'lecture-16-final-project') {
      assert.match(await page.locator('article').innerText(), /December 30, 2026, 23:59 Asia\/Shanghai/);
      assert.equal(await page.locator('#what-to-submit + ol > li').count(), 3);
      assert.match(await page.locator('article').innerText(), /proposal \(5%\).*progress report \(5%\).*final submission \(35%\)/i);
    } else if (slug !== 'course-revision') {
      assert.ok(await page.locator('article .katex').count() > 0);
    }
    assert.equal(await page.locator('.katex-error').count(), 0);
    const links = await page.locator('a[href]').evaluateAll(items => items.map(item => item.href));
    for (const href of new Set(links)) {
      const url = new URL(href);
      if (url.origin !== origin) continue;
      assert.ok((await context.request.get(href)).ok(), `Missing note link: ${href}`);
      if (url.hash && url.pathname === new URL(page.url()).pathname) {
        assert.equal(await page.evaluate(id => Boolean(document.getElementById(id)), decodeURIComponent(url.hash.slice(1))), true, `Missing section: ${href}`);
      }
    }
    await page.screenshot({ path: path.join(output, `${slug}-desktop.png`) });
    if (slug === 'course-revision') {
      await page.locator('#lecture-13-llm-agents-i-foundations-and-tool-use').scrollIntoViewIfNeeded();
      await page.screenshot({ path: path.join(output, `${slug}-lecture-13.png`) });
    } else if (slug !== 'lecture-16-final-project') {
      await page.locator('.katex-display').nth(1).scrollIntoViewIfNeeded();
      await page.screenshot({ path: path.join(output, `${slug}-equations.png`) });
    }
    await page.locator('.lang-toggle [data-lang="zh"]').click();
    assert.equal(await page.locator('header a').first().textContent(), '课程主页');
    assert.match(await page.locator('.language-availability').textContent(), /正文目前为英文/);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => scrollTo(0, 0));
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${slug}: mobile page overflow`);
    await page.screenshot({ path: path.join(output, `${slug}-mobile.png`) });
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('header').isVisible(), false);
    assert.equal(await page.locator('article').isVisible(), true);
    await page.emulateMedia({ media: 'screen' });
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${origin}/index.html?lang=zh`, { waitUntil: 'networkidle' });
  assert.match(await page.locator('#lecture-08').textContent(), /奖励模型/);
  assert.match(await page.locator('#lecture-09').textContent(), /复习第 8–10 讲已涵盖的内容/);
  assert.match(await page.locator('#lecture-10').textContent(), /实验设计/);
  for (const number of ['08', '09', '10']) {
    await page.locator(`#lecture-${number}`).screenshot({ path: path.join(output, `course-week-${number}-zh.png`) });
  }
  for (const language of ['en', 'zh']) {
    await page.goto(`${origin}/index.html?lang=${language}`, { waitUntil: 'networkidle' });
    const grading = await page.locator('#project-grading').innerText();
    assert.match(grading, language === 'en'
      ? /45% of your course grade.*proposal contributes 5%.*progress report contributes 5%.*final report, code, and experiment record together contribute 35%.*separately out of 100/
      : /课程总评的 45%.*项目提案占总评的 5%.*进展报告占 5%.*最终报告、代码和实验记录合计占 35%.*分别按百分制评分/);
    const labels = await page.locator('#assessment ol:last-of-type li > span:first-child').allTextContents();
    assert.deepEqual(labels.map(label => label.match(/\d+%/)?.[0]), ['5%', '5%', '35%']);
    assert.equal(await page.locator('#assessment table th:nth-child(2)').innerText(),
      language === 'en' ? 'Share of final submission score' : '占最终提交成绩的比例');
    const rubric = page.locator('#assessment table tbody');
    assert.deepEqual(await rubric.locator('td:nth-child(2)').allTextContents(), ['20%', '25%', '25%', '20%', '10%']);
    assert.deepEqual(await rubric.locator('tr:last-child td').allTextContents(), language === 'en'
      ? ['Written communication and AI disclosure', '10%', 'A clear final report and transparent disclosure of material AI use']
      : ['书面表达与 AI 使用说明', '10%', '最终报告清晰，如实说明对项目有实质影响的 AI 使用情况']);
    const projectGuide = await context.newPage();
    await projectGuide.goto(`${origin}/docs/project-candidates.html?lang=${language}`);
    assert.equal(await projectGuide.getByText(grading, { exact: true }).count(), 1);
    await projectGuide.close();
    const releasedRow = page.locator('#lecture-11');
    const releasedTitle = await releasedRow.locator('td').nth(2).locator('strong').textContent();
    assert.match(releasedTitle, language === 'en' ? /diffusion models.*diffusion language models/i : /扩散模型.*扩散语言模型/);
    assert.doesNotMatch(await releasedRow.textContent(), /LoRA|QLoRA|distillation|蒸馏|To be updated|待更新/);
    const slides = releasedRow.locator('a[data-local-path="/slides/lecture-11/"]');
    assert.equal(await slides.count(), 1, 'Lecture 11 links to its published slides.');
    await releasedRow.screenshot({ path: path.join(output, `course-week-11-${language}.png`) });
    const [deck] = await Promise.all([context.waitForEvent('page'), slides.click()]);
    deck.on('pageerror', error => errors.push(error.message));
    await deck.waitForLoadState('networkidle');
    await deck.evaluate(() => window.courseReady);
    assert.equal(await deck.locator('#course-error').isVisible(), false);
    assert.equal(await deck.evaluate(() => Reveal.getTotalSlides()), 69);
    await deck.close();
    for (const number of ['12', '13', '14', '15', '16']) {
      await page.goto(`${origin}/index.html?lang=${language}`, { waitUntil: 'networkidle' });
      const row = page.locator(`#lecture-${number}`);
      if (['13', '14', '15'].includes(number)) {
        const shared = row.locator('a[data-local-path="/slides/lecture-13/"]');
        assert.match(await shared.innerText(), language === 'en' ? /Intro to Agentic Systems/ : /共用课件/);
        assert.equal(await shared.getAttribute('href'), `${origin}/slides/lecture-13/`);
      }
      if (number === '14') {
        const resume = row.locator('a[href="slides/lecture-13/#/architecture-tools"]');
        const [continued] = await Promise.all([context.waitForEvent('page'), resume.click()]);
        await continued.evaluate(() => window.courseReady);
        await continued.locator('#architecture-tools.present').waitFor();
        assert.equal(await continued.evaluate(() => Reveal.getIndices().h + 1), 35);
        await continued.close();
      }
      const plan = row.locator('a[href^="docs/course-revision.html#"]');
      assert.equal(await plan.count(), 1);
      const label = number === '12'
        ? (language === 'en' ? /coverage summary/ : /内容回顾/)
        : (language === 'en' ? /preparation plan/ : /备课计划/);
      assert.match(await plan.textContent(), label);
      const title = await row.locator('td').nth(2).locator('strong').textContent();
      if (number === '16') {
        assert.match(title, language === 'en' ? /Assignments and the final project/ : /三次作业回顾与期末项目/);
        assert.match(await row.innerText(), language === 'en' ? /proposal and progress reports/ : /项目提案和进展报告/);
        assert.match(await row.innerText(), language === 'en' ? /five quizzes, three assignments and three project scores/ : /五次测验、三次作业和三次项目提交/);
        const slides = row.locator('a[data-local-path="/slides/lecture-16/"]');
        assert.equal(await slides.getAttribute('href'), `${origin}/slides/lecture-16/`);
        const checklist = row.locator('a[href="docs/lecture-16-final-project.html"]');
        assert.match(await checklist.innerText(), language === 'en' ? /Final project checklist/ : /期末项目提交清单/);
      } else {
        assert.match(title, number === '12' ? /DDPM.*D3PM/ : (language === 'en' ? /LLM agents/ : /大语言模型智能体/));
      }
      assert.doesNotMatch(await row.textContent(), /To be updated|待更新/);
      await row.screenshot({ path: path.join(output, `course-week-${number}-${language}.png`) });
      await plan.click();
      await page.waitForURL('**/docs/course-revision.html*');
      assert.equal(await page.evaluate(() => Boolean(document.getElementById(decodeURIComponent(location.hash.slice(1))))), true, `Missing course section for Lecture ${number}`);
    }
  }
  assert.deepEqual(errors, [], 'Browser errors or external runtime dependencies.');
  console.log('Passed bilingual articles, six accessible diagrams, tabs, copying, anchors, mobile layout, print, offline viewing, shared language controls, and project catalog filter/reset/topic navigation.');
  console.log('Review images: slides/.checks/notes/');
  console.log('Passed Week 8–10 notes, Lecture 11 slide navigation, Lecture 12 coverage, shared Lectures 13–15 slides, Lecture 16 and its checklist, the bilingual project grading policy, equations, local links, mobile layouts and print.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
