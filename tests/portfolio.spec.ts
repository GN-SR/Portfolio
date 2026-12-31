import {test,expect, type Page} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {projects,profiles} from "../content/portfolio";

const widths = [320,390,768,1024,1440];
const api = "https://api.emailjs.com/**";
test.beforeEach(async ({page}) => {
  await page.route("**/*", route => route.request().url().startsWith("http://127.0.0.1:4174/")
    ? route.continue() : route.abort());
  await page.route(api, route => route.abort());
});

for (const width of widths) {
  test.describe(String(width), () => {
    test.use({viewport:{width,height:width < 768 ? 844 : 900},reducedMotion:"reduce"});
    test("content, downloads, accessibility and layout", async ({page},info) => {
      const problems:string[] = [];
      page.on("pageerror", e=>problems.push(e.message));
      page.on("console", m=>{if(m.type()==="error") problems.push(m.text())});
      page.on("response", r=>{if(r.status()>=400) problems.push(r.url())});
      page.on("requestfailed", r=>problems.push(r.url()));
      await page.goto("./");
      await expect(page.locator("form")).toHaveCount(0);
      await expect(page.locator("#contact a")).toHaveAttribute("href","mailto:gnsr1607@gmail.com");
      await page.evaluate(async()=>{
        for(const image of document.images) image.loading="eager";
        await document.fonts.ready;
        await Promise.all(Array.from(document.images,i=>i.decode()));
      });
      await expect(page.locator(".skill li:visible")).toHaveCount(17);
      await expect(page.locator("article:visible")).toHaveCount(7);
      await expect(page.locator(".company ol>li:visible")).toHaveCount(3);
      await expect(page.locator("canvas,.featured a,article:last-child a")).toHaveCount(0);
      await expect(page.locator(".hero h1")).toHaveCSS("animation-name","none");
      await expect(page.locator(".hero h1 em")).toHaveCSS("animation-name","none");
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
      const links = [...projects.map(p=>p.url).filter(Boolean),...profiles.map(p=>p.link)];
      expect(await page.locator("main a[href^=https]").evaluateAll(nodes=>nodes.map(a=>a.getAttribute("href")))).toEqual(links);
      await page.screenshot({path:"build/release/"+width+".png"});
      await page.screenshot({path:"build/release/"+width+"-full.png",fullPage:true});
      const axe = await new AxeBuilder({page}).analyze();
      await info.attach("axe",{body:JSON.stringify(axe.violations),contentType:"application/json"});
      expect(axe.violations.map(v=>[v.id,v.impact,v.nodes.map(n=>n.target)])).toEqual([]);
      const download = page.waitForEvent("download");
      await page.locator(".hero .resume").click();
      const file = await download;
      expect(file.suggestedFilename()).toBe("GunaSwaroop.pdf");
      expect(file.url()).toContain("/Portfolio/resume/GunaSwaroop.pdf");
      expect(await file.failure()).toBeNull();
      expect(problems).toEqual([]);
    });
    test.describe("no script",()=>{
      test.use({javaScriptEnabled:false});
      test("essential HTML",async({page})=>{
        await page.goto("./");
        for(const [selector,count] of [["article",7],[".skill li",17],[".company ol>li",3]] as const)
          await expect(page.locator(selector+":visible")).toHaveCount(count);
        if(width<768) await page.locator("summary").click();
        await expect(page.locator("nav:visible a[href='#work']")).toBeVisible();
        await expect(page.locator("form")).toHaveCount(0);
        await expect(page.locator("a[href^=mailto]")).toBeVisible();
        await expect(page.locator(".hero .resume")).toHaveAttribute("download","GunaSwaroop.pdf");
      });
    });
  });
}

test("keyboard, mobile dismissal and spotlight",async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto("./");
  await page.waitForLoadState("networkidle");
  const summary=page.locator("summary");
  await page.keyboard.press("Tab");
  await expect(page.locator(".brand")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(summary).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(summary).toHaveAccessibleName("Close navigation");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(390);
  await page.screenshot({path:"build/release/menu.png"});
  await page.keyboard.press("Tab");
  await page.keyboard.press("Escape");
  await expect(summary).toBeFocused();
  await expect(summary).toHaveAccessibleName("Menu navigation");
  await summary.click();
  await page.locator("details a[href='#work']").click();
  await expect(page).toHaveURL(/#work$/);
  await expect(page.locator("details")).not.toHaveAttribute("open","");
  await page.setViewportSize({width:1440,height:900});
  const card=page.locator("article").nth(1);
  await card.hover();
  await expect(card).toHaveAttribute("style",/--x/);
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect.poll(()=>card.evaluate(el=>getComputedStyle(el,"::after").backgroundImage)).toBe("none");
});

test("desktop tab order, visible focus and enlarged content",async({page})=>{
  await page.goto("./");
  await page.waitForLoadState("networkidle");
  const controls=page.locator("a:visible,input:visible,textarea:visible,button:visible");
  for(const control of await controls.all()){
    await page.keyboard.press("Tab");
    await expect(control).toBeFocused();
    await expect(control).toHaveCSS("outline-style","solid");
  }
  await page.addStyleTag({content:"html {zoom:2}"});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(()=>innerWidth));
});

