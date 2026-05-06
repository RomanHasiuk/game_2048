// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (modules, entry, mainEntry, parcelRequireName, globalName) {
  /* eslint-disable no-undef */
  var globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
      ? self
      : typeof window !== 'undefined'
      ? window
      : typeof global !== 'undefined'
      ? global
      : {};
  /* eslint-enable no-undef */

  // Save the require from previous bundle to this closure if any
  var previousRequire =
    typeof globalObject[parcelRequireName] === 'function' &&
    globalObject[parcelRequireName];

  var cache = previousRequire.cache || {};
  // Do not use `require` to prevent Webpack from trying to bundle this call
  var nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module);

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire =
          typeof globalObject[parcelRequireName] === 'function' &&
          globalObject[parcelRequireName];
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error("Cannot find module '" + name + "'");
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = (cache[name] = new newRequire.Module(name));

      modules[name][0].call(
        module.exports,
        localRequire,
        module,
        module.exports,
        this
      );
    }

    return cache[name].exports;

    function localRequire(x) {
      var res = localRequire.resolve(x);
      return res === false ? {} : newRequire(res);
    }

    function resolve(x) {
      var id = modules[name][1][x];
      return id != null ? id : x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports;
      },
      {},
    ];
  };

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName];
    },
  });

  globalObject[parcelRequireName] = newRequire;

  for (var i = 0; i < entry.length; i++) {
    newRequire(entry[i]);
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(mainEntry);

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports;

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports;
      });

      // <script>
    } else if (globalName) {
      this[globalName] = mainExports;
    }
  }
})({"8bDoD":[function(require,module,exports) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = null;
var HMR_SECURE = false;
var HMR_ENV_HASH = "d6ea1d42532a7575";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "5a1bda1ab8fca702";
"use strict";
/* global HMR_HOST, HMR_PORT, HMR_ENV_HASH, HMR_SECURE, HMR_USE_SSE, chrome, browser, __parcel__import__, __parcel__importScripts__, ServiceWorkerGlobalScope */ /*::
import type {
  HMRAsset,
  HMRMessage,
} from '@parcel/reporter-dev-server/src/HMRServer.js';
interface ParcelRequire {
  (string): mixed;
  cache: {|[string]: ParcelModule|};
  hotData: {|[string]: mixed|};
  Module: any;
  parent: ?ParcelRequire;
  isParcelRequire: true;
  modules: {|[string]: [Function, {|[string]: string|}]|};
  HMR_BUNDLE_ID: string;
  root: ParcelRequire;
}
interface ParcelModule {
  hot: {|
    data: mixed,
    accept(cb: (Function) => void): void,
    dispose(cb: (mixed) => void): void,
    // accept(deps: Array<string> | string, cb: (Function) => void): void,
    // decline(): void,
    _acceptCallbacks: Array<(Function) => void>,
    _disposeCallbacks: Array<(mixed) => void>,
  |};
}
interface ExtensionContext {
  runtime: {|
    reload(): void,
    getURL(url: string): string;
    getManifest(): {manifest_version: number, ...};
  |};
}
declare var module: {bundle: ParcelRequire, ...};
declare var HMR_HOST: string;
declare var HMR_PORT: string;
declare var HMR_ENV_HASH: string;
declare var HMR_SECURE: boolean;
declare var HMR_USE_SSE: boolean;
declare var chrome: ExtensionContext;
declare var browser: ExtensionContext;
declare var __parcel__import__: (string) => Promise<void>;
declare var __parcel__importScripts__: (string) => Promise<void>;
declare var globalThis: typeof self;
declare var ServiceWorkerGlobalScope: Object;
*/ var OVERLAY_ID = "__parcel__error__overlay__";
var OldModule = module.bundle.Module;
function Module(moduleName) {
    OldModule.call(this, moduleName);
    this.hot = {
        data: module.bundle.hotData[moduleName],
        _acceptCallbacks: [],
        _disposeCallbacks: [],
        accept: function(fn) {
            this._acceptCallbacks.push(fn || function() {});
        },
        dispose: function(fn) {
            this._disposeCallbacks.push(fn);
        }
    };
    module.bundle.hotData[moduleName] = undefined;
}
module.bundle.Module = Module;
module.bundle.hotData = {};
var checkedAssets /*: {|[string]: boolean|} */ , assetsToDispose /*: Array<[ParcelRequire, string]> */ , assetsToAccept /*: Array<[ParcelRequire, string]> */ ;
function getHostname() {
    return HMR_HOST || (location.protocol.indexOf("http") === 0 ? location.hostname : "localhost");
}
function getPort() {
    return HMR_PORT || location.port;
}
// eslint-disable-next-line no-redeclare
var parent = module.bundle.parent;
if ((!parent || !parent.isParcelRequire) && typeof WebSocket !== "undefined") {
    var hostname = getHostname();
    var port = getPort();
    var protocol = HMR_SECURE || location.protocol == "https:" && ![
        "localhost",
        "127.0.0.1",
        "0.0.0.0"
    ].includes(hostname) ? "wss" : "ws";
    var ws;
    if (HMR_USE_SSE) ws = new EventSource("/__parcel_hmr");
    else try {
        ws = new WebSocket(protocol + "://" + hostname + (port ? ":" + port : "") + "/");
    } catch (err) {
        if (err.message) console.error(err.message);
        ws = {};
    }
    // Web extension context
    var extCtx = typeof browser === "undefined" ? typeof chrome === "undefined" ? null : chrome : browser;
    // Safari doesn't support sourceURL in error stacks.
    // eval may also be disabled via CSP, so do a quick check.
    var supportsSourceURL = false;
    try {
        (0, eval)('throw new Error("test"); //# sourceURL=test.js');
    } catch (err) {
        supportsSourceURL = err.stack.includes("test.js");
    }
    // $FlowFixMe
    ws.onmessage = async function(event /*: {data: string, ...} */ ) {
        checkedAssets = {} /*: {|[string]: boolean|} */ ;
        assetsToAccept = [];
        assetsToDispose = [];
        var data /*: HMRMessage */  = JSON.parse(event.data);
        if (data.type === "update") {
            // Remove error overlay if there is one
            if (typeof document !== "undefined") removeErrorOverlay();
            let assets = data.assets.filter((asset)=>asset.envHash === HMR_ENV_HASH);
            // Handle HMR Update
            let handled = assets.every((asset)=>{
                return asset.type === "css" || asset.type === "js" && hmrAcceptCheck(module.bundle.root, asset.id, asset.depsByBundle);
            });
            if (handled) {
                console.clear();
                // Dispatch custom event so other runtimes (e.g React Refresh) are aware.
                if (typeof window !== "undefined" && typeof CustomEvent !== "undefined") window.dispatchEvent(new CustomEvent("parcelhmraccept"));
                await hmrApplyUpdates(assets);
                // Dispose all old assets.
                let processedAssets = {} /*: {|[string]: boolean|} */ ;
                for(let i = 0; i < assetsToDispose.length; i++){
                    let id = assetsToDispose[i][1];
                    if (!processedAssets[id]) {
                        hmrDispose(assetsToDispose[i][0], id);
                        processedAssets[id] = true;
                    }
                }
                // Run accept callbacks. This will also re-execute other disposed assets in topological order.
                processedAssets = {};
                for(let i = 0; i < assetsToAccept.length; i++){
                    let id = assetsToAccept[i][1];
                    if (!processedAssets[id]) {
                        hmrAccept(assetsToAccept[i][0], id);
                        processedAssets[id] = true;
                    }
                }
            } else fullReload();
        }
        if (data.type === "error") {
            // Log parcel errors to console
            for (let ansiDiagnostic of data.diagnostics.ansi){
                let stack = ansiDiagnostic.codeframe ? ansiDiagnostic.codeframe : ansiDiagnostic.stack;
                console.error("\uD83D\uDEA8 [parcel]: " + ansiDiagnostic.message + "\n" + stack + "\n\n" + ansiDiagnostic.hints.join("\n"));
            }
            if (typeof document !== "undefined") {
                // Render the fancy html overlay
                removeErrorOverlay();
                var overlay = createErrorOverlay(data.diagnostics.html);
                // $FlowFixMe
                document.body.appendChild(overlay);
            }
        }
    };
    if (ws instanceof WebSocket) {
        ws.onerror = function(e) {
            if (e.message) console.error(e.message);
        };
        ws.onclose = function() {
            console.warn("[parcel] \uD83D\uDEA8 Connection to the HMR server was lost");
        };
    }
}
function removeErrorOverlay() {
    var overlay = document.getElementById(OVERLAY_ID);
    if (overlay) {
        overlay.remove();
        console.log("[parcel] \u2728 Error resolved");
    }
}
function createErrorOverlay(diagnostics) {
    var overlay = document.createElement("div");
    overlay.id = OVERLAY_ID;
    let errorHTML = '<div style="background: black; opacity: 0.85; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; font-family: Menlo, Consolas, monospace; z-index: 9999;">';
    for (let diagnostic of diagnostics){
        let stack = diagnostic.frames.length ? diagnostic.frames.reduce((p, frame)=>{
            return `${p}
<a href="/__parcel_launch_editor?file=${encodeURIComponent(frame.location)}" style="text-decoration: underline; color: #888" onclick="fetch(this.href); return false">${frame.location}</a>
${frame.code}`;
        }, "") : diagnostic.stack;
        errorHTML += `
      <div>
        <div style="font-size: 18px; font-weight: bold; margin-top: 20px;">
          \u{1F6A8} ${diagnostic.message}
        </div>
        <pre>${stack}</pre>
        <div>
          ${diagnostic.hints.map((hint)=>"<div>\uD83D\uDCA1 " + hint + "</div>").join("")}
        </div>
        ${diagnostic.documentation ? `<div>\u{1F4DD} <a style="color: violet" href="${diagnostic.documentation}" target="_blank">Learn more</a></div>` : ""}
      </div>
    `;
    }
    errorHTML += "</div>";
    overlay.innerHTML = errorHTML;
    return overlay;
}
function fullReload() {
    if ("reload" in location) location.reload();
    else if (extCtx && extCtx.runtime && extCtx.runtime.reload) extCtx.runtime.reload();
}
function getParents(bundle, id) /*: Array<[ParcelRequire, string]> */ {
    var modules = bundle.modules;
    if (!modules) return [];
    var parents = [];
    var k, d, dep;
    for(k in modules)for(d in modules[k][1]){
        dep = modules[k][1][d];
        if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) parents.push([
            bundle,
            k
        ]);
    }
    if (bundle.parent) parents = parents.concat(getParents(bundle.parent, id));
    return parents;
}
function updateLink(link) {
    var href = link.getAttribute("href");
    if (!href) return;
    var newLink = link.cloneNode();
    newLink.onload = function() {
        if (link.parentNode !== null) // $FlowFixMe
        link.parentNode.removeChild(link);
    };
    newLink.setAttribute("href", // $FlowFixMe
    href.split("?")[0] + "?" + Date.now());
    // $FlowFixMe
    link.parentNode.insertBefore(newLink, link.nextSibling);
}
var cssTimeout = null;
function reloadCSS() {
    if (cssTimeout) return;
    cssTimeout = setTimeout(function() {
        var links = document.querySelectorAll('link[rel="stylesheet"]');
        for(var i = 0; i < links.length; i++){
            // $FlowFixMe[incompatible-type]
            var href /*: string */  = links[i].getAttribute("href");
            var hostname = getHostname();
            var servedFromHMRServer = hostname === "localhost" ? new RegExp("^(https?:\\/\\/(0.0.0.0|127.0.0.1)|localhost):" + getPort()).test(href) : href.indexOf(hostname + ":" + getPort());
            var absolute = /^https?:\/\//i.test(href) && href.indexOf(location.origin) !== 0 && !servedFromHMRServer;
            if (!absolute) updateLink(links[i]);
        }
        cssTimeout = null;
    }, 50);
}
function hmrDownload(asset) {
    if (asset.type === "js") {
        if (typeof document !== "undefined") {
            let script = document.createElement("script");
            script.src = asset.url + "?t=" + Date.now();
            if (asset.outputFormat === "esmodule") script.type = "module";
            return new Promise((resolve, reject)=>{
                var _document$head;
                script.onload = ()=>resolve(script);
                script.onerror = reject;
                (_document$head = document.head) === null || _document$head === void 0 || _document$head.appendChild(script);
            });
        } else if (typeof importScripts === "function") {
            // Worker scripts
            if (asset.outputFormat === "esmodule") return import(asset.url + "?t=" + Date.now());
            else return new Promise((resolve, reject)=>{
                try {
                    importScripts(asset.url + "?t=" + Date.now());
                    resolve();
                } catch (err) {
                    reject(err);
                }
            });
        }
    }
}
async function hmrApplyUpdates(assets) {
    global.parcelHotUpdate = Object.create(null);
    let scriptsToRemove;
    try {
        // If sourceURL comments aren't supported in eval, we need to load
        // the update from the dev server over HTTP so that stack traces
        // are correct in errors/logs. This is much slower than eval, so
        // we only do it if needed (currently just Safari).
        // https://bugs.webkit.org/show_bug.cgi?id=137297
        // This path is also taken if a CSP disallows eval.
        if (!supportsSourceURL) {
            let promises = assets.map((asset)=>{
                var _hmrDownload;
                return (_hmrDownload = hmrDownload(asset)) === null || _hmrDownload === void 0 ? void 0 : _hmrDownload.catch((err)=>{
                    // Web extension fix
                    if (extCtx && extCtx.runtime && extCtx.runtime.getManifest().manifest_version == 3 && typeof ServiceWorkerGlobalScope != "undefined" && global instanceof ServiceWorkerGlobalScope) {
                        extCtx.runtime.reload();
                        return;
                    }
                    throw err;
                });
            });
            scriptsToRemove = await Promise.all(promises);
        }
        assets.forEach(function(asset) {
            hmrApply(module.bundle.root, asset);
        });
    } finally{
        delete global.parcelHotUpdate;
        if (scriptsToRemove) scriptsToRemove.forEach((script)=>{
            if (script) {
                var _document$head2;
                (_document$head2 = document.head) === null || _document$head2 === void 0 || _document$head2.removeChild(script);
            }
        });
    }
}
function hmrApply(bundle /*: ParcelRequire */ , asset /*:  HMRAsset */ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (asset.type === "css") reloadCSS();
    else if (asset.type === "js") {
        let deps = asset.depsByBundle[bundle.HMR_BUNDLE_ID];
        if (deps) {
            if (modules[asset.id]) {
                // Remove dependencies that are removed and will become orphaned.
                // This is necessary so that if the asset is added back again, the cache is gone, and we prevent a full page reload.
                let oldDeps = modules[asset.id][1];
                for(let dep in oldDeps)if (!deps[dep] || deps[dep] !== oldDeps[dep]) {
                    let id = oldDeps[dep];
                    let parents = getParents(module.bundle.root, id);
                    if (parents.length === 1) hmrDelete(module.bundle.root, id);
                }
            }
            if (supportsSourceURL) // Global eval. We would use `new Function` here but browser
            // support for source maps is better with eval.
            (0, eval)(asset.output);
            // $FlowFixMe
            let fn = global.parcelHotUpdate[asset.id];
            modules[asset.id] = [
                fn,
                deps
            ];
        } else if (bundle.parent) hmrApply(bundle.parent, asset);
    }
}
function hmrDelete(bundle, id) {
    let modules = bundle.modules;
    if (!modules) return;
    if (modules[id]) {
        // Collect dependencies that will become orphaned when this module is deleted.
        let deps = modules[id][1];
        let orphans = [];
        for(let dep in deps){
            let parents = getParents(module.bundle.root, deps[dep]);
            if (parents.length === 1) orphans.push(deps[dep]);
        }
        // Delete the module. This must be done before deleting dependencies in case of circular dependencies.
        delete modules[id];
        delete bundle.cache[id];
        // Now delete the orphans.
        orphans.forEach((id)=>{
            hmrDelete(module.bundle.root, id);
        });
    } else if (bundle.parent) hmrDelete(bundle.parent, id);
}
function hmrAcceptCheck(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    if (hmrAcceptCheckOne(bundle, id, depsByBundle)) return true;
    // Traverse parents breadth first. All possible ancestries must accept the HMR update, or we'll reload.
    let parents = getParents(module.bundle.root, id);
    let accepted = false;
    while(parents.length > 0){
        let v = parents.shift();
        let a = hmrAcceptCheckOne(v[0], v[1], null);
        if (a) // If this parent accepts, stop traversing upward, but still consider siblings.
        accepted = true;
        else {
            // Otherwise, queue the parents in the next level upward.
            let p = getParents(module.bundle.root, v[1]);
            if (p.length === 0) {
                // If there are no parents, then we've reached an entry without accepting. Reload.
                accepted = false;
                break;
            }
            parents.push(...p);
        }
    }
    return accepted;
}
function hmrAcceptCheckOne(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (depsByBundle && !depsByBundle[bundle.HMR_BUNDLE_ID]) {
        // If we reached the root bundle without finding where the asset should go,
        // there's nothing to do. Mark as "accepted" so we don't reload the page.
        if (!bundle.parent) return true;
        return hmrAcceptCheck(bundle.parent, id, depsByBundle);
    }
    if (checkedAssets[id]) return true;
    checkedAssets[id] = true;
    var cached = bundle.cache[id];
    assetsToDispose.push([
        bundle,
        id
    ]);
    if (!cached || cached.hot && cached.hot._acceptCallbacks.length) {
        assetsToAccept.push([
            bundle,
            id
        ]);
        return true;
    }
}
function hmrDispose(bundle /*: ParcelRequire */ , id /*: string */ ) {
    var cached = bundle.cache[id];
    bundle.hotData[id] = {};
    if (cached && cached.hot) cached.hot.data = bundle.hotData[id];
    if (cached && cached.hot && cached.hot._disposeCallbacks.length) cached.hot._disposeCallbacks.forEach(function(cb) {
        cb(bundle.hotData[id]);
    });
    delete bundle.cache[id];
}
function hmrAccept(bundle /*: ParcelRequire */ , id /*: string */ ) {
    // Execute the module.
    bundle(id);
    // Run the accept callbacks in the new version of the module.
    var cached = bundle.cache[id];
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) cached.hot._acceptCallbacks.forEach(function(cb) {
        var assetsToAlsoAccept = cb(function() {
            return getParents(module.bundle.root, id);
        });
        if (assetsToAlsoAccept && assetsToAccept.length) {
            assetsToAlsoAccept.forEach(function(a) {
                hmrDispose(a[0], a[1]);
            });
            // $FlowFixMe[method-unbinding]
            assetsToAccept.push.apply(assetsToAccept, assetsToAlsoAccept);
        }
    });
}

},{}],"3cYfC":[function(require,module,exports) {
/**
 * 2048 Game - OOP Architecture (Smooth Animation Edition)
 */ class GameLogic {
    constructor(){
        this.size = 4;
        this.grid = [];
        this.tileIdCounter = 0;
        this.score = 0;
        this.bestScore = parseInt(localStorage.getItem("bestScore")) || 0;
        this.maxTile = 0;
        this.undoStack = [];
        this.undoLimit = 5;
        this.movesCount = 0;
        this.isGameOver = false;
        this.isWon = false;
        this.gameStarted = false;
    }
    init() {
        const saved = localStorage.getItem("gameState");
        if (saved) {
            const state = JSON.parse(saved);
            this.grid = state.grid;
            this.score = state.score;
            this.maxTile = state.maxTile;
            this.undoLimit = state.undoLimit;
            this.movesCount = state.movesCount || 0;
            this.tileIdCounter = state.tileIdCounter || 100;
            this.gameStarted = true;
            return true;
        }
        this.grid = Array(this.size).fill().map(()=>Array(this.size).fill(0));
        this.gameStarted = false;
        return false;
    }
    reset() {
        this.grid = Array(this.size).fill().map(()=>Array(this.size).fill(0));
        this.score = 0;
        this.maxTile = 0;
        this.undoLimit = 5;
        this.movesCount = 0;
        this.undoStack = [];
        this.isGameOver = false;
        this.isWon = false;
        this.gameStarted = true;
        this.addRandomTile();
        this.addRandomTile();
        this.save();
    }
    save() {
        localStorage.setItem("gameState", JSON.stringify({
            grid: this.grid,
            score: this.score,
            maxTile: this.maxTile,
            undoLimit: this.undoLimit,
            movesCount: this.movesCount,
            tileIdCounter: this.tileIdCounter
        }));
        localStorage.setItem("bestScore", this.bestScore);
    }
    pushUndo() {
        const snapshot = JSON.stringify({
            grid: this.grid,
            score: this.score,
            maxTile: this.maxTile,
            movesCount: this.movesCount,
            tileIdCounter: this.tileIdCounter
        });
        this.undoStack.push(snapshot);
        if (this.undoStack.length > 5) this.undoStack.shift();
    }
    undo() {
        if (this.undoStack.length > 0 && this.undoLimit > 0) {
            const state = JSON.parse(this.undoStack.pop());
            this.grid = state.grid;
            this.score = state.score;
            this.maxTile = state.maxTile;
            this.movesCount = state.movesCount;
            this.tileIdCounter = state.tileIdCounter;
            this.undoLimit--;
            this.isGameOver = false;
            this.save();
            return true;
        }
        return false;
    }
    addRandomTile() {
        const emptyCells = [];
        for(let r = 0; r < this.size; r++){
            for(let c = 0; c < this.size; c++)if (this.grid[r][c] === 0) emptyCells.push({
                r,
                c
            });
        }
        if (emptyCells.length > 0) {
            const { r, c } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            this.tileIdCounter++;
            this.grid[r][c] = {
                id: this.tileIdCounter,
                value: Math.random() < 0.9 ? 2 : 4,
                isNew: true
            };
            this.updateMaxTile();
            return this.grid[r][c];
        }
        return null;
    }
    updateMaxTile() {
        let currentMax = 0;
        for(let r = 0; r < this.size; r++){
            for(let c = 0; c < this.size; c++)if (this.grid[r][c] !== 0 && this.grid[r][c].value > currentMax) currentMax = this.grid[r][c].value;
        }
        if (currentMax > this.maxTile) {
            this.maxTile = currentMax;
            return true;
        }
        return false;
    }
    move(direction) {
        if (this.isGameOver) return false;
        for(let r = 0; r < this.size; r++){
            for(let c = 0; c < this.size; c++)if (this.grid[r][c] !== 0) {
                this.grid[r][c].isNew = false;
                this.grid[r][c].isMerged = false;
                this.grid[r][c].absorbed = null;
            }
        }
        this.pushUndo();
        let moved = false;
        const rotate = (grid)=>grid[0].map((_, i)=>grid.map((row)=>row[i]).reverse());
        let rotations = 0;
        if (direction === "up") rotations = 3;
        if (direction === "right") rotations = 2;
        if (direction === "down") rotations = 1;
        for(let i = 0; i < rotations; i++)this.grid = rotate(this.grid);
        for(let r = 0; r < this.size; r++){
            let row = this.grid[r].filter((v)=>v !== 0);
            for(let c = 0; c < row.length - 1; c++)if (row[c].value === row[c + 1].value) {
                row[c] = {
                    id: row[c].id,
                    value: row[c].value * 2,
                    isMerged: true,
                    absorbed: row[c + 1].id
                };
                this.score += row[c].value;
                row.splice(c + 1, 1);
                moved = true;
            }
            const newRow = row.concat(Array(this.size - row.length).fill(0));
            for(let c = 0; c < this.size; c++)if (this.grid[r][c] !== newRow[c]) moved = true;
            this.grid[r] = newRow;
        }
        for(let i = 0; i < (4 - rotations) % 4; i++)this.grid = rotate(this.grid);
        if (moved) {
            this.movesCount++;
            if (this.score > this.bestScore) this.bestScore = this.score;
            this.addRandomTile();
            this.checkStatus();
            this.save();
        } else this.undoStack.pop();
        return moved;
    }
    checkStatus() {
        let has2048 = false;
        for(let r = 0; r < this.size; r++){
            for(let c = 0; c < this.size; c++)if (this.grid[r][c] !== 0 && this.grid[r][c].value === 2048) has2048 = true;
        }
        if (has2048 && !this.isWon) this.isWon = true;
        let canMove = false;
        for(let r = 0; r < this.size; r++)for(let c = 0; c < this.size; c++){
            if (this.grid[r][c] === 0) canMove = true;
            if (c < 3 && this.grid[r][c] !== 0 && this.grid[r][c + 1] !== 0 && this.grid[r][c].value === this.grid[r][c + 1].value) canMove = true;
            if (r < 3 && this.grid[r][c] !== 0 && this.grid[r + 1][c] !== 0 && this.grid[r][c].value === this.grid[r + 1][c].value) canMove = true;
        }
        if (!canMove) this.isGameOver = true;
    }
}
class UIManager {
    constructor(game){
        this.game = game;
        this.boardEl = document.getElementById("game-board");
        this.scoreEl = document.querySelector(".game__score-current");
        this.bestScoreEl = document.querySelector(".game__score-best");
        this.movesEl = document.getElementById("moves-count");
        this.undoBtn = document.getElementById("undo-btn");
        this.startBtn = document.getElementById("start-btn");
        this.msgContainer = document.querySelector(".game__message-container");
        this.msgStart = document.querySelector(".game__message--start");
        this.msgWin = document.querySelector(".game__message--win");
        this.msgLose = document.querySelector(".game__message--lose");
        this.watermark = document.getElementById("game__watermark");
        this.themeBtn = document.getElementById("theme-btn");
    }
    render() {
        const currentIds = new Set();
        for(let r = 0; r < 4; r++)for(let c = 0; c < 4; c++){
            const tileObj = this.game.grid[r][c];
            if (tileObj !== 0) currentIds.add(tileObj.id);
        }
        const existingTiles = this.boardEl.querySelectorAll(".tile");
        existingTiles.forEach((el)=>{
            const id = parseInt(el.dataset.id);
            if (!currentIds.has(id)) {
                el.style.zIndex = "1";
                setTimeout(()=>el.remove(), 150);
            }
        });
        for(let r = 0; r < 4; r++)for(let c = 0; c < 4; c++){
            const tileObj = this.game.grid[r][c];
            if (tileObj !== 0) {
                let tileEl = document.getElementById(`tile-${tileObj.id}`);
                if (tileObj.absorbed) {
                    let absorbedEl = document.getElementById(`tile-${tileObj.absorbed}`);
                    if (absorbedEl) this.setTilePosition(absorbedEl, r, c);
                }
                if (!tileEl) {
                    tileEl = document.createElement("div");
                    tileEl.id = `tile-${tileObj.id}`;
                    tileEl.dataset.id = tileObj.id;
                    this.boardEl.appendChild(tileEl);
                }
                tileEl.className = `tile tile--${tileObj.value}`;
                if (tileObj.isNew) tileEl.classList.add("tile--new");
                if (tileObj.isMerged) tileEl.classList.add("tile--merged");
                tileEl.textContent = tileObj.value;
                this.setTilePosition(tileEl, r, c);
            }
        }
        this.scoreEl.textContent = this.game.score;
        this.bestScoreEl.textContent = this.game.bestScore;
        this.movesEl.textContent = this.game.movesCount;
        this.undoBtn.textContent = `Undo (${this.game.undoLimit})`;
        this.undoBtn.disabled = this.game.undoLimit <= 0 || this.game.undoStack.length === 0;
        this.updateVisualEffects();
        this.updateMessages();
    }
    setTilePosition(el, r, c) {
        el.style.left = `calc(10px + ${c} * (25% - 2.5px))`;
        el.style.top = `calc(10px + ${r} * (25% - 2.5px))`;
    }
    updateVisualEffects() {
        const max = this.game.maxTile;
        this.watermark.textContent = max >= 2 ? max : "";
        this.boardEl.className = "field";
        if (max >= 2) {
            let glow = max > 2048 ? 2048 : max;
            this.boardEl.classList.add(`field--glow-${glow}`);
        }
    }
    updateMessages() {
        this.msgContainer.classList.add("hidden");
        this.msgStart.classList.add("hidden");
        this.msgWin.classList.add("hidden");
        this.msgLose.classList.add("hidden");
        if (!this.game.gameStarted) {
            this.msgContainer.classList.remove("hidden");
            this.msgStart.classList.remove("hidden");
            this.startBtn.textContent = "Start";
        } else if (this.game.isGameOver) {
            this.msgContainer.classList.remove("hidden");
            this.msgLose.classList.remove("hidden");
            this.startBtn.textContent = "Restart";
        } else if (this.game.isWon && !localStorage.getItem("wonAcknowledged")) {
            this.msgContainer.classList.remove("hidden");
            this.msgWin.classList.remove("hidden");
            this.startBtn.textContent = "Keep Going";
        } else this.startBtn.textContent = "Restart";
    }
}
class InputHandler {
    constructor(onMove){
        this.onMove = onMove;
        this.touchStartX = 0;
        this.touchStartY = 0;
        window.addEventListener("keydown", (e)=>{
            if ([
                "ArrowUp",
                "ArrowDown",
                "ArrowLeft",
                "ArrowRight"
            ].includes(e.key)) e.preventDefault();
            if (e.key === "ArrowUp" || e.code === "KeyW") onMove("up");
            if (e.key === "ArrowDown" || e.code === "KeyS") onMove("down");
            if (e.key === "ArrowLeft" || e.code === "KeyA") onMove("left");
            if (e.key === "ArrowRight" || e.code === "KeyD") onMove("right");
        });
        const board = document.getElementById("game-board");
        board.addEventListener("touchstart", (e)=>{
            this.touchStartX = e.touches[0].clientX;
            this.touchStartY = e.touches[0].clientY;
        }, {
            passive: true
        });
        board.addEventListener("touchend", (e)=>{
            const dx = e.changedTouches[0].clientX - this.touchStartX;
            const dy = e.changedTouches[0].clientY - this.touchStartY;
            const absX = Math.abs(dx);
            const absY = Math.abs(dy);
            if (Math.max(absX, absY) > 30) {
                if (absX > absY) onMove(dx > 0 ? "right" : "left");
                else onMove(dy > 0 ? "down" : "up");
            }
        }, {
            passive: true
        });
        board.addEventListener("touchmove", (e)=>{
            e.preventDefault();
        }, {
            passive: false
        });
    }
}
document.addEventListener("DOMContentLoaded", ()=>{
    const game = new GameLogic();
    const ui = new UIManager(game);
    let isAnimating = false;
    const handleMove = (dir)=>{
        if (isAnimating || game.isGameOver) return;
        if (game.move(dir)) {
            isAnimating = true;
            ui.render();
            setTimeout(()=>isAnimating = false, 150);
        }
    };
    new InputHandler(handleMove);
    document.getElementById("start-btn").onclick = ()=>{
        if (game.isWon && !game.isGameOver && !localStorage.getItem("wonAcknowledged")) localStorage.setItem("wonAcknowledged", "true");
        else {
            // Якщо гра вже йде, запитуємо підтвердження
            if (game.gameStarted && !game.isGameOver && !game.isWon) {
                if (!confirm("Start a new game? All progress will be lost.")) return;
            }
            localStorage.removeItem("wonAcknowledged");
            game.reset();
        }
        ui.render();
    };
    document.getElementById("undo-btn").onclick = ()=>{
        if (game.undo()) ui.render();
    };
    document.getElementById("theme-btn").onclick = ()=>{
        document.body.classList.toggle("dark-mode");
        localStorage.setItem("theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
        ui.render();
    };
    if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark-mode");
    game.init();
    ui.render();
});
const yearElement = document.getElementById("current-year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

},{}]},["8bDoD","3cYfC"], "3cYfC", "parcelRequire0423")

//# sourceMappingURL=index.b8fca702.js.map
