var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// wrangler-modules-watch:wrangler:modules-watch
var init_wrangler_modules_watch = __esm({
  "wrangler-modules-watch:wrangler:modules-watch"() {
    init_modules_watch_stub();
  }
});

// ../.npm/_npx/32026684e21afda6/node_modules/wrangler/templates/modules-watch-stub.js
var init_modules_watch_stub = __esm({
  "../.npm/_npx/32026684e21afda6/node_modules/wrangler/templates/modules-watch-stub.js"() {
    init_wrangler_modules_watch();
  }
});

// node_modules/axios/dist/browser/axios.cjs
var require_axios = __commonJS({
  "node_modules/axios/dist/browser/axios.cjs"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function bind(fn, thisArg) {
      return /* @__PURE__ */ __name(function wrap() {
        return fn.apply(thisArg, arguments);
      }, "wrap");
    }
    __name(bind, "bind");
    var { toString } = Object.prototype;
    var { getPrototypeOf } = Object;
    var { iterator, toStringTag } = Symbol;
    var hasOwnProperty = (({ hasOwnProperty: hasOwnProperty2 }) => (obj, prop) => hasOwnProperty2.call(obj, prop))(Object.prototype);
    var isUnsafeObjectKey = /* @__PURE__ */ __name((prop) => typeof prop === "string" && (prop === "__proto__" || prop === "constructor" || prop === "prototype"), "isUnsafeObjectKey");
    var isPrototypeBoundary = /* @__PURE__ */ __name((obj, prototype2, source) => obj === Object.prototype || !source && prototype2 === null, "isPrototypeBoundary");
    var isSafeAndFullyMutable = /* @__PURE__ */ __name((obj) => {
      if (!Object.isExtensible(obj)) {
        return false;
      }
      const props = Object.getOwnPropertyNames(obj);
      if (Object.getOwnPropertySymbols) {
        props.push(...Object.getOwnPropertySymbols(obj));
      }
      return props.every((prop) => {
        if (isUnsafeObjectKey(prop)) {
          return false;
        }
        const descriptor = Object.getOwnPropertyDescriptor(obj, prop);
        return !!descriptor && descriptor.configurable && descriptor.writable === true;
      });
    }, "isSafeAndFullyMutable");
    var hasOwnInPrototypeChain = /* @__PURE__ */ __name((thing, prop) => {
      let obj = thing;
      const seen = [];
      while (obj != null) {
        if (seen.indexOf(obj) !== -1) {
          return false;
        }
        seen.push(obj);
        const prototype2 = getPrototypeOf(obj);
        if (isPrototypeBoundary(obj, prototype2, obj === thing)) {
          return false;
        }
        if (hasOwnProperty(obj, prop)) {
          return true;
        }
        obj = prototype2;
      }
      return false;
    }, "hasOwnInPrototypeChain");
    var getSafeProp = /* @__PURE__ */ __name((obj, prop) => obj != null && hasOwnInPrototypeChain(obj, prop) ? obj[prop] : void 0, "getSafeProp");
    var toSafeFlatObject = /* @__PURE__ */ __name((thing) => {
      if (thing == null || typeof thing !== "object" && typeof thing !== "function") {
        return thing;
      }
      const sourcePrototype = getPrototypeOf(thing);
      if (sourcePrototype === null && isSafeAndFullyMutable(thing)) {
        return thing;
      }
      const result = /* @__PURE__ */ Object.create(null);
      const merged = /* @__PURE__ */ Object.create(null);
      const seen = [];
      let current = thing;
      while (current != null) {
        if (seen.indexOf(current) !== -1) {
          break;
        }
        seen.push(current);
        const prototype2 = current === thing ? sourcePrototype : getPrototypeOf(current);
        if (isPrototypeBoundary(current, prototype2, current === thing)) {
          break;
        }
        const props = Object.getOwnPropertyNames(current);
        if (Object.getOwnPropertySymbols) {
          props.push(...Object.getOwnPropertySymbols(current));
        }
        for (const prop of props) {
          if (isUnsafeObjectKey(prop)) {
            continue;
          }
          if (!hasOwnProperty(merged, prop)) {
            result[prop] = thing[prop];
            merged[prop] = true;
          }
        }
        current = prototype2;
      }
      return result;
    }, "toSafeFlatObject");
    var kindOf = /* @__PURE__ */ ((cache2) => (thing) => {
      const str = toString.call(thing);
      return cache2[str] || (cache2[str] = str.slice(8, -1).toLowerCase());
    })(/* @__PURE__ */ Object.create(null));
    var kindOfTest = /* @__PURE__ */ __name((type) => {
      type = type.toLowerCase();
      return (thing) => kindOf(thing) === type;
    }, "kindOfTest");
    var typeOfTest = /* @__PURE__ */ __name((type) => (thing) => typeof thing === type, "typeOfTest");
    var { isArray } = Array;
    var isUndefined = typeOfTest("undefined");
    function isBuffer(val) {
      return val !== null && !isUndefined(val) && val.constructor !== null && !isUndefined(val.constructor) && isFunction$1(val.constructor.isBuffer) && val.constructor.isBuffer(val);
    }
    __name(isBuffer, "isBuffer");
    var isArrayBuffer = kindOfTest("ArrayBuffer");
    function isArrayBufferView(val) {
      let result;
      if (typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView) {
        result = ArrayBuffer.isView(val);
      } else {
        result = val && val.buffer && isArrayBuffer(val.buffer);
      }
      return result;
    }
    __name(isArrayBufferView, "isArrayBufferView");
    var isString = typeOfTest("string");
    var isFunction$1 = typeOfTest("function");
    var isNumber = typeOfTest("number");
    var isObject = /* @__PURE__ */ __name((thing) => thing !== null && typeof thing === "object", "isObject");
    var isBoolean = /* @__PURE__ */ __name((thing) => thing === true || thing === false, "isBoolean");
    var isPlainObject = /* @__PURE__ */ __name((val) => {
      if (!isObject(val)) {
        return false;
      }
      const prototype2 = getPrototypeOf(val);
      return (prototype2 === null || prototype2 === Object.prototype || getPrototypeOf(prototype2) === null) && // Treat own Symbol.toStringTag or Symbol.iterator members as evidence the
      // value is tagged/iterable, ignoring members reachable only through shared
      // or terminal prototype boundaries. This is exactly what
      // hasOwnInPrototypeChain(val, prop) computes here: every prototype admitted
      // above (null, Object.prototype, or a terminal null-prototype template) is
      // a boundary, so the walk never inspects anything but `val`'s own members,
      // and stops before even those when `val` is itself the boundary
      // Object.prototype. Checking that inline avoids allocating the walker's
      // `seen` list twice per call on the mergeConfig / merge hot path.
      (isPrototypeBoundary(val, prototype2, true) || !hasOwnProperty(val, toStringTag) && !hasOwnProperty(val, iterator));
    }, "isPlainObject");
    var isEmptyObject = /* @__PURE__ */ __name((val) => {
      if (!isObject(val) || isBuffer(val)) {
        return false;
      }
      try {
        return Object.keys(val).length === 0 && Object.getPrototypeOf(val) === Object.prototype;
      } catch (e) {
        return false;
      }
    }, "isEmptyObject");
    var isDate = kindOfTest("Date");
    var isFile = kindOfTest("File");
    var isReactNativeBlob = /* @__PURE__ */ __name((value) => {
      return !!(value && typeof value.uri !== "undefined");
    }, "isReactNativeBlob");
    var isReactNative = /* @__PURE__ */ __name((formData) => formData && typeof formData.getParts !== "undefined", "isReactNative");
    var isBlob = kindOfTest("Blob");
    var isFileList = kindOfTest("FileList");
    var isSet = kindOfTest("Set");
    var isStream = /* @__PURE__ */ __name((val) => isObject(val) && isFunction$1(val.pipe), "isStream");
    function getGlobal() {
      if (typeof globalThis !== "undefined") return globalThis;
      if (typeof self !== "undefined") return self;
      if (typeof window !== "undefined") return window;
      if (typeof global !== "undefined") return global;
      return {};
    }
    __name(getGlobal, "getGlobal");
    var G = getGlobal();
    var FormDataCtor = typeof G.FormData !== "undefined" ? G.FormData : void 0;
    var isFormData = /* @__PURE__ */ __name((thing) => {
      if (!thing) return false;
      if (FormDataCtor && thing instanceof FormDataCtor) return true;
      const proto = getPrototypeOf(thing);
      if (!proto || proto === Object.prototype) return false;
      if (!isFunction$1(thing.append)) return false;
      const kind = kindOf(thing);
      return kind === "formdata" || // detect form-data instance
      kind === "object" && isFunction$1(thing.toString) && thing.toString() === "[object FormData]";
    }, "isFormData");
    var isURLSearchParams = kindOfTest("URLSearchParams");
    var [isReadableStream, isRequest, isResponse, isHeaders] = [
      "ReadableStream",
      "Request",
      "Response",
      "Headers"
    ].map(kindOfTest);
    var trim = /* @__PURE__ */ __name((str) => {
      return str.trim ? str.trim() : str.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
    }, "trim");
    function forEach(obj, fn, { allOwnKeys = false } = {}) {
      if (obj === null || typeof obj === "undefined") {
        return;
      }
      let i;
      let l;
      if (typeof obj !== "object") {
        obj = [obj];
      }
      if (isArray(obj)) {
        for (i = 0, l = obj.length; i < l; i++) {
          fn.call(null, obj[i], i, obj);
        }
      } else {
        if (isBuffer(obj)) {
          return;
        }
        const keys = allOwnKeys ? Object.getOwnPropertyNames(obj) : Object.keys(obj);
        const len = keys.length;
        let key;
        for (i = 0; i < len; i++) {
          key = keys[i];
          fn.call(null, obj[key], key, obj);
        }
      }
    }
    __name(forEach, "forEach");
    function findKey(obj, key) {
      if (isBuffer(obj)) {
        return null;
      }
      key = key.toLowerCase();
      const keys = Object.keys(obj);
      let i = keys.length;
      let _key;
      while (i-- > 0) {
        _key = keys[i];
        if (key === _key.toLowerCase()) {
          return _key;
        }
      }
      return null;
    }
    __name(findKey, "findKey");
    var _global = (() => {
      if (typeof globalThis !== "undefined") return globalThis;
      return typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : global;
    })();
    var isContextDefined = /* @__PURE__ */ __name((context) => !isUndefined(context) && context !== _global, "isContextDefined");
    function merge(...objs) {
      const { caseless, skipUndefined } = isContextDefined(this) && this || {};
      const result = {};
      const lowerCaseKeys = caseless ? /* @__PURE__ */ Object.create(null) : null;
      const assignValue = /* @__PURE__ */ __name((val, key) => {
        if (key === "__proto__" || key === "constructor" || key === "prototype") {
          return;
        }
        let targetKey = key;
        if (lowerCaseKeys && typeof key === "string") {
          const lowerKey = key.toLowerCase();
          const knownKey = lowerCaseKeys[lowerKey];
          if (knownKey !== void 0 && hasOwnProperty(result, knownKey)) {
            targetKey = knownKey;
          } else {
            lowerCaseKeys[lowerKey] = key;
          }
        }
        const existing = hasOwnProperty(result, targetKey) ? result[targetKey] : void 0;
        if (isPlainObject(existing) && isPlainObject(val)) {
          result[targetKey] = merge(existing, val);
        } else if (isPlainObject(val)) {
          result[targetKey] = merge({}, val);
        } else if (isArray(val)) {
          result[targetKey] = val.slice();
        } else if (!skipUndefined || !isUndefined(val)) {
          result[targetKey] = val;
        }
      }, "assignValue");
      for (let i = 0, l = objs.length; i < l; i++) {
        const source = objs[i];
        if (!source || isBuffer(source)) {
          continue;
        }
        forEach(source, assignValue);
        if (typeof source !== "object" || isArray(source) || !Object.getOwnPropertySymbols) {
          continue;
        }
        const symbols = Object.getOwnPropertySymbols(source);
        for (let j = 0; j < symbols.length; j++) {
          const symbol = symbols[j];
          if (propertyIsEnumerable.call(source, symbol)) {
            assignValue(source[symbol], symbol);
          }
        }
      }
      return result;
    }
    __name(merge, "merge");
    var extend = /* @__PURE__ */ __name((a, b, thisArg, { allOwnKeys } = {}) => {
      forEach(
        b,
        (val, key) => {
          if (thisArg && isFunction$1(val)) {
            Object.defineProperty(a, key, {
              // Null-proto descriptor so a polluted Object.prototype.get cannot
              // hijack defineProperty's accessor-vs-data resolution.
              __proto__: null,
              value: bind(val, thisArg),
              writable: true,
              enumerable: true,
              configurable: true
            });
          } else {
            Object.defineProperty(a, key, {
              __proto__: null,
              value: val,
              writable: true,
              enumerable: true,
              configurable: true
            });
          }
        },
        { allOwnKeys }
      );
      return a;
    }, "extend");
    var stripBOM = /* @__PURE__ */ __name((content) => {
      if (content.charCodeAt(0) === 65279) {
        content = content.slice(1);
      }
      return content;
    }, "stripBOM");
    var inherits = /* @__PURE__ */ __name((constructor, superConstructor, props, descriptors) => {
      constructor.prototype = Object.create(superConstructor.prototype, descriptors);
      Object.defineProperty(constructor.prototype, "constructor", {
        __proto__: null,
        value: constructor,
        writable: true,
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(constructor, "super", {
        __proto__: null,
        value: superConstructor.prototype
      });
      props && Object.assign(constructor.prototype, props);
    }, "inherits");
    var toFlatObject = /* @__PURE__ */ __name((sourceObj, destObj, filter, propFilter) => {
      let props;
      let i;
      let prop;
      const merged = {};
      destObj = destObj || {};
      if (sourceObj == null) return destObj;
      do {
        props = Object.getOwnPropertyNames(sourceObj);
        i = props.length;
        while (i-- > 0) {
          prop = props[i];
          if ((!propFilter || propFilter(prop, sourceObj, destObj)) && !merged[prop]) {
            destObj[prop] = sourceObj[prop];
            merged[prop] = true;
          }
        }
        sourceObj = filter !== false && getPrototypeOf(sourceObj);
      } while (sourceObj && (!filter || filter(sourceObj, destObj)) && sourceObj !== Object.prototype);
      return destObj;
    }, "toFlatObject");
    var endsWith = /* @__PURE__ */ __name((str, searchString, position) => {
      str = String(str);
      if (position === void 0 || position > str.length) {
        position = str.length;
      }
      position -= searchString.length;
      const lastIndex = str.indexOf(searchString, position);
      return lastIndex !== -1 && lastIndex === position;
    }, "endsWith");
    var toArray = /* @__PURE__ */ __name((thing) => {
      if (!thing) return null;
      if (isArray(thing)) return thing;
      let i = thing.length;
      if (!Number.isSafeInteger(i) || i < 0 || i > 4294967295) return null;
      const indexes = /* @__PURE__ */ new Set();
      const seen = /* @__PURE__ */ new Set();
      let source = thing;
      while (source != null && indexes.size < i) {
        if (seen.has(source)) return null;
        seen.add(source);
        const prototype2 = getPrototypeOf(source);
        if (isPrototypeBoundary(source, prototype2, source === thing)) break;
        Object.getOwnPropertyNames(source).forEach((key) => {
          const index = +key;
          if (Number.isInteger(index) && index >= 0 && index < i && String(index) === key && hasOwnProperty(source, key)) {
            indexes.add(index);
          }
        });
        source = prototype2;
      }
      if (indexes.size !== i) return null;
      const arr = new Array(i);
      while (i-- > 0) {
        arr[i] = thing[i];
      }
      return arr;
    }, "toArray");
    var isTypedArray = /* @__PURE__ */ ((TypedArray) => {
      return (thing) => {
        return TypedArray && thing instanceof TypedArray;
      };
    })(typeof Uint8Array !== "undefined" && getPrototypeOf(Uint8Array));
    var forEachEntry = /* @__PURE__ */ __name((obj, fn) => {
      const generator = obj && obj[iterator];
      const _iterator = generator.call(obj);
      let result;
      while ((result = _iterator.next()) && !result.done) {
        const pair = result.value;
        fn.call(obj, pair[0], pair[1]);
      }
    }, "forEachEntry");
    var matchAll = /* @__PURE__ */ __name((regExp, str) => {
      let matches2;
      const arr = [];
      while ((matches2 = regExp.exec(str)) !== null) {
        arr.push(matches2);
      }
      return arr;
    }, "matchAll");
    var isHTMLForm = kindOfTest("HTMLFormElement");
    var toCamelCase = /* @__PURE__ */ __name((str) => {
      return str.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, /* @__PURE__ */ __name(function replacer(m, p1, p2) {
        return p1.toUpperCase() + p2;
      }, "replacer"));
    }, "toCamelCase");
    var { propertyIsEnumerable } = Object.prototype;
    var isRegExp = kindOfTest("RegExp");
    var reduceDescriptors = /* @__PURE__ */ __name((obj, reducer) => {
      const descriptors = Object.getOwnPropertyDescriptors(obj);
      const reducedDescriptors = {};
      forEach(descriptors, (descriptor, name) => {
        let ret;
        if ((ret = reducer(descriptor, name, obj)) !== false) {
          reducedDescriptors[name] = ret || descriptor;
        }
      });
      Object.defineProperties(obj, reducedDescriptors);
    }, "reduceDescriptors");
    var freezeMethods = /* @__PURE__ */ __name((obj) => {
      reduceDescriptors(obj, (descriptor, name) => {
        if (isFunction$1(obj) && ["arguments", "caller", "callee"].includes(name)) {
          return false;
        }
        const value = obj[name];
        if (!isFunction$1(value)) return;
        descriptor.enumerable = false;
        if ("writable" in descriptor) {
          descriptor.writable = false;
          return;
        }
        if (!descriptor.set) {
          descriptor.set = () => {
            throw Error("Can not rewrite read-only method '" + name + "'");
          };
        }
      });
    }, "freezeMethods");
    var toObjectSet = /* @__PURE__ */ __name((arrayOrString, delimiter) => {
      const obj = {};
      const define = /* @__PURE__ */ __name((arr) => {
        arr.forEach((value) => {
          obj[value] = true;
        });
      }, "define");
      isArray(arrayOrString) ? define(arrayOrString) : define(String(arrayOrString).split(delimiter));
      return obj;
    }, "toObjectSet");
    var noop = /* @__PURE__ */ __name(() => {
    }, "noop");
    var toFiniteNumber = /* @__PURE__ */ __name((value, defaultValue) => {
      return value != null && Number.isFinite(value = +value) ? value : defaultValue;
    }, "toFiniteNumber");
    function isSpecCompliantForm(thing) {
      return !!(thing && isFunction$1(thing.append) && thing[toStringTag] === "FormData" && thing[iterator]);
    }
    __name(isSpecCompliantForm, "isSpecCompliantForm");
    var toJSONObject = /* @__PURE__ */ __name((obj) => {
      const visited = /* @__PURE__ */ new WeakSet();
      const visit = /* @__PURE__ */ __name((source) => {
        if (isObject(source)) {
          if (visited.has(source)) {
            return;
          }
          if (isBuffer(source)) {
            return source;
          }
          if (!("toJSON" in source)) {
            visited.add(source);
            let target;
            if (isSet(source)) {
              target = [];
              for (const value of source) {
                const reducedValue = visit(value);
                !isUndefined(reducedValue) && target.push(reducedValue);
              }
            } else {
              target = isArray(source) ? [] : {};
              forEach(source, (value, key) => {
                const reducedValue = visit(value);
                !isUndefined(reducedValue) && (target[key] = reducedValue);
              });
            }
            visited.delete(source);
            return target;
          }
        }
        return source;
      }, "visit");
      return visit(obj);
    }, "toJSONObject");
    var isAsyncFn = kindOfTest("AsyncFunction");
    var isThenable = /* @__PURE__ */ __name((thing) => thing && (isObject(thing) || isFunction$1(thing)) && isFunction$1(thing.then) && isFunction$1(thing.catch), "isThenable");
    var _setImmediate = ((setImmediateSupported, postMessageSupported) => {
      if (setImmediateSupported) {
        return setImmediate;
      }
      return postMessageSupported ? ((token, callbacks) => {
        _global.addEventListener(
          "message",
          ({ source, data }) => {
            if (source === _global && data === token) {
              callbacks.length && callbacks.shift()();
            }
          },
          false
        );
        return (cb) => {
          callbacks.push(cb);
          _global.postMessage(token, "*");
        };
      })(`axios@${Math.random()}`, []) : (cb) => setTimeout(cb);
    })(typeof setImmediate === "function", isFunction$1(_global.postMessage));
    var asap = typeof queueMicrotask !== "undefined" ? queueMicrotask.bind(_global) : typeof process !== "undefined" && process.nextTick || _setImmediate;
    var isIterable = /* @__PURE__ */ __name((thing) => thing != null && isFunction$1(thing[iterator]), "isIterable");
    var isSafeIterable = /* @__PURE__ */ __name((thing) => thing != null && hasOwnInPrototypeChain(thing, iterator) && isIterable(thing), "isSafeIterable");
    var utils$1 = {
      isArray,
      isArrayBuffer,
      isBuffer,
      isFormData,
      isArrayBufferView,
      isString,
      isNumber,
      isBoolean,
      isObject,
      isPlainObject,
      isEmptyObject,
      isReadableStream,
      isRequest,
      isResponse,
      isHeaders,
      isUndefined,
      isDate,
      isFile,
      isReactNativeBlob,
      isReactNative,
      isBlob,
      isRegExp,
      isFunction: isFunction$1,
      isStream,
      isURLSearchParams,
      isTypedArray,
      isFileList,
      forEach,
      merge,
      extend,
      trim,
      stripBOM,
      inherits,
      toFlatObject,
      kindOf,
      kindOfTest,
      endsWith,
      toArray,
      forEachEntry,
      matchAll,
      isHTMLForm,
      hasOwnProperty,
      hasOwnProp: hasOwnProperty,
      // an alias to avoid ESLint no-prototype-builtins detection
      hasOwnInPrototypeChain,
      getSafeProp,
      toSafeFlatObject,
      reduceDescriptors,
      freezeMethods,
      toObjectSet,
      toCamelCase,
      noop,
      toFiniteNumber,
      findKey,
      global: _global,
      isContextDefined,
      isSpecCompliantForm,
      toJSONObject,
      isAsyncFn,
      isThenable,
      setImmediate: _setImmediate,
      asap,
      isIterable,
      isSafeIterable
    };
    var ignoreDuplicateOf = utils$1.toObjectSet([
      "age",
      "authorization",
      "content-length",
      "content-type",
      "etag",
      "expires",
      "from",
      "host",
      "if-modified-since",
      "if-unmodified-since",
      "last-modified",
      "location",
      "max-forwards",
      "proxy-authorization",
      "referer",
      "retry-after",
      "user-agent"
    ]);
    var parseHeaders = /* @__PURE__ */ __name((rawHeaders) => {
      const parsed = /* @__PURE__ */ Object.create(null);
      let key;
      let val;
      let i;
      rawHeaders && rawHeaders.split("\n").forEach(/* @__PURE__ */ __name(function parser(line) {
        i = line.indexOf(":");
        key = line.substring(0, i).trim().toLowerCase();
        val = line.substring(i + 1).trim();
        const hasKey = utils$1.hasOwnProp(parsed, key);
        if (!key || hasKey && utils$1.hasOwnProp(ignoreDuplicateOf, key)) {
          return;
        }
        if (key === "set-cookie") {
          if (hasKey) {
            parsed[key].push(val);
          } else {
            parsed[key] = [val];
          }
        } else {
          parsed[key] = hasKey ? parsed[key] + ", " + val : val;
        }
      }, "parser"));
      return parsed;
    }, "parseHeaders");
    function trimSPorHTAB(str) {
      let start = 0;
      let end = str.length;
      while (start < end) {
        const code = str.charCodeAt(start);
        if (code !== 9 && code !== 32) {
          break;
        }
        start += 1;
      }
      while (end > start) {
        const code = str.charCodeAt(end - 1);
        if (code !== 9 && code !== 32) {
          break;
        }
        end -= 1;
      }
      return start === 0 && end === str.length ? str : str.slice(start, end);
    }
    __name(trimSPorHTAB, "trimSPorHTAB");
    var INVALID_UNICODE_HEADER_VALUE_CHARS = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g");
    var INVALID_BYTE_STRING_HEADER_VALUE_CHARS = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
    function sanitizeValue(value, invalidChars) {
      if (utils$1.isArray(value)) {
        return value.map((item) => sanitizeValue(item, invalidChars));
      }
      return trimSPorHTAB(String(value).replace(invalidChars, ""));
    }
    __name(sanitizeValue, "sanitizeValue");
    var sanitizeHeaderValue = /* @__PURE__ */ __name((value) => sanitizeValue(value, INVALID_UNICODE_HEADER_VALUE_CHARS), "sanitizeHeaderValue");
    var sanitizeByteStringHeaderValue = /* @__PURE__ */ __name((value) => sanitizeValue(value, INVALID_BYTE_STRING_HEADER_VALUE_CHARS), "sanitizeByteStringHeaderValue");
    function toByteStringHeaderObject(headers) {
      const byteStringHeaders = /* @__PURE__ */ Object.create(null);
      utils$1.forEach(headers.toJSON(), (value, header) => {
        byteStringHeaders[header] = sanitizeByteStringHeaderValue(value);
      });
      return byteStringHeaders;
    }
    __name(toByteStringHeaderObject, "toByteStringHeaderObject");
    var $internals$1 = /* @__PURE__ */ Symbol("internals");
    function normalizeHeader(header) {
      return header && String(header).trim().toLowerCase();
    }
    __name(normalizeHeader, "normalizeHeader");
    function normalizeValue(value) {
      if (value === false || value == null) {
        return value;
      }
      return utils$1.isArray(value) ? value.map(normalizeValue) : sanitizeHeaderValue(String(value));
    }
    __name(normalizeValue, "normalizeValue");
    function parseTokens(str) {
      const tokens = /* @__PURE__ */ Object.create(null);
      const tokensRE = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
      let match;
      while (match = tokensRE.exec(str)) {
        tokens[match[1]] = match[2];
      }
      return tokens;
    }
    __name(parseTokens, "parseTokens");
    var parameterNameRE = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
    function trimOWS(value) {
      let start = 0;
      let end = value.length;
      while (start < end) {
        const code = value.charCodeAt(start);
        if (code !== 9 && code !== 32) {
          break;
        }
        start += 1;
      }
      while (end > start) {
        const code = value.charCodeAt(end - 1);
        if (code !== 9 && code !== 32) {
          break;
        }
        end -= 1;
      }
      return start === 0 && end === value.length ? value : value.slice(start, end);
    }
    __name(trimOWS, "trimOWS");
    function decodeQuotedString(value) {
      const last = value.length - 1;
      if (last < 1 || value.charCodeAt(0) !== 34 || value.charCodeAt(last) !== 34) {
        return value;
      }
      let decoded = "";
      for (let i = 1; i < last; i++) {
        const code = value.charCodeAt(i);
        if (code === 34) {
          return value;
        }
        if (code === 92) {
          i += 1;
          if (i >= last) {
            return value;
          }
        }
        decoded += value[i];
      }
      return decoded;
    }
    __name(decodeQuotedString, "decodeQuotedString");
    function parseParameters(value) {
      const parameters = /* @__PURE__ */ Object.create(null);
      const str = String(value);
      let start = 0;
      let quoted = false;
      let escaped = false;
      function parseParameter(end) {
        const part = trimOWS(str.slice(start, end));
        const equals = part.indexOf("=");
        if (equals < 1) {
          return;
        }
        const name = trimOWS(part.slice(0, equals));
        if (!parameterNameRE.test(name)) {
          return;
        }
        const normalizedName = name.toLowerCase();
        if (normalizedName === "__proto__" || normalizedName === "constructor" || normalizedName === "prototype") {
          return;
        }
        const parameterValue = trimOWS(part.slice(equals + 1));
        parameters[normalizedName] = decodeQuotedString(parameterValue);
      }
      __name(parseParameter, "parseParameter");
      for (let i = 0; i < str.length; i++) {
        const code = str.charCodeAt(i);
        if (quoted) {
          if (escaped) {
            escaped = false;
          } else if (code === 92) {
            escaped = true;
          } else if (code === 34) {
            quoted = false;
          }
        } else if (code === 34) {
          quoted = true;
        } else if (code === 44 || code === 59) {
          parseParameter(i);
          start = i + 1;
        }
      }
      parseParameter(str.length);
      return parameters;
    }
    __name(parseParameters, "parseParameters");
    var isValidHeaderName = /* @__PURE__ */ __name((str) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(str.trim()), "isValidHeaderName");
    var PROTO_HEADER_SLOT = "__Proto__";
    var headerSlot = /* @__PURE__ */ __name((name) => name === "__proto__" ? PROTO_HEADER_SLOT : name, "headerSlot");
    function matchHeaderValue(context, value, header, filter, isHeaderNameFilter) {
      if (utils$1.isFunction(filter)) {
        return filter.call(context, value, header);
      }
      if (isHeaderNameFilter) {
        value = header;
      }
      if (!utils$1.isString(value)) return;
      if (utils$1.isString(filter)) {
        return value.indexOf(filter) !== -1;
      }
      if (utils$1.isRegExp(filter)) {
        return filter.test(value);
      }
    }
    __name(matchHeaderValue, "matchHeaderValue");
    function formatHeader(header) {
      return header.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (w, char, str) => {
        return char.toUpperCase() + str;
      });
    }
    __name(formatHeader, "formatHeader");
    function buildAccessors(obj, header) {
      const accessorName = utils$1.toCamelCase(" " + header);
      ["get", "set", "has"].forEach((methodName) => {
        Object.defineProperty(obj, methodName + accessorName, {
          // Null-proto descriptor so a polluted Object.prototype.get cannot turn
          // this data descriptor into an accessor descriptor on the way in.
          __proto__: null,
          value: /* @__PURE__ */ __name(function(arg1, arg2, arg3) {
            return this[methodName].call(this, header, arg1, arg2, arg3);
          }, "value"),
          configurable: true
        });
      });
    }
    __name(buildAccessors, "buildAccessors");
    var AxiosHeaders = class {
      static {
        __name(this, "AxiosHeaders");
      }
      constructor(headers) {
        headers && this.set(headers);
      }
      set(header, valueOrRewrite, rewrite) {
        const self2 = this;
        function setHeader(_value, _header, _rewrite) {
          const lHeader = normalizeHeader(_header);
          if (!lHeader) {
            return;
          }
          const key = utils$1.findKey(self2, lHeader);
          if (!key || self2[key] === void 0 || _rewrite === true || _rewrite === void 0 && self2[key] !== false) {
            self2[headerSlot(key || _header)] = normalizeValue(_value);
          }
        }
        __name(setHeader, "setHeader");
        const setHeaders = /* @__PURE__ */ __name((headers, _rewrite) => utils$1.forEach(headers, (_value, _header) => setHeader(_value, _header, _rewrite)), "setHeaders");
        if (utils$1.isPlainObject(header) || header instanceof this.constructor) {
          setHeaders(header, valueOrRewrite);
        } else if (utils$1.isString(header) && (header = header.trim()) && !isValidHeaderName(header)) {
          setHeaders(parseHeaders(header), valueOrRewrite);
        } else if (utils$1.isObject(header) && utils$1.isSafeIterable(header)) {
          let obj = /* @__PURE__ */ Object.create(null), dest, key;
          for (const entry of header) {
            if (!utils$1.isArray(entry)) {
              throw new TypeError("Object iterator must return a key-value pair");
            }
            key = entry[0];
            if (utils$1.hasOwnProp(obj, key)) {
              dest = obj[key];
              obj[key] = utils$1.isArray(dest) ? [...dest, entry[1]] : [dest, entry[1]];
            } else {
              obj[key] = entry[1];
            }
          }
          setHeaders(obj, valueOrRewrite);
        } else {
          header != null && setHeader(valueOrRewrite, header, rewrite);
        }
        return this;
      }
      get(header, parser) {
        header = normalizeHeader(header);
        if (header) {
          const key = utils$1.findKey(this, header);
          if (key) {
            const value = this[key];
            if (!parser) {
              return value;
            }
            if (parser === true) {
              return parseTokens(value);
            }
            if (utils$1.isFunction(parser)) {
              return parser.call(this, value, key);
            }
            if (utils$1.isRegExp(parser)) {
              return parser.exec(value);
            }
            throw new TypeError("parser must be boolean|regexp|function");
          }
        }
      }
      has(header, matcher) {
        header = normalizeHeader(header);
        if (header) {
          const key = utils$1.findKey(this, header);
          return !!(key && this[key] !== void 0 && (!matcher || matchHeaderValue(this, this[key], key, matcher)));
        }
        return false;
      }
      delete(header, matcher) {
        const self2 = this;
        let deleted = false;
        function deleteHeader(_header) {
          _header = normalizeHeader(_header);
          if (_header) {
            const key = utils$1.findKey(self2, _header);
            if (key && (!matcher || matchHeaderValue(self2, self2[key], key, matcher))) {
              delete self2[key];
              deleted = true;
            }
          }
        }
        __name(deleteHeader, "deleteHeader");
        if (utils$1.isArray(header)) {
          header.forEach(deleteHeader);
        } else {
          deleteHeader(header);
        }
        return deleted;
      }
      clear(matcher) {
        const keys = Object.keys(this);
        let i = keys.length;
        let deleted = false;
        while (i--) {
          const key = keys[i];
          if (!matcher || matchHeaderValue(this, this[key], key, matcher, true)) {
            delete this[key];
            deleted = true;
          }
        }
        return deleted;
      }
      normalize(format) {
        const self2 = this;
        const headers = /* @__PURE__ */ Object.create(null);
        utils$1.forEach(this, (value, header) => {
          const key = utils$1.findKey(headers, header);
          if (key) {
            self2[key] = normalizeValue(value);
            delete self2[header];
            return;
          }
          const normalized = headerSlot(format ? formatHeader(header) : String(header).trim());
          if (normalized !== header) {
            delete self2[header];
          }
          self2[normalized] = normalizeValue(value);
          headers[normalized] = true;
        });
        return this;
      }
      concat(...targets) {
        return this.constructor.concat(this, ...targets);
      }
      toJSON(asStrings) {
        const obj = /* @__PURE__ */ Object.create(null);
        utils$1.forEach(this, (value, header) => {
          value != null && value !== false && (obj[header] = asStrings && utils$1.isArray(value) ? value.join(", ") : value);
        });
        return obj;
      }
      [Symbol.iterator]() {
        return Object.entries(this.toJSON())[Symbol.iterator]();
      }
      toString() {
        return Object.entries(this.toJSON()).map(([header, value]) => header + ": " + value).join("\n");
      }
      getSetCookie() {
        const value = this.get("set-cookie");
        return utils$1.isArray(value) ? value : value == null || value === false ? [] : [value];
      }
      get [Symbol.toStringTag]() {
        return "AxiosHeaders";
      }
      static from(thing) {
        return thing instanceof this ? thing : new this(thing);
      }
      static parseParameters(value) {
        return parseParameters(value);
      }
      static concat(first, ...targets) {
        const computed = new this(first);
        targets.forEach((target) => computed.set(target));
        return computed;
      }
      static accessor(header) {
        const internals = this[$internals$1] = this[$internals$1] = {
          accessors: {}
        };
        const accessors = internals.accessors;
        const prototype2 = this.prototype;
        function defineAccessor(_header) {
          const lHeader = normalizeHeader(_header);
          if (!accessors[lHeader]) {
            buildAccessors(prototype2, _header);
            accessors[lHeader] = true;
          }
        }
        __name(defineAccessor, "defineAccessor");
        utils$1.isArray(header) ? header.forEach(defineAccessor) : defineAccessor(header);
        return this;
      }
    };
    AxiosHeaders.accessor([
      "Content-Type",
      "Content-Length",
      "Content-Encoding",
      "Accept",
      "Accept-Encoding",
      "User-Agent",
      "Authorization"
    ]);
    utils$1.reduceDescriptors(AxiosHeaders.prototype, ({ value }, key) => {
      let mapped = key[0].toUpperCase() + key.slice(1);
      return {
        get: /* @__PURE__ */ __name(() => value, "get"),
        set(headerValue) {
          this[mapped] = headerValue;
        }
      };
    });
    utils$1.freezeMethods(AxiosHeaders);
    var REDACTED = "[REDACTED ****]";
    function hasOwnOrPrototypeToJSON(source) {
      if (utils$1.hasOwnProp(source, "toJSON")) {
        return true;
      }
      let prototype2 = Object.getPrototypeOf(source);
      while (prototype2 && prototype2 !== Object.prototype) {
        if (utils$1.hasOwnProp(prototype2, "toJSON")) {
          return true;
        }
        prototype2 = Object.getPrototypeOf(prototype2);
      }
      return false;
    }
    __name(hasOwnOrPrototypeToJSON, "hasOwnOrPrototypeToJSON");
    function redactConfig(config, redactKeys) {
      const lowerKeys = new Set(redactKeys.map((k) => String(k).toLowerCase()));
      const seen = [];
      const visit = /* @__PURE__ */ __name((source) => {
        if (source === null || typeof source !== "object") return source;
        if (utils$1.isBuffer(source)) return source;
        if (seen.indexOf(source) !== -1) return void 0;
        if (source instanceof AxiosHeaders) {
          source = source.toJSON();
        }
        seen.push(source);
        let result;
        if (utils$1.isArray(source)) {
          result = [];
          source.forEach((v, i) => {
            const reducedValue = visit(v);
            if (!utils$1.isUndefined(reducedValue)) {
              result[i] = reducedValue;
            }
          });
        } else {
          if (!utils$1.isPlainObject(source) && hasOwnOrPrototypeToJSON(source)) {
            seen.pop();
            return source;
          }
          result = /* @__PURE__ */ Object.create(null);
          for (const [key, value] of Object.entries(source)) {
            const reducedValue = lowerKeys.has(key.toLowerCase()) ? REDACTED : visit(value);
            if (!utils$1.isUndefined(reducedValue)) {
              result[key] = reducedValue;
            }
          }
        }
        seen.pop();
        return result;
      }, "visit");
      return visit(config);
    }
    __name(redactConfig, "redactConfig");
    function stringifySafely$1(value) {
      try {
        return String(value);
      } catch (err) {
        return "";
      }
    }
    __name(stringifySafely$1, "stringifySafely$1");
    function aggregateErrorMessage(error) {
      const message = error.errors.map((entry) => {
        try {
          return entry && entry.message ? stringifySafely$1(entry.message) : stringifySafely$1(entry);
        } catch (err) {
          return "";
        }
      }).filter(Boolean).join("; ");
      return message || error.name || "AggregateError";
    }
    __name(aggregateErrorMessage, "aggregateErrorMessage");
    var CAUSED_BY_SEPARATOR = "\nCaused by: ";
    var $causeStack = /* @__PURE__ */ Symbol("causeStack");
    function getCauseStackIndex(error, stack) {
      const causeStack = utils$1.hasOwnProp(error, $causeStack) && error[$causeStack];
      return causeStack && stack.endsWith(causeStack) ? stack.length - causeStack.length : -1;
    }
    __name(getCauseStackIndex, "getCauseStackIndex");
    function appendCauseStack(target, source) {
      try {
        const sourceStack = source && source.stack;
        if (typeof sourceStack !== "string" || !sourceStack) {
          return;
        }
        const targetStack = target.stack;
        if (typeof targetStack !== "string" || !targetStack) {
          return;
        }
        const causeStack = CAUSED_BY_SEPARATOR + sourceStack;
        target.stack = targetStack + causeStack;
        Object.defineProperty(target, $causeStack, { __proto__: null, value: causeStack });
      } catch (e) {
      }
    }
    __name(appendCauseStack, "appendCauseStack");
    var AxiosError = class _AxiosError extends Error {
      static {
        __name(this, "AxiosError");
      }
      static from(error, code, config, request, response, customProps) {
        let message = error.message;
        if (!message && utils$1.isArray(error.errors) && error.errors.length) {
          message = aggregateErrorMessage(error);
        }
        const axiosError = new _AxiosError(message, code || error.code, config, request, response);
        Object.defineProperty(axiosError, "cause", {
          __proto__: null,
          value: error,
          writable: true,
          enumerable: false,
          configurable: true
        });
        axiosError.name = error.name;
        appendCauseStack(axiosError, error);
        if (error.status != null && axiosError.status == null) {
          axiosError.status = error.status;
        }
        customProps && Object.assign(axiosError, customProps);
        return axiosError;
      }
      /**
       * Create an Error with the specified message, config, error code, request and response.
       *
       * @param {string} message The error message.
       * @param {string} [code] The error code (for example, 'ECONNABORTED').
       * @param {Object} [config] The config.
       * @param {Object} [request] The request.
       * @param {Object} [response] The response.
       *
       * @returns {Error} The created error.
       */
      constructor(message, code, config, request, response) {
        super(message);
        Object.defineProperty(this, "message", {
          // Null-proto descriptor so a polluted Object.prototype.get cannot turn
          // this data descriptor into an accessor descriptor on the way in.
          __proto__: null,
          value: message,
          enumerable: true,
          writable: true,
          configurable: true
        });
        this.name = "AxiosError";
        this.isAxiosError = true;
        code && (this.code = code);
        config && (this.config = config);
        request && (this.request = request);
        if (response) {
          this.response = response;
          this.status = response.status;
        }
      }
      toJSON() {
        const config = this.config;
        const redactKeys = config && utils$1.hasOwnProp(config, "redact") ? config.redact : void 0;
        const serializedConfig = utils$1.isArray(redactKeys) && redactKeys.length > 0 ? redactConfig(config, redactKeys) : utils$1.toJSONObject(config);
        return {
          // Standard
          message: this.message,
          name: this.name,
          // Microsoft
          description: this.description,
          number: this.number,
          // Mozilla
          fileName: this.fileName,
          lineNumber: this.lineNumber,
          columnNumber: this.columnNumber,
          stack: this.stack,
          // Axios
          config: serializedConfig,
          code: this.code,
          status: this.status
        };
      }
    };
    AxiosError.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
    AxiosError.ERR_BAD_OPTION = "ERR_BAD_OPTION";
    AxiosError.ECONNABORTED = "ECONNABORTED";
    AxiosError.ETIMEDOUT = "ETIMEDOUT";
    AxiosError.ECONNREFUSED = "ECONNREFUSED";
    AxiosError.ERR_NETWORK = "ERR_NETWORK";
    AxiosError.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
    AxiosError.ERR_DEPRECATED = "ERR_DEPRECATED";
    AxiosError.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
    AxiosError.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
    AxiosError.ERR_CANCELED = "ERR_CANCELED";
    AxiosError.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
    AxiosError.ERR_INVALID_URL = "ERR_INVALID_URL";
    AxiosError.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
    var httpAdapter = null;
    var DEFAULT_FORM_DATA_MAX_DEPTH = 100;
    function isVisitable(thing) {
      return utils$1.isPlainObject(thing) || utils$1.isArray(thing);
    }
    __name(isVisitable, "isVisitable");
    function removeBrackets(key) {
      return utils$1.endsWith(key, "[]") ? key.slice(0, -2) : key;
    }
    __name(removeBrackets, "removeBrackets");
    function renderKey(path, key, dots) {
      if (!path) return key;
      return path.concat(key).map(/* @__PURE__ */ __name(function each(token, i) {
        token = removeBrackets(token);
        return !dots && i ? "[" + token + "]" : token;
      }, "each")).join(dots ? "." : "");
    }
    __name(renderKey, "renderKey");
    function isFlatArray(arr) {
      return utils$1.isArray(arr) && !arr.some(isVisitable);
    }
    __name(isFlatArray, "isFlatArray");
    var predicates = utils$1.toFlatObject(utils$1, {}, null, /* @__PURE__ */ __name(function filter(prop) {
      return /^is[A-Z]/.test(prop);
    }, "filter"));
    function toFormData(obj, formData, options) {
      if (!utils$1.isObject(obj)) {
        throw new TypeError("target must be an object");
      }
      formData = formData || new FormData();
      const option = /* @__PURE__ */ __name((name, fallback) => {
        const value = utils$1.getSafeProp(options, name);
        return utils$1.isUndefined(value) ? fallback : value;
      }, "option");
      const metaTokens = option("metaTokens", true);
      const visitor = option("visitor") || defaultVisitor;
      const dots = option("dots", false);
      const indexes = option("indexes", false);
      const _Blob = option("Blob") || typeof Blob !== "undefined" && Blob;
      const maxDepth = option("maxDepth", DEFAULT_FORM_DATA_MAX_DEPTH);
      const useBlob = _Blob && utils$1.isSpecCompliantForm(formData);
      const stack = [];
      if (!utils$1.isFunction(visitor)) {
        throw new TypeError("visitor must be a function");
      }
      function convertValue(value) {
        if (value === null) return "";
        if (utils$1.isDate(value)) {
          return value.toISOString();
        }
        if (utils$1.isBoolean(value)) {
          return value.toString();
        }
        if (!useBlob && utils$1.isBlob(value)) {
          throw new AxiosError("Blob is not supported. Use a Buffer instead.");
        }
        if (utils$1.isArrayBuffer(value) || utils$1.isTypedArray(value)) {
          if (useBlob && typeof _Blob === "function") {
            return new _Blob([value]);
          }
          throw new AxiosError(
            "Blob is not supported. Use a Buffer instead.",
            AxiosError.ERR_NOT_SUPPORT
          );
        }
        return value;
      }
      __name(convertValue, "convertValue");
      function throwIfMaxDepthExceeded(depth) {
        if (depth > maxDepth) {
          throw new AxiosError(
            "Object is too deeply nested (" + depth + " levels). Max depth: " + maxDepth,
            AxiosError.ERR_FORM_DATA_DEPTH_EXCEEDED
          );
        }
      }
      __name(throwIfMaxDepthExceeded, "throwIfMaxDepthExceeded");
      function stringifyWithDepthLimit(value, depth) {
        if (maxDepth === Infinity) {
          return JSON.stringify(value);
        }
        const ancestors = [];
        return JSON.stringify(value, /* @__PURE__ */ __name(function limitDepth(_key, currentValue) {
          if (!utils$1.isObject(currentValue)) {
            return currentValue;
          }
          while (ancestors.length && ancestors[ancestors.length - 1] !== this) {
            ancestors.pop();
          }
          ancestors.push(currentValue);
          throwIfMaxDepthExceeded(depth + ancestors.length - 1);
          return currentValue;
        }, "limitDepth"));
      }
      __name(stringifyWithDepthLimit, "stringifyWithDepthLimit");
      function defaultVisitor(value, key, path) {
        let arr = value;
        if (utils$1.isReactNative(formData) && utils$1.isReactNativeBlob(value)) {
          formData.append(renderKey(path, key, dots), convertValue(value));
          return false;
        }
        if (value && !path && typeof value === "object") {
          if (utils$1.endsWith(key, "{}")) {
            key = metaTokens ? key : key.slice(0, -2);
            value = stringifyWithDepthLimit(value, 1);
          } else if (utils$1.isArray(value) && isFlatArray(value) || (utils$1.isFileList(value) || utils$1.endsWith(key, "[]")) && (arr = utils$1.toArray(value))) {
            key = removeBrackets(key);
            arr.forEach(/* @__PURE__ */ __name(function each(el, index) {
              !(utils$1.isUndefined(el) || el === null) && formData.append(
                // eslint-disable-next-line no-nested-ternary
                indexes === true ? renderKey([key], index, dots) : indexes === null ? key : key + "[]",
                convertValue(el)
              );
            }, "each"));
            return false;
          }
        }
        if (isVisitable(value)) {
          return true;
        }
        formData.append(renderKey(path, key, dots), convertValue(value));
        return false;
      }
      __name(defaultVisitor, "defaultVisitor");
      const exposedHelpers = Object.assign(predicates, {
        defaultVisitor,
        convertValue,
        isVisitable
      });
      function build(value, path, depth = 0) {
        if (utils$1.isUndefined(value)) return;
        throwIfMaxDepthExceeded(depth);
        if (stack.indexOf(value) !== -1) {
          throw new Error("Circular reference detected in " + path.join("."));
        }
        stack.push(value);
        utils$1.forEach(value, /* @__PURE__ */ __name(function each(el, key) {
          const result = !(utils$1.isUndefined(el) || el === null) && visitor.call(formData, el, utils$1.isString(key) ? key.trim() : key, path, exposedHelpers);
          if (result === true) {
            build(el, path ? path.concat(key) : [key], depth + 1);
          }
        }, "each"));
        stack.pop();
      }
      __name(build, "build");
      if (!utils$1.isObject(obj)) {
        throw new TypeError("data must be an object");
      }
      build(obj);
      return formData;
    }
    __name(toFormData, "toFormData");
    function encode$1(str) {
      const charMap = {
        "!": "%21",
        "'": "%27",
        "(": "%28",
        ")": "%29",
        "~": "%7E",
        "%20": "+"
      };
      return encodeURIComponent(str).replace(/[!'()~]|%20/g, /* @__PURE__ */ __name(function replacer(match) {
        return charMap[match];
      }, "replacer"));
    }
    __name(encode$1, "encode$1");
    function AxiosURLSearchParams(params, options) {
      this._pairs = [];
      params && toFormData(params, this, options);
    }
    __name(AxiosURLSearchParams, "AxiosURLSearchParams");
    var prototype = AxiosURLSearchParams.prototype;
    prototype.append = /* @__PURE__ */ __name(function append(name, value) {
      this._pairs.push([name, value]);
    }, "append");
    prototype.toString = /* @__PURE__ */ __name(function toString2(encoder) {
      const _encode = encoder ? (value) => encoder.call(this, value, encode$1) : encode$1;
      return this._pairs.map(/* @__PURE__ */ __name(function each(pair) {
        return _encode(pair[0]) + "=" + _encode(pair[1]);
      }, "each"), "").join("&");
    }, "toString");
    function encode(val) {
      return encodeURIComponent(val).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
    }
    __name(encode, "encode");
    function buildURL(url, params, options) {
      if (!params) {
        return url;
      }
      url = url || "";
      const _options = utils$1.isFunction(options) ? {
        serialize: options
      } : options;
      const _encode = utils$1.getSafeProp(_options, "encode") || encode;
      const serializeFn = utils$1.getSafeProp(_options, "serialize");
      let serializedParams;
      if (serializeFn) {
        serializedParams = serializeFn(params, _options);
      } else {
        serializedParams = utils$1.isURLSearchParams(params) ? params.toString() : new AxiosURLSearchParams(params, _options).toString(_encode);
      }
      if (serializedParams) {
        const hashmarkIndex = url.indexOf("#");
        if (hashmarkIndex !== -1) {
          url = url.slice(0, hashmarkIndex);
        }
        url += (url.indexOf("?") === -1 ? "?" : "&") + serializedParams;
      }
      return url;
    }
    __name(buildURL, "buildURL");
    var $internals = /* @__PURE__ */ Symbol("internals");
    function countHandlers(handlers) {
      return handlers ? handlers.length : 0;
    }
    __name(countHandlers, "countHandlers");
    function trimHandlers(handlers) {
      if (!handlers) {
        return;
      }
      while (handlers.length && handlers[handlers.length - 1] === null) {
        handlers.pop();
      }
    }
    __name(trimHandlers, "trimHandlers");
    function normalizeHandlerId(id) {
      if (typeof id === "string" && id !== "" && String(Number(id)) === id) {
        return Number(id);
      }
      return id;
    }
    __name(normalizeHandlerId, "normalizeHandlerId");
    function syncHandlerEntries(manager, internals) {
      const handlers = manager.handlers;
      const length = countHandlers(handlers);
      if (handlers !== internals.handlersRef) {
        internals.handlersRef = handlers;
        internals.handlerEntries.clear();
      } else if (length !== internals.handlersLength) {
        if (!length) {
          internals.handlerEntries.clear();
        } else {
          internals.handlerEntries.forEach(/* @__PURE__ */ __name(function removeStaleEntry(entry, id) {
            if (handlers[entry.index] !== entry.handler) {
              internals.handlerEntries.delete(id);
            }
          }, "removeStaleEntry"));
        }
      }
      internals.handlersLength = length;
    }
    __name(syncHandlerEntries, "syncHandlerEntries");
    var InterceptorManager = class {
      static {
        __name(this, "InterceptorManager");
      }
      constructor() {
        this.handlers = [];
        this[$internals] = {
          handlersRef: this.handlers,
          handlersLength: this.handlers.length,
          handlerEntries: /* @__PURE__ */ new Map(),
          iterationDepth: 0,
          nextId: 0
        };
      }
      /**
       * Add a new interceptor to the stack
       *
       * @param {Function} fulfilled The function to handle `then` for a `Promise`
       * @param {Function} rejected The function to handle `reject` for a `Promise`
       * @param {Object} options The options for the interceptor, synchronous and runWhen
       *
       * @return {Number} An ID used to remove interceptor later
       */
      use(fulfilled, rejected, options) {
        const handler = {
          fulfilled,
          rejected,
          // Options from a class or template object are read as usual; a value
          // only inherited from Object.prototype is ignored.
          synchronous: options && utils$1.hasOwnInPrototypeChain(options, "synchronous") ? options.synchronous : false,
          runWhen: options && utils$1.hasOwnInPrototypeChain(options, "runWhen") ? options.runWhen : null
        };
        const internals = this[$internals];
        if (this.handlers == null) {
          this.handlers = [];
        }
        syncHandlerEntries(this, internals);
        const id = internals.nextId++;
        this.handlers.push(handler);
        internals.handlerEntries.set(id, {
          handler,
          index: this.handlers.length - 1
        });
        internals.handlersLength = this.handlers.length;
        return id;
      }
      /**
       * Remove an interceptor from the stack
       *
       * @param {Number} id The ID that was returned by `use`
       *
       * @returns {void}
       */
      eject(id) {
        const internals = this[$internals];
        syncHandlerEntries(this, internals);
        const handlerId = normalizeHandlerId(id);
        const entry = internals.handlerEntries.get(handlerId);
        if (entry) {
          internals.handlerEntries.delete(handlerId);
          if (this.handlers[entry.index] !== entry.handler) {
            return;
          }
          this.handlers[entry.index] = null;
          if (!internals.iterationDepth) {
            trimHandlers(this.handlers);
            internals.handlersLength = this.handlers.length;
          }
        }
      }
      /**
       * Clear all interceptors from the stack
       *
       * @returns {void}
       */
      clear() {
        if (this.handlers) {
          this.handlers = [];
          syncHandlerEntries(this, this[$internals]);
        }
      }
      /**
       * Iterate over all the registered interceptors
       *
       * This method is particularly useful for skipping over any
       * interceptors that may have become `null` calling `eject`.
       *
       * @param {Function} fn The function to call for each interceptor
       *
       * @returns {void}
       */
      forEach(fn) {
        const internals = this[$internals];
        syncHandlerEntries(this, internals);
        internals.iterationDepth++;
        try {
          utils$1.forEach(this.handlers, /* @__PURE__ */ __name(function forEachHandler(h) {
            if (h !== null) {
              fn(h);
            }
          }, "forEachHandler"));
        } finally {
          if (!--internals.iterationDepth) {
            syncHandlerEntries(this, internals);
            trimHandlers(this.handlers);
            internals.handlersLength = countHandlers(this.handlers);
          }
        }
      }
    };
    var transitionalDefaults = {
      silentJSONParsing: true,
      forcedJSONParsing: true,
      clarifyTimeoutError: false,
      legacyInterceptorReqResOrdering: true,
      advertiseZstdAcceptEncoding: false,
      validateStatusUndefinedResolves: true,
      encodeBasicAuthUsername: false
    };
    var URLSearchParams$1 = typeof URLSearchParams !== "undefined" ? URLSearchParams : AxiosURLSearchParams;
    var FormData$1 = typeof FormData !== "undefined" ? FormData : null;
    var Blob$1 = typeof Blob !== "undefined" ? Blob : null;
    var platform$1 = {
      isBrowser: true,
      classes: {
        URLSearchParams: URLSearchParams$1,
        FormData: FormData$1,
        Blob: Blob$1
      },
      protocols: ["http", "https", "file", "blob", "url", "data"]
    };
    var hasBrowserEnv = typeof window !== "undefined" && typeof document !== "undefined";
    var _navigator = typeof navigator === "object" && navigator || void 0;
    var hasStandardBrowserEnv = hasBrowserEnv && (!_navigator || ["ReactNative", "NativeScript", "NS"].indexOf(_navigator.product) < 0);
    var hasStandardBrowserWebWorkerEnv = (() => {
      return typeof WorkerGlobalScope !== "undefined" && // eslint-disable-next-line no-undef
      self instanceof WorkerGlobalScope && typeof self.importScripts === "function";
    })();
    var origin = hasBrowserEnv && window.location.href || "http://localhost";
    var utils = /* @__PURE__ */ Object.freeze({
      __proto__: null,
      hasBrowserEnv,
      hasStandardBrowserEnv,
      hasStandardBrowserWebWorkerEnv,
      navigator: _navigator,
      origin
    });
    var platform = {
      ...utils,
      ...platform$1
    };
    function toURLEncodedForm(data, options) {
      return toFormData(data, new platform.classes.URLSearchParams(), {
        visitor: /* @__PURE__ */ __name(function(value, key, path, helpers) {
          if (platform.isNode && utils$1.isBuffer(value)) {
            this.append(key, value.toString("base64"));
            return false;
          }
          return helpers.defaultVisitor.apply(this, arguments);
        }, "visitor"),
        ...options
      });
    }
    __name(toURLEncodedForm, "toURLEncodedForm");
    var MAX_DEPTH = DEFAULT_FORM_DATA_MAX_DEPTH;
    function throwIfDepthExceeded(index) {
      if (index > MAX_DEPTH) {
        throw new AxiosError(
          "FormData field is too deeply nested (" + index + " levels). Max depth: " + MAX_DEPTH,
          AxiosError.ERR_FORM_DATA_DEPTH_EXCEEDED
        );
      }
    }
    __name(throwIfDepthExceeded, "throwIfDepthExceeded");
    function parsePropPath(name) {
      const path = [];
      const pattern = /[^.[\]]+|\[([^.[\]]*)]/g;
      let match;
      while ((match = pattern.exec(name)) !== null) {
        throwIfDepthExceeded(path.length);
        path.push(match[0] === "[]" ? "" : match[1] || match[0]);
      }
      return path;
    }
    __name(parsePropPath, "parsePropPath");
    function arrayToObject(arr) {
      const obj = {};
      const keys = Object.keys(arr);
      let i;
      const len = keys.length;
      let key;
      for (i = 0; i < len; i++) {
        key = keys[i];
        obj[key] = arr[key];
      }
      return obj;
    }
    __name(arrayToObject, "arrayToObject");
    function normalizeArray(value) {
      if (!utils$1.isArray(value)) return value;
      const keys = Object.keys(value);
      return keys.length !== value.length || keys.some((key, index) => key !== String(index)) ? arrayToObject(value) : value;
    }
    __name(normalizeArray, "normalizeArray");
    function normalizeArrays(obj) {
      const pending = [obj];
      while (pending.length) {
        const target = pending.pop();
        Object.keys(target).forEach((key) => {
          const value = target[key] = normalizeArray(target[key]);
          if (utils$1.isArray(value) || utils$1.isPlainObject(value)) {
            pending.push(value);
          }
        });
      }
      return obj;
    }
    __name(normalizeArrays, "normalizeArrays");
    function formDataToJSON(formData) {
      function buildPath(path, value, target, index) {
        throwIfDepthExceeded(index);
        let name = path[index++];
        if (name === "__proto__") return true;
        const isNumericKey = Number.isFinite(+name);
        const isLast = index >= path.length;
        name = !name && utils$1.isArray(target) ? target.length : name;
        if (isLast) {
          if (utils$1.hasOwnProp(target, name)) {
            target[name] = normalizeArray(target[name]);
            target[name] = utils$1.isArray(target[name]) ? target[name].concat(value) : [target[name], value];
          } else {
            target[name] = value;
          }
          return !isNumericKey;
        }
        if (!utils$1.hasOwnProp(target, name) || !utils$1.isObject(target[name])) {
          target[name] = [];
        }
        const result = buildPath(path, value, target[name], index);
        if (result && utils$1.isArray(target[name])) {
          target[name] = arrayToObject(target[name]);
        }
        return !isNumericKey;
      }
      __name(buildPath, "buildPath");
      if (utils$1.isFormData(formData) && utils$1.isFunction(formData.entries)) {
        const obj = {};
        utils$1.forEachEntry(formData, (name, value) => {
          buildPath(parsePropPath(name), value, obj, 0);
        });
        return normalizeArrays(obj);
      }
      return null;
    }
    __name(formDataToJSON, "formDataToJSON");
    var methodList = Object.freeze([
      "get",
      "delete",
      "head",
      "options",
      "post",
      "put",
      "patch",
      "purge",
      "link",
      "unlink",
      "query"
    ]);
    var own = /* @__PURE__ */ __name((obj, key) => obj != null && utils$1.hasOwnProp(obj, key) ? obj[key] : void 0, "own");
    function stringifySafely(rawValue, parser, encoder) {
      if (utils$1.isString(rawValue)) {
        try {
          (parser || JSON.parse)(rawValue);
          return utils$1.trim(rawValue);
        } catch (e) {
          if (e.name !== "SyntaxError") {
            throw e;
          }
        }
      }
      return (encoder || JSON.stringify)(rawValue);
    }
    __name(stringifySafely, "stringifySafely");
    var defaults = {
      transitional: transitionalDefaults,
      adapter: ["xhr", "http", "fetch"],
      transformRequest: [
        /* @__PURE__ */ __name(function transformRequest(data, headers) {
          const contentType = headers.getContentType() || "";
          const hasJSONContentType = contentType.indexOf("application/json") > -1;
          const isObjectPayload = utils$1.isObject(data);
          if (isObjectPayload && utils$1.isHTMLForm(data)) {
            data = new FormData(data);
          }
          const isFormData2 = utils$1.isFormData(data);
          if (isFormData2) {
            return hasJSONContentType ? JSON.stringify(formDataToJSON(data)) : data;
          }
          if (utils$1.isArrayBuffer(data) || utils$1.isBuffer(data) || utils$1.isStream(data) || utils$1.isFile(data) || utils$1.isBlob(data) || utils$1.isReadableStream(data)) {
            return data;
          }
          if (utils$1.isArrayBufferView(data)) {
            return data.buffer;
          }
          if (utils$1.isURLSearchParams(data)) {
            headers.setContentType("application/x-www-form-urlencoded;charset=utf-8", false);
            return data.toString();
          }
          let isFileList2;
          if (isObjectPayload) {
            const formSerializer = own(this, "formSerializer");
            if (contentType.indexOf("application/x-www-form-urlencoded") > -1) {
              return toURLEncodedForm(data, formSerializer).toString();
            }
            if ((isFileList2 = utils$1.isFileList(data)) || contentType.indexOf("multipart/form-data") > -1) {
              const env = own(this, "env");
              const _FormData = env && env.FormData;
              return toFormData(
                isFileList2 ? { "files[]": data } : data,
                _FormData && new _FormData(),
                formSerializer
              );
            }
          }
          if (isObjectPayload || hasJSONContentType) {
            headers.setContentType("application/json", false);
            return stringifySafely(data);
          }
          return data;
        }, "transformRequest")
      ],
      transformResponse: [
        /* @__PURE__ */ __name(function transformResponse(data) {
          const transitional = own(this, "transitional") || defaults.transitional;
          const forcedJSONParsing = transitional && transitional.forcedJSONParsing;
          const responseType = own(this, "responseType");
          const JSONRequested = responseType === "json";
          if (utils$1.isResponse(data) || utils$1.isReadableStream(data)) {
            return data;
          }
          if (data && utils$1.isString(data) && (forcedJSONParsing && !responseType || JSONRequested)) {
            const silentJSONParsing = transitional && transitional.silentJSONParsing;
            const strictJSONParsing = !silentJSONParsing && JSONRequested;
            try {
              return JSON.parse(data, own(this, "parseReviver"));
            } catch (e) {
              if (strictJSONParsing) {
                if (e.name === "SyntaxError") {
                  throw AxiosError.from(e, AxiosError.ERR_BAD_RESPONSE, this, null, own(this, "response"));
                }
                throw e;
              }
            }
          }
          return data;
        }, "transformResponse")
      ],
      /**
       * A timeout in milliseconds to abort a request. If set to 0 (default) a
       * timeout is not created.
       */
      timeout: 0,
      xsrfCookieName: "XSRF-TOKEN",
      xsrfHeaderName: "X-XSRF-TOKEN",
      maxContentLength: -1,
      maxBodyLength: -1,
      env: {
        FormData: platform.classes.FormData,
        Blob: platform.classes.Blob
      },
      validateStatus: /* @__PURE__ */ __name(function validateStatus(status) {
        return status >= 200 && status < 300;
      }, "validateStatus"),
      headers: {
        common: {
          Accept: "application/json, text/plain, */*",
          "Content-Type": void 0
        }
      }
    };
    utils$1.forEach(methodList, (method) => {
      defaults.headers[method] = {};
    });
    function transformData(fns, response) {
      const config = this || defaults;
      const context = response || config;
      const headers = AxiosHeaders.from(context.headers);
      let data = context.data;
      utils$1.forEach(fns, /* @__PURE__ */ __name(function transform(fn) {
        data = fn.call(config, data, headers.normalize(), response ? response.status : void 0);
      }, "transform"));
      headers.normalize();
      return data;
    }
    __name(transformData, "transformData");
    function isCancel(value) {
      return !!(value && value.__CANCEL__);
    }
    __name(isCancel, "isCancel");
    var CanceledError = class extends AxiosError {
      static {
        __name(this, "CanceledError");
      }
      /**
       * A `CanceledError` is an object that is thrown when an operation is canceled.
       *
       * @param {string=} message The message.
       * @param {Object=} config The config.
       * @param {Object=} request The request.
       *
       * @returns {CanceledError} The created error.
       */
      constructor(message, config, request) {
        super(message == null ? "canceled" : message, AxiosError.ERR_CANCELED, config, request);
        this.name = "CanceledError";
        this.__CANCEL__ = true;
      }
    };
    function settle(resolve, reject2, response) {
      const validateStatus = response.config.validateStatus;
      if (!response.status || !validateStatus || validateStatus(response.status)) {
        resolve(response);
      } else {
        reject2(new AxiosError(
          "Request failed with status code " + response.status,
          response.status >= 400 && response.status < 500 ? AxiosError.ERR_BAD_REQUEST : AxiosError.ERR_BAD_RESPONSE,
          response.config,
          response.request,
          response
        ));
      }
    }
    __name(settle, "settle");
    var urlParserControlCharacters = /[\t\n\r]/g;
    function normalizeURLForProtocolCheck(url) {
      if (typeof url !== "string") {
        return url;
      }
      let start = 0;
      while (start < url.length && url.charCodeAt(start) <= 32) {
        start++;
      }
      return url.slice(start).replace(urlParserControlCharacters, "");
    }
    __name(normalizeURLForProtocolCheck, "normalizeURLForProtocolCheck");
    function parseProtocol(url) {
      const match = /^([-+\w]{1,25}):(?:\/\/)?/.exec(url);
      return match && match[1].toLowerCase() || "";
    }
    __name(parseProtocol, "parseProtocol");
    var decodeCookieValue = /* @__PURE__ */ __name((value) => {
      try {
        return decodeURIComponent(value);
      } catch (e) {
        return value;
      }
    }, "decodeCookieValue");
    var cookies = platform.hasStandardBrowserEnv ? (
      // Standard browser envs support document.cookie
      {
        write(name, value, expires, path, domain, secure, sameSite) {
          if (typeof document === "undefined") return;
          const cookie = [`${name}=${encodeURIComponent(value)}`];
          if (utils$1.isNumber(expires)) {
            cookie.push(`expires=${new Date(expires).toUTCString()}`);
          }
          if (utils$1.isString(path)) {
            cookie.push(`path=${path}`);
          }
          if (utils$1.isString(domain)) {
            cookie.push(`domain=${domain}`);
          }
          if (secure === true) {
            cookie.push("secure");
          }
          if (utils$1.isString(sameSite)) {
            cookie.push(`SameSite=${sameSite}`);
          }
          document.cookie = cookie.join("; ");
        },
        read(name) {
          if (typeof document === "undefined") return null;
          const cookieString = document.cookie;
          if (!cookieString) return null;
          const cookies2 = cookieString.split(";");
          for (let i = 0; i < cookies2.length; i++) {
            const cookie = cookies2[i].replace(/^\s+/, "");
            const eq = cookie.indexOf("=");
            if (eq !== -1 && cookie.slice(0, eq) === name) {
              return decodeCookieValue(cookie.slice(eq + 1));
            }
          }
          return null;
        },
        async readAsync(name) {
          try {
            const store = typeof window !== "undefined" && window.cookieStore;
            if (store && utils$1.isFunction(store.get)) {
              const cookie = await store.get(name);
              return cookie ? decodeCookieValue(cookie.value) : null;
            }
          } catch (e) {
          }
          return this.read(name);
        },
        remove(name) {
          this.write(name, "", Date.now() - 864e5, "/");
        }
      }
    ) : (
      // Non-standard browser env (web workers, react-native) lack needed support.
      {
        write() {
        },
        read() {
          return null;
        },
        async readAsync() {
          return null;
        },
        remove() {
        }
      }
    );
    function speedometer(samplesCount, min) {
      samplesCount = samplesCount || 10;
      const bytes = new Array(samplesCount);
      const timestamps = new Array(samplesCount);
      let head = 0;
      let tail = 0;
      let firstSampleTS;
      min = min !== void 0 ? min : 1e3;
      return /* @__PURE__ */ __name(function push(chunkLength) {
        const now = Date.now();
        const startedAt = timestamps[tail];
        if (!firstSampleTS) {
          firstSampleTS = now;
        }
        bytes[head] = chunkLength;
        timestamps[head] = now;
        let i = tail;
        let bytesCount = 0;
        while (i !== head) {
          bytesCount += bytes[i++];
          i = i % samplesCount;
        }
        head = (head + 1) % samplesCount;
        if (head === tail) {
          tail = (tail + 1) % samplesCount;
        }
        if (now - firstSampleTS < min) {
          return;
        }
        const passed = startedAt && now - startedAt;
        return passed ? Math.round(bytesCount * 1e3 / passed) : void 0;
      }, "push");
    }
    __name(speedometer, "speedometer");
    function throttle(fn, freq) {
      let timestamp = 0;
      let threshold = 1e3 / freq;
      let lastArgs;
      let timer;
      const invoke = /* @__PURE__ */ __name((args, now = Date.now()) => {
        timestamp = now;
        lastArgs = null;
        if (timer) {
          clearTimeout(timer);
          timer = null;
        }
        fn(...args);
      }, "invoke");
      const throttled = /* @__PURE__ */ __name((...args) => {
        const now = Date.now();
        const passed = now - timestamp;
        if (passed >= threshold) {
          invoke(args, now);
        } else {
          lastArgs = args;
          if (!timer) {
            timer = setTimeout(() => {
              timer = null;
              invoke(lastArgs);
            }, threshold - passed);
          }
        }
      }, "throttled");
      const flush = /* @__PURE__ */ __name(() => lastArgs && invoke(lastArgs), "flush");
      const flushWith = /* @__PURE__ */ __name((...args) => invoke(args), "flushWith");
      return [throttled, flush, flushWith];
    }
    __name(throttle, "throttle");
    var progressEventReducer = /* @__PURE__ */ __name((listener, isDownloadStream, freq = 3) => {
      let bytesNotified = 0;
      const _speedometer = speedometer(50, 250);
      return throttle((e) => {
        if (!e || !utils$1.isNumber(e.loaded)) {
          return;
        }
        const rawLoaded = e.loaded;
        const total = e.lengthComputable ? e.total : void 0;
        const loaded = Math.max(0, total != null ? Math.min(rawLoaded, total) : rawLoaded);
        const progressBytes = Math.max(0, loaded - bytesNotified);
        const rate = _speedometer(progressBytes);
        bytesNotified = Math.max(bytesNotified, loaded);
        const data = {
          loaded,
          total,
          progress: total ? loaded / total : void 0,
          bytes: progressBytes,
          rate: rate ? rate : void 0,
          estimated: rate && total ? (total - loaded) / rate : void 0,
          event: e,
          lengthComputable: total != null,
          [isDownloadStream ? "download" : "upload"]: true
        };
        listener(data);
      }, freq);
    }, "progressEventReducer");
    var progressEventDecorator = /* @__PURE__ */ __name((total, throttled) => {
      const lengthComputable = total != null;
      return [
        (loaded) => throttled[0]({
          lengthComputable,
          total,
          loaded
        }),
        throttled[1]
      ];
    }, "progressEventDecorator");
    var asyncDecorator = /* @__PURE__ */ __name((fn, scheduler = utils$1.asap) => (...args) => scheduler(() => fn(...args)), "asyncDecorator");
    var isURLSameOrigin = platform.hasStandardBrowserEnv ? /* @__PURE__ */ ((origin2) => (url) => {
      url = new URL(url, document.baseURI || platform.origin);
      return origin2.protocol === url.protocol && origin2.host === url.host && origin2.port === url.port;
    })(new URL(platform.origin)) : () => true;
    function isAbsoluteURL(url) {
      if (typeof url !== "string") {
        return false;
      }
      return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(url);
    }
    __name(isAbsoluteURL, "isAbsoluteURL");
    function combineURLs(baseURL, relativeURL) {
      if (!relativeURL) {
        return baseURL;
      }
      let end = baseURL.length;
      while (end > 0 && baseURL.charCodeAt(end - 1) === 47) {
        end--;
      }
      if (end === 0) {
        return "/" + relativeURL.replace(/^[/\\\t\n\r]+/, "");
      }
      return baseURL.slice(0, end) + "/" + relativeURL.replace(/^\/+/, "");
    }
    __name(combineURLs, "combineURLs");
    var malformedHttpProtocol = /^https?:(?!\/\/)/i;
    function redactFragment(fragment) {
      if (!fragment) {
        return fragment;
      }
      return fragment.replace(/(^|&)([^=&]*=)?[^&]+/g, (match, separator, parameterName = "") => {
        return `${separator}${parameterName}${REDACTED}`;
      });
    }
    __name(redactFragment, "redactFragment");
    function redactSensitiveURLParts(url) {
      const redactedURL = url.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${REDACTED}@`);
      const fragmentIndex = redactedURL.indexOf("#");
      const urlWithoutFragment = fragmentIndex === -1 ? redactedURL : redactedURL.slice(0, fragmentIndex);
      const redactedURLWithoutFragment = urlWithoutFragment.replace(
        /([?&][^=&#]*=)[^&#]*/g,
        `$1${REDACTED}`
      );
      if (fragmentIndex === -1) {
        return redactedURLWithoutFragment;
      }
      return `${redactedURLWithoutFragment}#${redactFragment(redactedURL.slice(fragmentIndex + 1))}`;
    }
    __name(redactSensitiveURLParts, "redactSensitiveURLParts");
    function assertValidHttpProtocolURL(url, config) {
      if (typeof url === "string") {
        const normalizedURL = normalizeURLForProtocolCheck(url);
        if (malformedHttpProtocol.test(normalizedURL)) {
          throw new AxiosError(
            `Invalid URL ${JSON.stringify(redactSensitiveURLParts(normalizedURL))}: missing "//" after protocol`,
            AxiosError.ERR_INVALID_URL,
            config
          );
        }
      }
    }
    __name(assertValidHttpProtocolURL, "assertValidHttpProtocolURL");
    function buildFullPath(baseURL, requestedURL, allowAbsoluteUrls, config) {
      assertValidHttpProtocolURL(requestedURL, config);
      let isRelativeUrl = !isAbsoluteURL(requestedURL);
      if (baseURL && (isRelativeUrl || allowAbsoluteUrls === false)) {
        assertValidHttpProtocolURL(baseURL, config);
        return combineURLs(baseURL, requestedURL);
      }
      return requestedURL;
    }
    __name(buildFullPath, "buildFullPath");
    function assertParamsAcyclic(params) {
      const pending = [{ value: params }];
      const active = /* @__PURE__ */ new WeakSet();
      const visited = /* @__PURE__ */ new WeakSet();
      while (pending.length) {
        const { value, done } = pending.pop();
        if (!utils$1.isPlainObject(value) && !utils$1.isArray(value)) continue;
        if (done) {
          active.delete(value);
          continue;
        }
        if (active.has(value)) {
          throw new AxiosError(
            "Circular reference detected in params",
            AxiosError.ERR_BAD_OPTION_VALUE
          );
        }
        if (visited.has(value)) continue;
        visited.add(value);
        active.add(value);
        pending.push({ value, done: true });
        const keys = Object.keys(value);
        if (Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor) {
          Object.getOwnPropertySymbols(value).forEach((key) => {
            const descriptor = Object.getOwnPropertyDescriptor(value, key);
            if (descriptor && descriptor.enumerable) keys.push(key);
          });
        }
        keys.forEach((key) => {
          if (key === "__proto__" || key === "constructor" || key === "prototype") {
            const descriptor = Object.getOwnPropertyDescriptor(value, key);
            if (descriptor && utils$1.hasOwnProp(descriptor, "value")) {
              pending.push({ value: descriptor.value });
            }
          } else {
            pending.push({ value: value[key] });
          }
        });
      }
    }
    __name(assertParamsAcyclic, "assertParamsAcyclic");
    var headersToObject = /* @__PURE__ */ __name((thing) => thing instanceof AxiosHeaders ? { ...thing } : thing, "headersToObject");
    var ownEnumerableKeys = /* @__PURE__ */ __name((thing) => {
      if (Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor) {
        return Object.keys(thing).concat(
          Object.getOwnPropertySymbols(thing).filter((symbol) => {
            const descriptor = Object.getOwnPropertyDescriptor(thing, symbol);
            return descriptor && descriptor.enumerable;
          })
        );
      }
      return Object.keys(thing);
    }, "ownEnumerableKeys");
    function mergeParams(a, b) {
      const pending = [];
      const copies = /* @__PURE__ */ new WeakMap();
      const empty = {};
      function copy(target, source) {
        if (!utils$1.isPlainObject(source)) {
          return utils$1.isArray(source) ? source.slice() : source;
        }
        const base = utils$1.isPlainObject(target) ? target : empty;
        let bases = copies.get(source);
        if (!bases) {
          bases = /* @__PURE__ */ new WeakMap();
          copies.set(source, bases);
        }
        if (bases.has(base)) return bases.get(base);
        const result2 = {};
        bases.set(base, result2);
        pending.push({ base, source, result: result2 });
        return result2;
      }
      __name(copy, "copy");
      const result = utils$1.isUndefined(b) ? copy(void 0, a) : copy(a, b);
      while (pending.length) {
        const { base, source, result: target } = pending.pop();
        const baseKeys = new Set(ownEnumerableKeys(base));
        const sourceKeys = new Set(ownEnumerableKeys(source));
        const keys = /* @__PURE__ */ new Set([...baseKeys, ...sourceKeys]);
        keys.forEach((key) => {
          if (key === "__proto__" || key === "constructor" || key === "prototype") return;
          const hasSource = sourceKeys.has(key);
          const value = hasSource ? source[key] : void 0;
          const previous = (!hasSource || utils$1.isPlainObject(value)) && baseKeys.has(key) ? base[key] : void 0;
          target[key] = hasSource ? copy(previous, value) : copy(void 0, previous);
        });
      }
      assertParamsAcyclic(result);
      return result;
    }
    __name(mergeParams, "mergeParams");
    function getMergedValue(target, source, prop, caseless) {
      if (utils$1.isPlainObject(target) && utils$1.isPlainObject(source)) {
        return utils$1.merge.call({ caseless }, target, source);
      } else if (utils$1.isPlainObject(source)) {
        return utils$1.merge({}, source);
      } else if (utils$1.isArray(source)) {
        return source.slice();
      }
      return source;
    }
    __name(getMergedValue, "getMergedValue");
    function mergeDeepProperties(a, b, prop, caseless) {
      if (!utils$1.isUndefined(b)) {
        return getMergedValue(a, b, prop, caseless);
      } else if (!utils$1.isUndefined(a)) {
        return getMergedValue(void 0, a, prop, caseless);
      }
    }
    __name(mergeDeepProperties, "mergeDeepProperties");
    function valueFromConfig2(a, b) {
      if (!utils$1.isUndefined(b)) {
        return getMergedValue(void 0, b);
      }
    }
    __name(valueFromConfig2, "valueFromConfig2");
    function defaultToConfig2(a, b) {
      if (!utils$1.isUndefined(b)) {
        return getMergedValue(void 0, b);
      } else if (!utils$1.isUndefined(a)) {
        return getMergedValue(void 0, a);
      }
    }
    __name(defaultToConfig2, "defaultToConfig2");
    function getMergedTransitionalOption(config1, config2, prop) {
      const transitional2 = utils$1.hasOwnProp(config2, "transitional") ? config2.transitional : void 0;
      if (!utils$1.isUndefined(transitional2)) {
        if (utils$1.isPlainObject(transitional2)) {
          if (utils$1.hasOwnProp(transitional2, prop)) {
            return transitional2[prop];
          }
        } else {
          return void 0;
        }
      }
      const transitional1 = utils$1.hasOwnProp(config1, "transitional") ? config1.transitional : void 0;
      if (utils$1.isPlainObject(transitional1) && utils$1.hasOwnProp(transitional1, prop)) {
        return transitional1[prop];
      }
      return void 0;
    }
    __name(getMergedTransitionalOption, "getMergedTransitionalOption");
    function mergeDirectKeys(a, b, prop, config1, config2) {
      if (utils$1.hasOwnProp(config2, prop)) {
        return getMergedValue(a, b);
      } else if (utils$1.hasOwnProp(config1, prop)) {
        return getMergedValue(void 0, a);
      }
    }
    __name(mergeDirectKeys, "mergeDirectKeys");
    function mergeHeaders(a, b, prop) {
      return mergeDeepProperties(headersToObject(a), headersToObject(b), prop, true);
    }
    __name(mergeHeaders, "mergeHeaders");
    var hasOwnPropertyDescriptor = Object.freeze({
      __proto__: null,
      value: Object.prototype.hasOwnProperty,
      enumerable: false,
      writable: true,
      configurable: true
    });
    var mergeMap = {
      url: valueFromConfig2,
      method: valueFromConfig2,
      data: valueFromConfig2,
      baseURL: defaultToConfig2,
      transformRequest: defaultToConfig2,
      transformResponse: defaultToConfig2,
      params: mergeParams,
      paramsSerializer: defaultToConfig2,
      timeout: defaultToConfig2,
      timeoutErrorMessage: defaultToConfig2,
      withCredentials: defaultToConfig2,
      withXSRFToken: defaultToConfig2,
      adapter: defaultToConfig2,
      responseType: defaultToConfig2,
      xsrfCookieName: defaultToConfig2,
      xsrfHeaderName: defaultToConfig2,
      onUploadProgress: defaultToConfig2,
      onDownloadProgress: defaultToConfig2,
      decompress: defaultToConfig2,
      maxContentLength: defaultToConfig2,
      maxBodyLength: defaultToConfig2,
      beforeRedirect: defaultToConfig2,
      transport: defaultToConfig2,
      httpAgent: defaultToConfig2,
      httpsAgent: defaultToConfig2,
      cancelToken: defaultToConfig2,
      socketPath: defaultToConfig2,
      allowedSocketPaths: defaultToConfig2,
      responseEncoding: defaultToConfig2,
      validateStatus: mergeDirectKeys,
      headers: mergeHeaders
    };
    function mergeConfig(config1, config2) {
      config1 = config1 || {};
      config2 = config2 || {};
      const config = /* @__PURE__ */ Object.create(null);
      Object.defineProperty(config, "hasOwnProperty", hasOwnPropertyDescriptor);
      const keys = ownEnumerableKeys({ ...config1, ...config2 });
      for (let i = 0, len = keys.length; i < len; i++) {
        const prop = keys[i];
        if (prop === "__proto__" || prop === "constructor" || prop === "prototype") continue;
        const merge2 = utils$1.hasOwnProp(mergeMap, prop) ? mergeMap[prop] : mergeDeepProperties;
        const a = utils$1.hasOwnProp(config1, prop) ? config1[prop] : void 0;
        const b = utils$1.hasOwnProp(config2, prop) ? config2[prop] : void 0;
        const configValue = merge2 === mergeDirectKeys ? merge2(a, b, prop, config1, config2) : merge2(a, b, prop);
        utils$1.isUndefined(configValue) && merge2 !== mergeDirectKeys || (config[prop] = configValue);
      }
      if (utils$1.hasOwnProp(config2, "validateStatus") && utils$1.isUndefined(config2.validateStatus) && getMergedTransitionalOption(config1, config2, "validateStatusUndefinedResolves") === false) {
        if (utils$1.hasOwnProp(config1, "validateStatus")) {
          config.validateStatus = getMergedValue(void 0, config1.validateStatus);
        } else {
          delete config.validateStatus;
        }
      }
      return config;
    }
    __name(mergeConfig, "mergeConfig");
    var FORM_DATA_CONTENT_HEADERS = ["content-type", "content-length"];
    function setFormDataHeaders(headers, formHeaders, policy) {
      if (policy !== "content-only") {
        headers.set(formHeaders);
        return;
      }
      Object.entries(formHeaders || {}).forEach(([key, val]) => {
        if (FORM_DATA_CONTENT_HEADERS.includes(key.toLowerCase())) {
          headers.set(key, val);
        }
      });
    }
    __name(setFormDataHeaders, "setFormDataHeaders");
    var encodeUTF8$1 = /* @__PURE__ */ __name((str) => encodeURIComponent(str).replace(
      /%([0-9A-F]{2})/gi,
      (_, hex) => String.fromCharCode(parseInt(hex, 16))
    ), "encodeUTF8$1");
    var readCookie = /* @__PURE__ */ __name((name) => cookies.read(name), "readCookie");
    function resolveConfig(config, readXsrfCookie = readCookie) {
      const newConfig = mergeConfig({}, config);
      const own2 = /* @__PURE__ */ __name((key) => utils$1.hasOwnProp(newConfig, key) ? newConfig[key] : void 0, "own");
      const data = own2("data");
      let withXSRFToken = own2("withXSRFToken");
      const xsrfHeaderName = own2("xsrfHeaderName");
      const xsrfCookieName = own2("xsrfCookieName");
      let headers = own2("headers");
      const auth = own2("auth");
      const baseURL = own2("baseURL");
      const allowAbsoluteUrls = own2("allowAbsoluteUrls");
      const url = own2("url");
      newConfig.headers = headers = AxiosHeaders.from(headers);
      newConfig.url = buildURL(
        buildFullPath(baseURL, url, allowAbsoluteUrls, newConfig),
        own2("params"),
        own2("paramsSerializer")
      );
      if (auth) {
        const username = utils$1.getSafeProp(auth, "username") || "";
        const password = utils$1.getSafeProp(auth, "password") || "";
        const transitional = own2("transitional");
        const encodeUsername = transitional && utils$1.hasOwnProp(transitional, "encodeBasicAuthUsername") && transitional.encodeBasicAuthUsername === true;
        try {
          headers.set(
            "Authorization",
            // Preserve legacy username bytes unless the caller opts in to UTF-8.
            "Basic " + btoa(
              (encodeUsername ? encodeUTF8$1(username) : username) + ":" + (password ? encodeUTF8$1(password) : "")
            )
          );
        } catch (e) {
          throw AxiosError.from(e, AxiosError.ERR_BAD_OPTION_VALUE, config);
        }
      }
      if (utils$1.isFormData(data)) {
        const getHeaders = utils$1.getSafeProp(data, "getHeaders");
        if (platform.hasStandardBrowserEnv || platform.hasStandardBrowserWebWorkerEnv || utils$1.isReactNative(data)) {
          headers.setContentType(void 0);
        } else if (utils$1.isFunction(getHeaders)) {
          setFormDataHeaders(headers, getHeaders.call(data), own2("formDataHeaderPolicy"));
        }
      }
      if (platform.hasStandardBrowserEnv) {
        if (utils$1.isFunction(withXSRFToken)) {
          withXSRFToken = withXSRFToken(newConfig);
        }
        const shouldSendXSRF = withXSRFToken === true || withXSRFToken == null && isURLSameOrigin(newConfig.url);
        if (shouldSendXSRF) {
          const xsrfValue = xsrfHeaderName && xsrfCookieName && readXsrfCookie(xsrfCookieName);
          if (xsrfValue) {
            headers.set(xsrfHeaderName, xsrfValue);
          }
        }
      }
      return newConfig;
    }
    __name(resolveConfig, "resolveConfig");
    var isXHRAdapterSupported = typeof XMLHttpRequest !== "undefined";
    var xhrAdapter = isXHRAdapterSupported && function(config) {
      return new Promise(/* @__PURE__ */ __name(function dispatchXhrRequest(resolve, reject2) {
        let useAsyncXsrf;
        try {
          const store = platform.hasStandardBrowserEnv && typeof window !== "undefined" && window.cookieStore;
          useAsyncXsrf = store && utils$1.isFunction(store.get);
        } catch (e) {
        }
        let xsrfCookieName;
        const _config = resolveConfig(
          config,
          useAsyncXsrf ? (name) => {
            xsrfCookieName = name;
            return null;
          } : void 0
        );
        let requestData = _config.data;
        const requestHeaders = AxiosHeaders.from(_config.headers).normalize();
        let { responseType, onUploadProgress, onDownloadProgress } = _config;
        let onCanceled;
        let timeoutId;
        let uploadThrottled, downloadThrottled;
        let flushUpload, flushDownload, flushDownloadWithEvent;
        function done() {
          clearTimeout(timeoutId);
          try {
            flushUpload && flushUpload();
          } catch (err) {
            setTimeout(() => {
              throw err;
            });
          }
          try {
            flushDownload && flushDownload();
          } catch (err) {
            setTimeout(() => {
              throw err;
            });
          }
          if (request) {
            downloadThrottled && request.removeEventListener("progress", downloadThrottled);
            if (request.upload) {
              uploadThrottled && request.upload.removeEventListener("progress", uploadThrottled);
              flushUpload && request.upload.removeEventListener("loadend", flushUpload);
            }
          }
          _config.cancelToken && _config.cancelToken.unsubscribe(onCanceled);
          _config.signal && _config.signal.removeEventListener("abort", onCanceled);
        }
        __name(done, "done");
        let request = new XMLHttpRequest();
        request.open(_config.method.toUpperCase(), _config.url, true);
        request.timeout = _config.timeout;
        function onloadend(event) {
          if (!request) {
            return;
          }
          if (request.status === 0 && (parseProtocol(normalizeURLForProtocolCheck(_config.url)) || parseProtocol(platform.origin)) !== "file" && !(request.responseURL && request.responseURL.startsWith("file:"))) {
            reject2(new AxiosError("Request aborted", AxiosError.ECONNABORTED, config, request));
            done();
            request = null;
            return;
          }
          try {
            if (event) {
              flushDownloadWithEvent && flushDownloadWithEvent(event);
            } else {
              flushDownload && flushDownload();
            }
          } catch (err) {
            setTimeout(() => {
              throw err;
            });
          }
          if (!request) {
            return;
          }
          const responseHeaders = AxiosHeaders.from(
            "getAllResponseHeaders" in request && request.getAllResponseHeaders()
          );
          const responseData = !responseType || responseType === "text" || responseType === "json" ? request.responseText : request.response;
          const response = {
            data: responseData,
            status: request.status,
            statusText: request.statusText,
            headers: responseHeaders,
            config,
            request
          };
          settle(
            /* @__PURE__ */ __name(function _resolve(value) {
              resolve(value);
              done();
            }, "_resolve"),
            /* @__PURE__ */ __name(function _reject(err) {
              reject2(err);
              done();
            }, "_reject"),
            response
          );
          request = null;
        }
        __name(onloadend, "onloadend");
        if ("onloadend" in request) {
          request.onloadend = onloadend;
        } else {
          request.onreadystatechange = /* @__PURE__ */ __name(function handleLoad() {
            if (!request || request.readyState !== 4) {
              return;
            }
            if (request.status === 0 && !(request.responseURL && request.responseURL.startsWith("file:"))) {
              return;
            }
            setTimeout(onloadend);
          }, "handleLoad");
        }
        request.onabort = /* @__PURE__ */ __name(function handleAbort() {
          if (!request) {
            return;
          }
          reject2(new AxiosError("Request aborted", AxiosError.ECONNABORTED, config, request));
          done();
          request = null;
        }, "handleAbort");
        request.onerror = /* @__PURE__ */ __name(function handleError(event) {
          const msg = event && event.message ? event.message : "Network Error";
          const err = new AxiosError(msg, AxiosError.ERR_NETWORK, config, request);
          err.event = event || null;
          reject2(err);
          done();
          request = null;
        }, "handleError");
        request.ontimeout = /* @__PURE__ */ __name(function handleTimeout() {
          if (!request) return;
          let timeoutErrorMessage = _config.timeout ? "timeout of " + _config.timeout + "ms exceeded" : "timeout exceeded";
          const transitional = _config.transitional || transitionalDefaults;
          if (_config.timeoutErrorMessage) {
            timeoutErrorMessage = _config.timeoutErrorMessage;
          }
          reject2(
            new AxiosError(
              timeoutErrorMessage,
              transitional.clarifyTimeoutError ? AxiosError.ETIMEDOUT : AxiosError.ECONNABORTED,
              config,
              request
            )
          );
          done();
          request = null;
        }, "handleTimeout");
        requestData === void 0 && requestHeaders.setContentType(null);
        if (!utils$1.isUndefined(_config.withCredentials)) {
          request.withCredentials = !!_config.withCredentials;
        }
        if (responseType && responseType !== "json") {
          request.responseType = _config.responseType;
        }
        if (onDownloadProgress) {
          [downloadThrottled, flushDownload, flushDownloadWithEvent] = progressEventReducer(
            onDownloadProgress,
            true
          );
          request.addEventListener("progress", downloadThrottled);
        }
        if (onUploadProgress && request.upload) {
          [uploadThrottled, flushUpload] = progressEventReducer(onUploadProgress);
          request.upload.addEventListener("progress", uploadThrottled);
          request.upload.addEventListener("loadend", flushUpload);
        }
        if (_config.cancelToken || _config.signal) {
          onCanceled = /* @__PURE__ */ __name((cancel) => {
            if (!request) {
              return;
            }
            reject2(!cancel || cancel.type ? new CanceledError(null, config, request) : cancel);
            const xhr = request;
            done();
            request = null;
            xhr.abort();
          }, "onCanceled");
          _config.cancelToken && _config.cancelToken.subscribe(onCanceled);
          if (!request) return;
          if (_config.signal) {
            _config.signal.aborted ? onCanceled() : _config.signal.addEventListener("abort", onCanceled);
          }
        }
        if (!request) return;
        const protocol = parseProtocol(_config.url);
        if (protocol && !platform.protocols.includes(protocol)) {
          reject2(
            new AxiosError(
              "Unsupported protocol " + protocol + ":",
              AxiosError.ERR_BAD_REQUEST,
              config
            )
          );
          done();
          return;
        }
        const sendRequest = /* @__PURE__ */ __name(() => {
          if (!request) return;
          if ("setRequestHeader" in request) {
            utils$1.forEach(
              toByteStringHeaderObject(requestHeaders),
              /* @__PURE__ */ __name(function setRequestHeader(val, key) {
                request.setRequestHeader(key, val);
              }, "setRequestHeader")
            );
          }
          request.send(requestData || null);
        }, "sendRequest");
        if (xsrfCookieName) {
          const now = typeof performance !== "undefined" && utils$1.isFunction(performance.now) ? () => performance.now() : Date.now;
          const deadline = request.timeout > 0 ? now() + Number(request.timeout) : void 0;
          const abortOnTimeout = /* @__PURE__ */ __name(() => {
            if (!request) return;
            const xhr = request;
            xhr.ontimeout();
            xhr.abort();
          }, "abortOnTimeout");
          if (deadline !== void 0) {
            const scheduleTimeout = /* @__PURE__ */ __name(() => {
              const remaining = deadline - now();
              if (remaining > 0) {
                timeoutId = setTimeout(scheduleTimeout, Math.min(remaining, 2147483647));
              } else {
                abortOnTimeout();
              }
            }, "scheduleTimeout");
            scheduleTimeout();
          }
          cookies.readAsync(xsrfCookieName).then((value) => {
            if (!request) return;
            if (deadline !== void 0 && now() >= deadline) {
              abortOnTimeout();
              return;
            }
            if (value) {
              const headerName = utils$1.hasOwnProp(_config, "xsrfHeaderName") && _config.xsrfHeaderName;
              requestHeaders.set(headerName, value);
            }
            sendRequest();
          }).catch((error) => {
            if (!request) return;
            reject2(AxiosError.from(error, null, config, request));
            done();
            request = null;
          });
        } else {
          sendRequest();
        }
      }, "dispatchXhrRequest"));
    };
    var composeSignals = /* @__PURE__ */ __name((signals, timeout) => {
      signals = signals ? signals.filter(Boolean) : [];
      if (!timeout && !signals.length) {
        return;
      }
      const controller = new AbortController();
      let aborted = false;
      const onabort = /* @__PURE__ */ __name(function(reason) {
        if (!aborted) {
          aborted = true;
          unsubscribe();
          const err = reason instanceof Error ? reason : this.reason;
          controller.abort(
            err instanceof AxiosError ? err : new CanceledError(err instanceof Error ? err.message : err)
          );
        }
      }, "onabort");
      let timer = timeout && setTimeout(() => {
        timer = null;
        onabort(new AxiosError(`timeout of ${timeout}ms exceeded`, AxiosError.ETIMEDOUT));
      }, timeout);
      const unsubscribe = /* @__PURE__ */ __name(() => {
        if (!signals) {
          return;
        }
        timer && clearTimeout(timer);
        timer = null;
        signals.forEach((signal2) => {
          const unsubscribeSignal = utils$1.getSafeProp(signal2, "unsubscribe");
          utils$1.isFunction(unsubscribeSignal) ? unsubscribeSignal.call(signal2, onabort) : signal2.removeEventListener("abort", onabort);
        });
        signals = null;
      }, "unsubscribe");
      signals.forEach((signal2) => {
        if (aborted) {
          return;
        }
        if (signal2.aborted) {
          onabort.call(signal2);
          return;
        }
        signal2.addEventListener("abort", onabort, { once: true });
      });
      const { signal } = controller;
      signal.unsubscribe = () => utils$1.asap(unsubscribe);
      return signal;
    }, "composeSignals");
    var streamChunk = /* @__PURE__ */ __name(function* (chunk, chunkSize) {
      let len = chunk.byteLength;
      if (len < chunkSize) {
        yield chunk;
        return;
      }
      let pos = 0;
      let end;
      while (pos < len) {
        end = pos + chunkSize;
        yield chunk.slice(pos, end);
        pos = end;
      }
    }, "streamChunk");
    var readBytes2 = /* @__PURE__ */ __name(async function* (iterable, chunkSize) {
      for await (const chunk of readStream(iterable)) {
        yield* streamChunk(chunk, chunkSize);
      }
    }, "readBytes");
    var readStream = /* @__PURE__ */ __name(async function* (stream) {
      if (stream[Symbol.asyncIterator]) {
        yield* stream;
        return;
      }
      const reader = stream.getReader();
      try {
        for (; ; ) {
          const { done, value } = await reader.read();
          if (done) {
            break;
          }
          yield value;
        }
      } finally {
        await reader.cancel();
      }
    }, "readStream");
    var trackStream = /* @__PURE__ */ __name((stream, chunkSize, onProgress, onFinish) => {
      const iterator2 = readBytes2(stream, chunkSize);
      let bytes = 0;
      let done;
      let _onFinish = /* @__PURE__ */ __name((e) => {
        if (!done) {
          done = true;
          onFinish && onFinish(e);
        }
      }, "_onFinish");
      return new ReadableStream(
        {
          async pull(controller) {
            try {
              const { done: done2, value } = await iterator2.next();
              if (done2) {
                _onFinish();
                controller.close();
                return;
              }
              let len = value.byteLength;
              if (onProgress) {
                let loadedBytes = bytes += len;
                onProgress(loadedBytes);
              }
              controller.enqueue(new Uint8Array(value));
            } catch (err) {
              iterator2.return().catch(() => {
              });
              _onFinish(err);
              throw err;
            }
          },
          cancel(reason) {
            _onFinish(reason);
            return iterator2.return();
          }
        },
        {
          highWaterMark: 2
        }
      );
    }, "trackStream");
    var CRLF = "\r\n";
    var normalizeLines = /* @__PURE__ */ __name((value) => String(value).replace(/\r\n|\r|\n/g, CRLF), "normalizeLines");
    var escapeName = /* @__PURE__ */ __name((value) => String(value).replace(
      /[\r\n"]/g,
      (char) => char === "\r" ? "%0D" : char === "\n" ? "%0A" : "%22"
    ), "escapeName");
    var stringBytes = /* @__PURE__ */ __name((value, normalize) => {
      let length = 0;
      for (let i = 0; i < value.length; i++) {
        const code = value.charCodeAt(i);
        if (normalize && (code === 13 || code === 10)) {
          if (code === 13 && value.charCodeAt(i + 1) === 10) i++;
          length += 2;
        } else if (code < 128) {
          length++;
        } else if (code < 2048) {
          length += 2;
        } else if (code >= 55296 && code <= 56319 && value.charCodeAt(i + 1) >= 56320 && value.charCodeAt(i + 1) <= 57343) {
          length += 4;
          i++;
        } else {
          length += 3;
        }
      }
      return length;
    }, "stringBytes");
    var FormDataError = class extends TypeError {
      static {
        __name(this, "FormDataError");
      }
      constructor(message, reason) {
        super(message);
        this.name = "FormDataError";
        this.reason = reason;
      }
    };
    function formDataToBlob(form, Blob2, limit, limitError, boundary) {
      if (!utils$1.isFunction(Blob2)) {
        throw new FormDataError("Blob is not supported", "blob");
      }
      if (!utils$1.isString(boundary) || !/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(boundary) || / $/.test(boundary)) {
        throw new FormDataError("Invalid multipart boundary", "boundary");
      }
      const footer = "--" + boundary + "--" + CRLF;
      let length = footer.length;
      const parts = [];
      const checkLength = /* @__PURE__ */ __name((extra) => {
        if (length + extra > limit) throw limitError();
      }, "checkLength");
      checkLength(0);
      for (const [name, value] of form) {
        const isString2 = utils$1.isString(value);
        const valueLength = isString2 ? stringBytes(value, true) : value.size;
        if (!Number.isFinite(valueLength) || valueLength < 0) {
          throw new FormDataError("Unsupported FormData part size", "part");
        }
        checkLength(
          valueLength + stringBytes(name, true) + (!isString2 && value.name ? stringBytes(value.name, false) : 0) + (!isString2 && value.type ? stringBytes(value.type, false) : 0)
        );
        let header = "--" + boundary + CRLF + 'Content-Disposition: form-data; name="' + escapeName(normalizeLines(name)) + '"';
        if (!isString2) {
          header += '; filename="' + escapeName(utils$1.isString(value.name) ? value.name : "blob") + '"' + CRLF + "Content-Type: " + String(value.type || "application/octet-stream").replace(/[\r\n]/g, "");
        }
        header += CRLF + CRLF;
        const partLength = stringBytes(header, false) + valueLength + CRLF.length;
        checkLength(partLength);
        length += partLength;
        parts.push({ header, value, isString: isString2 });
      }
      const blobParts = [];
      for (const part of parts) {
        blobParts.push(part.header, part.isString ? normalizeLines(part.value) : part.value, CRLF);
      }
      blobParts.push(footer);
      return new Blob2(blobParts, { type: "multipart/form-data; boundary=" + boundary });
    }
    __name(formDataToBlob, "formDataToBlob");
    function createMultipartBody(form, Blob2, limit, limitError, boundary) {
      if (!utils$1.isFunction(Blob2)) {
        throw new AxiosError("Blob is not supported", AxiosError.ERR_NOT_SUPPORT);
      }
      if (boundary === void 0) {
        if (utils$1.isFunction(platform.generateString)) {
          boundary = "axios-" + platform.generateString(36, "0123456789abcdef");
        } else {
          const crypto = utils$1.global.crypto;
          if (!crypto || !utils$1.isFunction(crypto.getRandomValues)) {
            throw new AxiosError("Random byte generation is not supported", AxiosError.ERR_NOT_SUPPORT);
          }
          const random = new Uint8Array(18);
          crypto.getRandomValues(random);
          boundary = "axios-" + Array.from(random, (value) => ("0" + value.toString(16)).slice(-2)).join("");
        }
      }
      try {
        return formDataToBlob(form, Blob2, limit, limitError, boundary);
      } catch (error) {
        if (error instanceof FormDataError) {
          const code = error.reason === "boundary" ? AxiosError.ERR_BAD_OPTION_VALUE : AxiosError.ERR_BAD_REQUEST;
          throw new AxiosError(error.message, code);
        }
        throw error;
      }
    }
    __name(createMultipartBody, "createMultipartBody");
    var isHexDigit = /* @__PURE__ */ __name((charCode) => charCode >= 48 && charCode <= 57 || charCode >= 65 && charCode <= 70 || charCode >= 97 && charCode <= 102, "isHexDigit");
    var isPercentEncodedByte = /* @__PURE__ */ __name((str, i, len) => i + 2 < len && isHexDigit(str.charCodeAt(i + 1)) && isHexDigit(str.charCodeAt(i + 2)), "isPercentEncodedByte");
    var hexValue = /* @__PURE__ */ __name((charCode) => charCode <= 57 ? charCode - 48 : (charCode & 223) - 55, "hexValue");
    var isBase64Char = /* @__PURE__ */ __name((charCode) => charCode >= 65 && charCode <= 90 || // A-Z
    charCode >= 97 && charCode <= 122 || // a-z
    charCode >= 48 && charCode <= 57 || // 0-9
    charCode === 43 || // +
    charCode === 47 || // /
    charCode === 45 || // - (base64url)
    charCode === 95, "isBase64Char");
    var isBase64Whitespace = /* @__PURE__ */ __name((charCode) => charCode === 9 || charCode === 10 || charCode === 12 || charCode === 13 || charCode === 32, "isBase64Whitespace");
    var base64Bytes = /* @__PURE__ */ __name((significant) => {
      const groups = Math.floor(significant / 4);
      const remainder = significant % 4;
      return groups * 3 + (remainder === 2 ? 1 : remainder === 3 ? 2 : 0);
    }, "base64Bytes");
    var estimateBase64BufferAllocation = /* @__PURE__ */ __name((body) => {
      const len = body.length;
      let padding = 0;
      if (len > 0 && body.charCodeAt(len - 1) === 61) {
        padding++;
        if (len > 1 && body.charCodeAt(len - 2) === 61) {
          padding++;
        }
      }
      return Math.floor((len - padding) * 3 / 4);
    }, "estimateBase64BufferAllocation");
    var estimatePercentDecodedBase64Bytes = /* @__PURE__ */ __name((body) => {
      const len = body.length;
      let significant = 0;
      let padding = 0;
      let invalid = false;
      for (let i = 0; i < len; i++) {
        let code = body.charCodeAt(i);
        if (code === 37 && isPercentEncodedByte(body, i, len)) {
          code = hexValue(body.charCodeAt(i + 1)) * 16 + hexValue(body.charCodeAt(i + 2));
          i += 2;
        }
        if (isBase64Whitespace(code)) {
          continue;
        }
        if (code === 61) {
          padding++;
          continue;
        }
        if (!isBase64Char(code) || padding > 0) {
          invalid = true;
          continue;
        }
        significant++;
      }
      if (invalid || padding > 2 || padding > 0 && (significant + padding) % 4 !== 0 || significant % 4 === 1) {
        return estimateBase64BufferAllocation(body);
      }
      return base64Bytes(significant);
    }, "estimatePercentDecodedBase64Bytes");
    var estimateDataURLBytes = /* @__PURE__ */ __name((url, estimateBase64, base64Pattern) => {
      if (!url || typeof url !== "string") return 0;
      if (!/^data:/i.test(url)) return 0;
      const comma = url.indexOf(",");
      if (comma < 0) return 0;
      const meta = url.slice(5, comma);
      const body = url.slice(comma + 1);
      const isBase64 = base64Pattern.test(meta);
      if (isBase64) {
        return estimateBase64(body);
      }
      let bytes = 0;
      for (let i = 0, len = body.length; i < len; i++) {
        const c = body.charCodeAt(i);
        if (c === 37 && isPercentEncodedByte(body, i, len)) {
          bytes += 1;
          i += 2;
        } else if (c < 128) {
          bytes += 1;
        } else if (c < 2048) {
          bytes += 2;
        } else if (c >= 55296 && c <= 56319 && i + 1 < len) {
          const next = body.charCodeAt(i + 1);
          if (next >= 56320 && next <= 57343) {
            bytes += 4;
            i++;
          } else {
            bytes += 3;
          }
        } else {
          bytes += 3;
        }
      }
      return bytes;
    }, "estimateDataURLBytes");
    function estimateDataURLDecodedBytes(url) {
      const fragmentIndex = typeof url === "string" ? url.indexOf("#") : -1;
      return estimateDataURLBytes(
        fragmentIndex === -1 ? url : url.slice(0, fragmentIndex),
        estimatePercentDecodedBase64Bytes,
        /; *base64[\t\n\f\r ]*$/i
      );
    }
    __name(estimateDataURLDecodedBytes, "estimateDataURLDecodedBytes");
    var VERSION = "1.22.0";
    var DEFAULT_CHUNK_SIZE = 64 * 1024;
    var DEFAULT_REQUEST_OPTIONS = {
      cache: "default",
      redirect: "follow",
      referrer: "about:client",
      referrerPolicy: "",
      mode: "cors",
      integrity: "",
      keepalive: false,
      priority: "auto",
      window: null
    };
    var { isFunction } = utils$1;
    var encodeUTF8 = /* @__PURE__ */ __name((str) => encodeURIComponent(str).replace(
      /%([0-9A-F]{2})/gi,
      (_, hex) => String.fromCharCode(parseInt(hex, 16))
    ), "encodeUTF8");
    var decodeURIComponentSafe = /* @__PURE__ */ __name((value) => {
      if (!utils$1.isString(value)) {
        return value;
      }
      try {
        return decodeURIComponent(value);
      } catch (error) {
        return value;
      }
    }, "decodeURIComponentSafe");
    var test = /* @__PURE__ */ __name((fn, ...args) => {
      try {
        return !!fn(...args);
      } catch (e) {
        return false;
      }
    }, "test");
    var ignoreRejection = /* @__PURE__ */ __name((result) => {
      try {
        if (result !== null && (typeof result === "object" || typeof result === "function")) {
          const then = result.then;
          if (isFunction(then)) {
            then.call(result, void 0, utils$1.noop);
          }
        }
      } catch (e) {
      }
    }, "ignoreRejection");
    var cancelProbeBody = /* @__PURE__ */ __name((body) => {
      if (body == null) {
        return;
      }
      try {
        const cancel = body.cancel;
        if (isFunction(cancel)) {
          ignoreRejection(cancel.call(body));
        }
      } catch (e) {
      }
    }, "cancelProbeBody");
    var maybeWithAuthCredentials = /* @__PURE__ */ __name((url) => {
      const protocolIndex = url.indexOf("://");
      let urlToCheck = url;
      if (protocolIndex !== -1) {
        urlToCheck = urlToCheck.slice(protocolIndex + 3);
      }
      return urlToCheck.includes("@") || urlToCheck.includes(":");
    }, "maybeWithAuthCredentials");
    var factory = /* @__PURE__ */ __name((env) => {
      const globalObject = utils$1.global !== void 0 && utils$1.global !== null ? utils$1.global : globalThis;
      const { ReadableStream: ReadableStream2, TextEncoder } = globalObject;
      env = utils$1.merge.call(
        {
          skipUndefined: true
        },
        {
          Request: globalObject.Request,
          Response: globalObject.Response,
          Blob: globalObject.Blob
        },
        env
      );
      const envFetch = utils$1.hasOwnProp(env, "fetch") ? env.fetch : void 0;
      const { Request, Response: Response2, Blob: Blob2 } = env;
      const isFetchSupported = envFetch ? isFunction(envFetch) : typeof fetch === "function";
      const isRequestSupported = isFunction(Request);
      const isResponseSupported = isFunction(Response2);
      if (!isFetchSupported) {
        return false;
      }
      const isReadableStreamSupported = isFetchSupported && isFunction(ReadableStream2);
      const encodeText = isFetchSupported && (typeof TextEncoder === "function" ? /* @__PURE__ */ ((encoder) => (str) => encoder.encode(str))(new TextEncoder()) : async (str) => new Uint8Array(await new Request(str).arrayBuffer()));
      const supportsRequestStream = isRequestSupported && isReadableStreamSupported && test(() => {
        let duplexAccessed = false;
        const request = new Request(platform.origin, {
          body: new ReadableStream2(),
          method: "POST",
          get duplex() {
            duplexAccessed = true;
            return "half";
          }
        });
        const hasContentType = request.headers.has("Content-Type");
        if (request.body != null) {
          ignoreRejection(request.body.cancel());
        }
        return duplexAccessed && !hasContentType;
      });
      const supportsResponseStream = isResponseSupported && isReadableStreamSupported && test(() => {
        const probeBody = new Response2("").body;
        try {
          return utils$1.isReadableStream(probeBody);
        } finally {
          cancelProbeBody(probeBody);
        }
      });
      const requestDefaults = Object.assign(/* @__PURE__ */ Object.create(null), DEFAULT_REQUEST_OPTIONS);
      if (isRequestSupported && !test(() => new Request(platform.origin, requestDefaults))) {
        delete requestDefaults.cache;
        if (!test(() => new Request(platform.origin, requestDefaults))) {
          requestDefaults.cache = DEFAULT_REQUEST_OPTIONS.cache;
        }
      }
      const resolvers = {
        stream: supportsResponseStream && ((res) => res.body)
      };
      isFetchSupported && (() => {
        ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((type) => {
          !resolvers[type] && (resolvers[type] = (res, config) => {
            let method = res && res[type];
            if (method) {
              return method.call(res);
            }
            throw new AxiosError(
              `Response type '${type}' is not supported`,
              AxiosError.ERR_NOT_SUPPORT,
              config
            );
          });
        });
      })();
      const getBodyLength = /* @__PURE__ */ __name(async (body) => {
        if (body == null) {
          return 0;
        }
        if (utils$1.isBlob(body)) {
          return body.size;
        }
        if (utils$1.isArrayBufferView(body) || utils$1.isArrayBuffer(body)) {
          return body.byteLength;
        }
        if (utils$1.isURLSearchParams(body)) {
          body = body + "";
        }
        if (utils$1.isString(body)) {
          return (await encodeText(body)).byteLength;
        }
      }, "getBodyLength");
      const resolveBodyLength = /* @__PURE__ */ __name(async (headers, body) => {
        const length = utils$1.toFiniteNumber(headers.getContentLength());
        return length == null ? getBodyLength(body) : length;
      }, "resolveBodyLength");
      return async (config) => {
        let {
          url,
          method,
          data,
          signal,
          cancelToken,
          timeout,
          onDownloadProgress,
          onUploadProgress,
          responseType,
          headers,
          withCredentials = "same-origin",
          fetchOptions,
          maxContentLength,
          maxBodyLength,
          maxRedirects
        } = resolveConfig(config);
        const hasMaxContentLength = utils$1.isNumber(maxContentLength) && maxContentLength > -1;
        const hasMaxBodyLength = utils$1.isNumber(maxBodyLength) && maxBodyLength > -1;
        const own2 = /* @__PURE__ */ __name((key) => utils$1.hasOwnProp(config, key) ? config[key] : void 0, "own");
        let _fetch = envFetch || fetch;
        responseType = responseType ? (responseType + "").toLowerCase() : "text";
        let composedSignal = composeSignals(
          [signal, cancelToken && cancelToken.toAbortSignal()],
          timeout
        );
        let request = null;
        const unsubscribe = composedSignal && composedSignal.unsubscribe && (() => {
          composedSignal.unsubscribe();
        });
        let requestContentLength;
        let pendingBodyError = null;
        let pendingResponseError = null;
        const maxBodyLengthError = /* @__PURE__ */ __name(() => new AxiosError(
          "Request body larger than maxBodyLength limit",
          AxiosError.ERR_BAD_REQUEST,
          config,
          request
        ), "maxBodyLengthError");
        try {
          let auth = void 0;
          const configAuth = own2("auth");
          if (configAuth) {
            const username = utils$1.getSafeProp(configAuth, "username") || "";
            const password = utils$1.getSafeProp(configAuth, "password") || "";
            auth = {
              username,
              password
            };
          }
          let parsedURL;
          if (maybeWithAuthCredentials(url)) {
            parsedURL = new URL(url, platform.origin);
            if (!auth && (parsedURL.username || parsedURL.password)) {
              const urlUsername = decodeURIComponentSafe(parsedURL.username);
              const urlPassword = decodeURIComponentSafe(parsedURL.password);
              auth = {
                username: urlUsername,
                password: urlPassword
              };
            }
            if (parsedURL.username || parsedURL.password) {
              parsedURL.username = "";
              parsedURL.password = "";
              url = parsedURL.href;
            }
          }
          if (auth) {
            headers.delete("authorization");
            headers.set(
              "Authorization",
              "Basic " + btoa(encodeUTF8((auth.username || "") + ":" + (auth.password || "")))
            );
          }
          if (hasMaxContentLength && parsedURL && parsedURL.protocol === "data:") {
            const estimated = estimateDataURLDecodedBytes(parsedURL.href);
            if (estimated > maxContentLength) {
              throw new AxiosError(
                "maxContentLength size of " + maxContentLength + " exceeded",
                AxiosError.ERR_BAD_RESPONSE,
                config,
                request
              );
            }
          }
          const formContentType = utils$1.isSpecCompliantForm(data) && AxiosHeaders.from(own2("headers")).getContentType();
          let formBoundary;
          if (utils$1.isString(formContentType) && /^multipart\/form-data(?:\s*;|$)/i.test(formContentType.trim())) {
            const parameters = AxiosHeaders.parseParameters(formContentType);
            if (utils$1.hasOwnProp(parameters, "boundary")) formBoundary = parameters.boundary;
          }
          if (utils$1.isSpecCompliantForm(data) && method !== "get" && method !== "head" && (hasMaxBodyLength || onUploadProgress && supportsRequestStream || formBoundary !== void 0)) {
            data = createMultipartBody(
              data,
              Blob2,
              hasMaxBodyLength ? maxBodyLength : Infinity,
              maxBodyLengthError,
              formBoundary
            );
            headers.setContentType(formBoundary === void 0 ? data.type : formContentType);
            requestContentLength = data.size;
          }
          if (hasMaxBodyLength && method !== "get" && method !== "head") {
            const outboundLength = await getBodyLength(data);
            if (typeof outboundLength === "number" && isFinite(outboundLength)) {
              requestContentLength = outboundLength;
              if (outboundLength > maxBodyLength) {
                throw maxBodyLengthError();
              }
            }
          }
          const mustEnforceStreamBody = hasMaxBodyLength && (utils$1.isReadableStream(data) || utils$1.isStream(data));
          const trackRequestStream = /* @__PURE__ */ __name((stream, onProgress, flush) => trackStream(
            stream,
            DEFAULT_CHUNK_SIZE,
            (loadedBytes) => {
              if (hasMaxBodyLength && loadedBytes > maxBodyLength) {
                throw pendingBodyError = maxBodyLengthError();
              }
              onProgress && onProgress(loadedBytes);
            },
            flush
          ), "trackRequestStream");
          if (supportsRequestStream && method !== "get" && method !== "head" && (onUploadProgress || mustEnforceStreamBody)) {
            requestContentLength = requestContentLength == null ? await resolveBodyLength(headers, data) : requestContentLength;
            if (requestContentLength !== 0 || mustEnforceStreamBody) {
              let _request = new Request(url, {
                method: "POST",
                body: data,
                duplex: "half"
              });
              let contentTypeHeader;
              if (utils$1.isFormData(data) && (contentTypeHeader = _request.headers.get("content-type"))) {
                headers.setContentType(contentTypeHeader);
              }
              if (_request.body) {
                const [onProgress, flush] = onUploadProgress && progressEventDecorator(
                  requestContentLength,
                  progressEventReducer(asyncDecorator(onUploadProgress))
                ) || [];
                data = trackRequestStream(_request.body, onProgress, flush);
              }
            }
          } else if (mustEnforceStreamBody && !isRequestSupported && isReadableStreamSupported && method !== "get" && method !== "head") {
            data = trackRequestStream(data);
          } else if (mustEnforceStreamBody && isRequestSupported && !supportsRequestStream && method !== "get" && method !== "head") {
            throw new AxiosError(
              "Stream request bodies are not supported by the current fetch implementation",
              AxiosError.ERR_NOT_SUPPORT,
              config,
              request
            );
          }
          if (!utils$1.isString(withCredentials)) {
            withCredentials = withCredentials ? "include" : "omit";
          }
          const isCredentialsSupported = isRequestSupported && "credentials" in Request.prototype;
          if (utils$1.isFormData(data)) {
            const contentType = headers.getContentType();
            if (contentType && /^multipart\/form-data/i.test(contentType) && !/boundary=/i.test(contentType)) {
              headers.delete("content-type");
            }
          }
          headers.set("User-Agent", "axios/" + VERSION, false);
          const safeFetchOptions = fetchOptions == null ? fetchOptions : Object.assign(/* @__PURE__ */ Object.create(null), fetchOptions);
          if (safeFetchOptions) {
            delete safeFetchOptions.body;
            delete safeFetchOptions.headers;
            delete safeFetchOptions.method;
            delete safeFetchOptions.signal;
            delete safeFetchOptions.duplex;
            delete safeFetchOptions.credentials;
          }
          const resolvedOptions = Object.assign(/* @__PURE__ */ Object.create(null), safeFetchOptions, {
            signal: composedSignal,
            method: method.toUpperCase(),
            headers: toByteStringHeaderObject(headers.normalize()),
            body: data,
            duplex: "half",
            credentials: isCredentialsSupported ? withCredentials : void 0
          });
          if (isRequestSupported) {
            utils$1.forEach(requestDefaults, (value, key) => {
              if (resolvedOptions[key] === void 0) {
                resolvedOptions[key] = value;
              }
            });
            if (resolvedOptions.signal === void 0) {
              resolvedOptions.signal = null;
            }
            if (resolvedOptions.body === void 0) {
              resolvedOptions.body = null;
            }
          }
          if (maxRedirects === 0) {
            resolvedOptions.redirect = "manual";
            if (safeFetchOptions) {
              safeFetchOptions.redirect = "manual";
            }
          }
          request = isRequestSupported && new Request(url, resolvedOptions);
          let response = await (isRequestSupported ? _fetch(request, safeFetchOptions) : _fetch(url, resolvedOptions));
          const responseHeaders = AxiosHeaders.from(response.headers);
          if (hasMaxContentLength) {
            const declaredLength = utils$1.toFiniteNumber(responseHeaders.getContentLength());
            if (declaredLength != null && declaredLength > maxContentLength) {
              throw new AxiosError(
                "maxContentLength size of " + maxContentLength + " exceeded",
                AxiosError.ERR_BAD_RESPONSE,
                config,
                request
              );
            }
          }
          const isStreamResponse = supportsResponseStream && (responseType === "stream" || responseType === "response");
          if (supportsResponseStream && response.body && (onDownloadProgress || hasMaxContentLength || isStreamResponse && unsubscribe)) {
            const options = {};
            ["status", "statusText", "headers"].forEach((prop) => {
              options[prop] = response[prop];
            });
            const responseContentLength = utils$1.toFiniteNumber(responseHeaders.getContentLength());
            const [onProgress, flush] = onDownloadProgress && progressEventDecorator(
              responseContentLength,
              progressEventReducer(asyncDecorator(onDownloadProgress), true)
            ) || [];
            let bytesRead = 0;
            const onChunkProgress = /* @__PURE__ */ __name((loadedBytes) => {
              if (hasMaxContentLength) {
                bytesRead = loadedBytes;
                if (bytesRead > maxContentLength) {
                  throw pendingResponseError = new AxiosError(
                    "maxContentLength size of " + maxContentLength + " exceeded",
                    AxiosError.ERR_BAD_RESPONSE,
                    config,
                    request
                  );
                }
              }
              onProgress && onProgress(loadedBytes);
            }, "onChunkProgress");
            response = new Response2(
              trackStream(response.body, DEFAULT_CHUNK_SIZE, onChunkProgress, () => {
                flush && flush();
                unsubscribe && unsubscribe();
              }),
              options
            );
          }
          responseType = responseType || "text";
          let responseData = await resolvers[utils$1.findKey(resolvers, responseType) || "text"](
            response,
            config
          );
          if (hasMaxContentLength && !supportsResponseStream && !isStreamResponse) {
            let materializedSize;
            if (responseData != null) {
              if (typeof responseData.byteLength === "number") {
                materializedSize = responseData.byteLength;
              } else if (typeof responseData.size === "number") {
                materializedSize = responseData.size;
              } else if (typeof responseData === "string") {
                materializedSize = typeof TextEncoder === "function" ? new TextEncoder().encode(responseData).byteLength : responseData.length;
              }
            }
            if (typeof materializedSize === "number" && materializedSize > maxContentLength) {
              throw new AxiosError(
                "maxContentLength size of " + maxContentLength + " exceeded",
                AxiosError.ERR_BAD_RESPONSE,
                config,
                request
              );
            }
          }
          !isStreamResponse && unsubscribe && unsubscribe();
          return await new Promise((resolve, reject2) => {
            settle(resolve, reject2, {
              data: responseData,
              headers: AxiosHeaders.from(response.headers),
              status: response.status,
              statusText: response.statusText,
              config,
              request
            });
          });
        } catch (err) {
          unsubscribe && unsubscribe();
          if (composedSignal && composedSignal.aborted && composedSignal.reason instanceof AxiosError) {
            const canceledError = composedSignal.reason;
            canceledError.config = config;
            request && (canceledError.request = request);
            if (err !== canceledError) {
              Object.defineProperty(canceledError, "cause", {
                __proto__: null,
                value: err,
                writable: true,
                enumerable: false,
                configurable: true
              });
            }
            throw canceledError;
          }
          if (pendingBodyError) {
            request && !pendingBodyError.request && (pendingBodyError.request = request);
            throw pendingBodyError;
          }
          if (pendingResponseError) {
            throw pendingResponseError;
          }
          if (err instanceof AxiosError) {
            request && !err.request && (err.request = request);
            throw err;
          }
          if (err && err.name === "TypeError" && /Load failed|fetch/i.test(err.message)) {
            const networkError = new AxiosError(
              "Network Error",
              AxiosError.ERR_NETWORK,
              config,
              request,
              err && err.response
            );
            Object.defineProperty(networkError, "cause", {
              __proto__: null,
              value: err.cause || err,
              writable: true,
              enumerable: false,
              configurable: true
            });
            throw networkError;
          }
          throw AxiosError.from(err, err && err.code, config, request, err && err.response);
        }
      };
    }, "factory");
    var seedCache = /* @__PURE__ */ new Map();
    var createdAdapters = /* @__PURE__ */ new WeakSet();
    var createAdapter = /* @__PURE__ */ __name((env) => {
      const adapter = factory(env);
      adapter && createdAdapters.add(adapter);
      return adapter;
    }, "createAdapter");
    var isFetchAdapter = /* @__PURE__ */ __name((adapter) => createdAdapters.has(adapter), "isFetchAdapter");
    var getFetch = /* @__PURE__ */ __name((config) => {
      const env = /* @__PURE__ */ Object.create(null);
      const configuredEnv = config && utils$1.hasOwnProp(config, "env") && config.env;
      ["fetch", "Request", "Response", "Blob"].forEach((key) => {
        if (configuredEnv && utils$1.hasOwnProp(configuredEnv, key)) {
          env[key] = configuredEnv[key];
        }
      });
      const { fetch: fetch2, Request, Response: Response2, Blob: Blob2 } = env;
      const seeds = [Request, Response2, fetch2, Blob2];
      let len = seeds.length, i = len, seed, target, map = seedCache;
      while (i--) {
        seed = seeds[i];
        target = map.get(seed);
        target === void 0 && map.set(seed, target = i ? /* @__PURE__ */ new Map() : createAdapter(env));
        map = target;
      }
      return target;
    }, "getFetch");
    getFetch();
    var knownAdapters = {
      http: httpAdapter,
      xhr: xhrAdapter,
      fetch: {
        get: getFetch
      }
    };
    utils$1.forEach(knownAdapters, (fn, value) => {
      if (fn) {
        try {
          Object.defineProperty(fn, "name", { __proto__: null, value });
        } catch (e) {
        }
        Object.defineProperty(fn, "adapterName", { __proto__: null, value });
      }
    });
    var renderReason = /* @__PURE__ */ __name((reason) => `- ${reason}`, "renderReason");
    var isResolvedHandle = /* @__PURE__ */ __name((adapter) => utils$1.isFunction(adapter) || adapter === null || adapter === false, "isResolvedHandle");
    function getAdapter(adapters2, config) {
      adapters2 = utils$1.isArray(adapters2) ? adapters2 : [adapters2];
      const { length } = adapters2;
      let nameOrAdapter;
      let adapter;
      const rejectedReasons = {};
      for (let i = 0; i < length; i++) {
        nameOrAdapter = adapters2[i];
        let id;
        adapter = nameOrAdapter;
        if (!isResolvedHandle(nameOrAdapter)) {
          adapter = knownAdapters[(id = String(nameOrAdapter)).toLowerCase()];
          if (adapter === void 0) {
            throw new AxiosError(`Unknown adapter '${id}'`);
          }
        }
        if (adapter && (utils$1.isFunction(adapter) || (adapter = adapter.get(config)))) {
          break;
        }
        rejectedReasons[id || "#" + i] = adapter;
      }
      if (!adapter) {
        const reasons = Object.entries(rejectedReasons).map(
          ([id, state]) => `adapter ${id} ` + (state === false ? "is not supported by the environment" : "is not available in the build")
        );
        let s = length ? reasons.length > 1 ? "since :\n" + reasons.map(renderReason).join("\n") : " " + renderReason(reasons[0]) : "as no adapter specified";
        throw new AxiosError(
          `There is no suitable adapter to dispatch the request ` + s,
          AxiosError.ERR_NOT_SUPPORT
        );
      }
      return adapter;
    }
    __name(getAdapter, "getAdapter");
    function isBuiltinAdapter(adapter) {
      return !!adapter && (adapter === knownAdapters.xhr || adapter === knownAdapters.http || isFetchAdapter(adapter));
    }
    __name(isBuiltinAdapter, "isBuiltinAdapter");
    var adapters = {
      /**
       * Resolve an adapter from a list of adapter names or functions.
       * @type {Function}
       */
      getAdapter,
      /**
       * Check whether a resolved adapter is a built-in one.
       * @type {Function}
       */
      isBuiltinAdapter,
      /**
       * Exposes all known adapters
       * @type {Object<string, Function|Object>}
       */
      adapters: knownAdapters
    };
    function assertValidRequestUrl(config, resolveAdapter) {
      const url = utils$1.getSafeProp(config, "url");
      if (url !== null && url !== void 0) {
        return;
      }
      if (utils$1.getSafeProp(config, "baseURL")) {
        return;
      }
      const adapter = resolveAdapter();
      const httpAdapter2 = adapters.adapters.http;
      if (httpAdapter2 && adapter === httpAdapter2 && utils$1.getSafeProp(config, "socketPath")) {
        return;
      }
      if (!adapters.isBuiltinAdapter(adapter)) {
        return;
      }
      throw new AxiosError(
        `Invalid URL: url cannot be ${url === null ? "null" : "undefined"} when baseURL is not set`,
        AxiosError.ERR_INVALID_URL,
        config
      );
    }
    __name(assertValidRequestUrl, "assertValidRequestUrl");
    function throwIfCancellationRequested(config) {
      if (config.cancelToken) {
        config.cancelToken.throwIfRequested();
      }
      if (config.signal && config.signal.aborted) {
        throw new CanceledError(null, config);
      }
    }
    __name(throwIfCancellationRequested, "throwIfCancellationRequested");
    function resolveClock() {
      return typeof performance !== "undefined" && utils$1.isFunction(performance.now) ? () => performance.now() : Date.now;
    }
    __name(resolveClock, "resolveClock");
    function elapsedSince(now, start) {
      return Math.max(0, Math.round(now() - start));
    }
    __name(elapsedSince, "elapsedSince");
    function dispatchRequest(_config) {
      const config = utils$1.toSafeFlatObject(_config);
      throwIfCancellationRequested(config);
      config.headers = AxiosHeaders.from(utils$1.getSafeProp(config, "headers"));
      config.data = transformData.call(config, config.transformRequest);
      if (["post", "put", "patch"].indexOf(config.method) !== -1) {
        config.headers.setContentType("application/x-www-form-urlencoded", false);
      }
      const adapter = adapters.getAdapter(config.adapter || defaults.adapter, config);
      assertValidRequestUrl(config, () => adapter);
      const now = resolveClock();
      const start = now();
      return adapter(config).then(
        /* @__PURE__ */ __name(function onAdapterResolution(response) {
          throwIfCancellationRequested(config);
          response.duration = elapsedSince(now, start);
          config.response = response;
          try {
            response.data = transformData.call(config, config.transformResponse, response);
          } finally {
            delete config.response;
          }
          response.headers = AxiosHeaders.from(response.headers);
          return response;
        }, "onAdapterResolution"),
        /* @__PURE__ */ __name(function onAdapterRejection(reason) {
          if (!isCancel(reason)) {
            throwIfCancellationRequested(config);
            if (reason && reason.response) {
              reason.response.duration = elapsedSince(now, start);
              config.response = reason.response;
              try {
                reason.response.data = transformData.call(
                  config,
                  config.transformResponse,
                  reason.response
                );
              } finally {
                delete config.response;
              }
              reason.response.headers = AxiosHeaders.from(reason.response.headers);
            }
          }
          return Promise.reject(reason);
        }, "onAdapterRejection")
      );
    }
    __name(dispatchRequest, "dispatchRequest");
    var validators$1 = {};
    ["object", "boolean", "number", "function", "string", "symbol"].forEach((type, i) => {
      validators$1[type] = /* @__PURE__ */ __name(function validator2(thing) {
        return typeof thing === type || "a" + (i < 1 ? "n " : " ") + type;
      }, "validator");
    });
    var deprecatedWarnings = {};
    validators$1.transitional = /* @__PURE__ */ __name(function transitional(validator2, version, message) {
      function formatMessage(opt, desc) {
        return "[Axios v" + VERSION + "] Transitional option '" + opt + "'" + desc + (message ? ". " + message : "");
      }
      __name(formatMessage, "formatMessage");
      return (value, opt, opts) => {
        if (validator2 === false) {
          throw new AxiosError(
            formatMessage(opt, " has been removed" + (version ? " in " + version : "")),
            AxiosError.ERR_DEPRECATED
          );
        }
        if (version && !deprecatedWarnings[opt]) {
          deprecatedWarnings[opt] = true;
          console.warn(
            formatMessage(
              opt,
              " has been deprecated since v" + version + " and will be removed in the near future"
            )
          );
        }
        return validator2 ? validator2(value, opt, opts) : true;
      };
    }, "transitional");
    validators$1.spelling = /* @__PURE__ */ __name(function spelling(correctSpelling) {
      return (value, opt) => {
        console.warn(`${opt} is likely a misspelling of ${correctSpelling}`);
        return true;
      };
    }, "spelling");
    function assertOptions(options, schema, allowUnknown) {
      if (typeof options !== "object" || options === null) {
        throw new AxiosError("options must be an object", AxiosError.ERR_BAD_OPTION_VALUE);
      }
      const keys = Object.keys(options);
      let i = keys.length;
      while (i-- > 0) {
        const opt = keys[i];
        const validator2 = Object.prototype.hasOwnProperty.call(schema, opt) ? schema[opt] : void 0;
        if (validator2) {
          const value = options[opt];
          const result = value === void 0 || validator2(value, opt, options);
          if (result !== true) {
            throw new AxiosError(
              "option " + opt + " must be " + result,
              AxiosError.ERR_BAD_OPTION_VALUE
            );
          }
          continue;
        }
        if (allowUnknown !== true) {
          throw new AxiosError("Unknown option " + opt, AxiosError.ERR_BAD_OPTION);
        }
      }
    }
    __name(assertOptions, "assertOptions");
    var validator = {
      assertOptions,
      validators: validators$1
    };
    var validators = validator.validators;
    var isHeadersBucket = /* @__PURE__ */ __name((value) => {
      if (value == null || utils$1.isPlainObject(value) || value instanceof AxiosHeaders) {
        return true;
      }
      try {
        return utils$1.isObject(value) && utils$1.getSafeProp(value, Symbol.toStringTag) === "AxiosHeaders" && [
          "toJSON",
          "set",
          "get",
          "has",
          "delete",
          "clear",
          "normalize",
          "concat",
          "toString",
          Symbol.iterator
        ].every((method) => utils$1.isFunction(utils$1.getSafeProp(value, method)));
      } catch (e) {
        return false;
      }
    }, "isHeadersBucket");
    var Axios = class {
      static {
        __name(this, "Axios");
      }
      constructor(instanceConfig) {
        this.defaults = instanceConfig || {};
        this.interceptors = {
          request: new InterceptorManager(),
          response: new InterceptorManager()
        };
      }
      /**
       * Dispatch a request
       *
       * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
       * @param {?Object} config
       *
       * @returns {Promise} The Promise to be fulfilled
       */
      async request(configOrUrl, config) {
        try {
          return await this._request(configOrUrl, config);
        } catch (err) {
          if (err instanceof Error) {
            try {
              let dummy = {};
              Error.captureStackTrace ? Error.captureStackTrace(dummy) : dummy = new Error();
              const dummyStack = dummy.stack;
              let stack = "";
              if (typeof dummyStack === "string") {
                const firstNewlineIndex = dummyStack.indexOf("\n");
                stack = firstNewlineIndex === -1 ? "" : dummyStack.slice(firstNewlineIndex + 1);
              }
              if (!err.stack) {
                err.stack = stack;
              } else if (stack) {
                const firstNewlineIndex = stack.indexOf("\n");
                const secondNewlineIndex = firstNewlineIndex === -1 ? -1 : stack.indexOf("\n", firstNewlineIndex + 1);
                const duplicateCheckSuffix = secondNewlineIndex === -1 ? stack : stack.slice(secondNewlineIndex + 1);
                const currentStack = String(err.stack);
                const causeIndex = getCauseStackIndex(err, currentStack);
                const stackHead = causeIndex === -1 ? currentStack : currentStack.slice(0, causeIndex);
                const causeSection = causeIndex === -1 ? "" : currentStack.slice(causeIndex);
                if (!stackHead.endsWith(duplicateCheckSuffix)) {
                  err.stack = stackHead + "\n" + stack + causeSection;
                }
              }
            } catch (e) {
            }
          }
          throw err;
        }
      }
      _request(configOrUrl, config) {
        if (typeof configOrUrl === "string") {
          config = config || {};
          config.url = configOrUrl;
        } else {
          config = configOrUrl || {};
        }
        config = mergeConfig(this.defaults, config);
        const { transitional, paramsSerializer, headers } = config;
        if (transitional !== void 0) {
          validator.assertOptions(
            transitional,
            {
              silentJSONParsing: validators.transitional(validators.boolean),
              forcedJSONParsing: validators.transitional(validators.boolean),
              clarifyTimeoutError: validators.transitional(validators.boolean),
              legacyInterceptorReqResOrdering: validators.transitional(validators.boolean),
              advertiseZstdAcceptEncoding: validators.transitional(validators.boolean),
              validateStatusUndefinedResolves: validators.transitional(validators.boolean),
              encodeBasicAuthUsername: validators.transitional(validators.boolean)
            },
            false
          );
        }
        if (paramsSerializer != null) {
          if (utils$1.isFunction(paramsSerializer)) {
            config.paramsSerializer = {
              serialize: paramsSerializer
            };
          } else {
            validator.assertOptions(
              paramsSerializer,
              {
                encode: validators.function,
                serialize: validators.function
              },
              true
            );
          }
        }
        if (config.allowAbsoluteUrls !== void 0) ;
        else if (utils$1.hasOwnProp(this.defaults, "allowAbsoluteUrls") && this.defaults.allowAbsoluteUrls !== void 0) {
          config.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls;
        } else {
          config.allowAbsoluteUrls = true;
        }
        validator.assertOptions(
          config,
          {
            baseUrl: validators.spelling("baseURL"),
            withXsrfToken: validators.spelling("withXSRFToken")
          },
          true
        );
        config.method = (utils$1.getSafeProp(config, "method") || utils$1.getSafeProp(this.defaults, "method") || "get").toLowerCase();
        const commonHeaders = utils$1.getSafeProp(headers, "common");
        const methodHeaders = utils$1.getSafeProp(headers, config.method);
        const contextHeaders = headers && utils$1.merge(
          isHeadersBucket(commonHeaders) ? commonHeaders : void 0,
          isHeadersBucket(methodHeaders) ? methodHeaders : void 0
        );
        headers && utils$1.forEach(methodList.concat("common"), (method) => {
          if (isHeadersBucket(utils$1.getSafeProp(headers, method))) {
            delete headers[method];
          }
        });
        config.headers = AxiosHeaders.concat(contextHeaders, headers);
        const requestInterceptorChain = [];
        let synchronousRequestInterceptors = true;
        this.interceptors.request.forEach(/* @__PURE__ */ __name(function unshiftRequestInterceptors(interceptor) {
          if (typeof interceptor.runWhen === "function" && interceptor.runWhen(config) === false) {
            return;
          }
          synchronousRequestInterceptors = synchronousRequestInterceptors && interceptor.synchronous;
          const transitional2 = config.transitional || transitionalDefaults;
          const legacyInterceptorReqResOrdering = transitional2 && transitional2.legacyInterceptorReqResOrdering;
          if (legacyInterceptorReqResOrdering) {
            requestInterceptorChain.unshift(interceptor.fulfilled, interceptor.rejected);
          } else {
            requestInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
          }
        }, "unshiftRequestInterceptors"));
        const responseInterceptorChain = [];
        this.interceptors.response.forEach(/* @__PURE__ */ __name(function pushResponseInterceptors(interceptor) {
          responseInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
        }, "pushResponseInterceptors"));
        let promise;
        let i = 0;
        let len;
        if (!synchronousRequestInterceptors) {
          const chain = [dispatchRequest.bind(this), void 0];
          chain.unshift(...requestInterceptorChain);
          chain.push(...responseInterceptorChain);
          len = chain.length;
          promise = Promise.resolve(config);
          while (i < len) {
            promise = promise.then(chain[i++], chain[i++]);
          }
          return promise;
        }
        len = requestInterceptorChain.length;
        let newConfig = config;
        while (i < len) {
          const onFulfilled = requestInterceptorChain[i++];
          const onRejected = requestInterceptorChain[i++];
          try {
            newConfig = onFulfilled ? onFulfilled(newConfig) : newConfig;
          } catch (error) {
            if (!onRejected) {
              promise = Promise.reject(error);
              break;
            }
            try {
              const rejectedResult = onRejected.call(this, error);
              if (utils$1.isThenable(rejectedResult)) {
                promise = Promise.resolve(rejectedResult).then(
                  () => dispatchRequest.call(this, newConfig)
                );
              }
            } catch (rejectedError) {
              promise = Promise.reject(rejectedError);
            }
            break;
          }
        }
        if (!promise) {
          try {
            promise = dispatchRequest.call(this, newConfig);
          } catch (error) {
            promise = Promise.reject(error);
          }
        }
        i = 0;
        len = responseInterceptorChain.length;
        while (i < len) {
          promise = promise.then(responseInterceptorChain[i++], responseInterceptorChain[i++]);
        }
        return promise;
      }
      getUri(config) {
        config = mergeConfig(this.defaults, config);
        assertValidRequestUrl(
          config,
          () => adapters.getAdapter(config.adapter || defaults.adapter, config)
        );
        const fullPath = buildFullPath(config.baseURL, config.url, config.allowAbsoluteUrls, config);
        return buildURL(fullPath, config.params, config.paramsSerializer);
      }
    };
    utils$1.forEach(["delete", "get", "head", "options"], /* @__PURE__ */ __name(function forEachMethodNoData(method) {
      Axios.prototype[method] = async function(url, config) {
        return this.request(
          mergeConfig(config || {}, {
            method,
            url,
            data: config && utils$1.hasOwnProp(config, "data") ? config.data : void 0
          })
        );
      };
    }, "forEachMethodNoData"));
    utils$1.forEach(["post", "put", "patch", "query"], /* @__PURE__ */ __name(function forEachMethodWithData(method) {
      function generateHTTPMethod(isForm) {
        return /* @__PURE__ */ __name(async function httpMethod(url, data, config) {
          return this.request(
            mergeConfig(config || {}, {
              method,
              headers: isForm ? {
                "Content-Type": "multipart/form-data"
              } : {},
              url,
              data
            })
          );
        }, "httpMethod");
      }
      __name(generateHTTPMethod, "generateHTTPMethod");
      Axios.prototype[method] = generateHTTPMethod();
      if (method !== "query") {
        Axios.prototype[method + "Form"] = generateHTTPMethod(true);
      }
    }, "forEachMethodWithData"));
    var CancelToken = class _CancelToken {
      static {
        __name(this, "CancelToken");
      }
      constructor(executor) {
        if (typeof executor !== "function") {
          throw new TypeError("executor must be a function.");
        }
        let resolvePromise;
        this.promise = new Promise(/* @__PURE__ */ __name(function promiseExecutor(resolve) {
          resolvePromise = resolve;
        }, "promiseExecutor"));
        const token = this;
        this.promise.then((cancel) => {
          if (!token._listeners) return;
          let i = token._listeners.length;
          while (i-- > 0) {
            token._listeners[i](cancel);
          }
          token._listeners = null;
        });
        this.promise.then = (onfulfilled) => {
          let _resolve;
          const promise = new Promise((resolve) => {
            token.subscribe(resolve);
            _resolve = resolve;
          }).then(onfulfilled);
          promise.cancel = /* @__PURE__ */ __name(function reject2() {
            token.unsubscribe(_resolve);
          }, "reject");
          return promise;
        };
        executor(/* @__PURE__ */ __name(function cancel(message, config, request) {
          if (token.reason) {
            return;
          }
          token.reason = new CanceledError(message, config, request);
          resolvePromise(token.reason);
        }, "cancel"));
      }
      /**
       * Throws a `CanceledError` if cancellation has been requested.
       */
      throwIfRequested() {
        if (this.reason) {
          throw this.reason;
        }
      }
      /**
       * Subscribe to the cancel signal
       */
      subscribe(listener) {
        if (this.reason) {
          listener(this.reason);
          return;
        }
        if (this._listeners) {
          this._listeners.push(listener);
        } else {
          this._listeners = [listener];
        }
      }
      /**
       * Unsubscribe from the cancel signal
       */
      unsubscribe(listener) {
        if (!this._listeners) {
          return;
        }
        const index = this._listeners.indexOf(listener);
        if (index !== -1) {
          this._listeners.splice(index, 1);
        }
      }
      toAbortSignal() {
        const controller = new AbortController();
        const abort = /* @__PURE__ */ __name((err) => {
          controller.abort(err);
        }, "abort");
        this.subscribe(abort);
        controller.signal.unsubscribe = () => this.unsubscribe(abort);
        return controller.signal;
      }
      /**
       * Returns an object that contains a new `CancelToken` and a function that, when called,
       * cancels the `CancelToken`.
       */
      static source() {
        let cancel;
        const token = new _CancelToken(/* @__PURE__ */ __name(function executor(c) {
          cancel = c;
        }, "executor"));
        return {
          token,
          cancel
        };
      }
    };
    function spread(callback) {
      return /* @__PURE__ */ __name(function wrap(arr) {
        return callback.apply(null, arr);
      }, "wrap");
    }
    __name(spread, "spread");
    function isAxiosError(payload) {
      return utils$1.isObject(payload) && payload.isAxiosError === true;
    }
    __name(isAxiosError, "isAxiosError");
    var HttpStatusCode = {
      Continue: 100,
      SwitchingProtocols: 101,
      Processing: 102,
      EarlyHints: 103,
      Ok: 200,
      Created: 201,
      Accepted: 202,
      NonAuthoritativeInformation: 203,
      NoContent: 204,
      ResetContent: 205,
      PartialContent: 206,
      MultiStatus: 207,
      AlreadyReported: 208,
      ImUsed: 226,
      MultipleChoices: 300,
      MovedPermanently: 301,
      Found: 302,
      SeeOther: 303,
      NotModified: 304,
      UseProxy: 305,
      Unused: 306,
      TemporaryRedirect: 307,
      PermanentRedirect: 308,
      BadRequest: 400,
      Unauthorized: 401,
      PaymentRequired: 402,
      Forbidden: 403,
      NotFound: 404,
      MethodNotAllowed: 405,
      NotAcceptable: 406,
      ProxyAuthenticationRequired: 407,
      RequestTimeout: 408,
      Conflict: 409,
      Gone: 410,
      LengthRequired: 411,
      PreconditionFailed: 412,
      /**
       * @deprecated Use `ContentTooLarge` instead.
       */
      PayloadTooLarge: 413,
      ContentTooLarge: 413,
      UriTooLong: 414,
      UnsupportedMediaType: 415,
      RangeNotSatisfiable: 416,
      ExpectationFailed: 417,
      ImATeapot: 418,
      MisdirectedRequest: 421,
      /**
       * @deprecated Use `UnprocessableContent` instead.
       */
      UnprocessableEntity: 422,
      UnprocessableContent: 422,
      Locked: 423,
      FailedDependency: 424,
      TooEarly: 425,
      UpgradeRequired: 426,
      PreconditionRequired: 428,
      TooManyRequests: 429,
      RequestHeaderFieldsTooLarge: 431,
      UnavailableForLegalReasons: 451,
      InternalServerError: 500,
      NotImplemented: 501,
      BadGateway: 502,
      ServiceUnavailable: 503,
      GatewayTimeout: 504,
      HttpVersionNotSupported: 505,
      VariantAlsoNegotiates: 506,
      InsufficientStorage: 507,
      LoopDetected: 508,
      NotExtended: 510,
      NetworkAuthenticationRequired: 511,
      WebServerReturnsAnUnknownError: 520,
      WebServerIsDown: 521,
      ConnectionTimedOut: 522,
      OriginIsUnreachable: 523,
      TimeoutOccurred: 524,
      SslHandshakeFailed: 525,
      InvalidSslCertificate: 526
    };
    Object.entries(HttpStatusCode).forEach(([key, value]) => {
      if (HttpStatusCode[value] === void 0) {
        HttpStatusCode[value] = key;
      }
    });
    function createInstance(defaultConfig) {
      const context = new Axios(defaultConfig);
      const instance = bind(Axios.prototype.request, context);
      utils$1.extend(instance, Axios.prototype, context, { allOwnKeys: true });
      utils$1.extend(instance, context, null, { allOwnKeys: true });
      instance.create = /* @__PURE__ */ __name(function create(instanceConfig) {
        return createInstance(mergeConfig(defaultConfig, instanceConfig));
      }, "create");
      return instance;
    }
    __name(createInstance, "createInstance");
    var axios = createInstance(defaults);
    axios.Axios = Axios;
    axios.CanceledError = CanceledError;
    axios.CancelToken = CancelToken;
    axios.isCancel = isCancel;
    axios.VERSION = VERSION;
    axios.toFormData = toFormData;
    axios.AxiosError = AxiosError;
    axios.Cancel = axios.CanceledError;
    axios.all = /* @__PURE__ */ __name(function all(promises) {
      return Promise.all(promises);
    }, "all");
    axios.spread = spread;
    axios.isAxiosError = isAxiosError;
    axios.mergeConfig = mergeConfig;
    axios.AxiosHeaders = AxiosHeaders;
    axios.formToJSON = (thing) => formDataToJSON(utils$1.isHTMLForm(thing) ? new FormData(thing) : thing);
    axios.getAdapter = adapters.getAdapter;
    axios.HttpStatusCode = HttpStatusCode;
    axios.default = axios;
    module.exports = axios;
  }
});