test.describe.skip("EmailJS paused for the direct-email release", () => {
  async function fill(page:Page) {
    await page.getByLabel("Name",{exact:true}).fill(" Test User ");
    await page.getByLabel("Email",{exact:true}).fill("test@example.com");
    await page.getByLabel("Message",{exact:true}).fill("  Testing only.  ");
  }
  test("required, email and minimum length errors",async({page})=>{
    await page.goto("./");
    const submit=page.locator("form button");
    await submit.click();
    await expect(page.locator("[aria-invalid=true]")).toHaveCount(3);
    await expect(page.locator("[name=name]")).toBeFocused();
    await fill(page);
    await page.locator("[name=email]").fill("bad@");
    await page.locator("textarea").fill("short");
    await submit.click();
    await expect(page.locator("[aria-invalid=true]")).toHaveCount(2);
    await expect(page.locator("[name=email]")).toBeFocused();
    await expect(page.locator("[name=email]")).toHaveAccessibleDescription("Enter a valid email address.");
  });
  for(const outcome of ["success","400","429","offline","timeout"] as const) {
    test("mock delivery "+outcome,async({page})=>{
      let calls=0;
      await page.route(api,async route=>{
        calls++;
        expect(route.request().postDataJSON().template_params).toEqual({
          from_name:"Test User",from_email:"test@example.com",message:"Testing only.",to_name:"Guna Swaroop"
        });
        if(outcome==="offline") return route.abort();
        if(outcome==="timeout") return;
        await route.fulfill({status:outcome==="success"?200:Number(outcome),body:"Mock"});
      });
      await page.goto("./");
      await fill(page);
      await page.locator("form").evaluate(form=>{
        (form as HTMLFormElement).requestSubmit();
        (form as HTMLFormElement).requestSubmit();
      });
      const expected={success:"Message sent",400:"could not be sent",429:"Too many",offline:"could not be sent",timeout:"could not be confirmed"};
      await expect(page.getByRole("status")).toContainText(expected[outcome],{timeout:19000});
      await expect(page.locator("textarea")).toHaveValue(outcome==="success"?"":"  Testing only.  ");
      expect(calls).toBe(1);
    });
  }

  test("local throttle and honeypot",async({page})=>{
    let calls=0;
    await page.route(api,async route=>{
      calls++;
      await route.fulfill({status:400,body:"Mock"});
    });
    await page.goto("./");
    await fill(page);
    const trap=page.locator("[name=website]");
    await trap.evaluate(el=>{(el as HTMLInputElement).value="bot"});
    const button=page.locator("form button");
    await button.click();
    expect(calls).toBe(0);
    await trap.evaluate(el=>{(el as HTMLInputElement).value=""});
    await button.click();
    await expect(page.getByRole("status")).toContainText("could not be sent");
    await button.click();
    await expect(page.getByRole("status")).toContainText("Too many");
    expect(calls).toBe(1);
  });
});

test("sticky header, active section, stock change and copy email",async({page})=>{
  // Keep the host clipboard untouched.
  await page.addInitScript(() => {
    let value = "";
    Object.defineProperty(navigator,"clipboard",{value:{
      writeText: async (text:string) => {value=text;},
      readText: async () => value,
    }});
  });
  await page.goto("./");
  await page.waitForLoadState("networkidle");
  const row=page.locator("tbody tr").nth(1);
  await expect(row).toContainText("8In stock");
  await page.locator("table").scrollIntoViewIfNeeded();
  await page.locator("table").evaluate(el=>el.scrollIntoView({block:"center"}));
  await expect(row).toContainText("6Low stock");
  await expect(page.locator("header")).toBeInViewport();
  await expect(page.locator(".bar>nav a[href='#work']")).toHaveAttribute("aria-current","location");
  const current = page.locator(".bar>nav a[aria-current=location]");
  for (const id of ["about","experience","work","contact"]) {
    await page.locator(".bar>nav a[href='#"+id+"']").click();
    await expect(current).toHaveAttribute("href","#"+id);
  }
  await expect.poll(()=>page.locator(".scroll-progress").evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).a)).toBeGreaterThan(.99);
  await page.locator("#contact button").click();
  await expect(current).toHaveAttribute("href","#contact");
  await expect(page.getByRole("status")).toHaveText("Email address copied");
  expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe("gnsr1607@gmail.com");
});
