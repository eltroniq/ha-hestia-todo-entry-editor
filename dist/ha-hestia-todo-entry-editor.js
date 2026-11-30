/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const N = globalThis, q = N.ShadowRoot && (N.ShadyCSS === void 0 || N.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, B = Symbol(), J = /* @__PURE__ */ new WeakMap();
let ct = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== B) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (q && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = J.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && J.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const gt = (s) => new ct(typeof s == "string" ? s : s + "", void 0, B), ht = (s, ...t) => {
  const e = s.length === 1 ? s[0] : t.reduce((i, o, r) => i + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(o) + s[r + 1], s[0]);
  return new ct(e, s, B);
}, mt = (s, t) => {
  if (q) s.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), o = N.litNonce;
    o !== void 0 && i.setAttribute("nonce", o), i.textContent = e.cssText, s.appendChild(i);
  }
}, Q = q ? (s) => s : (s) => s instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return gt(e);
})(s) : s;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: $t, defineProperty: bt, getOwnPropertyDescriptor: yt, getOwnPropertyNames: vt, getOwnPropertySymbols: wt, getPrototypeOf: xt } = Object, D = globalThis, X = D.trustedTypes, At = X ? X.emptyScript : "", Et = D.reactiveElementPolyfillSupport, P = (s, t) => s, z = { toAttribute(s, t) {
  switch (t) {
    case Boolean:
      s = s ? At : null;
      break;
    case Object:
    case Array:
      s = s == null ? s : JSON.stringify(s);
  }
  return s;
}, fromAttribute(s, t) {
  let e = s;
  switch (t) {
    case Boolean:
      e = s !== null;
      break;
    case Number:
      e = s === null ? null : Number(s);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(s);
      } catch {
        e = null;
      }
  }
  return e;
} }, F = (s, t) => !$t(s, t), Y = { attribute: !0, type: String, converter: z, reflect: !1, useDefault: !1, hasChanged: F };
Symbol.metadata ??= Symbol("metadata"), D.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let A = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = Y) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = Symbol(), o = this.getPropertyDescriptor(t, i, e);
      o !== void 0 && bt(this.prototype, t, o);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: o, set: r } = yt(this.prototype, t) ?? { get() {
      return this[e];
    }, set(n) {
      this[e] = n;
    } };
    return { get: o, set(n) {
      const c = o?.call(this);
      r?.call(this, n), this.requestUpdate(t, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Y;
  }
  static _$Ei() {
    if (this.hasOwnProperty(P("elementProperties"))) return;
    const t = xt(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(P("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(P("properties"))) {
      const e = this.properties, i = [...vt(e), ...wt(e)];
      for (const o of i) this.createProperty(o, e[o]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [i, o] of e) this.elementProperties.set(i, o);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, i] of this.elementProperties) {
      const o = this._$Eu(e, i);
      o !== void 0 && this._$Eh.set(o, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const i = new Set(t.flat(1 / 0).reverse());
      for (const o of i) e.unshift(Q(o));
    } else t !== void 0 && e.push(Q(t));
    return e;
  }
  static _$Eu(t, e) {
    const i = e.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const i of e.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return mt(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, e, i) {
    this._$AK(t, i);
  }
  _$ET(t, e) {
    const i = this.constructor.elementProperties.get(t), o = this.constructor._$Eu(t, i);
    if (o !== void 0 && i.reflect === !0) {
      const r = (i.converter?.toAttribute !== void 0 ? i.converter : z).toAttribute(e, i.type);
      this._$Em = t, r == null ? this.removeAttribute(o) : this.setAttribute(o, r), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const i = this.constructor, o = i._$Eh.get(t);
    if (o !== void 0 && this._$Em !== o) {
      const r = i.getPropertyOptions(o), n = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : z;
      this._$Em = o;
      const c = n.fromAttribute(e, r.type);
      this[o] = c ?? this._$Ej?.get(o) ?? c, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, o = !1, r) {
    if (t !== void 0) {
      const n = this.constructor;
      if (o === !1 && (r = this[t]), i ??= n.getPropertyOptions(t), !((i.hasChanged ?? F)(r, e) || i.useDefault && i.reflect && r === this._$Ej?.get(t) && !this.hasAttribute(n._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: o, wrapped: r }, n) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, n ?? e ?? this[t]), r !== !0 || n !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), o === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [o, r] of this._$Ep) this[o] = r;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [o, r] of i) {
        const { wrapped: n } = r, c = this[o];
        n !== !0 || this._$AL.has(o) || c === void 0 || this.C(o, void 0, r, c);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach((i) => i.hostUpdate?.()), this.update(e)) : this._$EM();
    } catch (i) {
      throw t = !1, this._$EM(), i;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
A.elementStyles = [], A.shadowRootOptions = { mode: "open" }, A[P("elementProperties")] = /* @__PURE__ */ new Map(), A[P("finalized")] = /* @__PURE__ */ new Map(), Et?.({ ReactiveElement: A }), (D.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const V = globalThis, G = (s) => s, L = V.trustedTypes, tt = L ? L.createPolicy("lit-html", { createHTML: (s) => s }) : void 0, lt = "$lit$", b = `lit$${Math.random().toFixed(9).slice(2)}$`, dt = "?" + b, kt = `<${dt}>`, x = document, O = () => x.createComment(""), U = (s) => s === null || typeof s != "object" && typeof s != "function", W = Array.isArray, St = (s) => W(s) || typeof s?.[Symbol.iterator] == "function", j = `[ 	
\f\r]`, C = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, et = /-->/g, it = />/g, v = RegExp(`>|${j}(?:([^\\s"'>=/]+)(${j}*=${j}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), st = /'/g, ot = /"/g, ut = /^(?:script|style|textarea|title)$/i, Ct = (s) => (t, ...e) => ({ _$litType$: s, strings: t, values: e }), $ = Ct(1), k = Symbol.for("lit-noChange"), l = Symbol.for("lit-nothing"), rt = /* @__PURE__ */ new WeakMap(), w = x.createTreeWalker(x, 129);
function pt(s, t) {
  if (!W(s) || !s.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return tt !== void 0 ? tt.createHTML(t) : t;
}
const Pt = (s, t) => {
  const e = s.length - 1, i = [];
  let o, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", n = C;
  for (let c = 0; c < e; c++) {
    const a = s[c];
    let d, u, h = -1, g = 0;
    for (; g < a.length && (n.lastIndex = g, u = n.exec(a), u !== null); ) g = n.lastIndex, n === C ? u[1] === "!--" ? n = et : u[1] !== void 0 ? n = it : u[2] !== void 0 ? (ut.test(u[2]) && (o = RegExp("</" + u[2], "g")), n = v) : u[3] !== void 0 && (n = v) : n === v ? u[0] === ">" ? (n = o ?? C, h = -1) : u[1] === void 0 ? h = -2 : (h = n.lastIndex - u[2].length, d = u[1], n = u[3] === void 0 ? v : u[3] === '"' ? ot : st) : n === ot || n === st ? n = v : n === et || n === it ? n = C : (n = v, o = void 0);
    const m = n === v && s[c + 1].startsWith("/>") ? " " : "";
    r += n === C ? a + kt : h >= 0 ? (i.push(d), a.slice(0, h) + lt + a.slice(h) + b + m) : a + b + (h === -2 ? c : m);
  }
  return [pt(s, r + (s[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class M {
  constructor({ strings: t, _$litType$: e }, i) {
    let o;
    this.parts = [];
    let r = 0, n = 0;
    const c = t.length - 1, a = this.parts, [d, u] = Pt(t, e);
    if (this.el = M.createElement(d, i), w.currentNode = this.el.content, e === 2 || e === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (o = w.nextNode()) !== null && a.length < c; ) {
      if (o.nodeType === 1) {
        if (o.hasAttributes()) for (const h of o.getAttributeNames()) if (h.endsWith(lt)) {
          const g = u[n++], m = o.getAttribute(h).split(b), y = /([.?@])?(.*)/.exec(g);
          a.push({ type: 1, index: r, name: y[2], strings: m, ctor: y[1] === "." ? Ut : y[1] === "?" ? Mt : y[1] === "@" ? Tt : I }), o.removeAttribute(h);
        } else h.startsWith(b) && (a.push({ type: 6, index: r }), o.removeAttribute(h));
        if (ut.test(o.tagName)) {
          const h = o.textContent.split(b), g = h.length - 1;
          if (g > 0) {
            o.textContent = L ? L.emptyScript : "";
            for (let m = 0; m < g; m++) o.append(h[m], O()), w.nextNode(), a.push({ type: 2, index: ++r });
            o.append(h[g], O());
          }
        }
      } else if (o.nodeType === 8) if (o.data === dt) a.push({ type: 2, index: r });
      else {
        let h = -1;
        for (; (h = o.data.indexOf(b, h + 1)) !== -1; ) a.push({ type: 7, index: r }), h += b.length - 1;
      }
      r++;
    }
  }
  static createElement(t, e) {
    const i = x.createElement("template");
    return i.innerHTML = t, i;
  }
}
function S(s, t, e = s, i) {
  if (t === k) return t;
  let o = i !== void 0 ? e._$Co?.[i] : e._$Cl;
  const r = U(t) ? void 0 : t._$litDirective$;
  return o?.constructor !== r && (o?._$AO?.(!1), r === void 0 ? o = void 0 : (o = new r(s), o._$AT(s, e, i)), i !== void 0 ? (e._$Co ??= [])[i] = o : e._$Cl = o), o !== void 0 && (t = S(s, o._$AS(s, t.values), o, i)), t;
}
class Ot {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: i } = this._$AD, o = (t?.creationScope ?? x).importNode(e, !0);
    w.currentNode = o;
    let r = w.nextNode(), n = 0, c = 0, a = i[0];
    for (; a !== void 0; ) {
      if (n === a.index) {
        let d;
        a.type === 2 ? d = new H(r, r.nextSibling, this, t) : a.type === 1 ? d = new a.ctor(r, a.name, a.strings, this, t) : a.type === 6 && (d = new Ht(r, this, t)), this._$AV.push(d), a = i[++c];
      }
      n !== a?.index && (r = w.nextNode(), n++);
    }
    return w.currentNode = x, o;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class H {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, e, i, o) {
    this.type = 2, this._$AH = l, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = o, this._$Cv = o?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && t?.nodeType === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = S(this, t, e), U(t) ? t === l || t == null || t === "" ? (this._$AH !== l && this._$AR(), this._$AH = l) : t !== this._$AH && t !== k && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : St(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== l && U(this._$AH) ? this._$AA.nextSibling.data = t : this.T(x.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: e, _$litType$: i } = t, o = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = M.createElement(pt(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === o) this._$AH.p(e);
    else {
      const r = new Ot(o, this), n = r.u(this.options);
      r.p(e), this.T(n), this._$AH = r;
    }
  }
  _$AC(t) {
    let e = rt.get(t.strings);
    return e === void 0 && rt.set(t.strings, e = new M(t)), e;
  }
  k(t) {
    W(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, o = 0;
    for (const r of t) o === e.length ? e.push(i = new H(this.O(O()), this.O(O()), this, this.options)) : i = e[o], i._$AI(r), o++;
    o < e.length && (this._$AR(i && i._$AB.nextSibling, o), e.length = o);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const i = G(t).nextSibling;
      G(t).remove(), t = i;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class I {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, o, r) {
    this.type = 1, this._$AH = l, this._$AN = void 0, this.element = t, this.name = e, this._$AM = o, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = l;
  }
  _$AI(t, e = this, i, o) {
    const r = this.strings;
    let n = !1;
    if (r === void 0) t = S(this, t, e, 0), n = !U(t) || t !== this._$AH && t !== k, n && (this._$AH = t);
    else {
      const c = t;
      let a, d;
      for (t = r[0], a = 0; a < r.length - 1; a++) d = S(this, c[i + a], e, a), d === k && (d = this._$AH[a]), n ||= !U(d) || d !== this._$AH[a], d === l ? t = l : t !== l && (t += (d ?? "") + r[a + 1]), this._$AH[a] = d;
    }
    n && !o && this.j(t);
  }
  j(t) {
    t === l ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Ut extends I {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === l ? void 0 : t;
  }
}
class Mt extends I {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== l);
  }
}
class Tt extends I {
  constructor(t, e, i, o, r) {
    super(t, e, i, o, r), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = S(this, t, e, 0) ?? l) === k) return;
    const i = this._$AH, o = t === l && i !== l || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, r = t !== l && (i === l || o);
    o && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Ht {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    S(this, t);
  }
}
const Nt = V.litHtmlPolyfillSupport;
Nt?.(M, H), (V.litHtmlVersions ??= []).push("3.3.3");
const Rt = (s, t, e) => {
  const i = e?.renderBefore ?? t;
  let o = i._$litPart$;
  if (o === void 0) {
    const r = e?.renderBefore ?? null;
    i._$litPart$ = o = new H(t.insertBefore(O(), r), r, void 0, e ?? {});
  }
  return o._$AI(s), o;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const K = globalThis;
class E extends A {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Rt(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return k;
  }
}
E._$litElement$ = !0, E.finalized = !0, K.litElementHydrateSupport?.({ LitElement: E });
const zt = K.litElementPolyfillSupport;
zt?.({ LitElement: E });
(K.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const _t = (s) => (t, e) => {
  e !== void 0 ? e.addInitializer(() => {
    customElements.define(s, t);
  }) : customElements.define(s, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Lt = { attribute: !0, type: String, converter: z, reflect: !1, hasChanged: F }, Dt = (s = Lt, t, e) => {
  const { kind: i, metadata: o } = e;
  let r = globalThis.litPropertyMetadata.get(o);
  if (r === void 0 && globalThis.litPropertyMetadata.set(o, r = /* @__PURE__ */ new Map()), i === "setter" && ((s = Object.create(s)).wrapped = !0), r.set(e.name, s), i === "accessor") {
    const { name: n } = e;
    return { set(c) {
      const a = t.get.call(this);
      t.set.call(this, c), this.requestUpdate(n, a, s, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(n, void 0, s, c), c;
    } };
  }
  if (i === "setter") {
    const { name: n } = e;
    return function(c) {
      const a = this[n];
      t.call(this, c), this.requestUpdate(n, a, s, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function Z(s) {
  return (t, e) => typeof e == "object" ? Dt(s, t, e) : ((i, o, r) => {
    const n = o.hasOwnProperty(r);
    return o.constructor.createProperty(r, i), n ? Object.getOwnPropertyDescriptor(o, r) : void 0;
  })(s, t, e);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function f(s) {
  return Z({ ...s, state: !0, attribute: !1 });
}
var It = Object.defineProperty, jt = Object.getOwnPropertyDescriptor, p = (s, t, e, i) => {
  for (var o = i > 1 ? void 0 : i ? jt(t, e) : t, r = s.length - 1, n; r >= 0; r--)
    (n = s[r]) && (o = (i ? n(t, e, o) : n(o)) || o);
  return i && o && It(t, e, o), o;
};
const qt = ["Stück", "L", "mL", "kg", "g"], Bt = {
  Stück: "x",
  L: "L",
  mL: "mL",
  kg: "kg",
  g: "g"
};
function R(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase().trim();
}
function Ft(s) {
  const t = R(s).replace(/[\s._-]/g, "");
  if (t === "x" || t.includes("stuck") || t.includes("stk") || t.includes("piece")) return "Stück";
  if (t === "ml" || t.includes("milliliter") || t.includes("millilitre")) return "mL";
  if (t === "l" || t.includes("liter") || t.includes("litre")) return "L";
  if (t === "kg" || t.includes("kilogram")) return "kg";
  if (t === "g" || t.includes("gram")) return "g";
}
function nt(s) {
  const t = s.trim().match(/^(\d+(?:[.,]\d+)?)/);
  if (!t) return;
  const e = Number(t[1].replace(",", ".")), i = Ft(s.slice(t[0].length));
  if (!(!Number.isFinite(e) || e <= 0 || !i))
    return { count: e, unit: i };
}
function at(s) {
  const t = s.trim();
  if (!t) return { name: "", count: 1, unit: "Stück" };
  const e = t.lastIndexOf("(");
  if (e > 0 && t.endsWith(")")) {
    const o = nt(t.slice(e + 1, -1));
    if (o)
      return { name: t.slice(0, e).trim(), ...o };
  }
  const i = t.match(/^(.*\S)\s+(\d+(?:[.,]\d+)?)\s*([^\s]+)$/);
  if (i) {
    const o = nt(i[2] + i[3]);
    if (o) return { name: i[1].trim(), ...o };
  }
  return { name: t, count: 1, unit: "Stück" };
}
function Vt(s, t, e) {
  const i = s.trim();
  if (!i) return "";
  if (t === 1 && e === "Stück") return i;
  const o = Number.isInteger(t) ? String(t) : String(t).replace(".", ",");
  return `${i} (${o}${Bt[e]})`;
}
let _ = class extends E {
  constructor() {
    super(...arguments), this._items = [], this._name = "", this._count = 1, this._unit = "Stück", this._unitOpen = !1, this._done = !1, this._focused = !1, this._loading = !1, this._feedback = "", this._feedbackError = !1, this._onDocumentPointerDown = (s) => {
      s.composedPath().includes(this) || (this._unitOpen = !1);
    }, this._onViewportChange = () => {
      this._positionOpenOverlays();
    };
  }
  static getStubConfig() {
    return { type: "custom:hestia-todo-entry-editor", entity: "todo.einkaufsliste" };
  }
  setConfig(s) {
    if (!s.entity) throw new Error("Please configure a todo entity for the todo entry editor.");
    this._config = { close_popup_on_success: !1, ...s }, this._loadItems();
  }
  getCardSize() {
    return 4;
  }
  updated(s) {
    s.has("hass") && this._loadItems(), this._positionOpenOverlays();
  }
  _positionOpenOverlays() {
    const s = this.shadowRoot?.querySelector(".suggestions"), t = this.shadowRoot?.querySelector(".unit-menu");
    s && this._showAndPositionPopover(s, this.shadowRoot?.querySelector(".product"), "auto"), t && this._showAndPositionPopover(t, this.shadowRoot?.querySelector(".unit-trigger"), "auto");
  }
  _showAndPositionPopover(s, t, e) {
    if (!t) return;
    const i = s;
    try {
      s.matches(":popover-open") || i.showPopover();
    } catch {
    }
    const o = t.getBoundingClientRect(), r = 6, n = 12, c = window.innerHeight - o.bottom - r - n, a = o.top - r - n, d = e === "auto" && c < 180 && a > c, h = Math.max(100, Math.min(260, d ? a : c)), g = Math.min(s.scrollHeight || 180, h), m = d ? Math.max(n, o.top - g - r) : o.bottom + r, y = Math.min(o.width, window.innerWidth - n * 2), ft = Math.max(n, Math.min(o.left, window.innerWidth - y - n));
    s.style.top = `${m}px`, s.style.left = `${ft}px`, s.style.width = `${y}px`, s.style.maxHeight = `${h}px`;
  }
  connectedCallback() {
    super.connectedCallback(), document.addEventListener("pointerdown", this._onDocumentPointerDown), window.addEventListener("resize", this._onViewportChange), window.addEventListener("scroll", this._onViewportChange, !0), this._refreshTimer = window.setInterval(() => void this._loadItems(), 3e4);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), document.removeEventListener("pointerdown", this._onDocumentPointerDown), window.removeEventListener("resize", this._onViewportChange), window.removeEventListener("scroll", this._onViewportChange, !0), this._refreshTimer !== void 0 && window.clearInterval(this._refreshTimer);
  }
  async _callService(s, t) {
    if (!this.hass || !this._config) throw new Error("Home Assistant is not connected.");
    return this.hass.callService("todo", s, { entity_id: this._config.entity, ...t });
  }
  async _loadItems() {
    if (!(!this.hass || !this._config))
      try {
        const s = await this.hass.callWS({
          type: "call_service",
          domain: "todo",
          service: "get_items",
          service_data: { entity_id: this._config.entity },
          return_response: !0
        }), e = (s?.[this._config.entity] ?? s?.response?.[this._config.entity])?.items ?? s?.items ?? s?.response?.items;
        Array.isArray(e) ? this._items = e : this._showFeedback("Die Einkaufsliste lieferte keine Einträge zurück.", !0);
      } catch (s) {
        this._showFeedback(`Einkaufsliste konnte nicht geladen werden: ${this._errorMessage(s)}`, !0);
      }
  }
  get _matches() {
    const s = R(this._name);
    return s ? this._items.filter((t) => {
      const e = String(t.summary ?? ""), i = at(e).name;
      return R(e).includes(s) || R(i).includes(s);
    }) : [];
  }
  _resetForm() {
    this._name = "", this._count = 1, this._unit = "Stück", this._done = !1, this._selectedUid = void 0;
  }
  _selectExisting(s) {
    const t = at(s.summary);
    this._name = t.name, this._count = t.count, this._unit = t.unit, this._done = (s.status === "completed", !1), this._selectedUid = s.uid, this._focused = !1, this._feedback = "";
  }
  _startNew() {
    this._count = 1, this._unit = "Stück", this._done = !1, this._selectedUid = void 0, this._focused = !1, this._feedback = "";
  }
  _changeCount(s) {
    this._count = Math.max(0.1, Math.round((this._count + s) * 10) / 10);
  }
  _showFeedback(s, t = !1) {
    this._feedback = s, this._feedbackError = t;
  }
  _errorMessage(s) {
    return s instanceof Error ? s.message : "Unbekannter Fehler";
  }
  async _submit() {
    const s = Vt(this._name, this._count, this._unit);
    if (!s || !this._config || this._loading) return;
    this._loading = !0, this._showFeedback("");
    const t = !!this._selectedUid;
    try {
      if (this._selectedUid)
        await this._callService("update_item", {
          item: this._selectedUid,
          rename: s,
          status: this._done ? "completed" : "needs_action"
        });
      else {
        const e = new Set(this._items.map((i) => i.uid).filter(Boolean));
        if (await this._callService("add_item", { item: s }), this._done) {
          await this._loadItems();
          const i = this._items.find((o) => o.uid && !e.has(o.uid) && o.summary === s);
          i?.uid && await this._callService("update_item", { item: i.uid, status: "completed" });
        }
      }
      await this._loadItems(), this._resetForm(), this._showFeedback(t ? "Eintrag aktualisiert." : "Eintrag hinzugefügt."), this._tryClosePopup();
    } catch (e) {
      this._showFeedback(`Aktion fehlgeschlagen: ${this._errorMessage(e)}`, !0);
    } finally {
      this._loading = !1;
    }
  }
  _tryClosePopup() {
    this._config?.close_popup_on_success && window.location.hash && (window.location.hash = "");
  }
  _onNameInput(s) {
    this._name = s.currentTarget.value, this._selectedUid = void 0, this._feedback = "";
  }
  render() {
    if (!this._config) return l;
    const s = this._matches, t = this._selectedUid ? "Aktualisieren" : "Hinzufügen";
    return $`
      <ha-card>
        <div class="content">
          <div class="search-wrap">
            <label class="visually-hidden" for="product">Produkt</label>
            <input id="product" class="product" type="text" autocomplete="off"
              placeholder="Produkt" .value=${this._name}
              @input=${this._onNameInput} @focus=${() => {
      this._focused = !0;
    }}
              @blur=${() => window.setTimeout(() => {
      this._focused = !1;
    }, 140)}
              @keydown=${(e) => {
      e.key === "Enter" && this._name.trim() && (e.preventDefault(), this.shadowRoot?.querySelector(".submit")?.click());
    }} />
            ${this._focused && this._name.trim() ? $`
              <div class="suggestions" popover="manual" role="listbox">
                <button class="suggestion add-suggestion" role="option" @mousedown=${(e) => e.preventDefault()} @click=${this._startNew}>
                  „${this._name.trim()}“ hinzufügen
                </button>
                ${s.map((e) => $`
                  <button class="suggestion" role="option" @mousedown=${(i) => i.preventDefault()} @click=${() => this._selectExisting(e)}>
                    <span>${e.summary}</span><small>${e.status === "completed" ? "Erledigt" : "Offen"}</small>
                  </button>
                `)}
              </div>` : l}
          </div>

          <div class="quantity-row">
            <div class="stepper" aria-label="Menge">
              <button class="step" aria-label="Menge verringern" ?disabled=${this._count <= 0.1} @click=${() => this._changeCount(-1)}>−</button>
              <input class="count" type="number" min="0.1" step="0.1" aria-label="Anzahl"
                .value=${String(this._count)} @input=${(e) => {
      const i = Number(e.currentTarget.value);
      Number.isFinite(i) && i > 0 && (this._count = i);
    }} />
              <button class="step" aria-label="Menge erhöhen" @click=${() => this._changeCount(1)}>+</button>
            </div>
            <div class="unit-wrap">
              <button class="unit-trigger" type="button" aria-label="Einheit auswählen"
                aria-haspopup="listbox" aria-expanded=${this._unitOpen}
                @click=${() => {
      this._unitOpen = !this._unitOpen;
    }}
                @keydown=${(e) => {
      e.key === "Escape" && (this._unitOpen = !1);
    }}>
                <span>${this._unit}</span><span class="unit-chevron" aria-hidden="true"></span>
              </button>
              ${this._unitOpen ? $`
                <div class="unit-menu" popover="manual" role="listbox" aria-label="Einheit">
                  ${qt.map((e) => $`
                    <button class="unit-option" type="button" role="option"
                      aria-selected=${this._unit === e}
                      @click=${() => {
      this._unit = e, this._unitOpen = !1;
    }}>
                      <span>${e}</span>${this._unit === e ? $`<span class="unit-check" aria-hidden="true">✓</span>` : l}
                    </button>
                  `)}
                </div>` : l}
            </div>
          </div>

          <label class="done-row">
            <input type="checkbox" .checked=${this._done}
              @change=${(e) => {
      this._done = e.currentTarget.checked;
    }} />
            <span>Erledigt</span>
          </label>
          <button class="submit" ?disabled=${this._loading || !this._name.trim()} @click=${this._submit}>
            ${this._loading ? "Wird gespeichert…" : t}
          </button>
          ${this._feedback ? $`<div class="feedback ${this._feedbackError ? "error" : "success"}" role="status">${this._feedback}</div>` : l}
        </div>
      </ha-card>
    `;
  }
};
_.styles = ht`
    :host {
      display: block;
      --shopping-card-radius: var(--bubble-button-border-radius, var(--ha-card-border-radius, 24px));
      color: var(--primary-text-color);
      font-family: var(--paper-font-body1_-_font-family, inherit);
    }
    ha-card {
      border: 0;
      border-radius: var(--shopping-card-radius);
      background: var(--bubble-card-background-color, var(--ha-card-background, var(--card-background-color, var(--primary-background-color))));
      box-shadow: var(--bubble-card-box-shadow, var(--ha-card-box-shadow, none));
      overflow: visible;
    }
    .content { display: grid; gap: 14px; padding: 16px; }
    /* Keep the autocomplete above the quantity controls and their dropdown. */
    .search-wrap { position: relative; z-index: 3; }
    input, select, button { font: inherit; color: inherit; }
    .product, .count, .unit-trigger {
      box-sizing: border-box; min-height: 44px; border: 1px solid var(--divider-color);
      border-radius: var(--shopping-card-radius); background: var(--input-fill-color, var(--secondary-background-color));
      padding: 0 14px; outline: none;
    }
    .product { width: 100%; }
    .product:focus, .count:focus, .unit-trigger:focus-visible { border-color: var(--primary-color); }
    .quantity-row { position: relative; z-index: 1; }
    .unit-wrap { position: relative; min-width: 0; z-index: 1; }
    .unit-trigger { display: flex; width: 100%; align-items: center; justify-content: space-between; gap: 12px; cursor: pointer; text-align: left; }
    .unit-chevron { width: 8px; height: 8px; flex: 0 0 auto; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: translateY(-2px) rotate(45deg); opacity: .7; }
    .unit-menu { position: fixed; inset: auto; z-index: 2; margin: 0; box-sizing: border-box; overflow-y: auto; padding: 4px; border: 1px solid var(--divider-color); border-radius: 14px; background: var(--card-background-color, var(--primary-background-color)); box-shadow: var(--ha-card-box-shadow, 0 4px 16px #0003); }
    .unit-option { display: flex; box-sizing: border-box; width: 100%; min-height: 42px; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 14px; border: 0; border-radius: 0; background: transparent; text-align: left; cursor: pointer; }
    .unit-option:first-child { border-radius: 10px 10px 0 0; }
    .unit-option:last-child { border-radius: 0 0 10px 10px; }
    .unit-option + .unit-option { border-top: 1px solid var(--divider-color); }
    .unit-option:hover, .unit-option[aria-selected="true"] { background: var(--secondary-background-color); }
    .unit-check { color: var(--primary-color); font-weight: 700; }
    .quantity-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(100px, 0.8fr); gap: 10px; }
    .stepper { display: grid; grid-template-columns: 44px minmax(40px, 1fr) 44px; align-items: center; border: 1px solid var(--divider-color); border-radius: var(--shopping-card-radius); overflow: hidden; background: var(--input-fill-color, var(--secondary-background-color)); }
    .count { width: 100%; min-width: 0; border: 0; border-radius: 0; text-align: center; padding: 0 4px; background: transparent; appearance: textfield; }
    .count::-webkit-inner-spin-button, .count::-webkit-outer-spin-button { appearance: none; margin: 0; }
    .step { height: 44px; border: 0; background: transparent; cursor: pointer; color: var(--primary-color); font-size: 22px; }
    .step:hover, .suggestion:hover { background: var(--secondary-background-color); }
    .step:disabled { opacity: .4; cursor: default; }
    .done-row { display: flex; align-items: center; gap: 10px; min-height: 32px; cursor: pointer; }
    .done-row input { width: 18px; height: 18px; accent-color: var(--primary-color); }
    .submit { min-height: 46px; border: 0; border-radius: var(--shopping-card-radius); background: var(--bubble-button-main-background-color, var(--primary-color)); color: var(--bubble-button-main-text-color, var(--text-primary-color, white)); font-weight: 600; cursor: pointer; }
    .submit:disabled { opacity: .55; cursor: wait; }
    .suggestions { position: fixed; inset: auto; z-index: 10; margin: 0; max-height: 260px; overflow-y: auto; box-sizing: border-box; border: 1px solid var(--divider-color); border-radius: 16px; background: var(--card-background-color, var(--primary-background-color)); box-shadow: var(--ha-card-box-shadow, 0 4px 16px #0003); padding: 6px; }
    .suggestion { display: flex; width: 100%; justify-content: space-between; align-items: center; gap: 12px; min-height: 42px; border: 0; border-radius: 12px; background: transparent; padding: 8px 12px; text-align: left; cursor: pointer; }
    .suggestion small { color: var(--secondary-text-color); white-space: nowrap; }
    .add-suggestion { font-weight: 600; color: var(--primary-color); }
    .feedback { font-size: .9em; }
    .success { color: var(--success-color, var(--primary-color)); }
    .error { color: var(--error-color, #db4437); }
    .visually-hidden { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
  `;
p([
  Z({ attribute: !1 })
], _.prototype, "hass", 2);
p([
  f()
], _.prototype, "_config", 2);
p([
  f()
], _.prototype, "_items", 2);
p([
  f()
], _.prototype, "_name", 2);
p([
  f()
], _.prototype, "_count", 2);
p([
  f()
], _.prototype, "_unit", 2);
p([
  f()
], _.prototype, "_unitOpen", 2);
p([
  f()
], _.prototype, "_done", 2);
p([
  f()
], _.prototype, "_focused", 2);
p([
  f()
], _.prototype, "_selectedUid", 2);
p([
  f()
], _.prototype, "_loading", 2);
p([
  f()
], _.prototype, "_feedback", 2);
p([
  f()
], _.prototype, "_feedbackError", 2);
_ = p([
  _t("hestia-todo-entry-editor")
], _);
let T = class extends E {
  constructor() {
    super(...arguments), this._config = {};
  }
  setConfig(s) {
    this._config = { ...s };
  }
  _entityChanged(s) {
    const t = s.detail?.value;
    this._config = { ...this._config, entity: t }, this._emitConfig();
  }
  _closeChanged(s) {
    this._config = { ...this._config, close_popup_on_success: s.currentTarget.checked }, this._emitConfig();
  }
  _emitConfig() {
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: !0, composed: !0 }));
  }
  render() {
    return $`<div class="editor">
      <label>Todo-Liste
        <ha-entity-picker .hass=${this.hass} .value=${this._config.entity ?? ""} .includeDomains=${["todo"]}
          @value-changed=${this._entityChanged}></ha-entity-picker>
      </label>
      <label class="toggle"><input type="checkbox" .checked=${this._config.close_popup_on_success ?? !1} @change=${this._closeChanged} />
        Popup nach erfolgreichem Speichern schließen</label>
    </div>`;
  }
};
T.styles = ht`
    .editor { display: grid; gap: 16px; }
    label { display: grid; gap: 8px; }
    .toggle { display: flex; align-items: center; gap: 8px; }
  `;
p([
  Z({ attribute: !1 })
], T.prototype, "hass", 2);
p([
  f()
], T.prototype, "_config", 2);
T = p([
  _t("hestia-todo-entry-editor-editor")
], T);
window.customCards = window.customCards || [];
window.customCards.some((s) => s.type === "hestia-todo-entry-editor") || window.customCards.push({
  type: "hestia-todo-entry-editor",
  name: "Hestia – Todo Entry Editor for Shopping Lists",
  description: "A simple Home Assistant UI for adding and updating todo list entries, making it easy to use any todo list as a shopping list.",
  preview: !0
});
export {
  _ as HestiaTodoEntryEditor
};
//# sourceMappingURL=ha-hestia-todo-entry-editor.js.map