// node_modules/razorpay/dist/utils/nodeify.js
var require_nodeify = __commonJS({
  "node_modules/razorpay/dist/utils/nodeify.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var nodeify = /* @__PURE__ */ __name(function nodeify2(promise, cb) {
      if (!cb) {
        return promise.then(function(response) {
          return response.data;
        });
      }
      return promise.then(function(response) {
        cb(null, response.data);
      })["catch"](function(error) {
        cb(error, null);
      });
    }, "nodeify");
    module.exports = nodeify;
  }
});

// node-built-in-modules:crypto
import libDefault from "crypto";
var require_crypto = __commonJS({
  "node-built-in-modules:crypto"(exports, module) {
    init_modules_watch_stub();
    module.exports = libDefault;
  }
});

// node_modules/razorpay/dist/utils/razorpay-utils.js
var require_razorpay_utils = __commonJS({
  "node_modules/razorpay/dist/utils/razorpay-utils.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    var crypto = require_crypto();
    function getDateInSecs(date) {
      return +new Date(date) / 1e3;
    }
    __name(getDateInSecs, "getDateInSecs");
    function normalizeDate(date) {
      return isNumber(date) ? date : getDateInSecs(date);
    }
    __name(normalizeDate, "normalizeDate");
    function isNumber(num) {
      return !isNaN(Number(num));
    }
    __name(isNumber, "isNumber");
    function isNonNullObject(input) {
      return !!input && _typeof(input) === "object" && !Array.isArray(input);
    }
    __name(isNonNullObject, "isNonNullObject");
    function normalizeBoolean(bool) {
      if (bool === void 0) {
        return bool;
      }
      return bool ? 1 : 0;
    }
    __name(normalizeBoolean, "normalizeBoolean");
    function isDefined(value) {
      return typeof value !== "undefined";
    }
    __name(isDefined, "isDefined");
    function normalizeNotes() {
      var notes = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      var normalizedNotes = {};
      for (var key in notes) {
        normalizedNotes["notes[".concat(key, "]")] = notes[key];
      }
      return normalizedNotes;
    }
    __name(normalizeNotes, "normalizeNotes");
    function prettify(val) {
      return JSON.stringify(val, null, 2);
    }
    __name(prettify, "prettify");
    function getTestError(summary2, expectedVal, gotVal) {
      return new Error("\n".concat(summary2, "\n") + "Expected(".concat(_typeof(expectedVal), ")\n").concat(prettify(expectedVal), "\n\n") + "Got(".concat(_typeof(gotVal), ")\n").concat(prettify(gotVal)));
    }
    __name(getTestError, "getTestError");
    function validateWebhookSignature(body, signature, secret) {
      var crypto2 = require_crypto();
      if (!isDefined(body) || !isDefined(signature) || !isDefined(secret)) {
        throw Error("Invalid Parameters: Please give request body,signature sent in X-Razorpay-Signature header and webhook secret from dashboard as parameters");
      }
      body = body.toString();
      var expectedSignature = crypto2.createHmac("sha256", secret).update(body).digest("hex");
      return expectedSignature === signature;
    }
    __name(validateWebhookSignature, "validateWebhookSignature");
    function validatePaymentVerification() {
      var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      var signature = arguments.length > 1 ? arguments[1] : void 0;
      var secret = arguments.length > 2 ? arguments[2] : void 0;
      var paymentId = params.payment_id;
      if (!secret) {
        throw new Error("secret is mandatory");
      }
      if (isDefined(params.order_id) === true) {
        var orderId = params.order_id;
        var payload = orderId + "|" + paymentId;
      } else if (isDefined(params.subscription_id) === true) {
        var subscriptionId = params.subscription_id;
        var payload = paymentId + "|" + subscriptionId;
      } else if (isDefined(params.payment_link_id) === true) {
        var paymentLinkId = params.payment_link_id;
        var paymentLinkRefId = params.payment_link_reference_id;
        var paymentLinkStatus = params.payment_link_status;
        var payload = paymentLinkId + "|" + paymentLinkRefId + "|" + paymentLinkStatus + "|" + paymentId;
      } else {
        throw new Error("Either order_id or subscription_id is mandatory");
      }
      return validateWebhookSignature(payload, signature, secret);
    }
    __name(validatePaymentVerification, "validatePaymentVerification");
    function generateOnboardingSignature() {
      var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      var secret = arguments.length > 1 ? arguments[1] : void 0;
      var jsonStr = JSON.stringify(params);
      return encrypt(jsonStr, secret);
    }
    __name(generateOnboardingSignature, "generateOnboardingSignature");
    function encrypt(dataToEncrypt, secret) {
      try {
        var keyBytes = Buffer.from(secret.slice(0, 16), "utf8");
        var iv = crypto.randomBytes(12);
        var cipher = crypto.createCipheriv("aes-128-gcm", keyBytes, iv);
        var encryptedData = cipher.update(dataToEncrypt, "utf8");
        encryptedData = Buffer.concat([encryptedData, cipher["final"]()]);
        var authTag = cipher.getAuthTag();
        return Buffer.concat([iv, encryptedData, authTag]).toString("hex");
      } catch (err) {
        throw new Error("Encryption failed: ".concat(err.message));
      }
    }
    __name(encrypt, "encrypt");
    function isValidUrl(url) {
      try {
        new URL(url);
        return true;
      } catch (error) {
        return false;
      }
    }
    __name(isValidUrl, "isValidUrl");
    module.exports = {
      normalizeNotes,
      normalizeDate,
      normalizeBoolean,
      isNumber,
      getDateInSecs,
      prettify,
      isDefined,
      isNonNullObject,
      getTestError,
      validateWebhookSignature,
      validatePaymentVerification,
      isValidUrl,
      generateOnboardingSignature
    };
  }
});

