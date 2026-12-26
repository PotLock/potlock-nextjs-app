const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
const { NextRequest } = require("next/server");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

// Execute the actual TS modules without loading the retired wallet dependency tree.
function load(file, overrides = {}) {
  const source = fs.readFileSync(path.join(__dirname, "..", file), "utf8");
  const result = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  });
  const module = { exports: {} };
  const localRequire = (name) => name in overrides ? overrides[name] : require(name);
  new Function("require", "module", "exports", result.outputText)(localRequire, module, module.exports);
  return module.exports;
}

const { middleware } = load("src/middleware.ts");
for (const host of ["app.potlock.org", "staging.potlock.org", "testnet.potlock.org"]) {
  for (const route of ["/", "/campaign/1", "/register", "/cart", "/deploy", "/pot/test.near/settings", "/profile/test.near"]) {
    test(`${host}${route} redirects to source and drops wallet/referral parameters`, () => {
      const response = middleware(new NextRequest(`https://${host}${route}?transactionHashes=secret&referrerId=old.near`));
      assert.equal(response.status, 307);
      assert.equal(response.headers.get("location"), `https://${host}/open-source`);
    });
  }
}

for (const method of ["POST", "PUT", "PATCH", "DELETE", "OPTIONS"]) {
  test(`${method} requests cannot reach retired handlers`, () => {
    const response = middleware(new NextRequest("https://app.potlock.org/open-source", { method }));
    assert.equal(response.status, 410);
  });
}

test("hosted API GET requests return 410, including the upload key endpoint", () => {
  for (const route of ["/api", "/api/pinata/get-auth-key"]) {
    assert.equal(middleware(new NextRequest(`https://app.potlock.org${route}`)).status, 410);
  }
  const handler = load("src/app/api/pinata/get-auth-key/route.ts");
  assert.equal(handler.GET().status, 410);
});

test("source page does not redirect to itself", () => {
  assert.equal(middleware(new NextRequest("https://app.potlock.org/open-source")).headers.get("x-middleware-next"), "1");
});

test("app boundary never mounts an old route or any wallet provider", () => {
  const { OpenSourcePage } = load("src/features/open-source/page.tsx", {
    "next/head": () => null,
    "../pot-maintenance/maintenance.module.css": {},
  });
  const { default: App } = load("src/pages/_app.tsx", {
    "@unocss/reset/normalize.css": {},
    "@/common/ui/layout/styles/fonts.css": {},
    "@/common/ui/layout/styles/theme.css": {},
    "@/features/open-source/page": { OpenSourcePage },
  });
  const html = renderToStaticMarkup(React.createElement(App, {
    Component: () => { throw new Error("Retired route must never mount"); },
    pageProps: {},
  }));
  assert.match(html, /Build your own funding stack/);
  assert.match(html, /github.com\/PotLock\/potlock-nextjs-app/);
  assert.match(html, /no longer supports fundraising/);
  assert.doesNotMatch(html, /<button|<form|<iframe/);
});
