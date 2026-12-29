// Compiles a dart2wasm-generated main module from `source` which can then
// be instantiated via the `instantiate` method.
//
// `source` needs to be a `Response` object (or promise thereof) e.g. created
// via the `fetch()` JS API.
export async function compileStreaming(source) {
  const builtins = {builtins: ['js-string']};
  return new CompiledApp(
      await WebAssembly.compileStreaming(source, builtins), builtins);
}

// Compiles a dart2wasm-generated wasm module from `bytes` which is then
// instantiable via the `instantiate` method.
export async function compile(bytes) {
  const builtins = {builtins: ['js-string']};
  return new CompiledApp(await WebAssembly.compile(bytes, builtins), builtins);
}

class CompiledApp {
  constructor(module, builtins) {
    this.module = module;
    this.builtins = builtins;
  }

  // The second argument is an options object containing:
  // `loadDeferredModules` is a JS function that takes an array of module names
  //   matching wasm files produced by the dart2wasm compiler. It also takes a
  //   callback that should be invoked for each loaded module with 2 arguments:
  //   (1) the module name, (2) the loaded module in a format supported by
  //   `WebAssembly.compile` or `WebAssembly.compileStreaming`. The callback
  //   returns a Promise that resolves when the module is instantiated.
  //   loadDeferredModules should return a Promise that resolves when all the
  //   modules have been loaded and the callback promises have resolved.
  // `loadDeferredId` is a JS function that takes load ID produced by the
  //   compiler when the `use-load-ids` option is passed. Each load ID maps to
  //   one or more wasm files as specified in the emitted JSON file. It also
  //   takes a callback that should be invoked for each loaded module with 2
  //   arguments: (1) the module name, (2) the loaded module in a format
  //   supported by `WebAssembly.compile` or `WebAssembly.compileStreaming`.
  //   The callback returns a Promise that resolves when the module is
  //   instantiated.
  //   loadDeferredId should return a Promise that resolves when all the
  //   modules have been loaded and the callback promises have resolved.
  async instantiate(additionalImports, {loadDeferredModules, loadDeferredId} = {}) {
    let dartInstance;

    // Prints to the console
    function printToConsole(value) {
      if (typeof dartPrint == "function") {
        dartPrint(value);
        return;
      }
      if (typeof console == "object" && typeof console.log != "undefined") {
        console.log(value);
        return;
      }
      if (typeof print == "function") {
        print(value);
        return;
      }

      throw "Unable to print message: " + value;
    }

    // A special symbol attached to functions that wrap Dart functions.
    const jsWrappedDartFunctionSymbol = Symbol("JSWrappedDartFunction");

    function finalizeWrapper(dartFunction, wrapped) {
      wrapped.dartFunction = dartFunction;
      wrapped[jsWrappedDartFunctionSymbol] = true;
      return wrapped;
    }

    // Imports
    const dart2wasm = {
            AB: x0 => new Int16Array(x0),
      AC: (o, start, length) => new Uint8ClampedArray(o.buffer, o.byteOffset + start, length),
      AD: x0 => x0.screen,
      AE: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      AF: x0 => x0.wheelDeltaX,
      AG: (x0,x1) => x0.adoptText(x1),
      AH: (x0,x1) => x0.removeProperty(x1),
      AI: x0 => x0.offsetHeight,
      AJ: () => globalThis.Promise.resolve(),
      AK: (x0,x1,x2,x3) => x0.dart_sqlite3_db_config_int(x1,x2,x3),
      AL: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2) { return wasmFunction(f,arguments.length,x0,x1,x2) }),
      AM: x0 => x0.data,
      AN: x0 => x0.body,
      AO: x0 => x0.appId,
      AP: x0 => x0.disconnect(),
      B: s => printToConsole(s),
      BB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmI16ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      BC: (o, start, length) => new Uint8Array(o.buffer, o.byteOffset + start, length),
      BD: o => {
        if (o === null || o === undefined) return 0;
        if (typeof(o) === 'string') return 1;
        return 2;
      },
      BE: x0 => new ResizeObserver(x0),
      BF: x0 => x0.key,
      BG: x0 => x0.first(),
      BH: (x0,x1) => x0.add(x1),
      BI: x0 => x0.offsetWidth,
      BJ: (x0,x1) => x0.then(x1),
      BK: (x0,x1,x2) => x0.sqlite3_extended_result_codes(x1,x2),
      BL: (x0,x1) => x0.getRandomValues(x1),
      BM: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      BN: x0 => x0.headers,
      BO: x0 => x0.messagingSenderId,
      BP: (x0,x1) => { x0.src = x1 },
      C: Function.prototype.call.bind(Number.prototype.toString),
      CB: x0 => new Uint16Array(x0),
      CC: (o, start, length) => new Int8Array(o.buffer, o.byteOffset + start, length),
      CD: x0 => x0.tabIndex,
      CE: (x0,x1) => x0.getPropertyValue(x1),
      CF: x0 => x0.identifier,
      CG: x0 => x0.next(),
      CH: x0 => x0.data,
      CI: x0 => x0.stopPropagation(),
      CJ: x0 => x0.commit(),
      CK: (x0,x1,x2,x3,x4) => x0.sqlite3_open_v2(x1,x2,x3,x4),
      CL: () => globalThis.crypto,
      CM: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      CN: x0 => x0.signal,
      CO: x0 => x0.authDomain,
      CP: x0 => x0.pause(),
      D: Function.prototype.call.bind(BigInt.prototype.toString),
      DB: x0 => new Int32Array(x0),
      DC: (x0,x1) => x0.querySelector(x1),
      DD: (x0,x1) => x0.contains(x1),
      DE: x0 => globalThis.parseFloat(x0),
      DF: x0 => x0.touches,
      DG: x0 => x0.current(),
      DH: (x0,x1) => { x0.scrollTop = x1 },
      DI: x0 => x0.disabled,
      DJ: x0 => x0.abort(),
      DK: x0 => x0.sqlite3_initialize(),
      DL: l => new DataView(new ArrayBuffer(l)),
      DM: x0 => x0.hardwareConcurrency,
      DN: x0 => new Blob(x0),
      DO: x0 => x0.projectId,
      DP: x0 => x0.currentTime,
      E: (exn) => {
        let stackString = exn.toString();
        let frames = stackString.split('\n');
        let drop = 4;
        if (frames[0].startsWith('Error')) {
            drop += 1;
        }
        return frames.slice(drop).join('\n');
      },
      EB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmI32ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      EC: (x0,x1) => x0.item(x1),
      ED: x0 => x0.activeElement,
      EE: (x0,x1) => x0.getComputedStyle(x1),
      EF: x0 => x0.pressure,
      EG: (x0,x1) => new Intl.v8BreakIterator(x0,x1),
      EH: (x0,x1,x2) => x0.setSelectionRange(x1,x2),
      EI: (x0,x1) => { x0.min = x1 },
      EJ: (wasmFunction,f) => finalizeWrapper(f, function() { return wasmFunction(f,arguments.length) }),
      EK: (x0,x1,x2,x3) => x0.dart_sqlite3_register_vfs(x1,x2,x3),
      EL: () => globalThis.WebAssembly,
      EM: () => globalThis.navigator,
      EN: x0 => x0.stream(),
      EO: x0 => x0.name,
      EP: (x0,x1) => { x0.loop = x1 },
      F: () => new Error().stack,
      FB: x0 => new Uint32Array(x0),
      FC: x0 => x0.length,
      FD: x0 => x0.parentNode,
      FE: x0 => x0.documentElement,
      FF: x0 => x0.tiltY,
      FG: x0 => x0.v8BreakIterator,
      FH: (x0,x1) => { x0.value = x1 },
      FI: (x0,x1) => { x0.max = x1 },
      FJ: (wasmFunction,f) => finalizeWrapper(f, function() { return wasmFunction(f,arguments.length) }),
      FK: (x0,x1) => new URL(x0,x1),
      FL: x0 => x0.href,
      FM: () => new Headers(),
      FN: x0 => new DecompressionStream(x0),
      FO: x0 => x0.message,
      FP: x0 => x0.resume(),
      G: s => JSON.stringify(s),
      GB: x0 => new Float32Array(x0),
      GC: (x0,x1) => x0.querySelectorAll(x1),
      GD: x0 => x0.tagName,
      GE: x0 => x0.computedStyleMap(),
      GF: x0 => x0.tiltX,
      GG: () => globalThis.Intl,
      GH: (x0,x1,x2) => x0.setSelectionRange(x1,x2),
      GI: (x0,x1) => { x0.disabled = x1 },
      GJ: (wasmFunction,f) => finalizeWrapper(f, function() { return wasmFunction(f,arguments.length) }),
      GK: (x0,x1) => globalThis.fetch(x0,x1),
      GL: x0 => x0.pathname,
      GM: (x0,x1,x2) => x0.set(x1,x2),
      GN: (x0,x1) => x0.pipeThrough(x1),
      GO: x0 => x0.code,
      GP: x0 => x0.play(),
      H: Function.prototype.call.bind(Number.prototype.toString),
      HB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmF32ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      HC: (x0,x1) => x0.getAttribute(x1),
      HD: x0 => x0.target,
      HE: (x0,x1) => x0.get(x1),
      HF: x0 => x0.pointerType,
      HG: (x0,x1) => x0.segment(x1),
      HH: (x0,x1) => { x0.value = x1 },
      HI: (x0,x1) => { x0.scrollLeft = x1 },
      HJ: (x0,x1) => { x0.onerror = x1 },
      HK: (x0,x1) => x0.sqlite3session_delete(x1),
      HL: (x0,x1) => x0.openCursor(x1),
      HM: x0 => ({headers: x0}),
      HN: x0 => new Response(x0),
      HO: x0 => x0.token,
      HP: (x0,x1) => { x0.currentTime = x1 },
      I: Function.prototype.call.bind(String.prototype.indexOf),
      IB: x0 => new Float64Array(x0),
      IC: x0 => x0.remove(),
      ID: x0 => x0.clientY,
      IE: (o, p) => p in o,
      IF: x0 => x0.pointerId,
      IG: x0 => x0.index,
      IH: s => {
        if (/[[\]{}()*+?.\\^$|]/.test(s)) {
            s = s.replace(/[[\]{}()*+?.\\^$|]/g, '\\$&');
        }
        return s;
      },
      II: (x0,x1) => { x0.spellcheck = x1 },
      IJ: x0 => new DOMException(x0),
      IK: (x0,x1,x2,x3) => x0.register(x1,x2,x3),
      IL: x0 => x0.arrayBuffer(),
      IM: (x0,x1) => globalThis.fetch(x0,x1),
      IN: x0 => x0.canvasKitMaximumSurfaces,
      IO: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      IP: x0 => x0.state,
      J: (s, p, i) => s.lastIndexOf(p, i),
      JB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmF64ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      JC: (x0,x1) => x0.appendChild(x1),
      JD: x0 => x0.clientX,
      JE: (x0,x1) => { x0.textContent = x1 },
      JF: x0 => x0.getCoalescedEvents(),
      JG: x0 => x0.next(),
      JH: x0 => x0.value,
      JI: (x0,x1) => { x0.disabled = x1 },
      JJ: x0 => x0.error,
      JK: (x0,x1) => x0.unregister(x1),
      JL: () => globalThis.Blob,
      JM: x0 => x0.arrayBuffer(),
      JN: () => new TextDecoder(),
      JO: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      JP: () => new AudioContext(),
      K: (exn) => {
        if (exn instanceof Error) {
          return exn.stack;
        } else {
          return null;
        }
      },
      KB: x0 => new ArrayBuffer(x0),
      KC: (x0,x1) => x0.append(x1),
      KD: (x0,x1,x2) => x0.setAttribute(x1,x2),
      KE: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      KF: (x0,x1) => x0.getModifierState(x1),
      KG: x0 => x0.value,
      KH: x0 => x0.selectionDirection,
      KI: (a, i) => a.splice(i, 1),
      KJ: (x0,x1) => { x0.onabort = x1 },
      KK: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      KL: x0 => x0.value,
      KM: x0 => x0.status,
      KN: (x0,x1) => x0.decode(x1),
      KO: (x0,x1,x2) => globalThis.firebase_app_check.onTokenChanged(x0,x1,x2),
      KP: (x0,x1) => x0.createMediaElementSource(x1),
      L: o => o === undefined,
      LB: (x0,x1,x2) => new Uint8Array(x0,x1,x2),
      LC: (x0,x1,x2,x3) => x0.setProperty(x1,x2,x3),
      LD: x0 => x0.getBoundingClientRect(),
      LE: x0 => x0.matches,
      LF: s => s.trimLeft(),
      LG: x0 => x0.done,
      LH: x0 => x0.selectionStart,
      LI: a => a.pop(),
      LJ: (x0,x1) => { x0.oncomplete = x1 },
      LK: x0 => new FinalizationRegistry(x0),
      LL: x0 => x0.key,
      LM: (x0,x1,x2,x3) => x0.putImageData(x1,x2,x3),
      LN: (x0,x1) => x0.append(x1),
      LO: x0 => new firebase_app_check.ReCaptchaV3Provider(x0),
      LP: x0 => x0.createGain(),
      M: o => String(o),
      MB: (x0,x1,x2) => new DataView(x0,x1,x2),
      MC: x0 => x0.style,
      MD: (ms, c) =>
      setTimeout(() => dartInstance.exports.$invokeCallback(c),ms),
      ME: (x0,x1) => x0.matchMedia(x1),
      MF: (x0,x1) => x0[x1],
      MG: (o, m, a) => o[m].apply(o, a),
      MH: x0 => x0.selectionEnd,
      MI: (map, o, v) => map.set(o, v),
      MJ: (x0,x1) => x0.objectStore(x1),
      MK: () => globalThis.FinalizationRegistry,
      ML: x0 => x0.continue(),
      MM: x0 => x0.arrayBuffer(),
      MN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      MO: x0 => new firebase_app_check.ReCaptchaEnterpriseProvider(x0),
      MP: x0 => x0.createStereoPanner(),
      N: (c) =>
      queueMicrotask(() => dartInstance.exports.$invokeCallback(c)),
      NB: (o, p) => o[p],
      NC: x0 => x0.debugShowSemanticsNodes,
      ND: s => new Date(s * 1000).getTimezoneOffset() * 60,
      NE: x0 => x0.matches,
      NF: x0 => x0.index,
      NG: x0 => x0.iterator,
      NH: x0 => x0.value,
      NI: (map, o) => map.get(o),
      NJ: () => {
        return typeof process != "undefined" &&
               Object.prototype.toString.call(process) == "[object process]" &&
               process.platform == "win32"
      },
      NK: x0 => x0.exports,
      NL: x0 => x0.error,
      NM: (x0,x1) => x0.transferFromImageBitmap(x1),
      NN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      NO: x0 => ({provider: x0}),
      NP: (x0,x1) => x0.connect(x1),
      O: (x0,x1) => x0.didCreateEngineInitializer(x1),
      OB: (o) => new DataView(o.buffer, o.byteOffset, o.byteLength),
      OC: o => o,
      OD: Date.now,
      OE: o => typeof o === 'function' && o[jsWrappedDartFunctionSymbol] === true,
      OF: s => s.toUpperCase(),
      OG: () => globalThis.Symbol,
      OH: x0 => x0.selectionDirection,
      OI: () => new WeakMap(),
      OJ: () => {
        // On browsers return `globalThis.location.href`
        if (globalThis.location != null) {
          return globalThis.location.href;
        }
        return null;
      },
      OK: x0 => x0.call(),
      OL: (x0,x1,x2,x3) => x0.removeEventListener(x1,x2,x3),
      OM: x0 => x0.height,
      ON: (x0,x1,x2) => x0.addEventListener(x1,x2),
      OO: (x0,x1) => globalThis.firebase_app_check.initializeAppCheck(x0,x1),
      OP: x0 => x0.load(),
      P: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      PB: Function.prototype.call.bind(Object.getOwnPropertyDescriptor(DataView.prototype, 'byteLength').get),
      PC: o => {
        if (o === undefined || o === null) return 0;
        if (typeof o === 'boolean') return 1;
        return 2;
      },
      PD: (handle) => clearTimeout(handle),
      PE: f => f.dartFunction,
      PF: x0 => x0.pop(),
      PG: (x0,x1) => new Intl.Segmenter(x0,x1),
      PH: x0 => x0.selectionStart,
      PI: x0 => new WeakRef(x0),
      PJ: (x0,x1) => x0.sqlite3_close_v2(x1),
      PK: x0 => x0.instance,
      PL: (x0,x1,x2,x3) => x0.addEventListener(x1,x2,x3),
      PM: x0 => x0.width,
      PN: x0 => x0.click(),
      PO: x0 => x0.sessionStorage,
      PP: x0 => x0.destination,
      Q: (wasmFunction,f) => finalizeWrapper(f, function() { return wasmFunction(f,arguments.length) }),
      QB: o => o.byteOffset,
      QC: (x0,x1) => x0.warn(x1),
      QD: (a, l) => a.length = l,
      QE: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      QF: x0 => x0.flags,
      QG: x0 => x0.Segmenter,
      QH: x0 => x0.selectionEnd,
      QI: x0 => x0.deref(),
      QJ: (x0,x1) => x0.sqlite3_finalize(x1),
      QK: (x0,x1,x2) => x0.instantiateStreaming(x1,x2),
      QL: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      QM: x0 => x0.rasterEndMilliseconds,
      QN: x0 => x0.remove(),
      QO: (x0,x1) => globalThis.firebase_app_check.getToken(x0,x1),
      QP: (x0,x1) => { x0.value = x1 },
      R: (x0,x1) => ({initializeEngine: x0,autoStart: x1}),
      RB: o => o.buffer,
      RC: x0 => x0.console,
      RD: (x0,x1) => x0.closest(x1),
      RE: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      RF: (a, s) => a.join(s),
      RG: x0 => x0.buffer,
      RH: x0 => x0.keyCode,
      RI: () => globalThis.WeakRef,
      RJ: (x0,x1) => x0.sqlite3_reset(x1),
      RK: (o, p, v) => o[p] = v,
      RL: x0 => x0.result,
      RM: x0 => x0.rasterStartMilliseconds,
      RN: (x0,x1) => { x0.onchange = x1 },
      RO: x0 => x0.name,
      RP: x0 => x0.gain,
      S: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      SB: Function.prototype.call.bind(DataView.prototype.getUint8),
      SC: () => globalThis.window,
      SD: x0 => x0.bottom,
      SE: (p, s, f) => p.then(s, (e) => f(e, e === undefined)),
      SF: (x0,x1) => x0.error(x1),
      SG: x0 => x0.wasmMemory,
      SH: (x0,x1) => x0.scrollIntoView(x1),
      SI: (o, offsetInBytes, lengthInBytes) => {
        var dst = new ArrayBuffer(lengthInBytes);
        new Uint8Array(dst).set(new Uint8Array(o, offsetInBytes, lengthInBytes));
        return new DataView(dst);
      },
      SJ: (x0,x1) => x0.sqlite3_changes(x1),
      SK: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      SL: (x0,x1) => globalThis.IDBKeyRange.bound(x0,x1),
      SM: x0 => x0.imageBitmaps,
      SN: (x0,x1) => x0.item(x1),
      SO: (x0,x1,x2,x3,x4,x5,x6,x7) => ({apiKey: x0,authDomain: x1,databaseURL: x2,projectId: x3,storageBucket: x4,messagingSenderId: x5,measurementId: x6,appId: x7}),
      SP: x0 => x0.code,
      T: x0 => new Promise(x0),
      TB: (b, o) => new DataView(b, o),
      TC: (o, c) => o instanceof c,
      TD: x0 => x0.top,
      TE: (o, i) => o[i],
      TF: () => globalThis.console,
      TG: () => globalThis.window._flutter_skwasmInstance,
      TH: x0 => x0.multiViewEnabled,
      TI: (a, s, e) => a.slice(s, e),
      TJ: x0 => x0.buffer,
      TK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      TL: x0 => x0.length,
      TM: (x0,x1) => { x0.height = x1 },
      TN: x0 => x0.files,
      TO: (x0,x1) => globalThis.firebase_core.initializeApp(x0,x1),
      TP: x0 => x0.message,
      U: (x0,x1,x2) => x0.call(x1,x2),
      UB: (b, o, l) => new DataView(b, o, l),
      UC: (x0,x1) => x0.exec(x1),
      UD: x0 => x0.right,
      UE: o => o.length,
      UF: s => s.trimRight(),
      UG: () => new TextDecoder(),
      UH: (x0,x1) => x0.replaceWith(x1),
      UI: (x0,x1) => x0.revokeObjectURL(x1),
      UJ: (x0,x1,x2) => x0.sqlite3_column_name(x1,x2),
      UK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3,x4) { return wasmFunction(f,arguments.length,x0,x1,x2,x3,x4) }),
      UL: (x0,x1) => x0.get(x1),
      UM: (x0,x1) => { x0.width = x1 },
      UN: x0 => x0.body,
      UO: x0 => globalThis.firebase_core.initializeApp(x0),
      UP: x0 => x0.error,
      V: (constructor, args) => {
        const factoryFunction = constructor.bind.apply(
            constructor, [null, ...args]);
        return new factoryFunction();
      },
      VB: Function.prototype.call.bind(DataView.prototype.getFloat64),
      VC: x0 => x0.length,
      VD: x0 => x0.left,
      VE: o => {
        if (o === undefined) return 1;
        var type = typeof o;
        if (type === 'boolean') return 2;
        if (type === 'number') return 3;
        if (type === 'string') return 4;
        if (o instanceof Array) return 5;
        if (ArrayBuffer.isView(o)) {
          if (o instanceof Int8Array) return 6;
          if (o instanceof Uint8Array) return 7;
          if (o instanceof Uint8ClampedArray) return 8;
          if (o instanceof Int16Array) return 9;
          if (o instanceof Uint16Array) return 10;
          if (o instanceof Int32Array) return 11;
          if (o instanceof Uint32Array) return 12;
          if (o instanceof Float32Array) return 13;
          if (o instanceof Float64Array) return 14;
          if (o instanceof DataView) return 15;
        }
        if (o instanceof ArrayBuffer) return 16;
        // Feature check for `SharedArrayBuffer` before doing a type-check.
        if (globalThis.SharedArrayBuffer !== undefined &&
            o instanceof SharedArrayBuffer) {
            return 17;
        }
        if (o instanceof Promise) return 18;
        return 19;
      },
      VF: x0 => x0.blur(),
      VG: (d, digits) => d.toFixed(digits),
      VH: (x0,x1) => { x0.type = x1 },
      VI: (x0,x1) => { x0.src = x1 },
      VJ: (x0,x1) => x0.sqlite3_errstr(x1),
      VK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2) { return wasmFunction(f,arguments.length,x0,x1,x2) }),
      VL: (x0,x1) => x0.index(x1),
      VM: x0 => x0.convertToBlob(),
      VN: () => globalThis.document,
      VO: x0 => x0.storageBucket,
      VP: x0 => x0.duration,
      W: x0 => new Array(x0),
      WB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Float64Array) return 1;
        return 2;
      },
      WC: (x0,x1) => { x0.lastIndex = x1 },
      WD: x0 => x0.clientY,
      WE: x0 => x0.language,
      WF: x0 => x0.button,
      WG: x0 => x0.maxHeight,
      WH: (x0,x1) => { x0.className = x1 },
      WI: (x0,x1,x2,x3,x4) => globalThis.createImageBitmap(x0,x1,x2,x3,x4),
      WJ: (x0,x1) => x0.sqlite3_errmsg(x1),
      WK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3) { return wasmFunction(f,arguments.length,x0,x1,x2,x3) }),
      WL: x0 => x0.openKeyCursor(),
      WM: (x0,x1,x2) => new ImageData(x0,x1,x2),
      WN: (x0,x1) => { x0.display = x1 },
      WO: x0 => x0.databaseURL,
      WP: (x0,x1) => { x0.playbackRate = x1 },
      X: o => [o],
      XB: Function.prototype.call.bind(DataView.prototype.setFloat64),
      XC: (s, m) => {
        try {
          return new RegExp(s, m);
        } catch (e) {
          return String(e);
        }
      },
      XD: x0 => x0.clientX,
      XE: (x0,x1,x2,x3) => x0.register(x1,x2,x3),
      XF: x0 => x0.innerHeight,
      XG: x0 => x0.maxWidth,
      XH: (x0,x1) => { x0.tabIndex = x1 },
      XI: x0 => x0.naturalHeight,
      XJ: (x0,x1) => x0.sqlite3_error_offset(x1),
      XK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3) { return wasmFunction(f,arguments.length,x0,x1,x2,x3) }),
      XL: x0 => x0.primaryKey,
      XM: (x0,x1) => x0.getContext(x1),
      XN: x0 => x0.style,
      XO: x0 => x0.apiKey,
      XP: (x0,x1) => { x0.crossOrigin = x1 },
      Y: (o0, o1) => [o0, o1],
      YB: (t, s) => t.set(s),
      YC: o => o instanceof RegExp,
      YD: x0 => x0.changedTouches,
      YE: () => globalThis.window.FinalizationRegistry,
      YF: x0 => x0.innerWidth,
      YG: x0 => x0.minHeight,
      YH: (x0,x1) => { x0.name = x1 },
      YI: x0 => x0.naturalWidth,
      YJ: (x0,x1) => x0.sqlite3_extended_errcode(x1),
      YK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2) { return wasmFunction(f,arguments.length,x0,x1,x2) }),
      YL: (x0,x1,x2) => x0.open(x1,x2),
      YM: (x0,x1) => new OffscreenCanvas(x0,x1),
      YN: (x0,x1) => { x0.accept = x1 },
      YO: x0 => x0.options,
      YP: (x0,x1) => { x0.preload = x1 },
      Z: (o0, o1, o2) => [o0, o1, o2],
      ZB: Function.prototype.call.bind(DataView.prototype.setFloat32),
      ZC: (string, times) => string.repeat(times),
      ZD: x0 => x0.offsetY,
      ZE: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      ZF: x0 => x0.height,
      ZG: x0 => x0.minWidth,
      ZH: (x0,x1) => { x0.placeholder = x1 },
      ZI: x0 => x0.decode(),
      ZJ: (x0,x1,x2) => x0.sqlite3_column_blob(x1,x2),
      ZK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      ZL: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      ZM: x0 => x0.allocationSize(),
      ZN: (x0,x1) => { x0.type = x1 },
      ZO: x0 => globalThis.firebase_core.getApp(x0),
      ZP: x0 => x0.length,
      a: (o0, o1, o2, o3) => [o0, o1, o2, o3],
      aB: Function.prototype.call.bind(DataView.prototype.getFloat32),
      aC: x0 => x0.dotAll,
      aD: x0 => x0.offsetX,
      aE: x0 => new window.FinalizationRegistry(x0),
      aF: x0 => x0.width,
      aG: x0 => x0.debugSkipFontRetryDelay,
      aH: (x0,x1) => { x0.autocomplete = x1 },
      aI: (x0,x1) => { x0.decoding = x1 },
      aJ: (x0,x1,x2) => x0.sqlite3_column_bytes(x1,x2),
      aK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      aL: (x0,x1) => { x0.onupgradeneeded = x1 },
      aM: (x0,x1) => x0.copyTo(x1),
      aN: (x0,x1) => x0.createElement(x1),
      aO: () => globalThis.firebase_core.getApp(),
      aP: x0 => x0.getReader(),
      b: (x0,x1,x2) => { x0[x1] = x2 },
      bB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Float32Array) return 1;
        return 2;
      },
      bC: x0 => x0.unicode,
      bD: x0 => x0.type,
      bE: (x0,x1) => x0.unregister(x1),
      bF: x0 => x0.clientHeight,
      bG: x0 => x0.status,
      bH: (x0,x1) => { x0.name = x1 },
      bI: (x0,x1) => { x0.crossOrigin = x1 },
      bJ: (x0,x1,x2) => x0.sqlite3_column_text(x1,x2),
      bK: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      bL: x0 => ({autoIncrement: x0}),
      bM: (x0,x1) => { x0.height = x1 },
      bN: (x0,x1) => x0.matchMedia(x1),
      bO: () => globalThis.firebase_core.SDK_VERSION,
      bP: x0 => x0.value,
      c: o => o,
      cB: Function.prototype.call.bind(DataView.prototype.getUint32),
      cC: x0 => x0.ignoreCase,
      cD: x0 => x0.maxTouchPoints,
      cE: (x0,x1) => x0.contains(x1),
      cF: x0 => x0.clientWidth,
      cG: (x0,x1,x2) => x0.set(x1,x2),
      cH: (x0,x1) => { x0.placeholder = x1 },
      cI: (x0,x1) => x0.createObjectURL(x1),
      cJ: (x0,x1,x2) => x0.sqlite3_column_double(x1,x2),
      cK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3) { return wasmFunction(f,arguments.length,x0,x1,x2,x3) }),
      cL: (x0,x1,x2) => x0.createObjectStore(x1,x2),
      cM: (x0,x1) => { x0.width = x1 },
      cN: (x0,x1) => ({title: x0,text: x1}),
      cO: (x0,x1,x2) => globalThis.firebase_core.registerVersion(x0,x1,x2),
      cP: x0 => x0.done,
      d: (o, p) => o[p],
      dB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Uint32Array) return 1;
        return 2;
      },
      dC: x0 => x0.multiline,
      dD: x0 => x0.platform,
      dE: (s) => +s,
      dF: (x0,x1) => { x0.content = x1 },
      dG: x0 => x0.arrayBuffer(),
      dH: (x0,x1) => { x0.action = x1 },
      dI: x0 => x0.URL,
      dJ: x0 => globalThis.Number(x0),
      dK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3) { return wasmFunction(f,arguments.length,x0,x1,x2,x3) }),
      dL: x0 => ({unique: x0}),
      dM: (x0,x1) => x0.toDataURL(x1),
      dN: (x0,x1) => x0.share(x1),
      dO: (x0,x1) => x0.debug(x1),
      dP: x0 => x0.read(),
      e: () => globalThis,
      eB: Function.prototype.call.bind(DataView.prototype.getInt32),
      eC: (string, token) => string.split(token),
      eD: x0 => x0.body,
      eE: s => {
        if (!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(s)) {
          return NaN;
        }
        return parseFloat(s);
      },
      eF: (x0,x1) => { x0.name = x1 },
      eG: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof ArrayBuffer) return 1;
        if (globalThis.SharedArrayBuffer !== undefined &&
            o instanceof SharedArrayBuffer) {
          return 2;
        }
        return 3;
      },
      eH: (x0,x1) => { x0.method = x1 },
      eI: x0 => new Blob(x0),
      eJ: x0 => globalThis.Number.isSafeInteger(x0),
      eK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      eL: (x0,x1,x2,x3) => x0.createIndex(x1,x2,x3),
      eM: (x0,x1,x2,x3) => x0.drawImage(x1,x2,x3),
      eN: x0 => x0.navigator,
      eO: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      eP: x0 => x0.body,
      f: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      fB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Int32Array) return 1;
        return 2;
      },
      fC: o => o instanceof Array,
      fD: () => globalThis.document,
      fE: s => s.trim(),
      fF: x0 => x0.head,
      fG: (x0,x1) => x0.fetch(x1),
      fH: (x0,x1) => { x0.noValidate = x1 },
      fI: x0 => x0.close(),
      fJ: (o, a) => o % a,
      fK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      fL: (x0,x1) => x0.createObjectStore(x1),
      fM: (x0,x1) => x0.getContext(x1),
      fN: x0 => x0.matches,
      fO: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      fP: x0 => x0.assetBase,
      g: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      gB: o => o instanceof Uint16Array,
      gC: (a, i) => a[i],
      gD: (x0,x1,x2) => x0.addEventListener(x1,x2),
      gE: x0 => x0.classList,
      gF: (x0,x1) => x0.removeChild(x1),
      gG: x0 => x0.fontFallbackBaseUrl,
      gH: (x0,x1) => x0.removeAttribute(x1),
      gI: (x0,x1) => ({frameIndex: x0,completeFramesOnly: x1}),
      gJ: (o, a) => o / a,
      gK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      gL: x0 => x0.oldVersion,
      gM: x0 => x0.format,
      gN: () => globalThis.window,
      gO: (x0,x1) => ({createScript: x0,createScriptURL: x1}),
      gP: x0 => x0.loader,
      h: (x0,x1) => ({addView: x0,removeView: x1}),
      hB: Function.prototype.call.bind(DataView.prototype.getUint16),
      hC: a => a.length,
      hD: x0 => x0.hasFocus(),
      hE: x0 => x0.preventDefault(),
      hF: x0 => x0.firstChild,
      hG: (handle) => clearInterval(handle),
      hH: x0 => x0.isConnected,
      hI: (x0,x1) => x0.decode(x1),
      hJ: x0 => globalThis.BigInt(x0),
      hK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      hL: () => globalThis.indexedDB,
      hM: x0 => x0.language,
      hN: x0 => x0.hostElement,
      hO: (x0,x1,x2) => x0.createPolicy(x1,x2),
      hP: () => globalThis._flutter,
      i: (l, r) => l === r,
      iB: o => o instanceof Int16Array,
      iC: (x0,x1) => x0.test(x1),
      iD: x0 => x0.relatedTarget,
      iE: x0 => x0.parent,
      iF: x0 => x0.viewConstraints,
      iG: (ms, c) =>
      setInterval(() => dartInstance.exports.$invokeCallback(c), ms),
      iH: x0 => x0.click(),
      iI: x0 => x0.displayHeight,
      iJ: (x0,x1,x2) => x0.sqlite3_column_int64(x1,x2),
      iK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      iL: (x0,x1) => x0.delete(x1),
      iM: (o) => {
        const typeofValue = typeof o;
        return (typeofValue === 'object') ||
            typeofValue === 'function';
      },
      iN: x0 => x0.location,
      iO: (x0,x1) => x0.createScriptURL(x1),
      j: x0 => x0.random(),
      jB: Function.prototype.call.bind(DataView.prototype.getInt16),
      jC: x0 => x0.userAgent,
      jD: x0 => x0.shiftKey,
      jE: x0 => x0.timeStamp,
      jF: x0 => x0.hostElement,
      jG: () => Date.now(),
      jH: (x0,x1) => x0.getElementsByClassName(x1),
      jI: x0 => x0.displayWidth,
      jJ: (x0,x1,x2) => x0.sqlite3_column_type(x1,x2),
      jK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      jL: (x0,x1) => x0.getKey(x1),
      jM: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      jN: (x0,x1) => x0.getModifierState(x1),
      jO: (x0,x1,x2) => x0.createScript(x1,x2),
      k: o => o,
      kB: o => o instanceof Uint8ClampedArray,
      kC: x0 => x0.navigator,
      kD: (decoder, codeUnits) => decoder.decode(codeUnits),
      kE: (x0,x1) => x0.hasAttribute(x1),
      kF: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      kG: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmF32ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      kH: (x0,x1) => x0.dispatchEvent(x1),
      kI: x0 => x0.duration,
      kJ: (x0,x1) => x0.sqlite3_column_count(x1),
      kK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      kL: (x0,x1) => ({name: x0,length: x1}),
      kM: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      kN: x0 => x0.metaKey,
      kO: (x0,x1) => x0.appendChild(x1),
      l: o => {
        if (o === undefined || o === null) return 0;
        if (typeof o === 'number') return 1;
        return 2;
      },
      lB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Uint8Array) return 1;
        return 2;
      },
      lC: Function.prototype.call.bind(String.prototype.toLowerCase),
      lD: () => new TextDecoder("utf-8", {fatal: true}),
      lE: x0 => x0.buttons,
      lF: x0 => ({runApp: x0}),
      lG: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmF64ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      lH: (x0,x1) => x0.createEvent(x1),
      lI: x0 => x0.image,
      lJ: (x0,x1) => x0.sqlite3_step(x1),
      lK: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      lL: (x0,x1) => x0.update(x1),
      lM: x0 => x0.abort(),
      lN: x0 => x0.altKey,
      lO: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      m: () => globalThis.Math,
      mB: Function.prototype.call.bind(DataView.prototype.setInt32),
      mC: Object.is,
      mD: () => new TextDecoder("utf-8", {fatal: false}),
      mE: x0 => x0.ctrlKey,
      mF: Function.prototype.call.bind(DataView.prototype.getBigInt64),
      mG: (x0,x1,x2,x3) => x0.pushState(x1,x2,x3),
      mH: (x0,x1,x2,x3) => x0.initEvent(x1,x2,x3),
      mI: (x0,x1,x2,x3,x4) => ({type: x0,data: x1,premultiplyAlpha: x2,colorSpaceConversion: x3,preferAnimation: x4}),
      mJ: (x0,x1,x2,x3,x4) => x0.dart_sqlite3_bind_blob(x1,x2,x3,x4),
      mK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2) { return wasmFunction(f,arguments.length,x0,x1,x2) }),
      mL: x0 => x0.name,
      mM: () => new AbortController(),
      mN: x0 => x0.ctrlKey,
      mO: (o, p) => delete o[p],
      n: (x0,x1) => x0.prepend(x1),
      nB: Function.prototype.call.bind(DataView.prototype.setUint32),
      nC: x0 => x0.vendor,
      nD: (a, i, v) => a[i] = v,
      nE: x0 => x0.y,
      nF: Function.prototype.call.bind(DataView.prototype.setBigInt64),
      nG: x0 => x0.history,
      nH: x0 => x0.readText(),
      nI: x0 => new window.ImageDecoder(x0),
      nJ: (x0,x1) => x0.dart_sqlite3_malloc(x1),
      nK: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      nL: x0 => globalThis.IDBKeyRange.only(x0),
      nM: (x0,x1,x2,x3,x4,x5) => ({method: x0,headers: x1,body: x2,credentials: x3,redirect: x4,signal: x5}),
      nN: x0 => x0.isComposing,
      nO: (x0,x1) => { x0.text = x1 },
      o: (x0,x1,x2,x3) => x0.addEventListener(x1,x2,x3),
      oB: Function.prototype.call.bind(DataView.prototype.setInt16),
      oC: (x0,x1) => x0.createTextNode(x1),
      oD: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmI8ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      oE: x0 => x0.x,
      oF: (o, start, length) => new BigInt64Array(o.buffer, o.byteOffset + start, length),
      oG: x0 => x0.search,
      oH: x0 => x0.clipboard,
      oI: x0 => x0.name,
      oJ: (x0,x1,x2,x3,x4) => x0.dart_sqlite3_bind_text(x1,x2,x3,x4),
      oK: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      oL: (x0,x1,x2) => x0.put(x1,x2),
      oM: (x0,x1) => globalThis.fetch(x0,x1),
      oN: x0 => x0.code,
      oO: x0 => x0.head,
      p: b => !!b,
      pB: Function.prototype.call.bind(DataView.prototype.setUint16),
      pC: (x0,x1) => { x0.id = x1 },
      pD: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmI16ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      pE: x0 => x0.scrollTop,
      pF: o => o.byteLength,
      pG: x0 => x0.location,
      pH: (x0,x1) => x0.writeText(x1),
      pI: x0 => x0.repetitionCount,
      pJ: (x0,x1,x2,x3) => x0.sqlite3_bind_double(x1,x2,x3),
      pK: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      pL: (x0,x1) => x0.put(x1),
      pM: (x0,x1) => x0.get(x1),
      pN: x0 => x0.repeat,
      pO: (x0,x1) => { x0.text = x1 },
      q: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      qB: Function.prototype.call.bind(DataView.prototype.setUint8),
      qC: (x0,x1) => { x0.nonce = x1 },
      qD: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmI32ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      qE: x0 => x0.offsetTop,
      qF: () => typeof dartUseDateNowForTicks !== "undefined",
      qG: x0 => x0.pathname,
      qH: x0 => x0.unlock(),
      qI: x0 => x0.frameCount,
      qJ: (x0,x1,x2,x3) => x0.sqlite3_bind_int64(x1,x2,x3),
      qK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3,x4) { return wasmFunction(f,arguments.length,x0,x1,x2,x3,x4) }),
      qL: (a, l) => a.length = l,
      qM: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2) { return wasmFunction(f,arguments.length,x0,x1,x2) }),
      qN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      qO: x0 => x0.trustedTypes,
      r: (x0,x1) => x0.focus(x1),
      rB: Function.prototype.call.bind(DataView.prototype.setInt8),
      rC: x0 => x0.nonce,
      rD: x0 => x0.visibilityState,
      rE: x0 => x0.scrollLeft,
      rF: () => Date.now(),
      rG: (x0,x1,x2,x3) => x0.replaceState(x1,x2,x3),
      rH: (x0,x1) => x0.lock(x1),
      rI: x0 => x0.selectedTrack,
      rJ: (o, a) => o + a,
      rK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3) { return wasmFunction(f,arguments.length,x0,x1,x2,x3) }),
      rL: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      rM: (x0,x1) => x0.forEach(x1),
      rN: x0 => x0.userAgent,
      rO: () => globalThis.console,
      s: () => ({}),
      sB: Function.prototype.call.bind(DataView.prototype.getInt8),
      sC: () => globalThis.window.flutterConfiguration,
      sD: (x0,x1,x2) => x0.removeEventListener(x1,x2),
      sE: x0 => x0.offsetLeft,
      sF: () => 1000 * performance.now(),
      sG: o => {
        const proto = Object.getPrototypeOf(o);
        return proto === Object.prototype || proto === null;
      },
      sH: x0 => x0.orientation,
      sI: x0 => x0.completed,
      sJ: (o, a) => o * a,
      sK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3) { return wasmFunction(f,arguments.length,x0,x1,x2,x3) }),
      sL: (x0,x1) => x0.postMessage(x1),
      sM: x0 => x0.name,
      sN: (x0,x1,x2,x3) => x0.open(x1,x2,x3),
      sO: x0 => x0.trustedTypes,
      t: (o, p, v) => o[p] = v,
      tB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Int8Array) return 1;
        return 2;
      },
      tC: (x0,x1) => x0.attachShadow(x1),
      tD: x0 => x0.disconnect(),
      tE: x0 => x0.offsetParent,
      tF: (x0,x1) => x0.requestAnimationFrame(x1),
      tG: o => Object.keys(o),
      tH: (x0,x1) => x0.querySelector(x1),
      tI: x0 => x0.ready,
      tJ: (x0,x1,x2) => x0.sqlite3_bind_null(x1,x2),
      tK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3) { return wasmFunction(f,arguments.length,x0,x1,x2,x3) }),
      tL: x0 => new Worker(x0),
      tM: x0 => x0.statusText,
      tN: (x0,x1) => x0.removeItem(x1),
      tO: (x0,x1) => { x0.crossOrigin = x1 },
      u: () => [],
      uB: (o, start, length) => new Float64Array(o.buffer, o.byteOffset + start, length),
      uC: (x0,x1) => x0.createElement(x1),
      uD: x0 => new Intl.Locale(x0),
      uE: (o, p, r) => o.replace(p, () => r),
      uF: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      uG: x0 => x0.state,
      uH: (x0,x1) => { x0.title = x1 },
      uI: x0 => x0.tracks,
      uJ: (x0,x1) => x0.sqlite3_bind_parameter_count(x1),
      uK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3) { return wasmFunction(f,arguments.length,x0,x1,x2,x3) }),
      uL: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      uM: x0 => x0.url,
      uN: x0 => x0.localStorage,
      uO: (x0,x1) => { x0.type = x1 },
      v: (a, i) => a.push(i),
      vB: (o, start, length) => new Float32Array(o.buffer, o.byteOffset + start, length),
      vC: x0 => x0.scale,
      vD: x0 => x0.region,
      vE: (o, p, r) => o.replaceAll(p, () => r),
      vF: x0 => x0.now(),
      vG: x0 => x0.hash,
      vH: (x0,x1) => x0.vibrate(x1),
      vI: () => globalThis.window.ImageDecoder,
      vJ: (x0,x1) => x0.dart_sqlite3_free(x1),
      vK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      vL: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      vM: x0 => x0.getReader(),
      vN: (x0,x1) => x0.getItem(x1),
      vO: x0 => globalThis.firebase_analytics.setConsent(x0),
      w: x0 => new Int8Array(x0),
      wB: (o, start, length) => new Uint32Array(o.buffer, o.byteOffset + start, length),
      wC: x0 => x0.visualViewport,
      wD: x0 => x0.script,
      wE: x0 => x0.deltaMode,
      wF: x0 => x0.performance,
      wG: x0 => x0.state,
      wH: x0 => x0.content,
      wI: (o, p) => p in o,
      wJ: (x0,x1,x2,x3,x4,x5,x6) => x0.sqlite3_prepare_v3(x1,x2,x3,x4,x5,x6),
      wK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      wL: (x0,x1) => { x0.onerror = x1 },
      wM: x0 => x0.read(),
      wN: (x0,x1) => x0.key(x1),
      wO: (x0,x1) => globalThis.firebase_analytics.initializeAnalytics(x0,x1),
      x: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmI8ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      xB: (o, start, length) => new Int32Array(o.buffer, o.byteOffset + start, length),
      xC: x0 => x0.devicePixelRatio,
      xD: x0 => x0.language,
      xE: x0 => x0.deltaY,
      xF: x0 => new Uint8Array(x0),
      xG: (x0,x1) => x0.go(x1),
      xH: x0 => x0.document,
      xI: x0 => x0.groups,
      xJ: (x0,x1) => x0.sqlite3_get_autocommit(x1),
      xK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2,x3,x4) { return wasmFunction(f,arguments.length,x0,x1,x2,x3,x4) }),
      xL: x0 => x0.terminate(),
      xM: x0 => x0.value,
      xN: x0 => x0.length,
      xO: (x0,x1) => globalThis.firebase_analytics.setAnalyticsCollectionEnabled(x0,x1),
      y: x0 => new Uint8Array(x0),
      yB: (o, start, length) => new Uint16Array(o.buffer, o.byteOffset + start, length),
      yC: x0 => x0.height,
      yD: x0 => x0.languages,
      yE: x0 => x0.deltaX,
      yF: (x0,x1,x2) => x0.slice(x1,x2),
      yG: x0 => x0.parentElement,
      yH: (x0,x1,x2) => x0.insertBefore(x1,x2),
      yI: (x0,x1,x2) => x0.transaction(x1,x2),
      yJ: (x0,x1) => x0.sqlite3_last_insert_rowid(x1),
      yK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      yL: (x0,x1) => { x0.onmessage = x1 },
      yM: x0 => x0.done,
      yN: (x0,x1,x2) => x0.setItem(x1,x2),
      yO: (x0,x1,x2,x3) => globalThis.firebase_analytics.logEvent(x0,x1,x2,x3),
      z: x0 => new Uint8ClampedArray(x0),
      zB: (o, start, length) => new Int16Array(o.buffer, o.byteOffset + start, length),
      zC: x0 => x0.width,
      zD: (x0,x1) => x0.observe(x1),
      zE: x0 => x0.wheelDeltaY,
      zF: (x0,x1) => x0.decode(x1),
      zG: (x0,x1) => x0.querySelectorAll(x1),
      zH: x0 => x0.id,
      zI: (wasmFunction,f) => finalizeWrapper(f, function() { return wasmFunction(f,arguments.length) }),
      zJ: (x0,x1,x2,x3,x4,x5) => x0.sqlite3_exec(x1,x2,x3,x4,x5),
      zK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      zL: (o, t) => typeof o === t,
      zM: x0 => x0.cancel(),
      zN: x0 => x0.measurementId,
      zO: x0 => x0.close(),

    };

    const baseImports = {
      _: dart2wasm,
      Math: Math,
      Date: Date,
      Object: Object,
      Array: Array,
      Reflect: Reflect,
      WebAssembly: {
        JSTag: WebAssembly.JSTag,
      },
      "": new Proxy({}, { get(_, prop) { return prop; } }),

    };

    const jsStringPolyfill = {
      "charCodeAt": (s, i) => s.charCodeAt(i),
      "compare": (s1, s2) => {
        if (s1 < s2) return -1;
        if (s1 > s2) return 1;
        return 0;
      },
      "concat": (s1, s2) => s1 + s2,
      "equals": (s1, s2) => s1 === s2,
      "fromCharCode": (i) => String.fromCharCode(i),
      "length": (s) => s.length,
      "substring": (s, a, b) => s.substring(a, b),
      "fromCharCodeArray": (a, start, end) => {
        if (end <= start) return '';

        const read = dartInstance.exports.$wasmI16ArrayGet;
        let result = '';
        let index = start;
        const chunkLength = Math.min(end - index, 500);
        let array = new Array(chunkLength);
        while (index < end) {
          const newChunkLength = Math.min(end - index, 500);
          for (let i = 0; i < newChunkLength; i++) {
            array[i] = read(a, index++);
          }
          if (newChunkLength < chunkLength) {
            array = array.slice(0, newChunkLength);
          }
          result += String.fromCharCode(...array);
        }
        return result;
      },
      "intoCharCodeArray": (s, a, start) => {
        if (s === '') return 0;

        const write = dartInstance.exports.$wasmI16ArraySet;
        for (var i = 0; i < s.length; ++i) {
          write(a, start++, s.charCodeAt(i));
        }
        return s.length;
      },
      "test": (s) => typeof s == "string",
    };


    

    dartInstance = await WebAssembly.instantiate(this.module, {
      ...baseImports,
      ...additionalImports,
      
      "wasm:js-string": jsStringPolyfill,
    });

    return new InstantiatedApp(this, dartInstance);
  }
}

class InstantiatedApp {
  constructor(compiledApp, instantiatedModule) {
    this.compiledApp = compiledApp;
    this.instantiatedModule = instantiatedModule;
  }

  // Call the main function with the given arguments.
  invokeMain(...args) {
    this.instantiatedModule.exports.$invokeMain(args);
  }
}