// node_modules/razorpay/dist/api.js
var require_api = __commonJS({
  "node_modules/razorpay/dist/api.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    __name(ownKeys, "ownKeys");
    function _objectSpread(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    __name(_objectSpread, "_objectSpread");
    function _classCallCheck(a, n) {
      if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
    }
    __name(_classCallCheck, "_classCallCheck");
    function _defineProperties(e, r) {
      for (var t = 0; t < r.length; t++) {
        var o = r[t];
        o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey(o.key), o);
      }
    }
    __name(_defineProperties, "_defineProperties");
    function _createClass(e, r, t) {
      return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: false }), e;
    }
    __name(_createClass, "_createClass");
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
    }
    __name(_defineProperty, "_defineProperty");
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    __name(_toPropertyKey, "_toPropertyKey");
    function _toPrimitive(t, r) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    __name(_toPrimitive, "_toPrimitive");
    var axios = require_axios()["default"];
    var nodeify = require_nodeify();
    var _require = require_razorpay_utils();
    var isNonNullObject = _require.isNonNullObject;
    var allowedHeaders = {
      "X-Razorpay-Account": "",
      "Content-Type": "application/json"
    };
    function getValidHeaders(headers) {
      var result = {};
      if (!isNonNullObject(headers)) {
        return result;
      }
      return Object.keys(headers).reduce(function(result2, headerName) {
        if (allowedHeaders.hasOwnProperty(headerName)) {
          result2[headerName] = headers[headerName];
        }
        return result2;
      }, result);
    }
    __name(getValidHeaders, "getValidHeaders");
    function normalizeError(err) {
      throw {
        statusCode: err.response.status,
        error: err.response.data.error
      };
    }
    __name(normalizeError, "normalizeError");
    var API = /* @__PURE__ */ (function() {
      function API2(options) {
        _classCallCheck(this, API2);
        _defineProperty(this, "version", "v1");
        this.rq = axios.create(this._createConfig(options));
      }
      __name(API2, "API");
      return _createClass(API2, [{
        key: "_createConfig",
        value: /* @__PURE__ */ __name(function _createConfig(options) {
          var config = {
            baseURL: options.hostUrl,
            headers: Object.assign({
              "User-Agent": options.ua
            }, getValidHeaders(options.headers))
          };
          if (options.key_id && options.key_secret) {
            config.auth = {
              username: options.key_id,
              password: options.key_secret
            };
          }
          if (options.oauthToken) {
            config.headers = _objectSpread({
              "Authorization": "Bearer ".concat(options.oauthToken)
            }, config.headers);
          }
          return config;
        }, "_createConfig")
      }, {
        key: "getEntityUrl",
        value: /* @__PURE__ */ __name(function getEntityUrl(params) {
          return params.hasOwnProperty("version") ? "/".concat(params.version).concat(params.url) : "/".concat(this.version).concat(params.url);
        }, "getEntityUrl")
      }, {
        key: "get",
        value: /* @__PURE__ */ __name(function get(params, cb) {
          return nodeify(this.rq.get(this.getEntityUrl(params), {
            params: params.data
          })["catch"](normalizeError), cb);
        }, "get")
      }, {
        key: "post",
        value: /* @__PURE__ */ __name(function post(params, cb) {
          return nodeify(this.rq.post(this.getEntityUrl(params), params.data)["catch"](normalizeError), cb);
        }, "post")
        // postFormData method for file uploads.
      }, {
        key: "postFormData",
        value: /* @__PURE__ */ __name(function postFormData(params, cb) {
          return nodeify(this.rq.post(this.getEntityUrl(params), params.formData, {
            "headers": {
              "Content-Type": "multipart/form-data"
            }
          })["catch"](normalizeError), cb);
        }, "postFormData")
      }, {
        key: "put",
        value: /* @__PURE__ */ __name(function put(params, cb) {
          return nodeify(this.rq.put(this.getEntityUrl(params), params.data)["catch"](normalizeError), cb);
        }, "put")
      }, {
        key: "patch",
        value: /* @__PURE__ */ __name(function patch(params, cb) {
          return nodeify(this.rq.patch(this.getEntityUrl(params), params.data)["catch"](normalizeError), cb);
        }, "patch")
      }, {
        key: "delete",
        value: /* @__PURE__ */ __name(function _delete(params, cb) {
          return nodeify(this.rq["delete"](this.getEntityUrl(params))["catch"](normalizeError), cb);
        }, "_delete")
      }]);
    })();
    module.exports = API;
  }
});

// node_modules/razorpay/package.json
var require_package = __commonJS({
  "node_modules/razorpay/package.json"(exports, module) {
    module.exports = {
      name: "razorpay",
      version: "2.9.8",
      description: "Official Node SDK for Razorpay API",
      main: "dist/razorpay",
      typings: "dist/razorpay",
      scripts: {
        prepublish: "npm test",
        clean: "rm -rf dist && mkdir dist",
        "cp-types": "mkdir dist/types && cp lib/types/* dist/types && cp lib/utils/*d.ts dist/utils",
        "cp-ts": "cp lib/razorpay.d.ts dist/ && cp lib/oAuthTokenClient.d.ts dist/ && npm run cp-types",
        "build:commonjs": "babel lib -d dist",
        build: "npm run clean && npm run build:commonjs && npm run cp-ts",
        debug: "npm run build && node-debug examples/index.js",
        test: "npm run build && mocha --recursive --require @babel/register test/ && nyc --reporter=text mocha",
        coverage: "nyc report --reporter=text-lcov > coverage.lcov"
      },
      repository: {
        type: "git",
        url: "https://github.com/razorpay/razorpay-node.git"
      },
      keywords: [
        "razorpay",
        "payments",
        "node",
        "nodejs",
        "razorpay-node"
      ],
      files: [
        "dist"
      ],
      mocha: {
        recursive: true,
        "full-trace": true
      },
      license: "MIT",
      devDependencies: {
        "@babel/cli": "^7.24.5",
        "@babel/core": "^7.24.5",
        "@babel/preset-env": "^7.24.5",
        "@babel/register": "^7.24.5",
        "@types/node": "^20.12.12",
        chai: "^4.3.4",
        "deep-equal": "^2.0.5",
        mocha: "^9.0.0",
        nock: "^13.1.1",
        nyc: "^15.1.0",
        typescript: "^4.9.4"
      },
      dependencies: {
        axios: "^1.18.1"
      }
    };
  }
});

// node_modules/razorpay/dist/resources/accounts.js
var require_accounts = __commonJS({
  "node_modules/razorpay/dist/resources/accounts.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    var _excluded = ["file"];
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    __name(ownKeys, "ownKeys");
    function _objectSpread(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    __name(_objectSpread, "_objectSpread");
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
    }
    __name(_defineProperty, "_defineProperty");
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    __name(_toPropertyKey, "_toPropertyKey");
    function _toPrimitive(t, r) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    __name(_toPrimitive, "_toPrimitive");
    function _objectWithoutProperties(e, t) {
      if (null == e) return {};
      var o, r, i = _objectWithoutPropertiesLoose(e, t);
      if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
      }
      return i;
    }
    __name(_objectWithoutProperties, "_objectWithoutProperties");
    function _objectWithoutPropertiesLoose(r, e) {
      if (null == r) return {};
      var t = {};
      for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
        if (-1 !== e.indexOf(n)) continue;
        t[n] = r[n];
      }
      return t;
    }
    __name(_objectWithoutPropertiesLoose, "_objectWithoutPropertiesLoose");
    module.exports = function(api) {
      var BASE_URL = "/accounts";
      return {
        create: /* @__PURE__ */ __name(function create(params, callback) {
          return api.post({
            version: "v2",
            url: "".concat(BASE_URL),
            data: params
          }, callback);
        }, "create"),
        edit: /* @__PURE__ */ __name(function edit(accountId, params, callback) {
          return api.patch({
            version: "v2",
            url: "".concat(BASE_URL, "/").concat(accountId),
            data: params
          }, callback);
        }, "edit"),
        fetch: /* @__PURE__ */ __name(function fetch2(accountId, callback) {
          return api.get({
            version: "v2",
            url: "".concat(BASE_URL, "/").concat(accountId)
          }, callback);
        }, "fetch"),
        "delete": /* @__PURE__ */ __name(function _delete(accountId, callback) {
          return api["delete"]({
            version: "v2",
            url: "".concat(BASE_URL, "/").concat(accountId)
          }, callback);
        }, "_delete"),
        uploadAccountDoc: /* @__PURE__ */ __name(function uploadAccountDoc(accountId, params, callback) {
          var file = params.file, rest = _objectWithoutProperties(params, _excluded);
          return api.postFormData({
            version: "v2",
            url: "".concat(BASE_URL, "/").concat(accountId, "/documents"),
            formData: _objectSpread({
              file: file.value
            }, rest)
          }, callback);
        }, "uploadAccountDoc"),
        fetchAccountDoc: /* @__PURE__ */ __name(function fetchAccountDoc(accountId, callback) {
          return api.get({
            version: "v2",
            url: "".concat(BASE_URL, "/").concat(accountId, "/documents")
          }, callback);
        }, "fetchAccountDoc")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/stakeholders.js
var require_stakeholders = __commonJS({
  "node_modules/razorpay/dist/resources/stakeholders.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    var _excluded = ["file"];
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    __name(ownKeys, "ownKeys");
    function _objectSpread(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    __name(_objectSpread, "_objectSpread");
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
    }
    __name(_defineProperty, "_defineProperty");
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    __name(_toPropertyKey, "_toPropertyKey");
    function _toPrimitive(t, r) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    __name(_toPrimitive, "_toPrimitive");
    function _objectWithoutProperties(e, t) {
      if (null == e) return {};
      var o, r, i = _objectWithoutPropertiesLoose(e, t);
      if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
      }
      return i;
    }
    __name(_objectWithoutProperties, "_objectWithoutProperties");
    function _objectWithoutPropertiesLoose(r, e) {
      if (null == r) return {};
      var t = {};
      for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
        if (-1 !== e.indexOf(n)) continue;
        t[n] = r[n];
      }
      return t;
    }
    __name(_objectWithoutPropertiesLoose, "_objectWithoutPropertiesLoose");
    module.exports = function(api) {
      var BASE_URL = "/accounts";
      return {
        create: /* @__PURE__ */ __name(function create(accountId, params, callback) {
          return api.post({
            version: "v2",
            url: "".concat(BASE_URL, "/").concat(accountId, "/stakeholders"),
            data: params
          }, callback);
        }, "create"),
        edit: /* @__PURE__ */ __name(function edit(accountId, stakeholderId, params, callback) {
          return api.patch({
            version: "v2",
            url: "".concat(BASE_URL, "/").concat(accountId, "/stakeholders/").concat(stakeholderId),
            data: params
          }, callback);
        }, "edit"),
        fetch: /* @__PURE__ */ __name(function fetch2(accountId, stakeholderId, callback) {
          return api.get({
            version: "v2",
            url: "".concat(BASE_URL, "/").concat(accountId, "/stakeholders/").concat(stakeholderId)
          }, callback);
        }, "fetch"),
        all: /* @__PURE__ */ __name(function all(accountId, callback) {
          return api.get({
            version: "v2",
            url: "".concat(BASE_URL, "/").concat(accountId, "/stakeholders")
          }, callback);
        }, "all"),
        uploadStakeholderDoc: /* @__PURE__ */ __name(function uploadStakeholderDoc(accountId, stakeholderId, params, callback) {
          var file = params.file, rest = _objectWithoutProperties(params, _excluded);
          return api.postFormData({
            version: "v2",
            url: "".concat(BASE_URL, "/").concat(accountId, "/stakeholders/").concat(stakeholderId, "/documents"),
            formData: _objectSpread({
              file: file.value
            }, rest)
          }, callback);
        }, "uploadStakeholderDoc"),
        fetchStakeholderDoc: /* @__PURE__ */ __name(function fetchStakeholderDoc(accountId, stakeholderId, callback) {
          return api.get({
            version: "v2",
            url: "".concat(BASE_URL, "/").concat(accountId, "/stakeholders/").concat(stakeholderId, "/documents")
          }, callback);
        }, "fetchStakeholderDoc")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/payments.js
var require_payments = __commonJS({
  "node_modules/razorpay/dist/resources/payments.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    __name(ownKeys, "ownKeys");
    function _objectSpread(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    __name(_objectSpread, "_objectSpread");
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
    }
    __name(_defineProperty, "_defineProperty");
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    __name(_toPropertyKey, "_toPropertyKey");
    function _toPrimitive(t, r) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    __name(_toPrimitive, "_toPrimitive");
    function _objectDestructuringEmpty(t) {
      if (null == t) throw new TypeError("Cannot destructure " + t);
    }
    __name(_objectDestructuringEmpty, "_objectDestructuringEmpty");
    function _extends() {
      return _extends = Object.assign ? Object.assign.bind() : function(n) {
        for (var e = 1; e < arguments.length; e++) {
          var t = arguments[e];
          for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
        }
        return n;
      }, _extends.apply(null, arguments);
    }
    __name(_extends, "_extends");
    var _require = require_razorpay_utils();
    var normalizeDate = _require.normalizeDate;
    var ID_REQUIRED_MSG = "`payment_id` is mandatory";
    var BASE_URL = "/payments";
    module.exports = function(api) {
      return {
        all: /* @__PURE__ */ __name(function all() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var from = params.from, to = params.to, count = params.count, skip = params.skip;
          var expand;
          if (from) {
            from = normalizeDate(from);
          }
          if (to) {
            to = normalizeDate(to);
          }
          if (params.hasOwnProperty("expand[]")) {
            expand = {
              "expand[]": params["expand[]"]
            };
          }
          count = Number(count) || 10;
          skip = Number(skip) || 0;
          return api.get({
            url: "".concat(BASE_URL),
            data: {
              from,
              to,
              count,
              skip,
              expand
            }
          }, callback);
        }, "all"),
        fetch: /* @__PURE__ */ __name(function fetch2(paymentId) {
          var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          var expand;
          if (!paymentId) {
            throw new Error("`payment_id` is mandatory");
          }
          if (params.hasOwnProperty("expand[]")) {
            expand = {
              "expand[]": params["expand[]"]
            };
          }
          return api.get({
            url: "".concat(BASE_URL, "/").concat(paymentId),
            data: {
              expand
            }
          }, callback);
        }, "fetch"),
        capture: /* @__PURE__ */ __name(function capture(paymentId, amount, currency2, callback) {
          if (!paymentId) {
            throw new Error("`payment_id` is mandatory");
          }
          if (!amount) {
            throw new Error("`amount` is mandatory");
          }
          var payload = {
            amount
          };
          if (typeof currency2 === "function" && !callback) {
            callback = currency2;
            currency2 = void 0;
          } else if (typeof currency2 === "string") {
            payload.currency = currency2;
          }
          return api.post({
            url: "".concat(BASE_URL, "/").concat(paymentId, "/capture"),
            data: payload
          }, callback);
        }, "capture"),
        createPaymentJson: /* @__PURE__ */ __name(function createPaymentJson(params, callback) {
          var url = "".concat(BASE_URL, "/create/json"), rest = _extends({}, (_objectDestructuringEmpty(params), params)), data = Object.assign(rest);
          return api.post({
            url,
            data
          }, callback);
        }, "createPaymentJson"),
        createRecurringPayment: /* @__PURE__ */ __name(function createRecurringPayment(params, callback) {
          return api.post({
            url: "".concat(BASE_URL, "/create/recurring"),
            data: params
          }, callback);
        }, "createRecurringPayment"),
        edit: /* @__PURE__ */ __name(function edit(paymentId) {
          var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          if (!paymentId) {
            throw new Error("`payment_id` is mandatory");
          }
          return api.patch({
            url: "".concat(BASE_URL, "/").concat(paymentId),
            data: params
          }, callback);
        }, "edit"),
        refund: /* @__PURE__ */ __name(function refund(paymentId) {
          var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          if (!paymentId) {
            throw new Error("`payment_id` is mandatory");
          }
          return api.post({
            url: "".concat(BASE_URL, "/").concat(paymentId, "/refund"),
            data: params
          }, callback);
        }, "refund"),
        fetchMultipleRefund: /* @__PURE__ */ __name(function fetchMultipleRefund(paymentId) {
          var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          var from = params.from, to = params.to, count = params.count, skip = params.skip, url = "".concat(BASE_URL, "/").concat(paymentId, "/refunds");
          return api.get({
            url,
            data: _objectSpread(_objectSpread({}, params), {}, {
              from,
              to,
              count,
              skip
            })
          }, callback);
        }, "fetchMultipleRefund"),
        fetchRefund: /* @__PURE__ */ __name(function fetchRefund(paymentId, refundId, callback) {
          if (!paymentId) {
            throw new Error("payment Id` is mandatory");
          }
          if (!refundId) {
            throw new Error("refund Id` is mandatory");
          }
          return api.get({
            url: "".concat(BASE_URL, "/").concat(paymentId, "/refunds/").concat(refundId)
          }, callback);
        }, "fetchRefund"),
        fetchTransfer: /* @__PURE__ */ __name(function fetchTransfer(paymentId, callback) {
          if (!paymentId) {
            throw new Error("payment Id` is mandatory");
          }
          return api.get({
            url: "".concat(BASE_URL, "/").concat(paymentId, "/transfers")
          }, callback);
        }, "fetchTransfer"),
        transfer: /* @__PURE__ */ __name(function transfer(paymentId) {
          var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          if (!paymentId) {
            throw new Error("`payment_id` is mandatory");
          }
          return api.post({
            url: "".concat(BASE_URL, "/").concat(paymentId, "/transfers"),
            data: params
          }, callback);
        }, "transfer"),
        bankTransfer: /* @__PURE__ */ __name(function bankTransfer(paymentId, callback) {
          if (!paymentId) {
            return Promise.reject(ID_REQUIRED_MSG);
          }
          return api.get({
            url: "".concat(BASE_URL, "/").concat(paymentId, "/bank_transfer")
          }, callback);
        }, "bankTransfer"),
        fetchCardDetails: /* @__PURE__ */ __name(function fetchCardDetails(paymentId, callback) {
          if (!paymentId) {
            return Promise.reject(ID_REQUIRED_MSG);
          }
          return api.get({
            url: "".concat(BASE_URL, "/").concat(paymentId, "/card")
          }, callback);
        }, "fetchCardDetails"),
        fetchPaymentDowntime: /* @__PURE__ */ __name(function fetchPaymentDowntime(callback) {
          return api.get({
            url: "".concat(BASE_URL, "/downtimes")
          }, callback);
        }, "fetchPaymentDowntime"),
        fetchPaymentDowntimeById: /* @__PURE__ */ __name(function fetchPaymentDowntimeById(downtimeId, callback) {
          if (!downtimeId) {
            return Promise.reject("Downtime Id is mandatory");
          }
          return api.get({
            url: "".concat(BASE_URL, "/downtimes/").concat(downtimeId)
          }, callback);
        }, "fetchPaymentDowntimeById"),
        otpGenerate: /* @__PURE__ */ __name(function otpGenerate(paymentId, callback) {
          if (!paymentId) {
            return Promise.reject("payment Id is mandatory");
          }
          return api.post({
            url: "".concat(BASE_URL, "/").concat(paymentId, "/otp_generate")
          }, callback);
        }, "otpGenerate"),
        otpSubmit: /* @__PURE__ */ __name(function otpSubmit(paymentId) {
          var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          if (!paymentId) {
            return Promise.reject("payment Id is mandatory");
          }
          return api.post({
            url: "".concat(BASE_URL, "/").concat(paymentId, "/otp/submit"),
            data: params
          }, callback);
        }, "otpSubmit"),
        otpResend: /* @__PURE__ */ __name(function otpResend(paymentId, callback) {
          if (!paymentId) {
            return Promise.reject("payment Id is mandatory");
          }
          return api.post({
            url: "".concat(BASE_URL, "/").concat(paymentId, "/otp/resend")
          }, callback);
        }, "otpResend"),
        createUpi: /* @__PURE__ */ __name(function createUpi() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var url = "".concat(BASE_URL, "/create/upi"), rest = _extends({}, (_objectDestructuringEmpty(params), params)), data = Object.assign(rest);
          return api.post({
            url,
            data
          }, callback);
        }, "createUpi"),
        validateVpa: /* @__PURE__ */ __name(function validateVpa() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var url = "".concat(BASE_URL, "/validate/vpa"), rest = _extends({}, (_objectDestructuringEmpty(params), params)), data = Object.assign(rest);
          return api.post({
            url,
            data
          }, callback);
        }, "validateVpa"),
        fetchPaymentMethods: /* @__PURE__ */ __name(function fetchPaymentMethods(callback) {
          var url = "/methods";
          return api.get({
            url
          }, callback);
        }, "fetchPaymentMethods")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/refunds.js
var require_refunds = __commonJS({
  "node_modules/razorpay/dist/resources/refunds.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var _require = require_razorpay_utils();
    var normalizeDate = _require.normalizeDate;
    var normalizeNotes = _require.normalizeNotes;
    module.exports = function(api) {
      return {
        all: /* @__PURE__ */ __name(function all() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var from = params.from, to = params.to, count = params.count, skip = params.skip, payment_id = params.payment_id;
          var url = "/refunds";
          if (payment_id) {
            url = "/payments/".concat(payment_id, "/refunds");
          }
          if (from) {
            from = normalizeDate(from);
          }
          if (to) {
            to = normalizeDate(to);
          }
          count = Number(count) || 10;
          skip = Number(skip) || 0;
          return api.get({
            url,
            data: {
              from,
              to,
              count,
              skip
            }
          }, callback);
        }, "all"),
        edit: /* @__PURE__ */ __name(function edit(refundId, params, callback) {
          if (!refundId) {
            throw new Error("refund Id is mandatory");
          }
          return api.patch({
            url: "/refunds/".concat(refundId),
            data: params
          }, callback);
        }, "edit"),
        fetch: /* @__PURE__ */ __name(function fetch2(refundId) {
          var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          var payment_id = params.payment_id;
          if (!refundId) {
            throw new Error("`refund_id` is mandatory");
          }
          var url = "/refunds/".concat(refundId);
          if (payment_id) {
            url = "/payments/".concat(payment_id).concat(url);
          }
          return api.get({
            url
          }, callback);
        }, "fetch")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/orders.js
var require_orders = __commonJS({
  "node_modules/razorpay/dist/resources/orders.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    var _excluded = ["currency"];
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    __name(ownKeys, "ownKeys");
    function _objectSpread(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    __name(_objectSpread, "_objectSpread");
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
    }
    __name(_defineProperty, "_defineProperty");
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    __name(_toPropertyKey, "_toPropertyKey");
    function _toPrimitive(t, r) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    __name(_toPrimitive, "_toPrimitive");
    function _objectWithoutProperties(e, t) {
      if (null == e) return {};
      var o, r, i = _objectWithoutPropertiesLoose(e, t);
      if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
      }
      return i;
    }
    __name(_objectWithoutProperties, "_objectWithoutProperties");
    function _objectWithoutPropertiesLoose(r, e) {
      if (null == r) return {};
      var t = {};
      for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
        if (-1 !== e.indexOf(n)) continue;
        t[n] = r[n];
      }
      return t;
    }
    __name(_objectWithoutPropertiesLoose, "_objectWithoutPropertiesLoose");
    var _require = require_razorpay_utils();
    var normalizeDate = _require.normalizeDate;
    module.exports = function(api) {
      return {
        all: /* @__PURE__ */ __name(function all() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var from = params.from, to = params.to, count = params.count, skip = params.skip, authorized = params.authorized, receipt = params.receipt;
          var expand;
          if (from) {
            from = normalizeDate(from);
          }
          if (to) {
            to = normalizeDate(to);
          }
          if (params.hasOwnProperty("expand[]")) {
            expand = {
              "expand[]": params["expand[]"]
            };
          }
          count = Number(count) || 10;
          skip = Number(skip) || 0;
          authorized = authorized;
          return api.get({
            url: "/orders",
            data: {
              from,
              to,
              count,
              skip,
              authorized,
              receipt,
              expand
            }
          }, callback);
        }, "all"),
        fetch: /* @__PURE__ */ __name(function fetch2(orderId, callback) {
          if (!orderId) {
            throw new Error("`order_id` is mandatory");
          }
          return api.get({
            url: "/orders/".concat(orderId)
          }, callback);
        }, "fetch"),
        create: /* @__PURE__ */ __name(function create() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var currency2 = params.currency, otherParams = _objectWithoutProperties(params, _excluded);
          currency2 = currency2 || "INR";
          var data = Object.assign(_objectSpread({
            currency: currency2
          }, otherParams));
          return api.post({
            url: "/orders",
            data
          }, callback);
        }, "create"),
        edit: /* @__PURE__ */ __name(function edit(orderId) {
          var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          if (!orderId) {
            throw new Error("`order_id` is mandatory");
          }
          return api.patch({
            url: "/orders/".concat(orderId),
            data: params
          }, callback);
        }, "edit"),
        fetchPayments: /* @__PURE__ */ __name(function fetchPayments(orderId, callback) {
          if (!orderId) {
            throw new Error("`order_id` is mandatory");
          }
          return api.get({
            url: "/orders/".concat(orderId, "/payments")
          }, callback);
        }, "fetchPayments"),
        fetchTransferOrder: /* @__PURE__ */ __name(function fetchTransferOrder(orderId, callback) {
          if (!orderId) {
            throw new Error("`order_id` is mandatory");
          }
          return api.get({
            url: "/orders/".concat(orderId, "/?expand[]=transfers&status")
          }, callback);
        }, "fetchTransferOrder"),
        viewRtoReview: /* @__PURE__ */ __name(function viewRtoReview(orderId, callback) {
          return api.post({
            url: "/orders/".concat(orderId, "/rto_review")
          }, callback);
        }, "viewRtoReview"),
        editFulfillment: /* @__PURE__ */ __name(function editFulfillment(orderId) {
          var param = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          return api.post({
            url: "/orders/".concat(orderId, "/fulfillment"),
            data: param
          });
        }, "editFulfillment")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/customers.js
var require_customers = __commonJS({
  "node_modules/razorpay/dist/resources/customers.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = function(api) {
      return {
        create: /* @__PURE__ */ __name(function create(params, callback) {
          return api.post({
            url: "/customers",
            data: params
          }, callback);
        }, "create"),
        edit: /* @__PURE__ */ __name(function edit(customerId, params, callback) {
          return api.put({
            url: "/customers/".concat(customerId),
            data: params
          }, callback);
        }, "edit"),
        fetch: /* @__PURE__ */ __name(function fetch2(customerId, callback) {
          return api.get({
            url: "/customers/".concat(customerId)
          }, callback);
        }, "fetch"),
        all: /* @__PURE__ */ __name(function all() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var count = params.count, skip = params.skip;
          count = Number(count) || 10;
          skip = Number(skip) || 0;
          return api.get({
            url: "/customers",
            data: {
              count,
              skip
            }
          }, callback);
        }, "all"),
        fetchTokens: /* @__PURE__ */ __name(function fetchTokens(customerId, callback) {
          return api.get({
            url: "/customers/".concat(customerId, "/tokens")
          }, callback);
        }, "fetchTokens"),
        fetchToken: /* @__PURE__ */ __name(function fetchToken(customerId, tokenId, callback) {
          return api.get({
            url: "/customers/".concat(customerId, "/tokens/").concat(tokenId)
          }, callback);
        }, "fetchToken"),
        deleteToken: /* @__PURE__ */ __name(function deleteToken(customerId, tokenId, callback) {
          return api["delete"]({
            url: "/customers/".concat(customerId, "/tokens/").concat(tokenId)
          }, callback);
        }, "deleteToken"),
        addBankAccount: /* @__PURE__ */ __name(function addBankAccount(customerId, params, callback) {
          return api.post({
            url: "/customers/".concat(customerId, "/bank_account"),
            data: params
          }, callback);
        }, "addBankAccount"),
        deleteBankAccount: /* @__PURE__ */ __name(function deleteBankAccount(customerId, bankId, callback) {
          return api["delete"]({
            url: "/customers/".concat(customerId, "/bank_account/").concat(bankId)
          }, callback);
        }, "deleteBankAccount"),
        requestEligibilityCheck: /* @__PURE__ */ __name(function requestEligibilityCheck(params, callback) {
          return api.post({
            url: "/customers/eligibility",
            data: params
          }, callback);
        }, "requestEligibilityCheck"),
        fetchEligibility: /* @__PURE__ */ __name(function fetchEligibility(eligibilityId, callback) {
          return api.get({
            url: "/customers/eligibility/".concat(eligibilityId)
          }, callback);
        }, "fetchEligibility")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/transfers.js
var require_transfers = __commonJS({
  "node_modules/razorpay/dist/resources/transfers.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var _require = require_razorpay_utils();
    var normalizeDate = _require.normalizeDate;
    module.exports = function(api) {
      return {
        all: /* @__PURE__ */ __name(function all() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var from = params.from, to = params.to, count = params.count, skip = params.skip, payment_id = params.payment_id, recipient_settlement_id = params.recipient_settlement_id;
          var url = "/transfers";
          if (payment_id) {
            url = "/payments/".concat(payment_id, "/transfers");
          }
          if (from) {
            from = normalizeDate(from);
          }
          if (to) {
            to = normalizeDate(to);
          }
          count = Number(count) || 10;
          skip = Number(skip) || 0;
          return api.get({
            url,
            data: {
              from,
              to,
              count,
              skip,
              recipient_settlement_id
            }
          }, callback);
        }, "all"),
        fetch: /* @__PURE__ */ __name(function fetch2(transferId) {
          var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          var payment_id = params.payment_id;
          if (!transferId) {
            throw new Error("`transfer_id` is mandatory");
          }
          var url = "/transfers/".concat(transferId);
          return api.get({
            url
          }, callback);
        }, "fetch"),
        create: /* @__PURE__ */ __name(function create(params, callback) {
          return api.post({
            url: "/transfers",
            data: params
          }, callback);
        }, "create"),
        edit: /* @__PURE__ */ __name(function edit(transferId, params, callback) {
          return api.patch({
            url: "/transfers/".concat(transferId),
            data: params
          }, callback);
        }, "edit"),
        reverse: /* @__PURE__ */ __name(function reverse(transferId, params, callback) {
          if (!transferId) {
            throw new Error("`transfer_id` is mandatory");
          }
          var url = "/transfers/".concat(transferId, "/reversals");
          return api.post({
            url,
            data: params
          }, callback);
        }, "reverse"),
        fetchSettlements: /* @__PURE__ */ __name(function fetchSettlements(callback) {
          return api.get({
            url: "/transfers?expand[]=recipient_settlement"
          }, callback);
        }, "fetchSettlements")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/tokens.js
var require_tokens = __commonJS({
  "node_modules/razorpay/dist/resources/tokens.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var _require = require_razorpay_utils();
    var normalizeNotes = _require.normalizeNotes;
    module.exports = function(api) {
      var BASE_URL = "/tokens";
      return {
        create: /* @__PURE__ */ __name(function create(params, callback) {
          return api.post({
            url: "".concat(BASE_URL),
            data: params
          }, callback);
        }, "create"),
        fetch: /* @__PURE__ */ __name(function fetch2(params, callback) {
          return api.post({
            url: "".concat(BASE_URL, "/fetch"),
            data: params
          }, callback);
        }, "fetch"),
        "delete": /* @__PURE__ */ __name(function _delete(params, callback) {
          return api.post({
            url: "".concat(BASE_URL, "/delete"),
            data: params
          }, callback);
        }, "_delete"),
        processPaymentOnAlternatePAorPG: /* @__PURE__ */ __name(function processPaymentOnAlternatePAorPG(params, callback) {
          return api.post({
            url: "".concat(BASE_URL, "/service_provider_tokens/token_transactional_data"),
            data: params
          }, callback);
        }, "processPaymentOnAlternatePAorPG")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/virtualAccounts.js
var require_virtualAccounts = __commonJS({
  "node_modules/razorpay/dist/resources/virtualAccounts.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    var _excluded = ["from", "to", "count", "skip"];
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    __name(ownKeys, "ownKeys");
    function _objectSpread(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    __name(_objectSpread, "_objectSpread");
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
    }
    __name(_defineProperty, "_defineProperty");
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    __name(_toPropertyKey, "_toPropertyKey");
    function _toPrimitive(t, r) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    __name(_toPrimitive, "_toPrimitive");
    function _objectWithoutProperties(e, t) {
      if (null == e) return {};
      var o, r, i = _objectWithoutPropertiesLoose(e, t);
      if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
      }
      return i;
    }
    __name(_objectWithoutProperties, "_objectWithoutProperties");
    function _objectWithoutPropertiesLoose(r, e) {
      if (null == r) return {};
      var t = {};
      for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
        if (-1 !== e.indexOf(n)) continue;
        t[n] = r[n];
      }
      return t;
    }
    __name(_objectWithoutPropertiesLoose, "_objectWithoutPropertiesLoose");
    var _require = require_razorpay_utils();
    var normalizeDate = _require.normalizeDate;
    var normalizeNotes = _require.normalizeNotes;
    var BASE_URL = "/virtual_accounts";
    var ID_REQUIRED_MSG = "`virtual_account_id` is mandatory";
    module.exports = function(api) {
      return {
        all: /* @__PURE__ */ __name(function all() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var from = params.from, to = params.to, count = params.count, skip = params.skip, otherParams = _objectWithoutProperties(params, _excluded);
          var url = BASE_URL;
          if (from) {
            from = normalizeDate(from);
          }
          if (to) {
            to = normalizeDate(to);
          }
          count = Number(count) || 10;
          skip = Number(skip) || 0;
          return api.get({
            url,
            data: _objectSpread({
              from,
              to,
              count,
              skip
            }, otherParams)
          }, callback);
        }, "all"),
        fetch: /* @__PURE__ */ __name(function fetch2(virtualAccountId, callback) {
          if (!virtualAccountId) {
            return Promise.reject(ID_REQUIRED_MSG);
          }
          var url = "".concat(BASE_URL, "/").concat(virtualAccountId);
          return api.get({
            url
          }, callback);
        }, "fetch"),
        create: /* @__PURE__ */ __name(function create() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          return api.post({
            url: BASE_URL,
            data: params
          }, callback);
        }, "create"),
        close: /* @__PURE__ */ __name(function close(virtualAccountId, callback) {
          if (!virtualAccountId) {
            return Promise.reject(ID_REQUIRED_MSG);
          }
          return api.post({
            url: "".concat(BASE_URL, "/").concat(virtualAccountId, "/close")
          }, callback);
        }, "close"),
        fetchPayments: /* @__PURE__ */ __name(function fetchPayments(virtualAccountId, callback) {
          if (!virtualAccountId) {
            return Promise.reject(ID_REQUIRED_MSG);
          }
          var url = "".concat(BASE_URL, "/").concat(virtualAccountId, "/payments");
          return api.get({
            url
          }, callback);
        }, "fetchPayments"),
        addReceiver: /* @__PURE__ */ __name(function addReceiver(virtualAccountId) {
          var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          if (!virtualAccountId) {
            return Promise.reject(ID_REQUIRED_MSG);
          }
          return api.post({
            url: "".concat(BASE_URL, "/").concat(virtualAccountId, "/receivers"),
            data: params
          }, callback);
        }, "addReceiver"),
        allowedPayer: /* @__PURE__ */ __name(function allowedPayer(virtualAccountId) {
          var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          if (!virtualAccountId) {
            return Promise.reject(ID_REQUIRED_MSG);
          }
          return api.post({
            url: "".concat(BASE_URL, "/").concat(virtualAccountId, "/allowed_payers"),
            data: params
          }, callback);
        }, "allowedPayer"),
        deleteAllowedPayer: /* @__PURE__ */ __name(function deleteAllowedPayer(virtualAccountId, allowedPayerId, callback) {
          if (!virtualAccountId) {
            return Promise.reject(ID_REQUIRED_MSG);
          }
          if (!allowedPayerId) {
            return Promise.reject("allowed payer id is mandatory");
          }
          return api["delete"]({
            url: "".concat(BASE_URL, "/").concat(virtualAccountId, "/allowed_payers/").concat(allowedPayerId)
          }, callback);
        }, "deleteAllowedPayer")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/invoices.js
var require_invoices = __commonJS({
  "node_modules/razorpay/dist/resources/invoices.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    __name(ownKeys, "ownKeys");
    function _objectSpread(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    __name(_objectSpread, "_objectSpread");
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
    }
    __name(_defineProperty, "_defineProperty");
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    __name(_toPropertyKey, "_toPropertyKey");
    function _toPrimitive(t, r) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    __name(_toPrimitive, "_toPrimitive");
    var _require = require_razorpay_utils();
    var normalizeDate = _require.normalizeDate;
    module.exports = /* @__PURE__ */ __name(function invoicesApi(api) {
      var BASE_URL = "/invoices", MISSING_ID_ERROR = "Invoice ID is mandatory";
      return {
        create: /* @__PURE__ */ __name(function create() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var url = BASE_URL;
          return api.post({
            url,
            data: params
          }, callback);
        }, "create"),
        edit: /* @__PURE__ */ __name(function edit(invoiceId) {
          var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          var url = "".concat(BASE_URL, "/").concat(invoiceId);
          if (!invoiceId) {
            return Promise.reject("Invoice ID is mandatory");
          }
          return api.patch({
            url,
            data: params
          }, callback);
        }, "edit"),
        issue: /* @__PURE__ */ __name(function issue(invoiceId, callback) {
          if (!invoiceId) {
            return Promise.reject(MISSING_ID_ERROR);
          }
          var url = "".concat(BASE_URL, "/").concat(invoiceId, "/issue");
          return api.post({
            url
          }, callback);
        }, "issue"),
        "delete": /* @__PURE__ */ __name(function _delete(invoiceId, callback) {
          if (!invoiceId) {
            return Promise.reject(MISSING_ID_ERROR);
          }
          var url = "".concat(BASE_URL, "/").concat(invoiceId);
          return api["delete"]({
            url
          }, callback);
        }, "_delete"),
        cancel: /* @__PURE__ */ __name(function cancel(invoiceId, callback) {
          if (!invoiceId) {
            return Promise.reject(MISSING_ID_ERROR);
          }
          var url = "".concat(BASE_URL, "/").concat(invoiceId, "/cancel");
          return api.post({
            url
          }, callback);
        }, "cancel"),
        fetch: /* @__PURE__ */ __name(function fetch2(invoiceId, callback) {
          if (!invoiceId) {
            return Promise.reject(MISSING_ID_ERROR);
          }
          var url = "".concat(BASE_URL, "/").concat(invoiceId);
          return api.get({
            url
          }, callback);
        }, "fetch"),
        all: /* @__PURE__ */ __name(function all() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var from = params.from, to = params.to, count = params.count, skip = params.skip, url = BASE_URL;
          if (from) {
            from = normalizeDate(from);
          }
          if (to) {
            to = normalizeDate(to);
          }
          count = Number(count) || 10;
          skip = Number(skip) || 0;
          return api.get({
            url,
            data: _objectSpread(_objectSpread({}, params), {}, {
              from,
              to,
              count,
              skip
            })
          }, callback);
        }, "all"),
        notifyBy: /* @__PURE__ */ __name(function notifyBy(invoiceId, medium, callback) {
          if (!invoiceId) {
            return Promise.reject(MISSING_ID_ERROR);
          }
          if (!medium) {
            return Promise.reject("`medium` is required");
          }
          var url = "".concat(BASE_URL, "/").concat(invoiceId, "/notify_by/").concat(medium);
          return api.post({
            url
          }, callback);
        }, "notifyBy")
      };
    }, "invoicesApi");
  }
});

// node_modules/razorpay/dist/resources/iins.js
var require_iins = __commonJS({
  "node_modules/razorpay/dist/resources/iins.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = function(api) {
      var BASE_URL = "/iins";
      return {
        fetch: /* @__PURE__ */ __name(function fetch2(tokenIin, callback) {
          return api.get({
            url: "".concat(BASE_URL, "/").concat(tokenIin)
          }, callback);
        }, "fetch"),
        all: /* @__PURE__ */ __name(function all() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          return api.get({
            url: "".concat(BASE_URL, "/list"),
            data: params
          }, callback);
        }, "all")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/paymentLink.js
var require_paymentLink = __commonJS({
  "node_modules/razorpay/dist/resources/paymentLink.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    __name(ownKeys, "ownKeys");
    function _objectSpread(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    __name(_objectSpread, "_objectSpread");
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
    }
    __name(_defineProperty, "_defineProperty");
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    __name(_toPropertyKey, "_toPropertyKey");
    function _toPrimitive(t, r) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    __name(_toPrimitive, "_toPrimitive");
    var _require = require_razorpay_utils();
    var normalizeDate = _require.normalizeDate;
    module.exports = /* @__PURE__ */ __name(function paymentLinkApi(api) {
      var BASE_URL = "/payment_links", MISSING_ID_ERROR = "Payment Link ID is mandatory";
      return {
        create: /* @__PURE__ */ __name(function create(params, callback) {
          var url = BASE_URL;
          return api.post({
            url,
            data: params
          }, callback);
        }, "create"),
        cancel: /* @__PURE__ */ __name(function cancel(paymentLinkId, callback) {
          if (!paymentLinkId) {
            return Promise.reject(MISSING_ID_ERROR);
          }
          var url = "".concat(BASE_URL, "/").concat(paymentLinkId, "/cancel");
          return api.post({
            url
          }, callback);
        }, "cancel"),
        fetch: /* @__PURE__ */ __name(function fetch2(paymentLinkId, callback) {
          if (!paymentLinkId) {
            return Promise.reject(MISSING_ID_ERROR);
          }
          var url = "".concat(BASE_URL, "/").concat(paymentLinkId);
          return api.get({
            url
          }, callback);
        }, "fetch"),
        all: /* @__PURE__ */ __name(function all() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var from = params.from, to = params.to, count = params.count, skip = params.skip, url = BASE_URL;
          if (from) {
            from = normalizeDate(from);
          }
          if (to) {
            to = normalizeDate(to);
          }
          count = Number(count) || 10;
          skip = Number(skip) || 0;
          return api.get({
            url,
            data: _objectSpread(_objectSpread({}, params), {}, {
              from,
              to,
              count,
              skip
            })
          }, callback);
        }, "all"),
        edit: /* @__PURE__ */ __name(function edit(paymentLinkId, params, callback) {
          return api.patch({
            url: "".concat(BASE_URL, "/").concat(paymentLinkId),
            data: params
          }, callback);
        }, "edit"),
        notifyBy: /* @__PURE__ */ __name(function notifyBy(paymentLinkId, medium, callback) {
          if (!paymentLinkId) {
            return Promise.reject(MISSING_ID_ERROR);
          }
          if (!medium) {
            return Promise.reject("`medium` is required");
          }
          var url = "".concat(BASE_URL, "/").concat(paymentLinkId, "/notify_by/").concat(medium);
          return api.post({
            url
          }, callback);
        }, "notifyBy")
      };
    }, "paymentLinkApi");
  }
});

// node_modules/razorpay/dist/resources/plans.js
var require_plans = __commonJS({
  "node_modules/razorpay/dist/resources/plans.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    __name(ownKeys, "ownKeys");
    function _objectSpread(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    __name(_objectSpread, "_objectSpread");
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
    }
    __name(_defineProperty, "_defineProperty");
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    __name(_toPropertyKey, "_toPropertyKey");
    function _toPrimitive(t, r) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    __name(_toPrimitive, "_toPrimitive");
    var _require = require_razorpay_utils();
    var normalizeDate = _require.normalizeDate;
    module.exports = /* @__PURE__ */ __name(function plansApi(api) {
      var BASE_URL = "/plans", MISSING_ID_ERROR = "Plan ID is mandatory";
      return {
        create: /* @__PURE__ */ __name(function create() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var url = BASE_URL;
          return api.post({
            url,
            data: params
          }, callback);
        }, "create"),
        fetch: /* @__PURE__ */ __name(function fetch2(planId, callback) {
          if (!planId) {
            return Promise.reject(MISSING_ID_ERROR);
          }
          var url = "".concat(BASE_URL, "/").concat(planId);
          return api.get({
            url
          }, callback);
        }, "fetch"),
        all: /* @__PURE__ */ __name(function all() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var from = params.from, to = params.to, count = params.count, skip = params.skip, url = BASE_URL;
          if (from) {
            from = normalizeDate(from);
          }
          if (to) {
            to = normalizeDate(to);
          }
          count = Number(count) || 10;
          skip = Number(skip) || 0;
          return api.get({
            url,
            data: _objectSpread(_objectSpread({}, params), {}, {
              from,
              to,
              count,
              skip
            })
          }, callback);
        }, "all")
      };
    }, "plansApi");
  }
});

// node_modules/razorpay/dist/resources/products.js
var require_products = __commonJS({
  "node_modules/razorpay/dist/resources/products.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = function(api) {
      var BASE_URL = "/accounts";
      return {
        requestProductConfiguration: /* @__PURE__ */ __name(function requestProductConfiguration(accountId, params, callback) {
          return api.post({
            version: "v2",
            url: "".concat(BASE_URL, "/").concat(accountId, "/products"),
            data: params
          }, callback);
        }, "requestProductConfiguration"),
        edit: /* @__PURE__ */ __name(function edit(accountId, productId, params, callback) {
          return api.patch({
            version: "v2",
            url: "".concat(BASE_URL, "/").concat(accountId, "/products/").concat(productId),
            data: params
          }, callback);
        }, "edit"),
        fetch: /* @__PURE__ */ __name(function fetch2(accountId, productId, callback) {
          return api.get({
            version: "v2",
            url: "".concat(BASE_URL, "/").concat(accountId, "/products/").concat(productId)
          }, callback);
        }, "fetch"),
        fetchTnc: /* @__PURE__ */ __name(function fetchTnc(productName, callback) {
          return api.get({
            version: "v2",
            url: "/products/".concat(productName, "/tnc")
          }, callback);
        }, "fetchTnc")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/subscriptions.js
var require_subscriptions = __commonJS({
  "node_modules/razorpay/dist/resources/subscriptions.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    __name(ownKeys, "ownKeys");
    function _objectSpread(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    __name(_objectSpread, "_objectSpread");
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
    }
    __name(_defineProperty, "_defineProperty");
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    __name(_toPropertyKey, "_toPropertyKey");
    function _toPrimitive(t, r) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    __name(_toPrimitive, "_toPrimitive");
    var _require = require_razorpay_utils();
    var normalizeDate = _require.normalizeDate;
    module.exports = /* @__PURE__ */ __name(function subscriptionsApi(api) {
      var BASE_URL = "/subscriptions", MISSING_ID_ERROR = "Subscription ID is mandatory";
      return {
        create: /* @__PURE__ */ __name(function create() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var url = BASE_URL;
          return api.post({
            url,
            data: params
          }, callback);
        }, "create"),
        fetch: /* @__PURE__ */ __name(function fetch2(subscriptionId, callback) {
          if (!subscriptionId) {
            return Promise.reject(MISSING_ID_ERROR);
          }
          var url = "".concat(BASE_URL, "/").concat(subscriptionId);
          return api.get({
            url
          }, callback);
        }, "fetch"),
        update: /* @__PURE__ */ __name(function update(subscriptionId, params, callback) {
          var url = "".concat(BASE_URL, "/").concat(subscriptionId);
          if (!subscriptionId) {
            return Promise.reject(MISSING_ID_ERROR);
          }
          return api.patch({
            url,
            data: params
          }, callback);
        }, "update"),
        pendingUpdate: /* @__PURE__ */ __name(function pendingUpdate(subscriptionId, callback) {
          var url = "".concat(BASE_URL, "/").concat(subscriptionId, "/retrieve_scheduled_changes");
          if (!subscriptionId) {
            return Promise.reject(MISSING_ID_ERROR);
          }
          return api.get({
            url
          }, callback);
        }, "pendingUpdate"),
        cancelScheduledChanges: /* @__PURE__ */ __name(function cancelScheduledChanges(subscriptionId, callback) {
          var url = "".concat(BASE_URL, "/").concat(subscriptionId, "/cancel_scheduled_changes");
          if (!subscriptionId) {
            return Promise.reject("Subscription Id is mandatory");
          }
          return api.post({
            url
          }, callback);
        }, "cancelScheduledChanges"),
        pause: /* @__PURE__ */ __name(function pause(subscriptionId) {
          var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          var url = "".concat(BASE_URL, "/").concat(subscriptionId, "/pause");
          if (!subscriptionId) {
            return Promise.reject("Subscription Id is mandatory");
          }
          return api.post({
            url,
            data: params
          }, callback);
        }, "pause"),
        resume: /* @__PURE__ */ __name(function resume(subscriptionId) {
          var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          var url = "".concat(BASE_URL, "/").concat(subscriptionId, "/resume");
          if (!subscriptionId) {
            return Promise.reject("Subscription Id is mandatory");
          }
          return api.post({
            url,
            data: params
          }, callback);
        }, "resume"),
        deleteOffer: /* @__PURE__ */ __name(function deleteOffer(subscriptionId, offerId, callback) {
          var url = "".concat(BASE_URL, "/").concat(subscriptionId, "/").concat(offerId);
          if (!subscriptionId) {
            return Promise.reject("Subscription Id is mandatory");
          }
          return api["delete"]({
            url
          }, callback);
        }, "deleteOffer"),
        all: /* @__PURE__ */ __name(function all() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var from = params.from, to = params.to, count = params.count, skip = params.skip, url = BASE_URL;
          if (from) {
            from = normalizeDate(from);
          }
          if (to) {
            to = normalizeDate(to);
          }
          count = Number(count) || 10;
          skip = Number(skip) || 0;
          return api.get({
            url,
            data: _objectSpread(_objectSpread({}, params), {}, {
              from,
              to,
              count,
              skip
            })
          }, callback);
        }, "all"),
        cancel: /* @__PURE__ */ __name(function cancel(subscriptionId) {
          var cancelAtCycleEnd = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          var url = "".concat(BASE_URL, "/").concat(subscriptionId, "/cancel");
          if (!subscriptionId) {
            return Promise.reject(MISSING_ID_ERROR);
          }
          return api.post(_objectSpread({
            url
          }, cancelAtCycleEnd && {
            data: {
              cancel_at_cycle_end: 1
            }
          }), callback);
        }, "cancel"),
        createAddon: /* @__PURE__ */ __name(function createAddon(subscriptionId, params, callback) {
          var url = "".concat(BASE_URL, "/").concat(subscriptionId, "/addons");
          if (!subscriptionId) {
            return Promise.reject(MISSING_ID_ERROR);
          }
          return api.post({
            url,
            data: _objectSpread({}, params)
          }, callback);
        }, "createAddon"),
        createRegistrationLink: /* @__PURE__ */ __name(function createRegistrationLink() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          return api.post({
            url: "/subscription_registration/auth_links",
            data: params
          }, callback);
        }, "createRegistrationLink")
      };
    }, "subscriptionsApi");
  }
});

// node_modules/razorpay/dist/resources/addons.js
var require_addons = __commonJS({
  "node_modules/razorpay/dist/resources/addons.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    __name(ownKeys, "ownKeys");
    function _objectSpread(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    __name(_objectSpread, "_objectSpread");
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
    }
    __name(_defineProperty, "_defineProperty");
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    __name(_toPropertyKey, "_toPropertyKey");
    function _toPrimitive(t, r) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    __name(_toPrimitive, "_toPrimitive");
    var _require = require_razorpay_utils();
    var normalizeDate = _require.normalizeDate;
    module.exports = function(api) {
      var BASE_URL = "/addons", MISSING_ID_ERROR = "Addon ID is mandatory";
      return {
        fetch: /* @__PURE__ */ __name(function fetch2(addonId, callback) {
          if (!addonId) {
            return Promise.reject(MISSING_ID_ERROR);
          }
          var url = "".concat(BASE_URL, "/").concat(addonId);
          return api.get({
            url
          }, callback);
        }, "fetch"),
        "delete": /* @__PURE__ */ __name(function _delete(addonId, callback) {
          if (!addonId) {
            return Promise.reject(MISSING_ID_ERROR);
          }
          var url = "".concat(BASE_URL, "/").concat(addonId);
          return api["delete"]({
            url
          }, callback);
        }, "_delete"),
        all: /* @__PURE__ */ __name(function all() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments[1];
          var from = params.from, to = params.to, count = params.count, skip = params.skip, url = BASE_URL;
          if (from) {
            from = normalizeDate(from);
          }
          if (to) {
            to = normalizeDate(to);
          }
          count = Number(count) || 10;
          skip = Number(skip) || 0;
          return api.get({
            url,
            data: _objectSpread(_objectSpread({}, params), {}, {
              from,
              to,
              count,
              skip
            })
          }, callback);
        }, "all")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/settlements.js
var require_settlements = __commonJS({
  "node_modules/razorpay/dist/resources/settlements.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    __name(ownKeys, "ownKeys");
    function _objectSpread(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    __name(_objectSpread, "_objectSpread");
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
    }
    __name(_defineProperty, "_defineProperty");
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    __name(_toPropertyKey, "_toPropertyKey");
    function _toPrimitive(t, r) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    __name(_toPrimitive, "_toPrimitive");
    module.exports = function(api) {
      var BASE_URL = "/settlements";
      return {
        createOndemandSettlement: /* @__PURE__ */ __name(function createOndemandSettlement() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var url = "".concat(BASE_URL, "/ondemand");
          return api.post({
            url,
            data: params
          }, callback);
        }, "createOndemandSettlement"),
        all: /* @__PURE__ */ __name(function all() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var from = params.from, to = params.to, count = params.count, skip = params.skip, url = BASE_URL;
          return api.get({
            url,
            data: _objectSpread(_objectSpread({}, params), {}, {
              from,
              to,
              count,
              skip
            })
          }, callback);
        }, "all"),
        fetch: /* @__PURE__ */ __name(function fetch2(settlementId, callback) {
          if (!settlementId) {
            return Promise.reject("settlement Id is mandatroy");
          }
          return api.get({
            url: "".concat(BASE_URL, "/").concat(settlementId)
          }, callback);
        }, "fetch"),
        fetchOndemandSettlementById: /* @__PURE__ */ __name(function fetchOndemandSettlementById(settlementId) {
          var param = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          var expand;
          if (!settlementId) {
            return Promise.reject("settlment Id is mandatroy");
          }
          if (param.hasOwnProperty("expand[]")) {
            expand = {
              "expand[]": param["expand[]"]
            };
          }
          return api.get({
            url: "".concat(BASE_URL, "/ondemand/").concat(settlementId),
            data: {
              expand
            }
          }, callback);
        }, "fetchOndemandSettlementById"),
        fetchAllOndemandSettlement: /* @__PURE__ */ __name(function fetchAllOndemandSettlement() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var expand;
          var from = params.from, to = params.to, count = params.count, skip = params.skip, url = "".concat(BASE_URL, "/ondemand");
          if (params.hasOwnProperty("expand[]")) {
            expand = {
              "expand[]": params["expand[]"]
            };
          }
          return api.get({
            url,
            data: _objectSpread(_objectSpread({}, params), {}, {
              from,
              to,
              count,
              skip,
              expand
            })
          }, callback);
        }, "fetchAllOndemandSettlement"),
        reports: /* @__PURE__ */ __name(function reports() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var day3 = params.day, count = params.count, skip = params.skip, url = "".concat(BASE_URL, "/recon/combined");
          return api.get({
            url,
            data: _objectSpread(_objectSpread({}, params), {}, {
              day: day3,
              count,
              skip
            })
          }, callback);
        }, "reports")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/qrCode.js
var require_qrCode = __commonJS({
  "node_modules/razorpay/dist/resources/qrCode.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    __name(ownKeys, "ownKeys");
    function _objectSpread(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    __name(_objectSpread, "_objectSpread");
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
    }
    __name(_defineProperty, "_defineProperty");
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    __name(_toPropertyKey, "_toPropertyKey");
    function _toPrimitive(t, r) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    __name(_toPrimitive, "_toPrimitive");
    module.exports = function(api) {
      var BASE_URL = "/payments/qr_codes";
      return {
        create: /* @__PURE__ */ __name(function create() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var url = BASE_URL;
          return api.post({
            url,
            data: params
          }, callback);
        }, "create"),
        all: /* @__PURE__ */ __name(function all() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var from = params.from, to = params.to, count = params.count, skip = params.skip, url = BASE_URL;
          return api.get({
            url,
            data: _objectSpread(_objectSpread({}, params), {}, {
              from,
              to,
              count,
              skip
            })
          }, callback);
        }, "all"),
        fetchAllPayments: /* @__PURE__ */ __name(function fetchAllPayments(qrCodeId) {
          var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          var from = params.from, to = params.to, count = params.count, skip = params.skip, url = "".concat(BASE_URL, "/").concat(qrCodeId, "/payments");
          return api.get({
            url,
            data: _objectSpread(_objectSpread({}, params), {}, {
              from,
              to,
              count,
              skip
            })
          }, callback);
        }, "fetchAllPayments"),
        fetch: /* @__PURE__ */ __name(function fetch2(qrCodeId, callback) {
          if (!qrCodeId) {
            return Promise.reject("qrCode Id is mandatroy");
          }
          return api.get({
            url: "".concat(BASE_URL, "/").concat(qrCodeId)
          }, callback);
        }, "fetch"),
        close: /* @__PURE__ */ __name(function close(qrCodeId, callback) {
          if (!qrCodeId) {
            return Promise.reject("qrCode Id is mandatroy");
          }
          var url = "".concat(BASE_URL, "/").concat(qrCodeId, "/close");
          return api.post({
            url
          }, callback);
        }, "close")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/fundAccount.js
var require_fundAccount = __commonJS({
  "node_modules/razorpay/dist/resources/fundAccount.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    __name(ownKeys, "ownKeys");
    function _objectSpread(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    __name(_objectSpread, "_objectSpread");
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
    }
    __name(_defineProperty, "_defineProperty");
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    __name(_toPropertyKey, "_toPropertyKey");
    function _toPrimitive(t, r) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    __name(_toPrimitive, "_toPrimitive");
    module.exports = function(api) {
      return {
        create: /* @__PURE__ */ __name(function create(params, callback) {
          return api.post({
            url: "/fund_accounts",
            data: _objectSpread({}, params)
          }, callback);
        }, "create"),
        fetch: /* @__PURE__ */ __name(function fetch2(customerId, callback) {
          if (!customerId) {
            return Promise.reject("Customer Id is mandatroy");
          }
          return api.get({
            url: "/fund_accounts?customer_id=".concat(customerId)
          }, callback);
        }, "fetch")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/items.js
var require_items = __commonJS({
  "node_modules/razorpay/dist/resources/items.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    var _excluded = ["amount", "currency"];
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    __name(ownKeys, "ownKeys");
    function _objectSpread(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    __name(_objectSpread, "_objectSpread");
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
    }
    __name(_defineProperty, "_defineProperty");
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    __name(_toPropertyKey, "_toPropertyKey");
    function _toPrimitive(t, r) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    __name(_toPrimitive, "_toPrimitive");
    function _objectWithoutProperties(e, t) {
      if (null == e) return {};
      var o, r, i = _objectWithoutPropertiesLoose(e, t);
      if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
      }
      return i;
    }
    __name(_objectWithoutProperties, "_objectWithoutProperties");
    function _objectWithoutPropertiesLoose(r, e) {
      if (null == r) return {};
      var t = {};
      for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
        if (-1 !== e.indexOf(n)) continue;
        t[n] = r[n];
      }
      return t;
    }
    __name(_objectWithoutPropertiesLoose, "_objectWithoutPropertiesLoose");
    var _require = require_razorpay_utils();
    var normalizeDate = _require.normalizeDate;
    module.exports = function(api) {
      return {
        all: /* @__PURE__ */ __name(function all() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var from = params.from, to = params.to, count = params.count, skip = params.skip, authorized = params.authorized, receipt = params.receipt;
          if (from) {
            from = normalizeDate(from);
          }
          if (to) {
            to = normalizeDate(to);
          }
          count = Number(count) || 10;
          skip = Number(skip) || 0;
          return api.get({
            url: "/items",
            data: {
              from,
              to,
              count,
              skip,
              authorized,
              receipt
            }
          }, callback);
        }, "all"),
        fetch: /* @__PURE__ */ __name(function fetch2(itemId, callback) {
          if (!itemId) {
            throw new Error("`item_id` is mandatory");
          }
          return api.get({
            url: "/items/".concat(itemId)
          }, callback);
        }, "fetch"),
        create: /* @__PURE__ */ __name(function create() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var amount = params.amount, currency2 = params.currency, rest = _objectWithoutProperties(params, _excluded);
          currency2 = currency2 || "INR";
          if (!amount) {
            throw new Error("`amount` is mandatory");
          }
          var data = Object.assign(_objectSpread({
            currency: currency2,
            amount
          }, rest));
          return api.post({
            url: "/items",
            data
          }, callback);
        }, "create"),
        edit: /* @__PURE__ */ __name(function edit(itemId) {
          var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          if (!itemId) {
            throw new Error("`item_id` is mandatory");
          }
          var url = "/items/".concat(itemId);
          return api.patch({
            url,
            data: params
          }, callback);
        }, "edit"),
        "delete": /* @__PURE__ */ __name(function _delete(itemId, callback) {
          if (!itemId) {
            throw new Error("`item_id` is mandatory");
          }
          return api["delete"]({
            url: "/items/" + itemId
          }, callback);
        }, "_delete")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/cards.js
var require_cards = __commonJS({
  "node_modules/razorpay/dist/resources/cards.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = function(api) {
      return {
        fetch: /* @__PURE__ */ __name(function fetch2(itemId, callback) {
          if (!itemId) {
            throw new Error("`card_id` is mandatory");
          }
          return api.get({
            url: "/cards/".concat(itemId)
          }, callback);
        }, "fetch"),
        requestCardReference: /* @__PURE__ */ __name(function requestCardReference(params, callback) {
          return api.post({
            url: "/cards/fingerprints",
            data: params
          }, callback);
        }, "requestCardReference")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/webhooks.js
var require_webhooks = __commonJS({
  "node_modules/razorpay/dist/resources/webhooks.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    __name(ownKeys, "ownKeys");
    function _objectSpread(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    __name(_objectSpread, "_objectSpread");
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
    }
    __name(_defineProperty, "_defineProperty");
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    __name(_toPropertyKey, "_toPropertyKey");
    function _toPrimitive(t, r) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    __name(_toPrimitive, "_toPrimitive");
    var _require = require_razorpay_utils();
    var normalizeDate = _require.normalizeDate;
    module.exports = function(api) {
      var BASE_URL = "/accounts";
      return {
        create: /* @__PURE__ */ __name(function create(params, accountId, callback) {
          var payload = {
            url: "/webhooks",
            data: params
          };
          if (accountId) {
            payload = {
              version: "v2",
              url: "".concat(BASE_URL, "/").concat(accountId, "/webhooks"),
              data: params
            };
          }
          return api.post(payload, callback);
        }, "create"),
        edit: /* @__PURE__ */ __name(function edit(params, webhookId, accountId, callback) {
          if (accountId && webhookId) {
            return api.patch({
              version: "v2",
              url: "".concat(BASE_URL, "/").concat(accountId, "/webhooks/").concat(webhookId),
              data: params
            }, callback);
          }
          return api.put({
            url: "/webhooks/".concat(webhookId),
            data: params
          }, callback);
        }, "edit"),
        all: /* @__PURE__ */ __name(function all() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var accountId = arguments.length > 1 ? arguments[1] : void 0;
          var callback = arguments.length > 2 ? arguments[2] : void 0;
          var from = params.from, to = params.to, count = params.count, skip = params.skip;
          if (from) {
            from = normalizeDate(from);
          }
          if (to) {
            to = normalizeDate(to);
          }
          count = Number(count) || 10;
          skip = Number(skip) || 0;
          var data = _objectSpread(_objectSpread({}, params), {}, {
            from,
            to,
            count,
            skip
          });
          if (accountId) {
            return api.get({
              version: "v2",
              url: "".concat(BASE_URL, "/").concat(accountId, "/webhooks/"),
              data
            }, callback);
          }
          return api.get({
            url: "/webhooks",
            data
          }, callback);
        }, "all"),
        fetch: /* @__PURE__ */ __name(function fetch2(webhookId, accountId, callback) {
          return api.get({
            version: "v2",
            url: "".concat(BASE_URL, "/").concat(accountId, "/webhooks/").concat(webhookId)
          }, callback);
        }, "fetch"),
        "delete": /* @__PURE__ */ __name(function _delete(webhookId, accountId, callback) {
          return api["delete"]({
            version: "v2",
            url: "".concat(BASE_URL, "/").concat(accountId, "/webhooks/").concat(webhookId)
          }, callback);
        }, "_delete")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/documents.js
var require_documents = __commonJS({
  "node_modules/razorpay/dist/resources/documents.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    var _excluded = ["file"];
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    __name(ownKeys, "ownKeys");
    function _objectSpread(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    __name(_objectSpread, "_objectSpread");
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
    }
    __name(_defineProperty, "_defineProperty");
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    __name(_toPropertyKey, "_toPropertyKey");
    function _toPrimitive(t, r) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    __name(_toPrimitive, "_toPrimitive");
    function _objectWithoutProperties(e, t) {
      if (null == e) return {};
      var o, r, i = _objectWithoutPropertiesLoose(e, t);
      if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
      }
      return i;
    }
    __name(_objectWithoutProperties, "_objectWithoutProperties");
    function _objectWithoutPropertiesLoose(r, e) {
      if (null == r) return {};
      var t = {};
      for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
        if (-1 !== e.indexOf(n)) continue;
        t[n] = r[n];
      }
      return t;
    }
    __name(_objectWithoutPropertiesLoose, "_objectWithoutPropertiesLoose");
    module.exports = function(api) {
      var BASE_URL = "/documents";
      return {
        create: /* @__PURE__ */ __name(function create(params, callback) {
          var file = params.file, rest = _objectWithoutProperties(params, _excluded);
          return api.postFormData({
            url: "".concat(BASE_URL),
            formData: _objectSpread({
              file: file.value
            }, rest)
          }, callback);
        }, "create"),
        fetch: /* @__PURE__ */ __name(function fetch2(documentId, callback) {
          return api.get({
            url: "".concat(BASE_URL, "/").concat(documentId)
          }, callback);
        }, "fetch")
      };
    };
  }
});

// node_modules/razorpay/dist/resources/disputes.js
var require_disputes = __commonJS({
  "node_modules/razorpay/dist/resources/disputes.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = function(api) {
      var BASE_URL = "/disputes";
      return {
        fetch: /* @__PURE__ */ __name(function fetch2(disputeId, callback) {
          return api.get({
            url: "".concat(BASE_URL, "/").concat(disputeId)
          }, callback);
        }, "fetch"),
        all: /* @__PURE__ */ __name(function all() {
          var params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          var callback = arguments.length > 1 ? arguments[1] : void 0;
          var count = params.count, skip = params.skip;
          count = Number(count) || 10;
          skip = Number(skip) || 0;
          return api.get({
            url: "".concat(BASE_URL),
            data: {
              count,
              skip
            }
          }, callback);
        }, "all"),
        accept: /* @__PURE__ */ __name(function accept(disputeId, callback) {
          return api.post({
            url: "".concat(BASE_URL, "/").concat(disputeId, "/accept")
          }, callback);
        }, "accept"),
        contest: /* @__PURE__ */ __name(function contest(disputeId, param, callback) {
          return api.patch({
            url: "".concat(BASE_URL, "/").concat(disputeId, "/contest"),
            data: param
          }, callback);
        }, "contest")
      };
    };
  }
});

// node_modules/razorpay/dist/razorpay.js
var require_razorpay = __commonJS({
  "node_modules/razorpay/dist/razorpay.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function _typeof(o) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, _typeof(o);
    }
    __name(_typeof, "_typeof");
    function _classCallCheck(a, n) {
      if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
    }
    __name(_classCallCheck, "_classCallCheck");
    function _defineProperties(e, r) {
      for (var t = 0; t < r.length; t++) {
        var o = r[t];
        o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey(o.key), o);
      }
    }
    __name(_defineProperties, "_defineProperties");
    function _createClass(e, r, t) {
      return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: false }), e;
    }
    __name(_createClass, "_createClass");
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
    }
    __name(_defineProperty, "_defineProperty");
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    __name(_toPropertyKey, "_toPropertyKey");
    function _toPrimitive(t, r) {
      if ("object" != _typeof(t) || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    __name(_toPrimitive, "_toPrimitive");
    var API = require_api();
    var pkg = require_package();
    var _require = require_razorpay_utils();
    var _validateWebhookSignature = _require.validateWebhookSignature;
    var Razorpay3 = /* @__PURE__ */ (function() {
      function Razorpay4() {
        var options = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        _classCallCheck(this, Razorpay4);
        var key_id = options.key_id, key_secret = options.key_secret, oauthToken = options.oauthToken, headers = options.headers;
        if (!key_id && !oauthToken) {
          throw new Error("`key_id` or `oauthToken` is mandatory");
        }
        this.key_id = key_id;
        this.key_secret = key_secret;
        this.oauthToken = oauthToken;
        this.api = new API({
          hostUrl: "https://api.razorpay.com",
          ua: "razorpay-node@".concat(Razorpay4.VERSION),
          key_id,
          key_secret,
          headers,
          oauthToken
        });
        this.addResources();
      }
      __name(Razorpay4, "Razorpay");
      return _createClass(Razorpay4, [{
        key: "addResources",
        value: /* @__PURE__ */ __name(function addResources() {
          Object.assign(this, {
            accounts: require_accounts()(this.api),
            stakeholders: require_stakeholders()(this.api),
            payments: require_payments()(this.api),
            refunds: require_refunds()(this.api),
            orders: require_orders()(this.api),
            customers: require_customers()(this.api),
            transfers: require_transfers()(this.api),
            tokens: require_tokens()(this.api),
            virtualAccounts: require_virtualAccounts()(this.api),
            invoices: require_invoices()(this.api),
            iins: require_iins()(this.api),
            paymentLink: require_paymentLink()(this.api),
            plans: require_plans()(this.api),
            products: require_products()(this.api),
            subscriptions: require_subscriptions()(this.api),
            addons: require_addons()(this.api),
            settlements: require_settlements()(this.api),
            qrCode: require_qrCode()(this.api),
            fundAccount: require_fundAccount()(this.api),
            items: require_items()(this.api),
            cards: require_cards()(this.api),
            webhooks: require_webhooks()(this.api),
            documents: require_documents()(this.api),
            disputes: require_disputes()(this.api)
          });
        }, "addResources")
      }], [{
        key: "validateWebhookSignature",
        value: /* @__PURE__ */ __name(function validateWebhookSignature() {
          return _validateWebhookSignature.apply(void 0, arguments);
        }, "validateWebhookSignature")
      }]);
    })();
    _defineProperty(Razorpay3, "VERSION", pkg.version);
    module.exports = Razorpay3;
  }
});

// .wrangler/tmp/bundle-4ZyTHw/middleware-loader.entry.ts
init_modules_watch_stub();

// .wrangler/tmp/bundle-4ZyTHw/middleware-insertion-facade.js
init_modules_watch_stub();

// server/worker.mjs
init_modules_watch_stub();

// server/account-api.mjs
init_modules_watch_stub();
import { randomBytes as randomBytes3, createHash, scrypt, timingSafeEqual as timingSafeEqual2 } from "node:crypto";
import { promisify } from "node:util";

// server/live-checkout.mjs
init_modules_watch_stub();
var import_razorpay2 = __toESM(require_razorpay(), 1);
import { randomBytes } from "node:crypto";

// src/data/checkout.mjs
init_modules_watch_stub();
var shippingCountries = [
  { code: "US", name: "United States" },
  { code: "GB", name: "United Kingdom" },
  { code: "CA", name: "Canada" }
];

// server/shipping.mjs
init_modules_watch_stub();

// server/http.mjs
init_modules_watch_stub();
function reject(status, message) {
  throw Object.assign(new Error(message), { status });
}
__name(reject, "reject");
function field(data, key, max) {
  const value = typeof data[key] === "string" ? data[key].trim() : "";
  if (!value || value.length > max)
    reject(400, "Please check the " + key + " field.");
  return value;
}
__name(field, "field");
async function readBytes(req, limit, message = "Please shorten your entry.") {
  const declared = Number(req.headers.get("content-length"));
  if (declared > limit) reject(413, message);
  const chunks = [];
  let length = 0;
  for await (const chunk of req.body || []) {
    length += chunk.byteLength;
    if (length > limit) reject(413, message);
    chunks.push(chunk);
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
}
__name(readBytes, "readBytes");
async function readJson(req, limit = 16384) {
  const bytes = await readBytes(req, limit);
  try {
    const data = JSON.parse(new TextDecoder().decode(bytes));
    if (data && typeof data === "object") return data;
  } catch {
  }
  reject(400, "Please check your entry.");
}
__name(readJson, "readJson");

// server/shipping.mjs
var postcodes = {
  US: /^\d{5}(?:-\d{4})?$/,
  GB: /^(?:GIR ?0AA|[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2})$/i,
  CA: /^[A-Z]\d[A-Z] ?\d[A-Z]\d$/i
};
var validPhone = /* @__PURE__ */ __name((value) => /^\+?[\d ().-]{7,30}$/.test(value) && value.replace(/\D/g, "").length >= 7, "validPhone");
function optionalPhone(value) {
  const phone = typeof value === "string" ? value.trim() : "";
  if (phone && !validPhone(phone)) reject(400, "Enter a valid phone number.");
  return phone;
}
__name(optionalPhone, "optionalPhone");

// server/coupons.mjs
init_modules_watch_stub();
var hold = 30 * 6e4;
var codePattern = /^[A-Z0-9][A-Z0-9_-]{2,31}$/;
var normalizeCode = /* @__PURE__ */ __name((value) => typeof value === "string" ? value.trim().toUpperCase() : "", "normalizeCode");
function discountFor(coupon, subtotal) {
  const raw = coupon.kind === "percent" ? Math.floor(subtotal * coupon.value / 100) : coupon.value;
  return Math.max(0, Math.min(raw, subtotal - 100));
}
__name(discountFor, "discountFor");
function describe(coupon) {
  const off = coupon.kind === "percent" ? `${coupon.value}% off` : `$${(coupon.value / 100).toFixed(2)} off`;
  return coupon.min_subtotal_cents ? `${off} orders over $${(coupon.min_subtotal_cents / 100).toFixed(2)}` : off;
}
__name(describe, "describe");
async function usage(db, code, now, { email, userId }) {
  const live = "(paid_at IS NOT NULL OR placed_at > ?) AND fulfillment NOT IN ('cancelled','refunded')";
  const total = await db.get(
    `SELECT COUNT(*) AS n FROM checkout_orders WHERE coupon_code=? AND ${live}`,
    code,
    now - hold
  );
  let mine = 0;
  if (email || userId) {
    mine = (await db.get(
      `SELECT COUNT(*) AS n FROM checkout_orders WHERE coupon_code=? AND ${live}
         AND (lower(json_extract(shipping_address,'$.email'))=? OR (user_id IS NOT NULL AND user_id=?))`,
      code,
      now - hold,
      (email || "").toLowerCase(),
      userId ?? -1
    )).n;
  }
  return { total: total.n, mine };
}
__name(usage, "usage");
async function applyCoupon(db, { code, subtotal, email, userId, now = Date.now() }) {
  const wanted = normalizeCode(code);
  const coupon = codePattern.test(wanted) ? await db.get("SELECT * FROM coupons WHERE code=?", wanted) : null;
  if (!coupon || !coupon.active || coupon.starts_at && coupon.starts_at > now || coupon.expires_at && coupon.expires_at <= now) reject(400, "That code isn\u2019t valid or has expired.");
  if (subtotal < coupon.min_subtotal_cents)
    reject(400, `This code needs an order of at least $${(coupon.min_subtotal_cents / 100).toFixed(2)}.`);
  const used = await usage(db, coupon.code, now, { email, userId });
  if (coupon.max_uses && used.total >= coupon.max_uses) reject(400, "That code has been fully redeemed.");
  if (coupon.one_per_customer && used.mine > 0) reject(400, "You\u2019ve already used this code.");
  const discount = discountFor(coupon, subtotal);
  if (discount <= 0) reject(400, "That code doesn\u2019t apply to this order.");
  return { coupon, discount };
}
__name(applyCoupon, "applyCoupon");
async function quote(db, { productId, size, color, code, email, userId }) {
  const variant = [productId, size, color].every((v) => typeof v === "string") ? await db.get(
    `SELECT v.sku, v.price_cents, v.stock FROM variants v JOIN products p ON p.id = v.product_id
         WHERE v.product_id=? AND v.size=? AND v.color=? AND v.active=1 AND p.active=1`,
    productId,
    size,
    color
  ) : null;
  if (!variant) return null;
  const subtotal = variant.price_cents;
  if (!normalizeCode(code)) return { variant, subtotal, discount: 0, total: subtotal, coupon: null };
  const { coupon, discount } = await applyCoupon(db, { code, subtotal, email, userId });
  return { variant, subtotal, discount, total: subtotal - discount, coupon };
}
__name(quote, "quote");
async function publicCoupons(db, now = Date.now()) {
  const rows = await db.all(
    `SELECT code,description,kind,value,min_subtotal_cents,expires_at FROM coupons
     WHERE active=1 AND public=1 AND (starts_at IS NULL OR starts_at<=?) AND (expires_at IS NULL OR expires_at>?)
     ORDER BY created_at DESC LIMIT 20`,
    now,
    now
  );
  return rows.map((c) => ({ code: c.code, description: c.description, terms: describe(c), expires_at: c.expires_at }));
}
__name(publicCoupons, "publicCoupons");

// server/payment-api.mjs
init_modules_watch_stub();
var import_razorpay = __toESM(require_razorpay(), 1);
import { createHmac, timingSafeEqual } from "node:crypto";
var createOrderRoute = "/api/create-order";
var orderIdPattern = /^order_[a-zA-Z0-9]+$/;
var tokenHeader = "X-Checkout-Order-Token";
function isPaymentRoute(route) {
  return route === createOrderRoute || route === "/api/verify-payment";
}
__name(isPaymentRoute, "isPaymentRoute");
function digest(message, secret) {
  return createHmac("sha256", secret).update(message).digest();
}
__name(digest, "digest");
function matches(expected, signature) {
  return typeof signature === "string" && /^[a-f0-9]{64}$/i.test(signature) && timingSafeEqual(expected, Buffer.from(signature, "hex"));
}
__name(matches, "matches");
function createOrderToken(orderId, secret) {
  const proof = digest(`checkout-order:${orderId}`, secret).toString("hex");
  return `${orderId}.${proof}`;
}
__name(createOrderToken, "createOrderToken");
function verifyOrderToken(token, orderId, secret) {
  const [claimedId, proof, extra] = (token || "").split(".");
  return extra === void 0 && claimedId === orderId && matches(digest(`checkout-order:${orderId}`, secret), proof);
}
__name(verifyOrderToken, "verifyOrderToken");
async function handlePayment(route, data, requestHeaders, headers, { env, throttle }) {
  const json = /* @__PURE__ */ __name((body, status = 200) => Response.json(body, { status, headers }), "json");
  const keyId = env?.RAZORPAY_KEY_ID;
  const secret = env?.RAZORPAY_KEY_SECRET;
  if (route === createOrderRoute) {
    const { amount, currency: currency2, receipt } = data;
    if (!Number.isSafeInteger(amount) || amount < 100) {
      return json({ error: "Amount must be at least 100 paise, as a whole number." }, 400);
    }
    if (typeof currency2 !== "string" || !/^[A-Z]{3}$/.test(currency2) || typeof receipt !== "string" || !receipt.trim() || receipt.length > 40) {
      return json({ error: "A three-letter currency and a receipt of up to 40 characters are required." }, 400);
    }
    if (!keyId?.startsWith("rzp_test_") || !secret)
      return json({ error: "Razorpay test checkout is unavailable." }, 500);
    if (!await throttle("checkout"))
      return json({ error: "Too many checkout attempts. Please try again later." }, 429);
    try {
      const razorpay = new import_razorpay.default({ key_id: keyId, key_secret: secret });
      const order = await razorpay.orders.create({ amount, currency: currency2, receipt });
      if (!orderIdPattern.test(order.id) || order.amount !== amount || order.currency !== currency2)
        return json({ error: "Razorpay returned an unexpected order." }, 500);
      headers.set(tokenHeader, createOrderToken(order.id, secret));
      return json({ order_id: order.id, amount: order.amount, currency: order.currency });
    } catch (error) {
      if (error.statusCode === 401 || error.statusCode === 403)
        return json({ error: "Razorpay could not authenticate the checkout." }, 401);
      return json({ error: "Could not create a Razorpay order. Please try again." }, 500);
    }
  }
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = data;
  if (typeof razorpay_order_id !== "string" || !orderIdPattern.test(razorpay_order_id) || typeof razorpay_payment_id !== "string" || !/^pay_[a-zA-Z0-9]+$/.test(razorpay_payment_id) || typeof razorpay_signature !== "string" || !razorpay_signature)
    return json({ error: "Payment ID, order ID and signature are required." }, 400);
  if (!keyId?.startsWith("rzp_test_") || !secret)
    return json({ error: "Razorpay test checkout is unavailable." }, 500);
  if (!verifyOrderToken(requestHeaders.get(tokenHeader), razorpay_order_id, secret))
    return json({ error: "The payment does not match this checkout order." }, 400);
  if (!matches(digest(`${razorpay_order_id}|${razorpay_payment_id}`, secret), razorpay_signature))
    return json({ error: "The payment signature could not be verified." }, 400);
  return json({ success: true });
}
__name(handlePayment, "handlePayment");

// server/live-checkout.mjs
var currency = "USD";
var minute = 6e4;
var day = 1440 * minute;
var columns = "reference, razorpay_order_id, amount, currency, paid_at, razorpay_payment_id, sku";
function credentials(env) {
  if (env?.RAZORPAY_KEY_ID?.startsWith("rzp_live_") && env.RAZORPAY_KEY_SECRET) {
    return { key_id: env.RAZORPAY_KEY_ID, key_secret: env.RAZORPAY_KEY_SECRET };
  }
}
__name(credentials, "credentials");
function liveOptions(env) {
  const account = credentials(env);
  return account && env.RAZORPAY_LIVE_CHECKOUT === "true" ? { enabled: true, keyId: account.key_id } : { enabled: false };
}
__name(liveOptions, "liveOptions");
function readShipping(data) {
  const fields = {
    name: 100,
    email: 254,
    phone: 30,
    address: 200,
    city: 100,
    region: 100,
    postalCode: 16,
    country: 2
  };
  const shipping = {};
  for (const [key, max] of Object.entries(fields)) {
    const value = typeof data?.[key] === "string" ? data[key].trim() : "";
    if (!value || value.length > max) return null;
    shipping[key] = value;
  }
  if (!shippingCountries.some(({ code }) => code === shipping.country) || !postcodes[shipping.country].test(shipping.postalCode) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email) || !validPhone(shipping.phone)) return null;
  return shipping;
}
__name(readShipping, "readShipping");
function matchesOrder(payment, order) {
  return payment.order_id === order.razorpay_order_id && payment.amount === order.amount && payment.currency === order.currency;
}
__name(matchesOrder, "matchesOrder");
function captured(payment, order) {
  return matchesOrder(payment, order) && payment.status === "captured" && payment.captured === true && payment.amount_refunded === 0;
}
__name(captured, "captured");
async function recordPaid(db, order, payment) {
  const result = await db.run(
    "UPDATE checkout_orders SET razorpay_payment_id=?, paid_at=? WHERE razorpay_order_id=? AND paid_at IS NULL",
    payment.id,
    Date.now(),
    order.razorpay_order_id
  );
  if (result.changes && order.sku)
    await db.run("UPDATE variants SET stock=MAX(stock-1,0) WHERE sku=? AND stock IS NOT NULL", order.sku);
}
__name(recordPaid, "recordPaid");
async function ensureCaptured(razorpay, payment, order) {
  if (payment.status !== "authorized" || !matchesOrder(payment, order)) return payment;
  try {
    return await razorpay.payments.capture(payment.id, order.amount, order.currency);
  } catch {
    return razorpay.payments.fetch(payment.id);
  }
}
__name(ensureCaptured, "ensureCaptured");
async function handleLiveCheckout(route, data, requestHeaders, headers, { db, env, throttle, user }) {
  const json = /* @__PURE__ */ __name((body, status = 200) => Response.json(body, { status, headers }), "json");
  const account = credentials(env);
  if (!account) return json({ error: "Live checkout is unavailable." }, 503);
  const razorpay = new import_razorpay2.default(account);
  if (route === "/api/create-order") {
    if (!liveOptions(env).enabled) return json({ error: "Live checkout is unavailable." }, 503);
    const { productId, size, color } = data;
    const shipping = readShipping(data.shipping);
    if (!shipping) return json({ error: "Check your shipping address, postal code and contact details." }, 400);
    let priced;
    try {
      priced = await quote(db, { productId, size, color, code: data.coupon, email: shipping.email, userId: user?.id });
    } catch (error) {
      if (error.status) return json({ error: error.message }, error.status);
      throw error;
    }
    if (!priced) return json({ error: "This product option is unavailable for purchase." }, 400);
    const { variant, total: amount, discount, coupon } = priced;
    if (variant.stock !== null && variant.stock <= 0)
      return json({ error: "This option is currently sold out." }, 409);
    if (!await throttle("checkout"))
      return json({ error: "Too many checkout attempts. Please try again later." }, 429);
    const reference = `ECO-${randomBytes(10).toString("hex").toUpperCase()}`;
    let order2;
    try {
      order2 = await razorpay.orders.create({
        amount,
        currency,
        receipt: reference,
        partial_payment: false,
        notes: { product_id: productId, size, color, ...coupon ? { coupon: coupon.code } : {} }
      });
    } catch (error) {
      console.error("Live Razorpay order creation failed", error?.statusCode ?? "network");
      return json({ error: "Checkout could not start. Please try again." }, 502);
    }
    if (!order2 || !orderIdPattern.test(order2.id) || order2.amount !== amount || order2.currency !== currency)
      return json({ error: "Checkout could not start. Please try again." }, 502);
    const now = Date.now();
    await db.run(
      `INSERT INTO checkout_orders
       (reference,user_id,razorpay_order_id,product_id,size,color,sku,amount,shipping_address,currency,placed_at,next_check_at,coupon_code,discount_cents)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      reference,
      user?.id ?? null,
      order2.id,
      productId,
      size,
      color,
      variant.sku,
      amount,
      JSON.stringify(shipping),
      currency,
      now,
      now + 10 * minute,
      coupon?.code ?? null,
      discount
    );
    headers.set(tokenHeader, createOrderToken(order2.id, account.key_secret));
    return json({ order_id: order2.id, amount, currency, reference });
  }
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = data;
  if (typeof orderId !== "string" || !orderIdPattern.test(orderId) || typeof paymentId !== "string" || !/^pay_[a-zA-Z0-9]+$/.test(paymentId) || !verifyOrderToken(requestHeaders.get(tokenHeader), orderId, account.key_secret)) return json({ error: "The payment details do not match this checkout." }, 400);
  const order = await db.get(`SELECT ${columns} FROM checkout_orders WHERE razorpay_order_id=?`, orderId);
  if (!order || !matches(digest(`${order.razorpay_order_id}|${paymentId}`, account.key_secret), signature))
    return json({ error: "The payment signature could not be verified." }, 400);
  if (order.paid_at && order.razorpay_payment_id === paymentId)
    return json({ success: true, reference: order.reference });
  let payment;
  try {
    payment = await razorpay.payments.fetch(paymentId);
    if (payment.id === paymentId) payment = await ensureCaptured(razorpay, payment, order);
  } catch (error) {
    console.error("Live Razorpay payment lookup failed", error?.statusCode ?? "network");
    return json({ success: false, pending: true, reference: order.reference }, 202);
  }
  if (payment.id !== paymentId || !matchesOrder(payment, order))
    return json({ error: "The payment amount or currency could not be verified." }, 400);
  if (!captured(payment, order))
    return json({ success: false, pending: true, reference: order.reference }, 202);
  await recordPaid(db, order, payment);
  return json({ success: true, reference: order.reference });
}
__name(handleLiveCheckout, "handleLiveCheckout");
async function reconcileLiveCheckout(db, env) {
  const account = credentials(env);
  if (!account) return;
  const razorpay = new import_razorpay2.default(account);
  const now = Date.now();
  const pending = await db.all(
    `SELECT ${columns}, placed_at FROM checkout_orders
     WHERE paid_at IS NULL AND next_check_at<=? AND placed_at>? ORDER BY next_check_at LIMIT 20`,
    now,
    now - 7 * day
  );
  const results = await Promise.allSettled(pending.map(async (order) => {
    const retryAfter = now - order.placed_at > day ? 6 * 60 * minute : 30 * minute;
    const payments = await razorpay.orders.fetchPayments(order.razorpay_order_id);
    const candidate = payments.items.find((payment) => captured(payment, order)) || payments.items.find((payment) => payment.status === "authorized" && matchesOrder(payment, order));
    if (candidate) {
      const payment = await ensureCaptured(razorpay, candidate, order);
      if (captured(payment, order)) {
        await recordPaid(db, order, payment);
        return;
      }
    }
    await db.run("UPDATE checkout_orders SET next_check_at=? WHERE reference=?", now + retryAfter, order.reference);
  }));
  const failures = results.filter(({ status }) => status === "rejected").length;
  if (failures) console.error("Razorpay order reconciliation failures", failures);
}
__name(reconcileLiveCheckout, "reconcileLiveCheckout");

// server/admin-api.mjs
init_modules_watch_stub();
import { randomBytes as randomBytes2 } from "node:crypto";
var day2 = 864e5;
var maxImage = 5 * 1024 * 1024;
var fulfillmentStates = ["new", "processing", "shipped", "delivered", "cancelled", "refunded"];
var imageTypes = {
  "image/jpeg": { ext: "jpg", magic: [[255, 216, 255]] },
  "image/png": { ext: "png", magic: [[137, 80, 78, 71, 13, 10, 26, 10]] },
  "image/webp": { ext: "webp", magic: [[82, 73, 70, 70]] }
};
var mediaPattern = /^[a-f0-9]{32}\.(?:jpg|png|webp)$/;
var imageUrlPattern = /^(?:\/images\/[\w./-]+|\/api\/media\/[a-f0-9]{32}\.(?:jpg|png|webp)|https:\/\/[^\s"'<>]+)$/;
function text(data, key, max, { optional = false } = {}) {
  const raw = data[key];
  if (raw == null || raw === "") {
    if (optional) return "";
    reject(400, `Please fill in ${key.replace(/_/g, " ")}.`);
  }
  const value = typeof raw === "string" ? raw.trim() : "";
  if (!value && !optional) reject(400, `Please fill in ${key.replace(/_/g, " ")}.`);
  if (value.length > max) reject(400, `${key.replace(/_/g, " ")} is too long (max ${max} characters).`);
  return value;
}
__name(text, "text");
function lines(data, key, maxItems) {
  const list = data[key];
  if (!Array.isArray(list) || list.length > maxItems)
    reject(400, `${key} must be a list of at most ${maxItems} entries.`);
  return list.map((item) => typeof item === "string" ? item.trim() : "").filter(Boolean).map((item) => {
    if (item.length > 240) reject(400, `Each ${key} entry must be under 240 characters.`);
    return item;
  });
}
__name(lines, "lines");
function integer(value, min, max, label) {
  if (!Number.isSafeInteger(value) || value < min || value > max)
    reject(400, `${label} must be a whole number between ${min} and ${max}.`);
  return value;
}
__name(integer, "integer");
function flag(value) {
  return value === false || value === 0 ? 0 : 1;
}
__name(flag, "flag");
function imageUrl(value, { optional = false } = {}) {
  if (!value && optional) return "";
  if (typeof value !== "string" || !imageUrlPattern.test(value) || value.length > 500)
    reject(400, "Use an uploaded image or an https:// image address.");
  return value;
}
__name(imageUrl, "imageUrl");
function stockValue(value) {
  if (value === null || value === void 0 || value === "") return null;
  return integer(value, 0, 1e6, "Stock");
}
__name(stockValue, "stockValue");
var asJson = /* @__PURE__ */ __name((value) => {
  try {
    return JSON.parse(value);
  } catch {
    return [];
  }
}, "asJson");
async function handleCatalog(db) {
  const [products, variants, images, colors] = await Promise.all([
    db.all("SELECT id,name,tagline,description,highlights,features FROM products WHERE active=1 ORDER BY sort_order,name"),
    db.all(
      `SELECT sku,product_id,size,color,details,price_cents,stock FROM variants
       WHERE active=1 ORDER BY sort_order,rowid`
    ),
    db.all("SELECT product_id,url,alt,color FROM product_images ORDER BY sort_order,id"),
    db.all("SELECT name,hex,description,preview FROM colors ORDER BY sort_order,name")
  ]);
  const catalog = [];
  for (const product of products) {
    const mine = variants.filter((v) => v.product_id === product.id);
    if (!mine.length) continue;
    const pictures = images.filter((i) => i.product_id === product.id).map(({ url, alt, color }) => ({ url, alt, color }));
    catalog.push({
      id: product.id,
      name: product.name,
      tagline: product.tagline,
      description: product.description,
      highlights: asJson(product.highlights),
      features: asJson(product.features),
      sizes: [...new Set(mine.map((v) => v.size))],
      colors: [...new Set(mine.map((v) => v.color))],
      image: pictures[0]?.url ?? "",
      images: pictures,
      variants: mine.map((v) => ({
        sku: v.sku,
        size: v.size,
        color: v.color,
        details: v.details,
        priceCents: v.price_cents,
        inStock: v.stock === null || v.stock > 0
      }))
    });
  }
  const used = new Set(catalog.flatMap((p) => p.colors));
  return {
    products: catalog,
    colorWays: colors.filter((c) => used.has(c.name))
  };
}
__name(handleCatalog, "handleCatalog");
async function serveMedia(key, media) {
  if (!media || !mediaPattern.test(key)) return new Response("Not found", { status: 404 });
  const found = await media.get(key);
  if (!found) return new Response("Not found", { status: 404 });
  return new Response(found.body, {
    headers: {
      "Content-Type": found.type,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'"
    }
  });
}
__name(serveMedia, "serveMedia");
async function releaseMedia(db, media, url) {
  const match = /^\/api\/media\/([a-f0-9]{32}\.(?:jpg|png|webp))$/.exec(url || "");
  if (!match || !media) return;
  const inUse = await db.get("SELECT 1 AS n FROM product_images WHERE url=? LIMIT 1", url) || await db.get("SELECT 1 AS n FROM colors WHERE preview=? LIMIT 1", url);
  if (!inUse) await media.delete(match[1]);
}
__name(releaseMedia, "releaseMedia");
async function upload(req, media) {
  if (!media) reject(503, "Image storage is not set up. Paste an https:// image address instead.");
  const type = (req.headers.get("content-type") || "").split(";")[0].trim();
  const kind = imageTypes[type];
  if (!kind) reject(415, "Upload a JPEG, PNG or WebP image.");
  const bytes = await readBytes(req, maxImage, "Images can be up to 5 MB.");
  if (!bytes.length || !kind.magic.some((sig) => sig.every((b, i) => bytes[i] === b)))
    reject(415, "That file is not a valid image.");
  if (type === "image/webp" && new TextDecoder().decode(bytes.slice(8, 12)) !== "WEBP")
    reject(415, "That file is not a valid image.");
  const key = `${randomBytes2(16).toString("hex")}.${kind.ext}`;
  await media.put(key, bytes, type);
  return { url: `/api/media/${key}` };
}
__name(upload, "upload");
async function handleAdmin(route, req, { db, media, json }) {
  const name = route.slice("/api/admin/".length);
  const get = req.method === "GET";
  if (!get && req.method !== "POST") reject(405, "Method not allowed.");
  const body = /* @__PURE__ */ __name(async () => get ? {} : await readJson(req, 65536), "body");
  const url = new URL(req.url);
  if (get && name === "summary") return json(await summary(db));
  if (get && name === "products") return json(await listProducts(db));
  if (get && name === "orders") return json(await listOrders(db, url.searchParams));
  if (get && name === "customers") return json(await listCustomers(db));
  if (get && name === "coupons") return json(await listCoupons(db));
  if (!get && name === "upload") return json(await upload(req, media));
  if (!get) {
    const data = await body();
    switch (name) {
      case "product":
        return json(await saveProduct(db, data));
      case "product/delete":
        return json(await deleteProduct(db, media, data));
      case "variant":
        return json(await saveVariant(db, data));
      case "variant/delete":
        return json(await deleteVariant(db, data));
      case "image":
        return json(await addImage(db, data));
      case "image/update":
        return json(await updateImage(db, data));
      case "image/delete":
        return json(await deleteImage(db, media, data));
      case "color":
        return json(await saveColor(db, media, data));
      case "color/delete":
        return json(await deleteColor(db, media, data));
      case "order":
        return json(await updateOrder(db, data));
      case "coupon":
        return json(await saveCoupon(db, data));
      case "coupon/delete":
        return json(await deleteCoupon(db, data));
    }
  }
  reject(404, "Page unavailable.");
}
__name(handleAdmin, "handleAdmin");
async function summary(db) {
  const now = Date.now();
  const live = "paid_at IS NOT NULL AND fulfillment NOT IN ('cancelled','refunded')";
  const liveOrders = "o.paid_at IS NOT NULL AND o.fulfillment NOT IN ('cancelled','refunded')";
  const [all, month, toShip, awaiting, customers, lowStock, daily, top, recent, catalog] = await Promise.all([
    db.get(`SELECT COUNT(*) AS orders, COALESCE(SUM(amount),0) AS revenue FROM checkout_orders WHERE ${live}`),
    db.get(
      `SELECT COUNT(*) AS orders, COALESCE(SUM(amount),0) AS revenue FROM checkout_orders WHERE ${live} AND paid_at>=?`,
      now - 30 * day2
    ),
    db.get("SELECT COUNT(*) AS n FROM checkout_orders WHERE paid_at IS NOT NULL AND fulfillment IN ('new','processing')"),
    db.get("SELECT COUNT(*) AS n FROM checkout_orders WHERE paid_at IS NULL AND placed_at>?", now - 7 * day2),
    db.get("SELECT COUNT(*) AS n FROM users WHERE is_admin=0"),
    db.all(
      `SELECT v.sku,v.product_id,v.size,v.color,v.stock,p.name AS product FROM variants v JOIN products p ON p.id=v.product_id
       WHERE v.active=1 AND v.stock IS NOT NULL AND v.stock<=5 ORDER BY v.stock,v.sku LIMIT 10`
    ),
    db.all(
      `SELECT strftime('%Y-%m-%d', paid_at/1000, 'unixepoch') AS day, COUNT(*) AS orders, SUM(amount) AS revenue
       FROM checkout_orders WHERE ${live} AND paid_at>=? GROUP BY day`,
      now - 14 * day2
    ),
    db.all(
      `SELECT o.product_id,o.size,o.color,COUNT(*) AS units,SUM(o.amount) AS revenue,
         (SELECT name FROM products WHERE id=o.product_id) AS product
       FROM checkout_orders o WHERE ${liveOrders}
       GROUP BY o.product_id,o.size,o.color ORDER BY units DESC, revenue DESC LIMIT 5`
    ),
    db.all(
      `SELECT reference,product_id,size,color,amount,placed_at,paid_at,fulfillment,shipping_address
       FROM checkout_orders ORDER BY placed_at DESC LIMIT 6`
    ),
    db.get(
      `SELECT (SELECT COUNT(*) FROM products) AS products,
              (SELECT COUNT(*) FROM products WHERE active=1) AS activeProducts,
              (SELECT COUNT(*) FROM variants) AS skus,
              (SELECT COUNT(*) FROM variants WHERE active=1) AS activeSkus`
    )
  ]);
  const byDay = new Map(daily.map((d) => [d.day, d]));
  const series = [];
  for (let i = 13; i >= 0; i--) {
    const key = new Date(now - i * day2).toISOString().slice(0, 10);
    series.push({ day: key, orders: byDay.get(key)?.orders ?? 0, revenue: byDay.get(key)?.revenue ?? 0 });
  }
  return {
    currency: "USD",
    allTime: all,
    last30: month,
    toShip: toShip.n,
    awaitingPayment: awaiting.n,
    customers: customers.n,
    lowStock,
    series,
    top,
    recent: recent.map(orderRow),
    catalog
  };
}
__name(summary, "summary");
function orderRow(row) {
  let shipping = {};
  try {
    shipping = JSON.parse(row.shipping_address || "{}");
  } catch {
  }
  const { shipping_address, ...rest } = row;
  void shipping_address;
  return {
    ...rest,
    paid: row.paid_at != null,
    customer: { name: shipping.name ?? "", email: shipping.email ?? "" }
  };
}
__name(orderRow, "orderRow");
async function listProducts(db) {
  const [products, variants, images, colors, sold] = await Promise.all([
    db.all("SELECT * FROM products ORDER BY sort_order,name"),
    db.all("SELECT * FROM variants ORDER BY sort_order,rowid"),
    db.all("SELECT * FROM product_images ORDER BY sort_order,id"),
    db.all("SELECT * FROM colors ORDER BY sort_order,name"),
    db.all(
      `SELECT product_id,size,color,COUNT(*) AS n FROM checkout_orders GROUP BY product_id,size,color`
    )
  ]);
  const unitsFor = /* @__PURE__ */ __name((p, v) => sold.filter((s) => s.product_id === p && (!v || s.size === v.size && s.color === v.color)).reduce((sum, s) => sum + s.n, 0), "unitsFor");
  return {
    colors: colors.map((c) => ({
      ...c,
      skus: variants.filter((v) => v.color === c.name).length
    })),
    products: products.map((p) => ({
      ...p,
      highlights: asJson(p.highlights),
      features: asJson(p.features),
      active: !!p.active,
      orders: unitsFor(p.id),
      images: images.filter((i) => i.product_id === p.id),
      variants: variants.filter((v) => v.product_id === p.id).map((v) => ({ ...v, active: !!v.active, orders: unitsFor(p.id, v) }))
    }))
  };
}
__name(listProducts, "listProducts");
async function saveProduct(db, data) {
  const fields = [
    text(data, "name", 160),
    text(data, "tagline", 160, { optional: true }),
    text(data, "description", 2e3, { optional: true }),
    JSON.stringify(lines(data, "highlights", 8)),
    JSON.stringify(lines(data, "features", 16)),
    flag(data.active),
    integer(data.sort_order ?? 0, 0, 1e5, "Sort order"),
    Date.now()
  ];
  if (data.create) {
    const id2 = text(data, "id", 60);
    if (!/^[a-z0-9][a-z0-9-]{1,59}$/.test(id2))
      reject(400, "The URL slug can use lowercase letters, numbers and hyphens.");
    if (await db.get("SELECT 1 AS n FROM products WHERE id=?", id2)) reject(409, "A product with that URL slug already exists.");
    await db.run(
      `INSERT INTO products(name,tagline,description,highlights,features,active,sort_order,updated_at,id)
       VALUES(?,?,?,?,?,?,?,?,?)`,
      ...fields,
      id2
    );
    return { id: id2 };
  }
  const id = text(data, "id", 60);
  const result = await db.run(
    `UPDATE products SET name=?,tagline=?,description=?,highlights=?,features=?,active=?,sort_order=?,updated_at=? WHERE id=?`,
    ...fields,
    id
  );
  if (!result.changes) reject(404, "Product not found.");
  return { id };
}
__name(saveProduct, "saveProduct");
async function deleteProduct(db, media, data) {
  const id = text(data, "id", 60);
  if (await db.get("SELECT 1 AS n FROM checkout_orders WHERE product_id=? LIMIT 1", id))
    reject(409, "This product has orders. Mark it inactive instead of deleting it.");
  const images = await db.all("SELECT url FROM product_images WHERE product_id=?", id);
  await db.run("DELETE FROM product_images WHERE product_id=?", id);
  await db.run("DELETE FROM variants WHERE product_id=?", id);
  const result = await db.run("DELETE FROM products WHERE id=?", id);
  if (!result.changes) reject(404, "Product not found.");
  for (const { url } of images) await releaseMedia(db, media, url);
  return { ok: true };
}
__name(deleteProduct, "deleteProduct");
async function saveVariant(db, data) {
  const productId = text(data, "product_id", 60);
  if (!await db.get("SELECT 1 AS n FROM products WHERE id=?", productId)) reject(404, "Product not found.");
  const sku = text(data, "sku", 40).toUpperCase();
  if (!/^[A-Z0-9][A-Z0-9._-]{2,39}$/.test(sku))
    reject(400, "SKU can use letters, numbers, dots, hyphens and underscores (3\u201340 characters).");
  const size = text(data, "size", 40);
  const color = text(data, "color", 40);
  if (!await db.get("SELECT 1 AS n FROM colors WHERE name=?", color))
    reject(400, "Choose one of the colours from the Colours page.");
  const details = text(data, "details", 400, { optional: true });
  const price = integer(data.price_cents, 100, 1e7, "Price");
  const stock = stockValue(data.stock);
  const active = flag(data.active);
  const sort = integer(data.sort_order ?? 0, 0, 1e5, "Sort order");
  if (await db.get("SELECT 1 AS n FROM variants WHERE product_id=? AND size=? AND color=? AND sku!=?", productId, size, color, sku))
    reject(409, `${size} / ${color} already exists for this product.`);
  if (data.create) {
    if (await db.get("SELECT 1 AS n FROM variants WHERE sku=?", sku)) reject(409, "That SKU is already in use.");
    await db.run(
      `INSERT INTO variants(sku,product_id,size,color,details,price_cents,stock,active,sort_order) VALUES(?,?,?,?,?,?,?,?,?)`,
      sku,
      productId,
      size,
      color,
      details,
      price,
      stock,
      active,
      sort
    );
  } else {
    const current = await db.get("SELECT size,color FROM variants WHERE sku=? AND product_id=?", sku, productId);
    if (!current) reject(404, "SKU not found.");
    if ((current.size !== size || current.color !== color) && await db.get("SELECT 1 AS n FROM checkout_orders WHERE product_id=? AND size=? AND color=? LIMIT 1", productId, current.size, current.color))
      reject(409, "This SKU has orders, so its size and colour are locked. Create a new SKU instead.");
    await db.run(
      `UPDATE variants SET size=?,color=?,details=?,price_cents=?,stock=?,active=?,sort_order=? WHERE sku=?`,
      size,
      color,
      details,
      price,
      stock,
      active,
      sort,
      sku
    );
  }
  return { sku };
}
__name(saveVariant, "saveVariant");
async function deleteVariant(db, data) {
  const sku = text(data, "sku", 40);
  const variant = await db.get("SELECT product_id,size,color FROM variants WHERE sku=?", sku);
  if (!variant) reject(404, "SKU not found.");
  if (await db.get("SELECT 1 AS n FROM checkout_orders WHERE product_id=? AND size=? AND color=? LIMIT 1", variant.product_id, variant.size, variant.color))
    reject(409, "This SKU has orders. Mark it inactive instead of deleting it.");
  await db.run("DELETE FROM variants WHERE sku=?", sku);
  return { ok: true };
}
__name(deleteVariant, "deleteVariant");
async function addImage(db, data) {
  const productId = text(data, "product_id", 60);
  if (!await db.get("SELECT 1 AS n FROM products WHERE id=?", productId)) reject(404, "Product not found.");
  const url = imageUrl(data.url);
  const color = await imageColor(db, data.color);
  const next = await db.get("SELECT COALESCE(MAX(sort_order),0)+10 AS n FROM product_images WHERE product_id=?", productId);
  await db.run(
    "INSERT INTO product_images(product_id,url,alt,color,sort_order) VALUES(?,?,?,?,?)",
    productId,
    url,
    text(data, "alt", 200, { optional: true }),
    color,
    next.n
  );
  return { ok: true };
}
__name(addImage, "addImage");
async function imageColor(db, value) {
  if (value == null || value === "") return null;
  if (typeof value !== "string" || !await db.get("SELECT 1 AS n FROM colors WHERE name=?", value))
    reject(400, "Choose one of the colours from the Colours page.");
  return value;
}
__name(imageColor, "imageColor");
async function updateImage(db, data) {
  const id = integer(data.id, 1, Number.MAX_SAFE_INTEGER, "Image");
  const image = await db.get("SELECT product_id FROM product_images WHERE id=?", id);
  if (!image) reject(404, "Image not found.");
  await db.run(
    "UPDATE product_images SET alt=?,color=? WHERE id=?",
    text(data, "alt", 200, { optional: true }),
    await imageColor(db, data.color),
    id
  );
  if (data.main) {
    const first = await db.get("SELECT COALESCE(MIN(sort_order),0)-10 AS n FROM product_images WHERE product_id=?", image.product_id);
    await db.run("UPDATE product_images SET sort_order=? WHERE id=?", first.n, id);
  }
  return { ok: true };
}
__name(updateImage, "updateImage");
async function deleteImage(db, media, data) {
  const id = integer(data.id, 1, Number.MAX_SAFE_INTEGER, "Image");
  const image = await db.get("SELECT url FROM product_images WHERE id=?", id);
  if (!image) reject(404, "Image not found.");
  await db.run("DELETE FROM product_images WHERE id=?", id);
  await releaseMedia(db, media, image.url);
  return { ok: true };
}
__name(deleteImage, "deleteImage");
async function saveColor(db, media, data) {
  const name = text(data, "name", 40);
  const hex = text(data, "hex", 7);
  if (!/^#[0-9a-fA-F]{6}$/.test(hex)) reject(400, "Use a hex colour such as #A1AA94.");
  const description = text(data, "description", 300, { optional: true });
  const preview = imageUrl(data.preview, { optional: true });
  const sort = integer(data.sort_order ?? 0, 0, 1e5, "Sort order");
  if (data.create) {
    if (await db.get("SELECT 1 AS n FROM colors WHERE name=?", name)) reject(409, "That colour already exists.");
    await db.run(
      "INSERT INTO colors(name,hex,description,preview,sort_order) VALUES(?,?,?,?,?)",
      name,
      hex.toUpperCase(),
      description,
      preview,
      sort
    );
  } else {
    const before = await db.get("SELECT preview FROM colors WHERE name=?", name);
    if (!before) reject(404, "Colour not found.");
    await db.run(
      "UPDATE colors SET hex=?,description=?,preview=?,sort_order=? WHERE name=?",
      hex.toUpperCase(),
      description,
      preview,
      sort,
      name
    );
    if (before.preview !== preview) await releaseMedia(db, media, before.preview);
  }
  return { name };
}
__name(saveColor, "saveColor");
async function deleteColor(db, media, data) {
  const name = text(data, "name", 40);
  const color = await db.get("SELECT preview FROM colors WHERE name=?", name);
  if (!color) reject(404, "Colour not found.");
  if (await db.get("SELECT 1 AS n FROM variants WHERE color=? LIMIT 1", name))
    reject(409, "SKUs still use this colour. Change or remove them first.");
  await db.run("UPDATE product_images SET color=NULL WHERE color=?", name);
  await db.run("DELETE FROM colors WHERE name=?", name);
  await releaseMedia(db, media, color.preview);
  return { ok: true };
}
__name(deleteColor, "deleteColor");
async function listOrders(db, params) {
  const filter = params.get("filter") || "all";
  const query = (params.get("q") || "").trim().toLowerCase().slice(0, 100);
  const where = [];
  const args = [];
  if (filter === "unpaid") where.push("o.paid_at IS NULL");
  else if (fulfillmentStates.includes(filter)) {
    where.push("o.paid_at IS NOT NULL AND o.fulfillment=?");
    args.push(filter);
  } else if (filter !== "all") reject(400, "Unknown filter.");
  if (query) {
    where.push("instr(lower(o.reference || ' ' || o.shipping_address || ' ' || o.tracking), ?) > 0");
    args.push(query);
  }
  const rows = await db.all(
    `SELECT o.reference,o.razorpay_order_id,o.razorpay_payment_id,o.product_id,o.size,o.color,o.amount,o.currency,
            o.placed_at,o.paid_at,o.shipping_address,o.fulfillment,o.tracking,o.admin_note,o.user_id,o.coupon_code,o.discount_cents,
            COALESCE(o.sku,(SELECT sku FROM variants v WHERE v.product_id=o.product_id AND v.size=o.size AND v.color=o.color)) AS sku,
            (SELECT name FROM products p WHERE p.id=o.product_id) AS product_name,
            (SELECT email FROM users u WHERE u.id=o.user_id) AS account_email
     FROM checkout_orders o ${where.length ? "WHERE " + where.join(" AND ") : ""}
     ORDER BY o.placed_at DESC LIMIT 200`,
    ...args
  );
  const counts = await db.all(
    "SELECT paid_at IS NOT NULL AS paid, fulfillment, COUNT(*) AS n FROM checkout_orders GROUP BY paid, fulfillment"
  );
  const tally = { all: 0, unpaid: 0 };
  for (const state of fulfillmentStates) tally[state] = 0;
  for (const c of counts) {
    tally.all += c.n;
    if (c.paid) tally[c.fulfillment] = (tally[c.fulfillment] ?? 0) + c.n;
    else tally.unpaid += c.n;
  }
  const staleBefore = Date.now() - 7 * day2;
  return {
    counts: tally,
    orders: rows.map((row) => {
      let shipping = {};
      try {
        shipping = JSON.parse(row.shipping_address);
      } catch {
      }
      const { shipping_address, ...rest } = row;
      void shipping_address;
      return {
        ...rest,
        paid: row.paid_at != null,
        paymentState: row.paid_at != null ? "Paid" : row.placed_at <= staleBefore ? "Payment unconfirmed" : "Awaiting payment",
        shipping
      };
    })
  };
}
__name(listOrders, "listOrders");
async function updateOrder(db, data) {
  const reference = text(data, "reference", 40);
  const fulfillment = typeof data.fulfillment === "string" ? data.fulfillment : "";
  if (!fulfillmentStates.includes(fulfillment)) reject(400, "Unknown order status.");
  const order = await db.get("SELECT paid_at FROM checkout_orders WHERE reference=?", reference);
  if (!order) reject(404, "Order not found.");
  if (order.paid_at == null && fulfillment !== "new" && fulfillment !== "cancelled")
    reject(409, "Only paid orders can be fulfilled. Wait for payment confirmation.");
  await db.run(
    "UPDATE checkout_orders SET fulfillment=?,tracking=?,admin_note=? WHERE reference=?",
    fulfillment,
    text(data, "tracking", 120, { optional: true }),
    text(data, "admin_note", 1e3, { optional: true }),
    reference
  );
  return { ok: true };
}
__name(updateOrder, "updateOrder");
async function listCustomers(db) {
  const rows = await db.all(
    `SELECT u.id,u.name,u.email,
       (SELECT COUNT(*) FROM checkout_orders o WHERE o.user_id=u.id AND o.paid_at IS NOT NULL) AS orders,
       (SELECT COALESCE(SUM(amount),0) FROM checkout_orders o WHERE o.user_id=u.id AND o.paid_at IS NOT NULL
          AND o.fulfillment NOT IN ('cancelled','refunded')) AS spent,
       (SELECT MAX(placed_at) FROM checkout_orders o WHERE o.user_id=u.id) AS last_order,
       (SELECT COUNT(*) FROM addresses a WHERE a.user_id=u.id) AS addresses
     FROM users u WHERE u.is_admin=0 ORDER BY u.id DESC LIMIT 500`
  );
  const guests = await db.get(
    "SELECT COUNT(DISTINCT lower(json_extract(shipping_address,'$.email'))) AS n FROM checkout_orders WHERE user_id IS NULL AND paid_at IS NOT NULL"
  );
  return { customers: rows, guestBuyers: guests?.n ?? 0 };
}
__name(listCustomers, "listCustomers");
var liveCoupon = "o.paid_at IS NOT NULL AND o.fulfillment NOT IN ('cancelled','refunded')";
async function listCoupons(db) {
  const rows = await db.all(
    `SELECT c.*,
       (SELECT COUNT(*) FROM checkout_orders o WHERE o.coupon_code=c.code AND ${liveCoupon}) AS uses,
       (SELECT COALESCE(SUM(o.discount_cents),0) FROM checkout_orders o WHERE o.coupon_code=c.code AND ${liveCoupon}) AS discounted,
       (SELECT COUNT(*) FROM checkout_orders o WHERE o.coupon_code=c.code) AS orders
     FROM coupons c ORDER BY c.active DESC, c.created_at DESC, c.code`
  );
  return { coupons: rows.map((c) => ({ ...c, active: !!c.active, public: !!c.public, one_per_customer: !!c.one_per_customer })) };
}
__name(listCoupons, "listCoupons");
function optionalTime(value, label) {
  if (value === null || value === void 0 || value === "") return null;
  return integer(value, 0, 41024448e5, label);
}
__name(optionalTime, "optionalTime");
async function saveCoupon(db, data) {
  const code = normalizeCode(data.code);
  if (!codePattern.test(code))
    reject(400, "Codes use letters, numbers, hyphens and underscores (3\u201332 characters).");
  const kind = data.kind === "percent" || data.kind === "fixed" ? data.kind : reject(400, "Choose percent or fixed amount.");
  const value = kind === "percent" ? integer(data.value, 1, 100, "Percent off") : integer(data.value, 100, 1e7, "Amount off");
  const startsAt = optionalTime(data.starts_at, "Start date");
  const expiresAt = optionalTime(data.expires_at, "Expiry date");
  if (startsAt && expiresAt && expiresAt <= startsAt) reject(400, "The expiry must be after the start.");
  const maxUses = data.max_uses === null || data.max_uses === void 0 || data.max_uses === "" ? null : integer(data.max_uses, 1, 1e6, "Maximum uses");
  const fields = [
    text(data, "description", 200, { optional: true }),
    kind,
    value,
    integer(data.min_subtotal_cents ?? 0, 0, 1e7, "Minimum order"),
    maxUses,
    data.one_per_customer ? 1 : 0,
    startsAt,
    expiresAt,
    flag(data.active),
    data.public ? 1 : 0
  ];
  if (data.create) {
    if (await db.get("SELECT 1 AS n FROM coupons WHERE code=?", code)) reject(409, "That code already exists.");
    await db.run(
      `INSERT INTO coupons(description,kind,value,min_subtotal_cents,max_uses,one_per_customer,starts_at,expires_at,active,public,code,created_at)
       VALUES(?,?,?,?,?,?,?,?,?,?,?,?)`,
      ...fields,
      code,
      Date.now()
    );
  } else {
    const result = await db.run(
      `UPDATE coupons SET description=?,kind=?,value=?,min_subtotal_cents=?,max_uses=?,one_per_customer=?,starts_at=?,expires_at=?,active=?,public=?
       WHERE code=?`,
      ...fields,
      code
    );
    if (!result.changes) reject(404, "Coupon not found.");
  }
  return { code };
}
__name(saveCoupon, "saveCoupon");
async function deleteCoupon(db, data) {
  const code = normalizeCode(data.code);
  if (await db.get("SELECT 1 AS n FROM checkout_orders WHERE coupon_code=? LIMIT 1", code))
    reject(409, "This code has been used on orders. Switch it off instead of deleting it.");
  const result = await db.run("DELETE FROM coupons WHERE code=?", code);
  if (!result.changes) reject(404, "Coupon not found.");
  return { ok: true };
}
__name(deleteCoupon, "deleteCoupon");

// server/postal.mjs
init_modules_watch_stub();
var cache = /* @__PURE__ */ new Map();
var maxCache = 2e3;
async function fetchPlace(path) {
  try {
    const response = await fetch(`https://api.zippopotam.us/${path}`, { signal: AbortSignal.timeout(4e3) });
    if (!response.ok) return null;
    return (await response.json())?.places?.[0] ?? null;
  } catch {
    return null;
  }
}
__name(fetchPlace, "fetchPlace");
async function lookup(country, code) {
  if (country === "US") {
    const place = await fetchPlace(`us/${code.slice(0, 5)}`);
    return place && { city: place["place name"], region: place["state abbreviation"] };
  }
  if (country === "CA") {
    const place = await fetchPlace(`ca/${code.replace(/\s/g, "").slice(0, 3)}`);
    return place && { city: null, region: place["state abbreviation"] };
  }
  return null;
}
__name(lookup, "lookup");
async function postalLookup(countryInput, codeInput) {
  const country = typeof countryInput === "string" ? countryInput.toUpperCase() : "";
  const code = typeof codeInput === "string" ? codeInput.trim().toUpperCase() : "";
  if (!shippingCountries.some((c) => c.code === country) || !postcodes[country].test(code))
    reject(400, "Check the country and postal code.");
  const key = `${country}:${country === "US" ? code.slice(0, 5) : code.replace(/\s/g, "").slice(0, 3)}`;
  if (!cache.has(key)) {
    const found = await lookup(country, code);
    if (!found) reject(404, "No match for that postal code.");
    if (cache.size >= maxCache) cache.delete(cache.keys().next().value);
    cache.set(key, found);
  }
  return cache.get(key);
}
__name(postalLookup, "postalLookup");

// server/account-api.mjs
var derive = promisify(scrypt);
var digest2 = /* @__PURE__ */ __name((token) => createHash("sha256").update(token).digest("hex"), "digest");
var week = 604800;
var sha = /* @__PURE__ */ __name((value) => createHash("sha256").update(value).digest(), "sha");
function adminLogin(env) {
  const email = typeof env?.ADMIN_EMAIL === "string" ? env.ADMIN_EMAIL.trim().toLowerCase() : "";
  const password = typeof env?.ADMIN_PASSWORD === "string" ? env.ADMIN_PASSWORD : "";
  return email && password.length >= 10 ? { email, password } : null;
}
__name(adminLogin, "adminLogin");
async function handleAccount(req, db, { secure, throttle, payment, media }) {
  const url = new URL(req.url);
  const route = url.pathname;
  const headers = new Headers({ "Cache-Control": "no-store" });
  const json = /* @__PURE__ */ __name((data, status = 200) => Response.json(data, { status, headers }), "json");
  try {
    const write = req.method === "POST";
    const origin = req.headers.get("origin");
    const token = (req.headers.get("cookie") || "").match(
      /(?:^|;\s*)econest_session=([a-f0-9]{64})(?:;|$)/
    )?.[1];
    const tokenHash = token ? digest2(token) : "";
    const sessionUser = /* @__PURE__ */ __name(() => token ? db.get(
      "SELECT u.id,u.name,u.email,u.phone,u.is_admin FROM users u JOIN sessions s ON s.user_id=u.id WHERE s.token=? AND s.expires>?",
      tokenHash,
      Date.now()
    ) : null, "sessionUser");
    if (route === "/api/checkout-options" && req.method === "GET")
      return json(liveOptions(payment));
    if (route === "/api/postal-lookup" && req.method === "GET") {
      if (!await throttle("postal")) reject(429, "Too many lookups. Please try again shortly.");
      headers.set("Cache-Control", "public, max-age=604800");
      return json(await postalLookup(url.searchParams.get("country"), url.searchParams.get("code")));
    }
    if (route === "/api/catalog" && req.method === "GET")
      return json(await handleCatalog(db));
    if (route.startsWith("/api/media/") && req.method === "GET")
      return serveMedia(route.slice("/api/media/".length), media);
    if (route.startsWith("/api/admin/")) {
      const admin = await sessionUser();
      if (!admin) reject(401, "Please sign in to continue.");
      if (!admin.is_admin) reject(403, "This account does not have admin access.");
      if (write) {
        const type = req.headers.get("content-type")?.split(";")[0];
        if (route !== "/api/admin/upload" && type !== "application/json" || origin && new URL(origin).origin !== url.origin)
          reject(403, "Request could not be accepted.");
      }
      return await handleAdmin(route, req, { db, media, json });
    }
    if (isPaymentRoute(route)) {
      if (!write) {
        headers.set("Allow", "POST");
        return json({ error: "Use POST for this endpoint." }, 405);
      }
      if (req.headers.get("content-type")?.split(";")[0] !== "application/json" || origin && new URL(origin).host !== url.host)
        reject(403, "Request could not be accepted.");
      const data = await readJson(req);
      if (payment?.RAZORPAY_KEY_ID?.startsWith("rzp_live_")) {
        return await handleLiveCheckout(route, data, req.headers, headers, {
          db,
          env: payment,
          throttle,
          user: route === "/api/create-order" ? await sessionUser() : null
        });
      }
      return await handlePayment(route, data, req.headers, headers, {
        env: payment,
        throttle
      });
    }
    if (write && (req.headers.get("content-type")?.split(";")[0] !== "application/json" || origin && new URL(origin).origin !== url.origin))
      reject(403, "Request could not be accepted.");
    let user = await sessionUser();
    const cookie = /* @__PURE__ */ __name((value, age) => headers.set(
      "Set-Cookie",
      "econest_session=" + value + "; Path=/; HttpOnly; SameSite=Lax; Max-Age=" + age + (secure ? "; Secure" : "")
    ), "cookie");
    if (write) {
      const data = await readJson(req);
      if (route === "/api/register" || route === "/api/login") {
        if (!await throttle())
          reject(429, "Too many attempts. Please try again later.");
        const email = field(data, "email", 254).toLowerCase();
        if (!/^\S+@\S+\.\S+$/.test(email))
          reject(400, "Enter a valid email address.");
        const password = data.password;
        if (typeof password !== "string" || password.length > 256 || !password)
          reject(400, "Enter a valid password.");
        const admin = adminLogin(payment);
        if (route === "/api/register") {
          const name = field(data, "name", 100);
          const phone = optionalPhone(data.phone);
          if (admin && email === admin.email)
            reject(409, "An account already uses that email. Please sign in.");
          if (password.length < 10)
            reject(400, "Use at least 10 characters for your password.");
          const salt = randomBytes3(16).toString("hex");
          const hash = (await derive(password, salt, 64)).toString("hex");
          const result = await db.run(
            "INSERT INTO users(name,email,salt,hash,phone) VALUES(?,?,?,?,?) ON CONFLICT(email) DO NOTHING",
            name,
            email,
            salt,
            hash,
            phone
          );
          if (!result.changes)
            reject(409, "An account already uses that email. Please sign in.");
        } else if (admin && email === admin.email) {
          if (!timingSafeEqual2(sha(password), sha(admin.password)))
            reject(401, "Check your email and password.");
          const salt = randomBytes3(16).toString("hex");
          const hash = (await derive(admin.password, salt, 64)).toString("hex");
          await db.run(
            `INSERT INTO users(name,email,salt,hash,is_admin) VALUES('Admin',?,?,?,1)
             ON CONFLICT(email) DO UPDATE SET salt=excluded.salt,hash=excluded.hash,is_admin=1`,
            email,
            salt,
            hash
          );
        } else {
          const record = await db.get(
            "SELECT salt,hash FROM users WHERE email=?",
            email
          );
          const hash = await derive(
            password,
            record?.salt || "econest-missing-account",
            64
          );
          if (!record || !timingSafeEqual2(hash, Buffer.from(record.hash, "hex")))
            reject(401, "Check your email and password.");
        }
        user = await db.get(
          "SELECT id,name,email,phone,is_admin FROM users WHERE email=?",
          email
        );
        const fresh = randomBytes3(32).toString("hex");
        await db.run(
          "DELETE FROM sessions WHERE expires<=? OR token=?",
          Date.now(),
          tokenHash
        );
        await db.run(
          "INSERT INTO sessions VALUES(?,?,?)",
          digest2(fresh),
          user.id,
          Date.now() + week * 1e3
        );
        cookie(fresh, week);
      } else if (route === "/api/logout") {
        await db.run("DELETE FROM sessions WHERE token=?", tokenHash);
        cookie("", 0);
        user = void 0;
      } else if (route === "/api/coupon-check") {
        if (!await throttle("coupon")) reject(429, "Too many attempts. Please try again shortly.");
        const priced = await quote(db, {
          productId: data.productId,
          size: data.size,
          color: data.color,
          code: data.code,
          email: typeof data.email === "string" ? data.email.trim() : "",
          userId: user?.id
        });
        if (!priced) reject(400, "This product option is unavailable for purchase.");
        return json({
          code: priced.coupon?.code ?? null,
          subtotal: priced.subtotal,
          discount: priced.discount,
          total: priced.total
        });
      } else {
        if (!user) reject(401, "Please sign in to continue.");
        if (route === "/api/profile") {
          await db.run(
            "UPDATE users SET name=?,phone=? WHERE id=?",
            field(data, "name", 100),
            optionalPhone(data.phone),
            user.id
          );
          user = await db.get("SELECT id,name,email,phone,is_admin FROM users WHERE id=?", user.id);
        } else if (route === "/api/address") {
          const label = field(data, "label", 80);
          const country = field(data, "country", 2).toUpperCase();
          const postal = field(data, "postal_code", 16).toUpperCase();
          if (!shippingCountries.some(({ code }) => code === country) || !postcodes[country].test(postal))
            reject(400, "Check the postal code for the selected country.");
          const parts = {
            recipient: field(data, "recipient", 100),
            phone: optionalPhone(data.phone),
            line1: field(data, "line1", 200),
            city: field(data, "city", 100),
            region: field(data, "region", 100)
          };
          const address = [
            parts.recipient,
            parts.line1,
            `${parts.city}, ${parts.region} ${postal}`,
            shippingCountries.find(({ code }) => code === country).name
          ].join("\n");
          const makeDefault = data.is_default ? 1 : 0;
          const values = [
            label,
            address,
            parts.recipient,
            parts.phone,
            parts.line1,
            parts.city,
            parts.region,
            postal,
            country
          ];
          let id = data.id;
          if (id != null) {
            if (!(await db.run(
              `UPDATE addresses SET label=?,address=?,recipient=?,phone=?,line1=?,city=?,region=?,postal_code=?,country=?
                   WHERE id=? AND user_id=?`,
              ...values,
              id,
              user.id
            )).changes)
              reject(404, "Address unavailable.");
          } else {
            const first = !await db.get("SELECT 1 AS n FROM addresses WHERE user_id=? LIMIT 1", user.id);
            const made = await db.run(
              `INSERT INTO addresses(label,address,recipient,phone,line1,city,region,postal_code,country,user_id,is_default)
               VALUES(?,?,?,?,?,?,?,?,?,?,?)`,
              ...values,
              user.id,
              first ? 1 : makeDefault
            );
            id = made.lastInsertRowid ?? made.last_row_id;
          }
          if (makeDefault && id != null) {
            await db.run("UPDATE addresses SET is_default=CASE WHEN id=? THEN 1 ELSE 0 END WHERE user_id=?", id, user.id);
          }
        } else if (route === "/api/remove-address") {
          await db.run(
            "DELETE FROM addresses WHERE id=? AND user_id=?",
            data.id,
            user.id
          );
        } else reject(404, "Page unavailable.");
      }
    } else if (req.method !== "GET" || route !== "/api/account")
      reject(404, "Page unavailable.");
    return json({
      user: user ? { name: user.name, email: user.email, phone: user.phone ?? "", admin: !!user.is_admin } : null,
      addresses: user ? await db.all(
        "SELECT id,label,address,recipient,phone,line1,city,region,postal_code,country,is_default FROM addresses WHERE user_id=? ORDER BY is_default DESC,id",
        user.id
      ) : [],
      coupons: user ? await publicCoupons(db) : [],
      orders: user ? await db.all(
        `SELECT reference,status,placed_at,NULL AS product,NULL AS size,NULL AS color,NULL AS amount,
               0 AS discount,NULL AS coupon,NULL AS tracking FROM orders WHERE user_id=?
             UNION ALL
             SELECT o.reference,
               CASE WHEN o.paid_at IS NOT NULL THEN
                   CASE o.fulfillment WHEN 'new' THEN 'Paid' WHEN 'processing' THEN 'Processing'
                     WHEN 'shipped' THEN 'Shipped' WHEN 'delivered' THEN 'Delivered'
                     WHEN 'cancelled' THEN 'Cancelled' ELSE 'Refunded' END
                 WHEN o.placed_at <= ? THEN 'Payment unconfirmed'
                 ELSE 'Awaiting payment' END,
               strftime('%Y-%m-%dT%H:%M:%fZ', o.placed_at / 1000.0, 'unixepoch'),
               (SELECT name FROM products p WHERE p.id=o.product_id), o.size, o.color, o.amount,
               o.discount_cents, o.coupon_code, o.tracking
             FROM checkout_orders o WHERE o.user_id=? ORDER BY placed_at DESC`,
        user.id,
        Date.now() - 7 * 864e5,
        user.id
      ) : []
    });
  } catch (error) {
    if (!error.status) console.error("Account API failure", error.name);
    return json(
      {
        error: error.status ? error.message : "Your account is temporarily unavailable. Please try again."
      },
      error.status || 500
    );
  }
}
__name(handleAccount, "handleAccount");

// server/worker.mjs
function database(binding) {
  const statement = /* @__PURE__ */ __name((sql, args) => binding.prepare(sql).bind(...args), "statement");
  return {
    get: /* @__PURE__ */ __name((sql, ...args) => statement(sql, args).first(), "get"),
    all: /* @__PURE__ */ __name(async (sql, ...args) => (await statement(sql, args).all()).results, "all"),
    run: /* @__PURE__ */ __name(async (sql, ...args) => (await statement(sql, args).run()).meta, "run")
  };
}
__name(database, "database");
function mediaStore(bucket) {
  if (!bucket) return void 0;
  return {
    put: /* @__PURE__ */ __name((key, bytes, type) => bucket.put(key, bytes, { httpMetadata: { contentType: type } }), "put"),
    get: /* @__PURE__ */ __name(async (key) => {
      const object = await bucket.get(key);
      return object && { body: object.body, type: object.httpMetadata?.contentType || "application/octet-stream" };
    }, "get"),
    delete: /* @__PURE__ */ __name((key) => bucket.delete(key), "delete")
  };
}
__name(mediaStore, "mediaStore");
var worker_default = {
  async scheduled(_event, env) {
    await reconcileLiveCheckout(database(env.ACCOUNTS), env);
  },
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    return handleAccount(
      request,
      database(env.ACCOUNTS),
      {
        secure: url.protocol === "https:",
        payment: env,
        media: mediaStore(env.MEDIA),
        throttle: /* @__PURE__ */ __name(async (scope = "account") => (await env.AUTH_RATE.limit({
          key: `${scope}:${request.headers.get("CF-Connecting-IP") || "local"}`
        })).success, "throttle")
      }
    );
  }
};

// ../.npm/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
init_modules_watch_stub();
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// ../.npm/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
init_modules_watch_stub();
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    const body = JSON.stringify(error);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-4ZyTHw/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = worker_default;

// ../.npm/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/common.ts
init_modules_watch_stub();
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-4ZyTHw/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
/*! Bundled license information:

axios/dist/browser/axios.cjs:
  (*! Axios v1.22.0 Copyright (c) 2026 Matt Zabriskie and contributors *)
*/
//# sourceMappingURL=worker.js.map
