// ../../../node_modules/preact/dist/preact.module.js
var e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h = {}, g = [], _ = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, v = Array.isArray;
function y(e, t) {
	for (var n in t) e[n] = t[n];
	return e;
}
function ee(e) {
	e && e.parentNode && e.parentNode.removeChild(e);
}
function b(t, n, r) {
	var i, a, o, s = {};
	for (o in n) o == "key" ? i = n[o] : o == "ref" ? a = n[o] : s[o] = n[o];
	if (arguments.length > 2 && (s.children = arguments.length > 3 ? e.call(arguments, 2) : r), typeof t == "function" && t.defaultProps != null) for (o in t.defaultProps) s[o] === void 0 && (s[o] = t.defaultProps[o]);
	return x(t, s, i, a, null);
}
function x(e, r, i, a, o) {
	var s = {
		type: e,
		props: r,
		key: i,
		ref: a,
		__k: null,
		__: null,
		__b: 0,
		__e: null,
		__c: null,
		constructor: void 0,
		__v: o ?? ++n,
		__i: -1,
		__u: 0
	};
	return o == null && t.vnode != null && t.vnode(s), s;
}
function S(e) {
	return e.children;
}
function C(e, t) {
	this.props = e, this.context = t;
}
function te(e, t) {
	if (t == null) return e.__ ? te(e.__, e.__i + 1) : null;
	for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) != null && n.__e != null) return n.__e;
	return typeof e.type == "function" ? te(e) : null;
}
function w(e) {
	if (e.__P && e.__d) {
		var n = e.__v, r = n.__e, i = [], a = [], o = y({}, n);
		o.__v = n.__v + 1, t.vnode && t.vnode(o), ce(e.__P, o, n, e.__n, e.__P.namespaceURI, 32 & n.__u ? [r] : null, i, r ?? te(n), !!(32 & n.__u), a), o.__v = n.__v, o.__.__k[o.__i] = o, ue(i, o, a), n.__e = n.__ = null, o.__e != r && T(o);
	}
}
function T(e) {
	if ((e = e.__) != null && e.__c != null) return e.__e = e.__c.base = null, e.__k.some(function(t) {
		if (t != null && t.__e != null) return e.__e = e.__c.base = t.__e;
	}), T(e);
}
function E(e) {
	(!e.__d && (e.__d = !0) && r.push(e) && !D.__r++ || i != t.debounceRendering) && ((i = t.debounceRendering) || a)(D);
}
function D() {
	try {
		for (var e, t = 1; r.length;) r.length > t && r.sort(o), e = r.shift(), t = r.length, w(e);
	} finally {
		r.length = D.__r = 0;
	}
}
function ne(e, t, n, r, i, a, o, s, c, l, u) {
	var d, f, p, m, _, v, y = r && r.__k || g, ee = t.length;
	for (c = re(n, t, y, c, ee), d = 0; d < ee; d++) (p = n.__k[d]) != null && (f = p.__i != -1 && y[p.__i] || h, p.__i = d, v = ce(e, p, f, i, a, o, s, c, l, u), m = p.__e, p.ref && f.ref != p.ref && (f.ref && k(f.ref, null, p), u.push(p.ref, p.__c || m, p)), _ == null && m != null && (_ = m), 4 & p.__u ? (c = ie(p, c, e), f.__e && (f.__e = null)) : typeof p.type == "function" && v !== void 0 ? c = v : m && (c = m.nextSibling), p.__u &= -7);
	return n.__e = _, c;
}
function re(e, t, n, r, i) {
	var a, o, s, c, l, u = n.length, d = u, f = 0;
	for (e.__k = Array(i), a = 0; a < i; a++) (o = t[a]) != null && typeof o != "boolean" && typeof o != "function" ? (typeof o == "string" || typeof o == "number" || typeof o == "bigint" || o.constructor == String ? o = e.__k[a] = x(null, o, null, null, null) : v(o) ? o = e.__k[a] = x(S, { children: o }, null, null, null) : o.constructor === void 0 && o.__b > 0 ? o = e.__k[a] = x(o.type, o.props, o.key, o.ref ? o.ref : null, o.__v) : e.__k[a] = o, c = a + f, o.__ = e, o.__b = e.__b + 1, s = null, (l = o.__i = ae(o, n, c, d)) != -1 && (d--, (s = n[l]) && (s.__u |= 2)), s == null || s.__v == null ? (l == -1 && (i > u ? f-- : i < u && f++), typeof o.type != "function" && (o.__u |= 4)) : l != c && (l == c - 1 ? f-- : l == c + 1 ? f++ : (l > c ? f-- : f++, o.__u |= 4))) : e.__k[a] = null;
	if (d) for (a = 0; a < u; a++) (s = n[a]) != null && !(2 & s.__u) && (s.__e == r && (r = te(s)), pe(s, s));
	return r;
}
function ie(e, t, n) {
	var r, i;
	if (typeof e.type == "function") {
		for (r = e.__k, i = 0; r && i < r.length; i++) r[i] && (r[i].__ = e, t = ie(r[i], t, n));
		return t;
	}
	e.__e != t && (t && e.type && !t.parentNode && (t = te(e)), t = n.insertBefore(e.__e, t || null));
	do
		t &&= t.nextSibling;
	while (t != null && t.nodeType == 8);
	return t;
}
function ae(e, t, n, r) {
	var i, a, o, s = e.key, c = e.type, l = t[n], u = l != null && !(2 & l.__u);
	if (l === null && s == null || u && s == l.key && c == l.type) return n;
	if (r > +!!u) {
		for (i = n - 1, a = n + 1; i >= 0 || a < t.length;) if ((l = t[o = i >= 0 ? i-- : a++]) != null && !(2 & l.__u) && s == l.key && c == l.type) return o;
	}
	return -1;
}
function oe(e, t, n) {
	t[0] == "-" ? e.setProperty(t, n ?? "") : e[t] = n == null ? "" : typeof n != "number" || _.test(t) ? n : n + "px";
}
function O(e, t, n, r, i) {
	var a, o;
	n: if (t == "style") {
		if (typeof n == "string") e.style.cssText = n;
		else {
			if (typeof r == "string" && (e.style.cssText = r = ""), r) for (t in r) n && t in n || oe(e.style, t, "");
			if (n) for (t in n) r && n[t] == r[t] || oe(e.style, t, n[t]);
		}
	} else if (t[0] == "o" && t[1] == "n") a = t != (t = t.replace(u, "$1")), o = t.toLowerCase(), t = o in e || t == "onFocusOut" || t == "onFocusIn" ? o.slice(2) : t.slice(2), e.l ||= {}, e.l[t + a] = n, n ? r ? n[l] = r[l] : (n[l] = d, e.addEventListener(t, a ? p : f, a)) : e.removeEventListener(t, a ? p : f, a);
	else {
		if (i == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
		else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
			e[t] = n ?? "";
			break n;
		} catch {}
		typeof n == "function" || (n == null || !1 === n && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && n == 1 ? "" : n));
	}
}
function se(e) {
	return function(n) {
		if (this.l) {
			var r = this.l[n.type + e];
			if (n[c] == null) n[c] = d++;
			else if (n[c] < r[l]) return;
			return r(t.event ? t.event(n) : n);
		}
	};
}
function ce(e, n, r, i, a, o, s, c, l, u) {
	var d, f, p, m, h, _, b, x, w, T, E, D, re, ie, ae, oe, O = n.type;
	if (n.constructor !== void 0) return null;
	128 & r.__u && (l = !!(32 & r.__u), o = [c = n.__e = r.__e]), (d = t.__b) && d(n);
	n: if (typeof O == "function") {
		f = s.length;
		try {
			if (w = n.props, T = O.prototype && O.prototype.render, E = (d = O.contextType) && i[d.__c], D = d ? E ? E.props.value : d.__ : i, r.__c ? x = (p = n.__c = r.__c).__ = p.__E : (T ? n.__c = p = new O(w, D) : (n.__c = p = new C(w, D), p.constructor = O, p.render = me), E && E.sub(p), p.state || (p.state = {}), p.__n = i, m = p.__d = !0, p.__h = [], p._sb = []), T && p.__s == null && (p.__s = p.state), T && O.getDerivedStateFromProps != null && (p.__s == p.state && (p.__s = y({}, p.__s)), y(p.__s, O.getDerivedStateFromProps(w, p.__s))), h = p.props, _ = p.state, p.__v = n, m) T && O.getDerivedStateFromProps == null && p.componentWillMount != null && p.componentWillMount(), T && p.componentDidMount != null && p.__h.push(p.componentDidMount);
			else {
				if (T && O.getDerivedStateFromProps == null && w !== h && p.componentWillReceiveProps != null && p.componentWillReceiveProps(w, D), n.__v == r.__v || !p.__e && p.shouldComponentUpdate != null && !1 === p.shouldComponentUpdate(w, p.__s, D)) {
					n.__v != r.__v && (p.props = w, p.state = p.__s, p.__d = !1), n.__e = r.__e, n.__k = r.__k, n.__k.some(function(e) {
						e && (e.__ = n);
					}), g.push.apply(p.__h, p._sb), p._sb = [], p.__h.length && s.push(p), c = te(r);
					break n;
				}
				p.componentWillUpdate != null && p.componentWillUpdate(w, p.__s, D), T && p.componentDidUpdate != null && p.__h.push(function() {
					p.componentDidUpdate(h, _, b);
				});
			}
			if (p.context = D, p.props = w, p.__P = e, p.__e = !1, re = t.__r, ie = 0, T) p.state = p.__s, p.__d = !1, re && re(n), d = p.render(p.props, p.state, p.context), g.push.apply(p.__h, p._sb), p._sb = [];
			else do
				p.__d = !1, re && re(n), d = p.render(p.props, p.state, p.context), p.state = p.__s;
			while (p.__d && ++ie < 25);
			p.state = p.__s, p.getChildContext != null && (i = y(y({}, i), p.getChildContext())), T && !m && p.getSnapshotBeforeUpdate != null && (b = p.getSnapshotBeforeUpdate(h, _)), ae = d != null && d.type === S && d.key == null ? de(d.props.children) : d, c = ne(e, v(ae) ? ae : [ae], n, r, i, a, o, s, c, l, u), p.base = n.__e, n.__u &= -161, p.__h.length && s.push(p), x && (p.__E = p.__ = null);
		} catch (e) {
			if (s.length = f, n.__v = null, l || o != null) {
				if (e.then) {
					for (n.__u |= l ? 160 : 128; c && c.nodeType == 8 && c.nextSibling;) c = c.nextSibling;
					o != null && (o[o.indexOf(c)] = null), n.__e = c;
				} else if (o != null) for (oe = o.length; oe--;) ee(o[oe]);
			} else n.__e = r.__e;
			n.__k ??= r.__k || [], e.then || le(n), t.__e(e, n, r);
		}
	} else o == null && n.__v == r.__v ? (n.__k = r.__k, n.__e = r.__e) : c = n.__e = fe(r.__e, n, r, i, a, o, s, l, u);
	return (d = t.diffed) && d(n), 128 & n.__u ? void 0 : c;
}
function le(e) {
	e && (e.__c && (e.__c.__e = !0), e.__k && e.__k.some(le));
}
function ue(e, n, r) {
	for (var i = 0; i < r.length; i++) k(r[i], r[++i], r[++i]);
	t.__c && t.__c(n, e), e.some(function(n) {
		try {
			e = n.__h, n.__h = [], e.some(function(e) {
				e.call(n);
			});
		} catch (e) {
			t.__e(e, n.__v);
		}
	});
}
function de(e) {
	return typeof e != "object" || !e || e.__b > 0 ? e : v(e) ? e.map(de) : e.constructor === void 0 ? y({}, e) : null;
}
function fe(n, r, i, a, o, s, c, l, u) {
	var d, f, p, m, g, _, y, b = i.props || h, x = r.props, S = r.type;
	if (S == "svg" ? o = "http://www.w3.org/2000/svg" : S == "math" ? o = "http://www.w3.org/1998/Math/MathML" : o ||= "http://www.w3.org/1999/xhtml", s != null) {
		for (d = 0; d < s.length; d++) if ((g = s[d]) && "setAttribute" in g == !!S && (S ? g.localName == S : g.nodeType == 3)) {
			n = g, s[d] = null;
			break;
		}
	}
	if (n == null) {
		if (S == null) return document.createTextNode(x);
		n = document.createElementNS(o, S, x.is && x), l &&= (t.__m && t.__m(r, s), !1), s = null;
	}
	if (S == null) b === x || l && n.data == x || (n.data = x);
	else {
		if (s = S == "textarea" && x.defaultValue != null ? null : s && e.call(n.childNodes), !l && s != null) for (b = {}, d = 0; d < n.attributes.length; d++) b[(g = n.attributes[d]).name] = g.value;
		for (d in b) g = b[d], d == "dangerouslySetInnerHTML" ? p = g : d == "children" || d in x || d == "value" && "defaultValue" in x || d == "checked" && "defaultChecked" in x || O(n, d, null, g, o);
		for (d in x) g = x[d], d == "children" ? m = g : d == "dangerouslySetInnerHTML" ? f = g : d == "value" ? _ = g : d == "checked" ? y = g : l && typeof g != "function" || b[d] === g || O(n, d, g, b[d], o);
		if (f) l || p && (f.__html == p.__html || f.__html == n.innerHTML) || (n.innerHTML = f.__html), r.__k = [];
		else if (p && (n.innerHTML = ""), ne(r.type == "template" ? n.content : n, v(m) ? m : [m], r, i, a, S == "foreignObject" ? "http://www.w3.org/1999/xhtml" : o, s, c, s ? s[0] : i.__k && te(i, 0), l, u), s != null) for (d = s.length; d--;) ee(s[d]);
		l && S != "textarea" || (d = "value", S == "progress" && _ == null ? n.removeAttribute("value") : _ != null && (_ !== n[d] || S == "progress" && !_ || S == "option" && _ != b[d]) && O(n, d, _, b[d], o), d = "checked", y != null && y != n[d] && O(n, d, y, b[d], o));
	}
	return n;
}
function k(e, n, r) {
	try {
		if (typeof e == "function") {
			var i = typeof e.__u == "function";
			i && e.__u(), i && n == null || (e.__u = e(n));
		} else e.current = n;
	} catch (e) {
		t.__e(e, r);
	}
}
function pe(e, n, r) {
	var i, a;
	if (t.unmount && t.unmount(e), (i = e.ref) && (i.current && i.current != e.__e || k(i, null, n)), (i = e.__c) != null) {
		if (i.componentWillUnmount) try {
			i.componentWillUnmount();
		} catch (e) {
			t.__e(e, n);
		}
		i.base = i.__P = i.__n = null;
	}
	if (i = e.__k) for (a = 0; a < i.length; a++) i[a] && pe(i[a], n, r || typeof e.type != "function");
	r || ee(e.__e), e.__c = e.__ = e.__e = void 0;
}
function me(e, t, n) {
	return this.constructor(e, n);
}
function he(n, r, i) {
	var a, o, s, c;
	r == document && (r = document.documentElement), t.__ && t.__(n, r), o = (a = typeof i == "function") ? null : i && i.__k || r.__k, s = [], c = [], ce(r, n = (!a && i || r).__k = b(S, null, [n]), o || h, h, r.namespaceURI, !a && i ? [i] : o ? null : r.firstChild ? e.call(r.childNodes) : null, s, !a && i ? i : o ? o.__e : r.firstChild, a, c), ue(s, n, c), n.props.children = null;
}
function ge(e) {
	function t(e) {
		var n, r;
		return this.getChildContext || (n = /* @__PURE__ */ new Set(), (r = {})[t.__c] = this, this.getChildContext = function() {
			return r;
		}, this.componentWillUnmount = function() {
			n = null;
		}, this.shouldComponentUpdate = function(e) {
			this.props.value != e.value && n.forEach(function(e) {
				e.__e = !0, E(e);
			});
		}, this.sub = function(e) {
			n.add(e);
			var t = e.componentWillUnmount;
			e.componentWillUnmount = function() {
				n && n.delete(e), t && t.call(e);
			};
		}), e.children;
	}
	return t.__c = "__cC" + m++, t.__ = e, t.Provider = t.__l = (t.Consumer = function(e, t) {
		return e.children(t);
	}).contextType = t, t;
}
e = g.slice, t = { __e: function(e, t, n, r) {
	for (var i, a, o; t = t.__;) if ((i = t.__c) && !i.__) try {
		if ((a = i.constructor) && a.getDerivedStateFromError != null && (i.setState(a.getDerivedStateFromError(e)), o = i.__d), i.componentDidCatch != null && (i.componentDidCatch(e, r || {}), o = i.__d), o) return i.__E = i;
	} catch (t) {
		e = t;
	}
	throw e;
} }, n = 0, C.prototype.setState = function(e, t) {
	var n = this.__s != null && this.__s != this.state ? this.__s : this.__s = y({}, this.state);
	typeof e == "function" && (e = e(y({}, n), this.props)), e && y(n, e), e != null && this.__v && (t && this._sb.push(t), E(this));
}, C.prototype.forceUpdate = function(e) {
	this.__v && (this.__e = !0, e && this.__h.push(e), E(this));
}, C.prototype.render = S, r = [], a = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, o = function(e, t) {
	return e.__v.__b - t.__v.__b;
}, D.__r = 0, s = Math.random().toString(8), c = "__d" + s, l = "__a" + s, u = /(PointerCapture)$|Capture$/i, d = 0, f = se(!1), p = se(!0), m = 0;
// ../../../node_modules/preact/hooks/dist/hooks.module.js
var _e, A, ve, ye, be = 0, j = [], M = t, N = M.__b, xe = M.__r, Se = M.diffed, Ce = M.__c, we = M.unmount, Te = M.__;
function Ee(e, t) {
	M.__h && M.__h(A, e, be || t), be = 0;
	var n = A.__H || (A.__H = {
		__: [],
		__h: []
	});
	return e >= n.__.length && n.__.push({}), n.__[e];
}
function P(e) {
	return be = 1, De(Le, e);
}
function De(e, t, n) {
	var r = Ee(_e++, 2);
	if (r.t = e, !r.__c && (r.__ = [n ? n(t) : Le(void 0, t), function(e) {
		var t = r.__N ? r.__N[0] : r.__[0], n = r.t(t, e);
		t !== n && (r.__N = [n, r.__[1]], r.__c.setState({}));
	}], r.__c = A, !A.__f)) {
		var i = function(e, t, n) {
			if (!r.__c.__H) return !0;
			var i = !1, o = r.__c.props !== e;
			if (r.__c.__H.__.some(function(e) {
				if (e.__N) {
					i = !0;
					var t = e.__[0];
					e.__ = e.__N, e.__N = void 0, t !== e.__[0] && (o = !0);
				}
			}), a) {
				var s = a.call(this, e, t, n);
				return i ? s || o : s;
			}
			return !i || o;
		};
		A.__f = !0;
		var a = A.shouldComponentUpdate, o = A.componentWillUpdate;
		A.componentWillUpdate = function(e, t, n) {
			if (this.__e) {
				var r = a;
				a = void 0, i(e, t, n), a = r;
			}
			o && o.call(this, e, t, n);
		}, A.shouldComponentUpdate = i;
	}
	return r.__N || r.__;
}
function F(e, t) {
	var n = Ee(_e++, 3);
	!M.__s && Ie(n.__H, t) && (n.__ = e, n.u = t, A.__H.__h.push(n));
}
function Oe(e, t) {
	var n = Ee(_e++, 4);
	!M.__s && Ie(n.__H, t) && (n.__ = e, n.u = t, A.__h.push(n));
}
function I(e) {
	return be = 5, ke(function() {
		return { current: e };
	}, []);
}
function ke(e, t) {
	var n = Ee(_e++, 7);
	return Ie(n.__H, t) && (n.__ = e(), n.__H = t, n.__h = e), n.__;
}
function Ae(e) {
	var t = A.context[e.__c], n = Ee(_e++, 9);
	return n.c = e, t ? (n.__ ?? (n.__ = !0, t.sub(A)), t.props.value) : e.__;
}
function je() {
	for (var e; e = j.shift();) {
		var t = e.__H;
		if (e.__P && t) try {
			t.__h.some(Pe), t.__h.some(Fe), t.__h = [];
		} catch (n) {
			t.__h = [], M.__e(n, e.__v);
		}
	}
}
M.__b = function(e) {
	A = null, N && N(e);
}, M.__ = function(e, t) {
	e && t.__k && t.__k.__m && (e.__m = t.__k.__m), Te && Te(e, t);
}, M.__r = function(e) {
	xe && xe(e), _e = 0;
	var t = (A = e.__c).__H;
	t && (ve === A ? (t.__h = [], A.__h = [], t.__.some(function(e) {
		e.__N && (e.__ = e.__N), e.u = e.__N = void 0;
	})) : (t.__h.some(Pe), t.__h.some(Fe), t.__h = [], _e = 0)), ve = A;
}, M.diffed = function(e) {
	Se && Se(e);
	var t = e.__c;
	t && t.__H && (t.__H.__h.length && (j.push(t) !== 1 && ye === M.requestAnimationFrame || ((ye = M.requestAnimationFrame) || Ne)(je)), t.__H.__.some(function(e) {
		e.u &&= (e.__H = e.u, void 0);
	})), ve = A = null;
}, M.__c = function(e, t) {
	t.some(function(e) {
		try {
			e.__h.some(Pe), e.__h = e.__h.filter(function(e) {
				return !e.__ || Fe(e);
			});
		} catch (n) {
			t.some(function(e) {
				e.__h &&= [];
			}), t = [], M.__e(n, e.__v);
		}
	}), Ce && Ce(e, t);
}, M.unmount = function(e) {
	we && we(e);
	var t, n = e.__c;
	n && n.__H && (n.__H.__.some(function(e) {
		try {
			Pe(e);
		} catch (e) {
			t = e;
		}
	}), n.__H = void 0, t && M.__e(t, n.__v));
};
var Me = typeof requestAnimationFrame == "function";
function Ne(e) {
	var t, n = function() {
		clearTimeout(r), Me && cancelAnimationFrame(t), setTimeout(e);
	}, r = setTimeout(n, 35);
	Me && (t = requestAnimationFrame(n));
}
function Pe(e) {
	var t = A, n = e.__c;
	typeof n == "function" && (e.__c = void 0, n()), A = t;
}
function Fe(e) {
	var t = A;
	e.__c = e.__(), A = t;
}
function Ie(e, t) {
	return !e || e.length !== t.length || t.some(function(t, n) {
		return t !== e[n];
	});
}
function Le(e, t) {
	return typeof t == "function" ? t(e) : t;
}
// ui/i18n.ts
var Re = {
	"common.back": "‹ Back",
	"common.cancel": "Cancel",
	"common.save": "Save",
	"common.moreActions": "More actions",
	"common.showAll": "Show all ({n})",
	"common.details": "Details",
	"common.more": "Show more",
	"common.less": "Show less",
	"common.output": "Output",
	"common.loading": "Loading…",
	"common.justNow": "just now",
	"status.running": "Running",
	"status.waiting_manual": "Needs you",
	"status.success": "Done",
	"status.failure": "Failed",
	"status.stopped": "Stopped",
	"status.waiting_agent": "Waiting for Claude",
	"status.waiting_user": "Waiting for you",
	"status.never": "Never run",
	"stepType.navigate": "Navigate",
	"stepType.delay": "Delay",
	"stepType.executeXpathCommand": "Element action",
	"stepType.javascript": "JavaScript",
	"stepType.extractData": "Extract data",
	"stepType.if": "If",
	"stepType.switch": "Switch",
	"stepType.manual": "Manual step",
	"stepType.download": "Download file",
	"stepType.agent": "Ask Claude",
	"stepType.ask": "Ask you",
	"ask.button": "Ask {ai}",
	"ask.fix": "Fix with {ai}",
	"ask.sent": "Sent to {ai}. Its proposal will appear in the chat.",
	"ask.again": "Ask again",
	"ask.phEdit": "What should change in this step?",
	"ask.phFailed": "Optional: what did you expect?",
	"ask.wfTitle": "Change this workflow",
	"ask.phWorkflow": "What should it do differently?",
	"ask.draftTitle": "Change this draft",
	"ask.phDraft": "What should change before saving?",
	"ask.runTitle": "About this run",
	"ask.phRun": "What is wrong or missing?",
	"sug.stableSelector": "Use a more stable selector",
	"sug.waitFirst": "Wait for the element first",
	"sug.waitLonger": "Wait longer",
	"sug.alsoLink": "Also extract the link",
	"sug.skipEmpty": "Skip empty items",
	"sug.otherUrl": "Use a different URL",
	"sug.waitElement": "Wait for an element instead",
	"sug.explainJs": "Explain what this does",
	"sug.explainIf": "Explain this condition",
	"sug.explainSwitch": "Explain these branches",
	"sug.automate": "Try to automate this step",
	"sug.otherQuestion": "Ask Claude something else",
	"sug.askOther": "Ask something else",
	"sug.fileName": "Change the file name",
	"sug.otherFile": "Save a different file",
	"sug.rowsMissing": "Some items are missing",
	"sug.addField": "Add a field",
	"sug.wrongThing": "This did the wrong thing",
	"msg.editStep": "Change step \"{stepId}\" of workflow {id}: {text}",
	"msg.editWorkflow": "Change workflow {id}: {text}",
	"msg.editDraft": "Change the draft workflow: {text}",
	"msg.aboutRun": "About run {runId}: {text}",
	"msg.stepOk": "About step \"{stepId}\" in run {runId}: {text}",
	"msg.stepFailed": "Fix step \"{stepId}\" in run {runId}. {text}",
	"msg.fixRun": "Fix the failed run {runId}.",
	"msg.importFix": "Fix the workflow file \"{file}\" that failed to import.",
	"msg.describe": "Create a browser workflow: {text}",
	"msg.setupDone": "Setup is done.",
	"lib.title": "Workflows",
	"lib.saved": "{n} saved",
	"lib.matching": "Matching “{q}”",
	"lib.empty": "No workflows yet. Import a file or describe one in chat.",
	"lib.filter": "Filter",
	"lib.noMatch": "No match.",
	"lib.import": "Import workflow",
	"lib.tooBig": "File is larger than 2 MB.",
	"lib.neverRun": "never run",
	"lib.example": "Example",
	"lib.steps": "{n} {n|step|steps}",
	"wf.stepsTab": "Steps ({n})",
	"wf.runsTab": "Runs",
	"wf.run": "Run",
	"wf.export": "Export file",
	"wf.history": "Version history",
	"wf.hostFromInputs": "URL from inputs",
	"wf.saved": "Saved · v{v}",
	"wf.restored": "Restored v{from} as v{v}",
	"wf.discarded": "Change discarded · still v{v}",
	"imp.title": "Import “{name}”",
	"imp.cantTitle": "Can’t import this file",
	"imp.site": "Site",
	"imp.steps": "Steps",
	"imp.allValid": "{n} · all valid",
	"imp.asksFor": "Asks for",
	"imp.exists": "“{id}” already exists (v{v}). Saving adds it as v{next}.",
	"imp.save": "Save workflow",
	"imp.cancelled": "Import cancelled.",
	"imp.more": "+{n} more",
	"imp.err.invalid_json": "Not valid JSON",
	"imp.err.not_object": "Expected a workflow object",
	"imp.err.missing_field": "Required field is missing",
	"imp.err.empty_steps": "Needs at least one step",
	"imp.err.missing_id": "Step has no id",
	"imp.err.bad_type": "Unknown step type “{arg}”",
	"imp.err.missing_ref": "Points to a missing step “{arg}”",
	"imp.err.duplicate_id": "Step id “{arg}” is used twice",
	"imp.err.invalid": "Invalid value: {arg}",
	"draft.sub": "New workflow · {host} · {n} {n|step|steps}",
	"draft.inputs": "Inputs:",
	"draft.name": "Name",
	"draft.save": "Save",
	"draft.testRun": "Test run",
	"draft.testAgain": "Test again",
	"draft.startTest": "Start test",
	"draft.testing": "Test · not saved",
	"draft.saveHint": "Not saved yet. Save it whenever the run looks right.",
	"setupRun.title": "Run {name}",
	"setupRun.sub": "v{v} · {n} {n|step|steps}",
	"setupRun.optional": "(optional)",
	"setupRun.more": "More options ({n})",
	"setupRun.required": "Required",
	"setupRun.start": "Start run",
	"setupRun.canChange": "During this run, may Claude change this workflow on its own?",
	"setupRun.yes": "Yes",
	"setupRun.yesHint": "Claude saves its fix as a new version, which you can undo from History",
	"setupRun.no": "No",
	"setupRun.noHint": "Claude's fix waits for your approval",
	"setupRun.pick": "Choose Yes or No to start",
	"run.progress": "{done} / {total} steps",
	"run.testing": "testing change",
	"run.testStop": "test stop",
	"run.manual": "{instruction} in the Browser Workflow tab in Chrome, then press Resume.",
	"run.waitingClaude": "Waiting for Claude: {question}",
	"run.waitingClaudeAfter": "Waiting for Claude, after “{name}” failed: {question}",
	"ask.inRun": "What Claude did",
	"ask.actions": "{n} {n|action|actions} on the page",
	"ask.refused": "not allowed",
	"run.atStep": "Running step {n} of {total}",
	"run.claudeWorking": "Claude is working on: {question}",
	"run.claudeActions": "{n} {n|action|actions} on the page so far",
	"run.doneItems": "Done, {n} {n|result|results}",
	"run.inputs": "Inputs",
	"manual.label": "Your turn",
	"manual.where": "{instruction} (in the Browser Workflow tab in Chrome)",
	"manual.done": "I did it",
	"ask.after": "After “{name}” failed",
	"ask.waiting": "Waiting for an answer…",
	"ask.answered": "Claude answered.",
	"ask.stopped": "The run was stopped before Claude answered.",
	"form.asks": "The run asks you",
	"form.fromClaude": "{ai} asks you",
	"form.send": "Send",
	"form.timeLeft": "Answer within {m} min",
	"form.ticked": "{n} of {total} chosen",
	"form.all": "All",
	"form.none": "None",
	"form.item": "Item {n}",
	"form.noItems": "Nothing to choose from.",
	"form.open": "Open",
	"form.min": "Choose at least {n}.",
	"form.max": "Choose at most {n}.",
	"form.mustConfirm": "Tick this to go on.",
	"form.number": "Type a number.",
	"form.atLeast": "At least {n}.",
	"form.atMost": "At most {n}.",
	"form.file": "Choose a file",
	"form.fileOther": "Choose another file",
	"form.fileSending": "Adding {name}…",
	"form.filePath": "Full path of the file on this computer",
	"form.pageNow": "The page now",
	"form.page": "The question",
	"form.htmlInPanel": "Open Browser Workflow’s side panel in Chrome to answer.",
	"form.asked": "You answered",
	"form.noAnswer": "No answer in time.",
	"form.stopped": "The run stopped before you answered.",
	"form.noneChosen": "None chosen",
	"form.yes": "Yes",
	"form.no": "No",
	"run.resume": "Resume",
	"run.stop": "Stop",
	"run.stopRun": "Stop run",
	"run.done": "Done · {n} {n|step|steps}",
	"run.items": "{n} {n|item|items} extracted",
	"run.changeWorks": "Change works up to step {n}",
	"run.runFull": "Run full workflow",
	"run.runAgain": "Run again",
	"run.viewData": "View data",
	"run.stoppedAt": "Stopped at step {n}",
	"run.earlier": "{n} earlier {n|step|steps}",
	"run.steps": "Steps ({n})",
	"fail.title": "Failed at step {n} of {total}",
	"fail.askTitle": "Failed while asking Claude",
	"fail.url": "URL",
	"fail.error": "Error",
	"fail.console": "Console",
	"fail.noErrors": "No errors",
	"fail.sent": "Sent to {ai}. The proposed fix will appear in the chat.",
	"fail.inspecting": "{ai} is looking at this failure. The proposed fix will appear below.",
	"fail.expand": "Expand screenshot",
	"fail.collapse": "Collapse screenshot",
	"fail.shotAlt": "Page when step {n} failed",
	"err.notFound": "Element not found: {target} (waited {s}s)",
	"err.timeout": "Timed out after {s}s",
	"err.runLimit": "The run passed its {m}-minute limit and was stopped.",
	"err.claudeUnavailable": "Ask Claude could not run: Claude is not connected.",
	"err.agentTimeout": "Claude did not answer in time.",
	"err.askTimeout": "Nobody answered in time.",
	"err.endedByClaude": "Claude ended the run: {note}",
	"chg.fixTitle": "Proposed fix",
	"chg.changeTitle": "Proposed change",
	"chg.update": "changed",
	"chg.add": "new",
	"chg.remove": "removed",
	"chg.discard": "Discard",
	"chg.apply": "Apply & test",
	"chg.discardedFix": "Fix discarded. {name} stays on v{v}.",
	"chg.discardedChange": "Change discarded. {name} stays on v{v}.",
	"chg.before": "Before",
	"chg.after": "After",
	"data.items": "{n} {n|item|items}",
	"data.extraCols": "+{n} columns in the download",
	"data.csv": "Download CSV",
	"data.json": "JSON",
	"hist.title": "Version history",
	"hist.current": "Current",
	"hist.restore": "Restore v{v}",
	"hist.onlyOne": "Only one version so far. Changes add new versions.",
	"hist.who.you": "You",
	"hist.who.claude": "AI",
	"hist.who.import": "Import",
	"hist.ev.initial": "First version",
	"hist.ev.create": "Created by AI",
	"hist.ev.import": "Imported from {file}",
	"hist.ev.importNoFile": "Imported",
	"hist.ev.update": "Changed “{name}”",
	"hist.ev.add": "Added “{name}”",
	"hist.ev.remove": "Removed “{name}”",
	"hist.ev.more": " and {n} more",
	"hist.ev.restore": "Restored v{from}",
	"br.seePlans": "See plans",
	"acct.title": "Account",
	"acct.free": "Free",
	"acct.pro": "Pro",
	"acct.until": "Pro until {date}",
	"acct.runs.day": "Runs today",
	"acct.runs.month": "Runs this month",
	"acct.runs.year": "Runs this year",
	"acct.steps.day": "Steps run today",
	"acct.steps.month": "Steps run this month",
	"acct.steps.year": "Steps run this year",
	"acct.anonymous": "No account yet",
	"acct.createTitle": "Create a free account",
	"acct.createHint": "Pick a username and password, so you can log in again later and upgrade. Everything you’ve made stays in Chrome.",
	"acct.create": "Create account",
	"acct.trying": "You are trying it without an account",
	"acct.tryingHint": "Create a free account to keep your workflows and run more each day.",
	"acct.createOrLogin": "Create account or log in",
	"acct.details": "Account details",
	"acct.planFree": "Free plan",
	"acct.planLife": "Pro, for life",
	"acct.createOpened": "The page opened in your browser. Come back here when you’re done.",
	"acct.createAgain": "Open the page again",
	"need.runs": "You’ve used today’s runs. Create a free account to keep going; your workflows and runs stay with it.",
	"need.steps": "You’ve used today’s steps. Create a free account to keep going; your workflows and runs stay with it.",
	"need.workflows": "You’ve saved all the workflows you can before signing up. Create a free account to save more; nothing is lost.",
	"need.continue": "Continue",
	"need.message": "I created my account. Please try that again.",
	"acct.workflows": "Workflows",
	"acct.storedIn": "Data stored in",
	"acct.storage.computer": "In Chrome, on this computer",
	"acct.storage.computerNote": "Workflows, runs and results stay in Chrome, in Browser Workflow. Only your plan and how many runs you made are kept with your account.",
	"acct.keepRuns": "The last {n} runs of each workflow are kept",
	"acct.localUsed": "{mb} MB in {n} runs now",
	"acct.localWarn": "Saved runs are taking a lot of space on your computer. Nothing is deleted automatically: delete workflows you no longer need to free space.",
	"acct.upgrade": "Upgrade",
	"acct.limitUpgrade": "Upgrade to Pro to keep going.",
	"acct.tryAgain": "Try again",
	"acct.manage": "Manage plan",
	"acct.copy": "Copy",
	"acct.copied": "Copied",
	"acct.retention": "Runs are kept {n} days",
	"lang.label": "Language",
	"lang.auto": "Auto",
	"lang.en": "English",
	"lang.vi": "Tiếng Việt",
	"runs.title": "Runs",
	"runs.none": "No runs yet.",
	"runs.done": "Done · {n} {n|step|steps}",
	"runs.failedAt": "Failed at step {n} · {name}",
	"runs.stoppedAt": "Stopped at step {n}",
	"runs.waiting": "Waiting for you",
	"runs.waitingClaude": "Waiting for Claude",
	"runs.waitingYou": "Waiting for your answer",
	"runs.runningAt": "Running step {n}",
	"runs.testPassed": "Test passed up to step {n}",
	"runs.test": "test",
	"sr.notReached": "Not reached",
	"sr.skipped": "Skipped",
	"sr.waiting": "Waiting",
	"sr.running": "Running",
	"sr.didntRun": "This step didn’t run.",
	"sr.stepId": "Step id",
	"sr.alt": "Page after step {n}",
	"sr.requests": "Network requests ({n})",
	"error.expired": "This proposal has expired. Ask {ai} to prepare it again.",
	"error.not_found": "Not found. It may have been deleted.",
	"error.limit_runs_day": "You’ve used all {arg} runs of your plan for today. The count starts again at 00:00 UTC.",
	"error.limit_runs_year": "You’ve used all {arg} runs of your plan for this year.",
	"error.limit_steps_day": "Your runs have gone through all {arg} steps of your plan for today. The count starts again at 00:00 UTC.",
	"error.limit_steps_year": "Your runs have gone through all {arg} steps of your plan for this year.",
	"error.limit_workflows": "Your plan allows {arg} saved workflows. Delete one, or upgrade.",
	"error.limit_steps": "Your plan runs workflows of {arg} steps at most. Make this one shorter, or upgrade.",
	"setup.title": "Set up Browser Workflow",
	"setup.stepOf": "Step {n} of {total}",
	"setup.continue": "Continue",
	"setup.firstTitle": "Add your first workflow",
	"setup.importFile": "Import a file",
	"setup.importHint": "A workflow .json shared with you or exported from Browser Workflow",
	"setup.example": "Try an example",
	"setup.exampleHint": "Pick one of the sample workflows and run it",
	"setup.describe": "Describe one",
	"setup.describeHint": "Tell {ai} what to automate",
	"setup.describePh": "e.g. List today’s trending GitHub repos",
	"setup.finish": "Finish",
	"setup.ready": "You’re set up.",
	"setup.extTitle": "Add Browser Workflow to Chrome",
	"setup.extNote": "Workflows run in your own Chrome, in a tab group of their own, so you can keep using Chrome meanwhile.",
	"setup.extOpen": "Open Chrome. If Browser Workflow isn’t in Chrome yet, add it from the Chrome Web Store, then check again.",
	"setup.extGet": "Add to Chrome",
	"setup.extCheck": "Check again",
	"setup.extOk": "Browser Workflow is ready in Chrome.",
	"error.not_running": "Open Chrome to continue: Browser Workflow runs there.",
	"dl.saving": "Saving {name}…",
	"dl.saved": "Saved {name}",
	"dl.show": "Show in folder",
	"dl.gone": "This file is no longer in your Downloads folder.",
	"panel.waiting": "Waiting for your approval",
	"panel.waitingSub": "{n|proposal|proposals} from {ai}",
	"panel.review": "Review",
	"panel.home": "Home",
	"panel.run": "Run",
	"panel.sent": "Sent to {ai}. Switch to {ai} to see it.",
	"panel.noAi": "Open {ai} and ask it to fix this workflow. Copy this and paste it in the chat:",
	"panel.copy": "Copy",
	"panel.copied": "Copied",
	"panel.empty": "No workflows yet. Ask {ai} to make one: describe what to do on a website.",
	"acct.login": "Log in",
	"acct.loginHint": "Already have an account? Log in to it.",
	"acct.logout": "Log out",
	"acct.offline": "Your account could not be reached just now: the plan you last had is shown.",
	"acct.createDone": "I created it",
	"panel.account": "Account",
	"panel.chat": "Chat",
	"chat.prompt": "Use Browser Workflow with me from its side panel in Chrome. Call wait_for_user to listen for my messages there. Do what each message asks, put your short answer to me in reply on your next wait_for_user call, and keep listening until I say stop.",
	"chat.noneTitle": "Claude isn’t connected",
	"chat.noneSub": "Open Claude to build workflows, fix them and talk to it from here.",
	"chat.idleTitle": "Claude stopped listening",
	"chat.use": "Use with Claude",
	"chat.useCode": "Use Claude Code instead",
	"chat.copyPrompt": "Copy the prompt",
	"chat.copied": "Copied",
	"chat.openChat": "Open the chat",
	"chat.waitingTitle": "Waiting for Claude…",
	"chat.step1": "Claude Code opened with a message ready.",
	"chat.step2a": "Press ",
	"chat.step2b": "Send",
	"chat.step2c": " in Claude.",
	"chat.step3": "This panel connects by itself.",
	"chat.warnNote": "Claude may warn you before sending a prompt from a link: that’s normal. If Claude asks for a folder, any folder works. If it asks to allow Browser Workflow, choose Always allow.",
	"chat.nothingOpened": "Nothing opened? Copy the prompt and paste it into Claude.",
	"chat.openAgain": "Open Claude again",
	"chat.liveListening": "Claude is listening",
	"chat.liveWorking": "Claude is working",
	"chat.liveConnected": "Claude is connected",
	"chat.chat": "Chat",
	"chat.title": "Browser Workflow",
	"chat.pillListening": "Listening",
	"chat.pillWorking": "Working",
	"chat.pillConnected": "Connected",
	"chat.pillOff": "Not listening",
	"chat.you": "You",
	"chat.claude": "Claude",
	"chat.empty": "Write to Claude here: ask it to make a workflow, run one or fix one. Type @ to name a workflow, a run or a tab.",
	"chat.working": "Claude is working… ({s} s)",
	"chat.queued": "Waits until Claude is done with the first one",
	"chat.ph": "Write to Claude…  (@ to mention)",
	"chat.phOff": "Claude isn’t listening",
	"chat.send": "Send",
	"chat.stop": "Stop",
	"chat.stopped": "Stopped.",
	"chat.busyClaude": "Claude is working · Stop tells Claude to stop",
	"chat.busyRun": "“{name}” is running · Stop ends the run",
	"chat.busyRunClaude": "“{name}” is running with Claude · Stop ends the run and tells Claude to stop",
	"chat.busyAsk": "“{name}” waits for your answer: answer on its card, or type it here for Claude · Stop ends the run",
	"chat.busyAskCard": "“{name}” waits for your answer on its card · Stop ends the run",
	"chat.mention": "Mention",
	"chat.stoppedTitle": "Claude stopped listening",
	"chat.stoppedSub": "If you stopped it in Claude, ask it there to listen again, or start a new chat.",
	"chat.notDelivered": "Claude didn’t get this: no Claude is connected. Use with Claude first.",
	"chat.pickWorkflows": "Workflows",
	"chat.pickRuns": "Runs",
	"chat.pickTabs": "Open tabs",
	"chat.pickNone": "Nothing matches",
	"chat.cardWaiting": "Waiting for your approval",
	"chat.cardSaved": "You saved “{name}”",
	"chat.cardApplied": "You applied the change to “{name}”",
	"chat.cardDiscarded": "You discarded the proposal for “{name}”",
	"chat.cardExpired": "The proposal for “{name}” expired",
	"chat.cardRunOk": "“{name}” finished",
	"chat.cardRunOkItems": "“{name}” finished · {n} {n|item|items}",
	"chat.cardRunFailed": "“{name}” failed",
	"chat.cardRunStopped": "“{name}” was stopped",
	"chat.cardRunOther": "“{name}”: {status}",
	"chat.openView": "Open",
	"chat.start": "Start with Claude",
	"chat.startSub": "Claude isn’t listening to this panel. Press to open Claude Code and start (you press Send once there).",
	"chat.idleSub": "Claude stopped listening. Start again, or ask it in Claude to listen again.",
	"chat.withCode": "Opens Claude Code",
	"chat.hello": "Hi.",
	"chat.helloSome": "Hi. You have {n} {n|workflow|workflows}.",
	"chat.helloNone": "Hi. You have no workflows yet.",
	"chat.helloLast": "The last run: {name} ({status}).",
	"chat.helloPick": "Write a sentence to start, or pick:",
	"chat.helloPickOff": "Pick one, or start Claude below to ask for anything:",
	"chat.suggList": "List workflows",
	"chat.suggRun": "Run {name}",
	"chat.suggLast": "See the last run",
	"chat.suggNew": "New workflow",
	"chat.suggNewMsg": "I want to make a new workflow.",
	"chat.attach": "Attach files",
	"chat.filesHint": "PDF, images, JSON, CSV, text · up to 20 MB",
	"chat.drop": "Drop files here",
	"chat.fileUp": "Adding…",
	"chat.fileRemove": "Remove {name}",
	"chat.fileType": "{name}: Claude reads PDF, images, JSON, CSV and text files.",
	"chat.fileBig": "{name} is larger than 20 MB.",
	"chat.fileMany": "At most {n} files in one message.",
	"chat.filesOld": "This version of Browser Workflow can’t send files: update it in Chrome.",
	"chat.filesOff": "The Claude listening can’t read files yet: update Browser Workflow in Claude, or the message goes without them.",
	"chat.filesNotSent": "Your message went without its files: the Claude listening can’t read files yet. Update Browser Workflow in Claude.",
	"shown.line": "Shown in the side panel",
	"shown.showHere": "Show here",
	"md.preview": "Preview",
	"md.code": "Code",
	"md.openTab": "Open in a tab",
	"md.copy": "Copy",
	"md.copied": "Copied"
}, ze = {
	en: Re,
	vi: {
		"common.back": "‹ Quay lại",
		"common.cancel": "Huỷ",
		"common.save": "Lưu",
		"common.moreActions": "Thao tác khác",
		"common.showAll": "Xem tất cả ({n})",
		"common.details": "Chi tiết",
		"common.more": "Xem thêm",
		"common.less": "Thu gọn",
		"common.output": "Kết quả",
		"common.loading": "Đang tải…",
		"common.justNow": "vừa xong",
		"status.running": "Đang chạy",
		"status.waiting_manual": "Cần bạn",
		"status.success": "Xong",
		"status.failure": "Lỗi",
		"status.stopped": "Đã dừng",
		"status.waiting_agent": "Đang chờ Claude",
		"status.waiting_user": "Đang chờ bạn",
		"status.never": "Chưa chạy",
		"stepType.navigate": "Mở trang",
		"stepType.delay": "Chờ",
		"stepType.executeXpathCommand": "Thao tác phần tử",
		"stepType.javascript": "JavaScript",
		"stepType.extractData": "Trích xuất dữ liệu",
		"stepType.if": "Điều kiện",
		"stepType.switch": "Rẽ nhánh",
		"stepType.manual": "Bước thủ công",
		"stepType.download": "Tải tệp",
		"stepType.agent": "Hỏi Claude",
		"stepType.ask": "Hỏi bạn",
		"ask.button": "Hỏi {ai}",
		"ask.fix": "Nhờ {ai} sửa",
		"ask.sent": "Đã gửi cho {ai}. Đề xuất sẽ hiện trong cuộc trò chuyện.",
		"ask.again": "Hỏi lại",
		"ask.phEdit": "Bước này cần thay đổi gì?",
		"ask.phFailed": "Không bắt buộc: bạn mong đợi điều gì?",
		"ask.wfTitle": "Thay đổi workflow này",
		"ask.phWorkflow": "Cần làm khác đi thế nào?",
		"ask.draftTitle": "Thay đổi bản nháp này",
		"ask.phDraft": "Cần thay đổi gì trước khi lưu?",
		"ask.runTitle": "Về lần chạy này",
		"ask.phRun": "Sai hoặc thiếu gì?",
		"sug.stableSelector": "Dùng selector ổn định hơn",
		"sug.waitFirst": "Chờ phần tử xuất hiện trước",
		"sug.waitLonger": "Chờ lâu hơn",
		"sug.alsoLink": "Lấy thêm đường dẫn",
		"sug.skipEmpty": "Bỏ qua mục trống",
		"sug.otherUrl": "Dùng URL khác",
		"sug.waitElement": "Chờ phần tử thay vì chờ cố định",
		"sug.explainJs": "Giải thích đoạn này làm gì",
		"sug.explainIf": "Giải thích điều kiện này",
		"sug.explainSwitch": "Giải thích các nhánh",
		"sug.automate": "Thử tự động hoá bước này",
		"sug.otherQuestion": "Hỏi Claude điều khác",
		"sug.askOther": "Hỏi điều khác",
		"sug.fileName": "Đổi tên tệp",
		"sug.otherFile": "Lưu một tệp khác",
		"sug.rowsMissing": "Bị thiếu một số mục",
		"sug.addField": "Thêm một trường",
		"sug.wrongThing": "Bước này làm sai",
		"msg.editStep": "Sửa bước \"{stepId}\" của workflow {id}: {text}",
		"msg.editWorkflow": "Sửa workflow {id}: {text}",
		"msg.editDraft": "Sửa bản nháp workflow: {text}",
		"msg.aboutRun": "Về lần chạy {runId}: {text}",
		"msg.stepOk": "Về bước \"{stepId}\" trong lần chạy {runId}: {text}",
		"msg.stepFailed": "Sửa bước \"{stepId}\" trong lần chạy {runId}. {text}",
		"msg.fixRun": "Sửa lần chạy bị lỗi {runId}.",
		"msg.importFix": "Sửa tệp workflow \"{file}\" bị lỗi khi nhập.",
		"msg.describe": "Tạo một workflow trình duyệt: {text}",
		"msg.setupDone": "Tôi đã thiết lập xong.",
		"lib.title": "Workflow",
		"lib.saved": "Đã lưu {n}",
		"lib.matching": "Khớp với “{q}”",
		"lib.empty": "Chưa có workflow nào. Hãy nhập tệp hoặc mô tả trong cuộc trò chuyện.",
		"lib.filter": "Lọc",
		"lib.noMatch": "Không có kết quả.",
		"lib.import": "Nhập workflow",
		"lib.tooBig": "Tệp lớn hơn 2 MB.",
		"lib.neverRun": "chưa chạy",
		"lib.example": "Mẫu",
		"lib.steps": "{n} bước",
		"wf.stepsTab": "Các bước ({n})",
		"wf.runsTab": "Lần chạy",
		"wf.run": "Chạy",
		"wf.export": "Xuất tệp",
		"wf.history": "Lịch sử phiên bản",
		"wf.hostFromInputs": "URL lấy từ dữ liệu vào",
		"wf.saved": "Đã lưu · v{v}",
		"wf.restored": "Đã khôi phục v{from} thành v{v}",
		"wf.discarded": "Đã bỏ thay đổi · vẫn là v{v}",
		"imp.title": "Nhập “{name}”",
		"imp.cantTitle": "Không nhập được tệp này",
		"imp.site": "Trang web",
		"imp.steps": "Số bước",
		"imp.allValid": "{n} · đều hợp lệ",
		"imp.asksFor": "Cần nhập",
		"imp.exists": "“{id}” đã tồn tại (v{v}). Lưu sẽ thêm thành v{next}.",
		"imp.save": "Lưu workflow",
		"imp.cancelled": "Đã huỷ nhập.",
		"imp.more": "+{n} lỗi khác",
		"imp.err.invalid_json": "Không phải JSON hợp lệ",
		"imp.err.not_object": "Cần một đối tượng workflow",
		"imp.err.missing_field": "Thiếu trường bắt buộc",
		"imp.err.empty_steps": "Cần ít nhất một bước",
		"imp.err.missing_id": "Bước không có id",
		"imp.err.bad_type": "Loại bước không hợp lệ “{arg}”",
		"imp.err.missing_ref": "Trỏ tới bước không tồn tại “{arg}”",
		"imp.err.duplicate_id": "Id bước “{arg}” bị trùng",
		"imp.err.invalid": "Giá trị không hợp lệ: {arg}",
		"draft.sub": "Workflow mới · {host} · {n} bước",
		"draft.inputs": "Dữ liệu vào:",
		"draft.name": "Tên",
		"draft.save": "Lưu",
		"draft.testRun": "Chạy thử",
		"draft.testAgain": "Chạy thử lại",
		"draft.startTest": "Bắt đầu chạy thử",
		"draft.testing": "Chạy thử · chưa lưu",
		"draft.saveHint": "Chưa lưu. Lưu bất cứ lúc nào bạn thấy lần chạy ổn.",
		"setupRun.title": "Chạy {name}",
		"setupRun.sub": "v{v} · {n} bước",
		"setupRun.optional": "(không bắt buộc)",
		"setupRun.more": "Tuỳ chọn khác ({n})",
		"setupRun.required": "Bắt buộc",
		"setupRun.start": "Bắt đầu chạy",
		"setupRun.canChange": "Trong lần chạy này, Claude có được tự sửa workflow không?",
		"setupRun.yes": "Có",
		"setupRun.yesHint": "Claude lưu cách sửa thành phiên bản mới, bạn có thể hoàn tác trong Lịch sử phiên bản",
		"setupRun.no": "Không",
		"setupRun.noHint": "Cách sửa của Claude chờ bạn duyệt",
		"setupRun.pick": "Chọn Có hoặc Không để bắt đầu",
		"run.progress": "{done} / {total} bước",
		"run.testing": "đang thử thay đổi",
		"run.testStop": "dừng thử",
		"run.manual": "{instruction} trong thẻ Browser Workflow trên Chrome, rồi bấm Tiếp tục.",
		"run.waitingClaude": "Đang chờ Claude: {question}",
		"run.waitingClaudeAfter": "Đang chờ Claude, sau khi bước “{name}” bị lỗi: {question}",
		"ask.inRun": "Claude đã làm gì",
		"ask.actions": "{n} thao tác trên trang",
		"ask.refused": "bị chặn",
		"run.atStep": "Đang chạy bước {n}/{total}",
		"run.claudeWorking": "Claude đang làm: {question}",
		"run.claudeActions": "Đã làm {n} thao tác trên trang",
		"run.doneItems": "Xong, {n} kết quả",
		"run.inputs": "Dữ liệu đầu vào",
		"manual.label": "Đến lượt bạn",
		"manual.where": "{instruction} (trong thẻ Browser Workflow trên Chrome)",
		"manual.done": "Tôi đã làm xong",
		"ask.after": "Sau khi bước “{name}” bị lỗi",
		"ask.waiting": "Đang chờ trả lời…",
		"ask.answered": "Claude đã trả lời.",
		"ask.stopped": "Lần chạy đã dừng trước khi Claude trả lời.",
		"form.asks": "Lần chạy hỏi bạn",
		"form.fromClaude": "{ai} hỏi bạn",
		"form.send": "Gửi",
		"form.timeLeft": "Trả lời trong {m} phút",
		"form.ticked": "Đã chọn {n}/{total}",
		"form.all": "Tất cả",
		"form.none": "Bỏ chọn",
		"form.item": "Mục {n}",
		"form.noItems": "Không có gì để chọn.",
		"form.open": "Mở",
		"form.min": "Chọn ít nhất {n}.",
		"form.max": "Chọn tối đa {n}.",
		"form.mustConfirm": "Đánh dấu ô này để tiếp tục.",
		"form.number": "Nhập một số.",
		"form.atLeast": "Ít nhất {n}.",
		"form.atMost": "Tối đa {n}.",
		"form.file": "Chọn tệp",
		"form.fileOther": "Chọn tệp khác",
		"form.fileSending": "Đang thêm {name}…",
		"form.filePath": "Đường dẫn đầy đủ của tệp trên máy này",
		"form.pageNow": "Trang lúc này",
		"form.page": "Câu hỏi",
		"form.htmlInPanel": "Mở bảng bên của Browser Workflow trong Chrome để trả lời.",
		"form.asked": "Bạn đã trả lời",
		"form.noAnswer": "Không có câu trả lời kịp lúc.",
		"form.stopped": "Lần chạy đã dừng trước khi bạn trả lời.",
		"form.noneChosen": "Không chọn gì",
		"form.yes": "Có",
		"form.no": "Không",
		"run.resume": "Tiếp tục",
		"run.stop": "Dừng",
		"run.stopRun": "Dừng chạy",
		"run.done": "Xong · {n} bước",
		"run.items": "đã trích xuất {n} mục",
		"run.changeWorks": "Thay đổi chạy tốt tới bước {n}",
		"run.runFull": "Chạy toàn bộ workflow",
		"run.runAgain": "Chạy lại",
		"run.viewData": "Xem dữ liệu",
		"run.stoppedAt": "Đã dừng ở bước {n}",
		"run.earlier": "{n} bước trước",
		"run.steps": "Các bước ({n})",
		"fail.title": "Lỗi ở bước {n}/{total}",
		"fail.askTitle": "Lỗi khi hỏi Claude",
		"fail.url": "URL",
		"fail.error": "Lỗi",
		"fail.console": "Console",
		"fail.noErrors": "Không có lỗi",
		"fail.sent": "Đã gửi cho {ai}. Cách sửa đề xuất sẽ hiện trong cuộc trò chuyện.",
		"fail.inspecting": "{ai} đang xem lỗi này. Cách sửa đề xuất sẽ hiện bên dưới.",
		"fail.expand": "Phóng to ảnh chụp",
		"fail.collapse": "Thu nhỏ ảnh chụp",
		"fail.shotAlt": "Trang lúc bước {n} bị lỗi",
		"err.notFound": "Không tìm thấy phần tử: {target} (đã chờ {s} giây)",
		"err.timeout": "Hết thời gian chờ sau {s} giây",
		"err.runLimit": "Lần chạy đã vượt giới hạn {m} phút và bị dừng.",
		"err.claudeUnavailable": "Không hỏi được Claude: Claude chưa kết nối.",
		"err.agentTimeout": "Claude không trả lời kịp.",
		"err.askTimeout": "Không ai trả lời kịp.",
		"err.endedByClaude": "Claude đã kết thúc lần chạy: {note}",
		"chg.fixTitle": "Đề xuất sửa lỗi",
		"chg.changeTitle": "Đề xuất thay đổi",
		"chg.update": "đã sửa",
		"chg.add": "mới",
		"chg.remove": "đã xoá",
		"chg.discard": "Bỏ qua",
		"chg.apply": "Áp dụng & chạy thử",
		"chg.discardedFix": "Đã bỏ cách sửa. {name} vẫn là v{v}.",
		"chg.discardedChange": "Đã bỏ thay đổi. {name} vẫn là v{v}.",
		"chg.before": "Trước",
		"chg.after": "Sau",
		"data.items": "{n} mục",
		"data.extraCols": "+{n} cột khác trong tệp tải về",
		"data.csv": "Tải CSV",
		"data.json": "JSON",
		"hist.title": "Lịch sử phiên bản",
		"hist.current": "Hiện tại",
		"hist.restore": "Khôi phục v{v}",
		"hist.onlyOne": "Mới có một phiên bản. Mỗi thay đổi sẽ tạo phiên bản mới.",
		"hist.who.you": "Bạn",
		"hist.who.claude": "AI",
		"hist.who.import": "Nhập tệp",
		"hist.ev.initial": "Phiên bản đầu tiên",
		"hist.ev.create": "AI tạo",
		"hist.ev.import": "Nhập từ {file}",
		"hist.ev.importNoFile": "Đã nhập",
		"hist.ev.update": "Sửa “{name}”",
		"hist.ev.add": "Thêm “{name}”",
		"hist.ev.remove": "Xoá “{name}”",
		"hist.ev.more": " và {n} thay đổi khác",
		"hist.ev.restore": "Khôi phục v{from}",
		"br.seePlans": "Xem các gói",
		"acct.title": "Tài khoản",
		"acct.free": "Miễn phí",
		"acct.pro": "Pro",
		"acct.until": "Pro đến {date}",
		"acct.runs.day": "Lần chạy hôm nay",
		"acct.runs.month": "Lần chạy tháng này",
		"acct.runs.year": "Lần chạy năm nay",
		"acct.steps.day": "Số bước đã chạy hôm nay",
		"acct.steps.month": "Số bước đã chạy tháng này",
		"acct.steps.year": "Số bước đã chạy năm nay",
		"acct.anonymous": "Chưa có tài khoản",
		"acct.createTitle": "Tạo tài khoản miễn phí",
		"acct.createHint": "Chọn tên đăng nhập và mật khẩu để sau này đăng nhập lại và nâng cấp. Mọi thứ bạn đã tạo vẫn ở trong Chrome.",
		"acct.create": "Tạo tài khoản",
		"acct.trying": "Bạn đang dùng thử, chưa có tài khoản",
		"acct.tryingHint": "Tạo tài khoản miễn phí để giữ các workflow và chạy được nhiều hơn mỗi ngày.",
		"acct.createOrLogin": "Tạo tài khoản hoặc đăng nhập",
		"acct.details": "Chi tiết tài khoản",
		"acct.planFree": "Gói Miễn phí",
		"acct.planLife": "Pro, trọn đời",
		"acct.createOpened": "Trang đã mở trong trình duyệt. Quay lại đây khi bạn làm xong.",
		"acct.createAgain": "Mở lại trang",
		"need.runs": "Bạn đã dùng hết lần chạy của hôm nay. Hãy tạo tài khoản miễn phí để tiếp tục; workflow và các lần chạy vẫn được giữ.",
		"need.steps": "Bạn đã dùng hết số bước của hôm nay. Hãy tạo tài khoản miễn phí để tiếp tục; workflow và các lần chạy vẫn được giữ.",
		"need.workflows": "Bạn đã lưu hết số workflow được phép trước khi đăng ký. Hãy tạo tài khoản miễn phí để lưu thêm; không mất gì cả.",
		"need.continue": "Tiếp tục",
		"need.message": "Tôi đã tạo tài khoản. Hãy thử lại giúp tôi.",
		"acct.workflows": "Workflow",
		"acct.storedIn": "Dữ liệu lưu tại",
		"acct.storage.computer": "Trong Chrome, trên máy tính này",
		"acct.storage.computerNote": "Workflow, lần chạy và kết quả được giữ trong Chrome, trong Browser Workflow. Tài khoản chỉ lưu gói của bạn và số lần bạn đã chạy.",
		"acct.keepRuns": "Giữ {n} lần chạy gần nhất của mỗi workflow",
		"acct.localUsed": "Hiện có {mb} MB trong {n} lần chạy",
		"acct.localWarn": "Các lần chạy đã lưu đang chiếm nhiều dung lượng trên máy của bạn. Không có gì bị xoá tự động: hãy xoá những workflow không còn dùng để giải phóng dung lượng.",
		"acct.upgrade": "Nâng cấp",
		"acct.limitUpgrade": "Nâng cấp lên Pro để tiếp tục.",
		"acct.tryAgain": "Thử lại",
		"acct.manage": "Quản lý gói",
		"acct.copy": "Sao chép",
		"acct.copied": "Đã sao chép",
		"acct.retention": "Lần chạy được giữ {n} ngày",
		"lang.label": "Ngôn ngữ",
		"lang.auto": "Tự động",
		"lang.en": "English",
		"lang.vi": "Tiếng Việt",
		"runs.title": "Lần chạy",
		"runs.none": "Chưa có lần chạy nào.",
		"runs.done": "Xong · {n} bước",
		"runs.failedAt": "Lỗi ở bước {n} · {name}",
		"runs.stoppedAt": "Dừng ở bước {n}",
		"runs.waiting": "Đang chờ bạn",
		"runs.waitingClaude": "Đang chờ Claude",
		"runs.waitingYou": "Đang chờ bạn trả lời",
		"runs.runningAt": "Đang chạy bước {n}",
		"runs.testPassed": "Chạy thử tốt tới bước {n}",
		"runs.test": "chạy thử",
		"sr.notReached": "Chưa tới",
		"sr.skipped": "Bỏ qua",
		"sr.waiting": "Đang chờ",
		"sr.running": "Đang chạy",
		"sr.didntRun": "Bước này chưa chạy.",
		"sr.stepId": "Id bước",
		"sr.alt": "Trang sau bước {n}",
		"sr.requests": "Yêu cầu mạng ({n})",
		"error.expired": "Đề xuất này đã hết hạn. Hãy nhờ {ai} chuẩn bị lại.",
		"error.not_found": "Không tìm thấy. Có thể đã bị xoá.",
		"error.limit_runs_day": "Bạn đã dùng hết {arg} lần chạy của gói trong hôm nay. Số lần chạy được tính lại lúc 00:00 UTC.",
		"error.limit_runs_year": "Bạn đã dùng hết {arg} lần chạy của gói trong năm nay.",
		"error.limit_steps_day": "Các lần chạy của bạn đã đi hết {arg} bước của gói trong hôm nay. Số bước được tính lại lúc 00:00 UTC.",
		"error.limit_steps_year": "Các lần chạy của bạn đã đi hết {arg} bước của gói trong năm nay.",
		"error.limit_workflows": "Gói của bạn cho phép {arg} workflow đã lưu. Hãy xoá bớt, hoặc nâng cấp.",
		"error.limit_steps": "Gói của bạn chạy workflow tối đa {arg} bước. Hãy rút gọn workflow này, hoặc nâng cấp.",
		"setup.title": "Thiết lập Browser Workflow",
		"setup.stepOf": "Bước {n}/{total}",
		"setup.continue": "Tiếp tục",
		"setup.firstTitle": "Thêm workflow đầu tiên",
		"setup.importFile": "Nhập từ tệp",
		"setup.importHint": "Tệp workflow .json được chia sẻ hoặc xuất từ Browser Workflow",
		"setup.example": "Dùng thử ví dụ",
		"setup.exampleHint": "Chọn một workflow mẫu rồi chạy thử",
		"setup.describe": "Mô tả workflow",
		"setup.describeHint": "Nói với {ai} việc cần tự động hoá",
		"setup.describePh": "VD: Lấy các repo GitHub đang thịnh hành hôm nay",
		"setup.finish": "Hoàn tất",
		"setup.ready": "Đã thiết lập xong.",
		"setup.extTitle": "Thêm Browser Workflow vào Chrome",
		"setup.extNote": "Workflow chạy trong Chrome của bạn, trong một nhóm thẻ riêng, nên bạn vẫn dùng Chrome bình thường trong lúc chạy.",
		"setup.extOpen": "Hãy mở Chrome. Nếu Chrome chưa có Browser Workflow, hãy thêm từ Chrome Web Store rồi kiểm tra lại.",
		"setup.extGet": "Thêm vào Chrome",
		"setup.extCheck": "Kiểm tra lại",
		"setup.extOk": "Browser Workflow đã sẵn sàng trong Chrome.",
		"error.not_running": "Hãy mở Chrome để tiếp tục: Browser Workflow chạy trong Chrome.",
		"dl.saving": "Đang lưu {name}…",
		"dl.saved": "Đã lưu {name}",
		"dl.show": "Mở thư mục",
		"dl.gone": "Tệp này không còn trong thư mục Tải về.",
		"panel.waiting": "Đang chờ bạn duyệt",
		"panel.waitingSub": "{n} đề xuất từ {ai}",
		"panel.review": "Xem",
		"panel.home": "Trang chính",
		"panel.run": "Chạy",
		"panel.sent": "Đã gửi cho {ai}. Hãy chuyển sang {ai} để xem.",
		"panel.noAi": "Hãy mở {ai} và nhờ sửa workflow này. Sao chép đoạn này rồi dán vào cuộc trò chuyện:",
		"panel.copy": "Sao chép",
		"panel.copied": "Đã sao chép",
		"panel.empty": "Chưa có workflow nào. Hãy nhờ {ai} tạo: mô tả việc cần làm trên một trang web.",
		"acct.login": "Đăng nhập",
		"acct.loginHint": "Đã có tài khoản? Đăng nhập vào tài khoản đó.",
		"acct.logout": "Đăng xuất",
		"acct.offline": "Hiện chưa kết nối được tới tài khoản của bạn: đang hiển thị gói gần nhất bạn có.",
		"acct.createDone": "Tôi đã tạo xong",
		"panel.account": "Tài khoản",
		"panel.chat": "Khung chat",
		"chat.prompt": "Hãy dùng Browser Workflow cùng tôi từ bảng bên của nó trong Chrome. Gọi wait_for_user để nghe tin nhắn của tôi ở đó. Làm theo từng tin nhắn, đưa câu trả lời ngắn cho tôi vào reply ở lần gọi wait_for_user tiếp theo, và tiếp tục nghe cho đến khi tôi bảo dừng.",
		"chat.noneTitle": "Claude chưa được kết nối",
		"chat.noneSub": "Mở Claude để tạo, sửa workflow và trò chuyện với Claude ngay tại đây.",
		"chat.idleTitle": "Claude đã ngừng nghe",
		"chat.use": "Dùng với Claude",
		"chat.useCode": "Dùng Claude Code thay thế",
		"chat.copyPrompt": "Sao chép lời nhắn",
		"chat.copied": "Đã sao chép",
		"chat.openChat": "Mở cuộc trò chuyện",
		"chat.waitingTitle": "Đang chờ Claude…",
		"chat.step1": "Claude Code đã mở với một tin nhắn soạn sẵn.",
		"chat.step2a": "Bấm ",
		"chat.step2b": "Gửi",
		"chat.step2c": " trong Claude.",
		"chat.step3": "Bảng này sẽ tự kết nối.",
		"chat.warnNote": "Claude có thể cảnh báo trước khi gửi lời nhắn mở từ một liên kết: điều đó bình thường. Nếu Claude hỏi chọn thư mục, thư mục nào cũng được. Nếu nó hỏi có cho phép Browser Workflow không, hãy chọn Luôn cho phép.",
		"chat.nothingOpened": "Không thấy gì mở ra? Sao chép lời nhắn rồi dán vào Claude.",
		"chat.openAgain": "Mở lại Claude",
		"chat.liveListening": "Claude đang nghe",
		"chat.liveWorking": "Claude đang làm",
		"chat.liveConnected": "Claude đã kết nối",
		"chat.chat": "Trò chuyện",
		"chat.title": "Browser Workflow",
		"chat.pillListening": "Đang nghe",
		"chat.pillWorking": "Đang làm",
		"chat.pillConnected": "Đã kết nối",
		"chat.pillOff": "Không nghe",
		"chat.you": "Bạn",
		"chat.claude": "Claude",
		"chat.empty": "Nhắn cho Claude ở đây: nhờ tạo, chạy hoặc sửa một workflow. Gõ @ để nhắc đến một workflow, một lần chạy hoặc một tab.",
		"chat.working": "Claude đang làm… ({s} giây)",
		"chat.queued": "Sẽ đến Claude khi nó làm xong tin nhắn trước",
		"chat.ph": "Nhắn cho Claude…  (@ để nhắc đến)",
		"chat.phOff": "Claude không nghe",
		"chat.send": "Gửi",
		"chat.stop": "Dừng",
		"chat.stopped": "Đã dừng.",
		"chat.busyClaude": "Claude đang làm · Dừng để bảo Claude dừng lại",
		"chat.busyRun": "“{name}” đang chạy · Dừng để dừng lượt chạy",
		"chat.busyRunClaude": "“{name}” đang chạy cùng Claude · Dừng để dừng lượt chạy và bảo Claude dừng lại",
		"chat.busyAsk": "“{name}” đang chờ bạn trả lời: trả lời trên thẻ, hoặc gõ vào đây cho Claude · Dừng để dừng lượt chạy",
		"chat.busyAskCard": "“{name}” đang chờ bạn trả lời trên thẻ · Dừng để dừng lượt chạy",
		"chat.mention": "Nhắc đến",
		"chat.stoppedTitle": "Claude đã ngừng nghe",
		"chat.stoppedSub": "Nếu bạn đã dừng Claude, hãy nhờ Claude nghe lại ở đó, hoặc mở cuộc trò chuyện mới.",
		"chat.notDelivered": "Claude chưa nhận được tin này: chưa có Claude nào kết nối. Hãy bấm Dùng với Claude trước.",
		"chat.pickWorkflows": "Workflow",
		"chat.pickRuns": "Lần chạy",
		"chat.pickTabs": "Tab đang mở",
		"chat.pickNone": "Không có kết quả",
		"chat.cardWaiting": "Đang chờ bạn duyệt",
		"chat.cardSaved": "Bạn đã lưu “{name}”",
		"chat.cardApplied": "Bạn đã áp dụng thay đổi cho “{name}”",
		"chat.cardDiscarded": "Bạn đã bỏ đề xuất cho “{name}”",
		"chat.cardExpired": "Đề xuất cho “{name}” đã hết hạn",
		"chat.cardRunOk": "“{name}” đã chạy xong",
		"chat.cardRunOkItems": "“{name}” đã chạy xong · {n} mục",
		"chat.cardRunFailed": "“{name}” bị lỗi",
		"chat.cardRunStopped": "“{name}” đã bị dừng",
		"chat.cardRunOther": "“{name}”: {status}",
		"chat.openView": "Mở",
		"chat.start": "Bắt đầu với Claude",
		"chat.startSub": "Claude chưa nghe panel này. Bấm để mở Claude Code và bắt đầu (bạn bấm Gửi một lần ở đó).",
		"chat.idleSub": "Claude đã ngừng nghe. Bắt đầu lại, hoặc nhờ Claude nghe lại ngay trong Claude.",
		"chat.withCode": "Mở bằng Claude Code",
		"chat.hello": "Chào bạn.",
		"chat.helloSome": "Chào bạn. Bạn có {n} workflow.",
		"chat.helloNone": "Chào bạn. Bạn chưa có workflow nào.",
		"chat.helloLast": "Lần chạy gần nhất: {name} ({status}).",
		"chat.helloPick": "Gõ một câu để bắt đầu, hoặc chọn:",
		"chat.helloPickOff": "Chọn một mục, hoặc bắt đầu với Claude bên dưới để nhờ bất cứ việc gì:",
		"chat.suggList": "Liệt kê workflow",
		"chat.suggRun": "Chạy {name}",
		"chat.suggLast": "Xem lần chạy cuối",
		"chat.suggNew": "Tạo workflow mới",
		"chat.suggNewMsg": "Mình muốn tạo một workflow mới.",
		"chat.attach": "Đính kèm file",
		"chat.filesHint": "PDF, ảnh, JSON, CSV, text · tối đa 20 MB",
		"chat.drop": "Thả file vào đây",
		"chat.fileUp": "Đang thêm…",
		"chat.fileRemove": "Bỏ {name}",
		"chat.fileType": "{name}: Claude đọc được file PDF, ảnh, JSON, CSV và text.",
		"chat.fileBig": "{name} lớn hơn 20 MB.",
		"chat.fileMany": "Tối đa {n} file cho một tin nhắn.",
		"chat.filesOld": "Phiên bản Browser Workflow này chưa gửi được file: hãy cập nhật nó trong Chrome.",
		"chat.filesOff": "Claude đang nghe chưa đọc được file: hãy cập nhật Browser Workflow trong Claude, nếu không tin nhắn sẽ gửi không kèm file.",
		"chat.filesNotSent": "Tin nhắn đã gửi nhưng không kèm file: Claude đang nghe chưa đọc được file. Hãy cập nhật Browser Workflow trong Claude.",
		"shown.line": "Đã hiện trong bảng bên",
		"shown.showHere": "Hiện ở đây",
		"md.preview": "Xem trước",
		"md.code": "Mã",
		"md.openTab": "Mở trong tab mới",
		"md.copy": "Sao chép",
		"md.copied": "Đã sao chép"
	}
};
function Be(e, t = "en") {
	let n = (e ?? "").toLowerCase();
	return n.includes("claude") ? {
		kind: "claude",
		ai: "Claude"
	} : /chatgpt|codex|openai/.test(n) ? {
		kind: "other",
		ai: "ChatGPT"
	} : n.includes("antigravity") ? {
		kind: "other",
		ai: "Antigravity"
	} : n.includes("gemini") ? {
		kind: "other",
		ai: "Gemini"
	} : {
		kind: "unknown",
		ai: t === "vi" ? "AI của bạn" : "your AI app"
	};
}
function Ve(e, t = Be(void 0, e).ai) {
	let n = ze[e];
	return (e, r = {}) => (n[e] ?? Re[e]).replace(/\{(\w+)(?:\|([^|}]*)\|([^}]*))?\}/g, (e, n, i, a) => {
		let o = n === "ai" && r.ai === void 0 ? t : r[n];
		return i === void 0 ? o === void 0 ? "" : String(o) : Number(o) === 1 ? i : a ?? "";
	});
}
function He(e, t) {
	return e === "en" || e === "vi" ? e : (t || (typeof navigator < "u" ? navigator.language : "") || "en").toLowerCase().startsWith("vi") ? "vi" : "en";
}
function Ue(e, t) {
	let n = Be(t, e), r = Ve(e, n.ai), i = new Intl.RelativeTimeFormat(e, {
		numeric: "auto",
		style: "short"
	}), a = new Intl.NumberFormat(e, { maximumFractionDigits: 1 });
	return {
		lang: e,
		host: n,
		t: r,
		ago(e) {
			let t = Math.round((Date.parse(e) - Date.now()) / 1e3), n = Math.abs(t);
			return n < 60 ? r("common.justNow") : n < 3600 ? i.format(Math.round(t / 60), "minute") : n < 86400 ? i.format(Math.round(t / 3600), "hour") : i.format(Math.round(t / 86400), "day");
		},
		dur(e) {
			return e === void 0 ? "" : e < 1e3 ? `${e} ms` : `${a.format(e / 1e3)} s`;
		}
	};
}
var We = ge(Ue("en")), L = () => Ae(We), Ge = 0;
Array.isArray;
function R(e, n, r, i, a, o) {
	n ||= {};
	var s, c, l = n;
	if ("ref" in l) for (c in l = {}, n) c == "ref" ? s = n[c] : l[c] = n[c];
	var u = {
		type: e,
		props: l,
		key: r,
		ref: s,
		__k: null,
		__: null,
		__b: 0,
		__e: null,
		__c: null,
		constructor: void 0,
		__v: --Ge,
		__i: -1,
		__u: 0,
		__source: a,
		__self: o
	};
	if (typeof e == "function" && (s = e.defaultProps)) for (c in s) l[c] === void 0 && (l[c] = s[c]);
	return t.vnode && t.vnode(u), u;
}
// ui/components.tsx
var Ke = ge(null), z = () => Ae(Ke), B = (e, t = 16) => /* @__PURE__ */ R("svg", {
	width: t,
	height: t,
	viewBox: "0 0 16 16",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "1.6",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true",
	children: e
}), V = {
	check: () => B(/* @__PURE__ */ R("path", { d: "M3.5 8.5l3 3 6-7" })),
	x: () => B(/* @__PURE__ */ R("path", { d: "M4.5 4.5l7 7M11.5 4.5l-7 7" })),
	chevron: () => B(/* @__PURE__ */ R("path", { d: "M6 4l4 4-4 4" }), 14),
	more: () => B(/* @__PURE__ */ R("g", {
		fill: "currentColor",
		stroke: "none",
		children: [
			/* @__PURE__ */ R("circle", {
				cx: "3.5",
				cy: "8",
				r: "1.3"
			}),
			/* @__PURE__ */ R("circle", {
				cx: "8",
				cy: "8",
				r: "1.3"
			}),
			/* @__PURE__ */ R("circle", {
				cx: "12.5",
				cy: "8",
				r: "1.3"
			})
		]
	})),
	spinner: () => /* @__PURE__ */ R("svg", {
		class: "spin",
		width: "16",
		height: "16",
		viewBox: "0 0 16 16",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": "1.8",
		"stroke-linecap": "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ R("path", { d: "M8 2a6 6 0 1 1-6 6" })
	}),
	pause: () => B(/* @__PURE__ */ R("path", { d: "M6 4v8M10 4v8" })),
	circle: () => B(/* @__PURE__ */ R("circle", {
		cx: "8",
		cy: "8",
		r: "4.5"
	})),
	skip: () => B(/* @__PURE__ */ R("path", { d: "M4 8h8" })),
	alert: () => B(/* @__PURE__ */ R(S, { children: [/* @__PURE__ */ R("path", { d: "M8 2.5l6 11H2z" }), /* @__PURE__ */ R("path", { d: "M8 7v2.5M8 11.6v.1" })] })),
	upload: () => B(/* @__PURE__ */ R("path", { d: "M8 11V3M4.5 6.5L8 3l3.5 3.5M3 13h10" })),
	plus: () => B(/* @__PURE__ */ R("path", { d: "M8 3v10M3 8h10" })),
	person: () => B(/* @__PURE__ */ R(S, { children: [/* @__PURE__ */ R("circle", {
		cx: "8",
		cy: "5.5",
		r: "2.5"
	}), /* @__PURE__ */ R("path", { d: "M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" })] })),
	play: () => B(/* @__PURE__ */ R("path", { d: "M5 3.5v9l7-4.5z" })),
	sparkle: () => B(/* @__PURE__ */ R("path", { d: "M8 2.5l1.3 3.2 3.2 1.3-3.2 1.3L8 11.5 6.7 8.3 3.5 7l3.2-1.3zM12.5 11l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" })),
	back: () => B(/* @__PURE__ */ R("path", { d: "M10 4L6 8l4 4" }), 14),
	navigate: () => B(/* @__PURE__ */ R(S, { children: [/* @__PURE__ */ R("circle", {
		cx: "8",
		cy: "8",
		r: "5.5"
	}), /* @__PURE__ */ R("path", { d: "M2.5 8h11M8 2.5c1.8 1.8 1.8 9.2 0 11M8 2.5c-1.8 1.8-1.8 9.2 0 11" })] })),
	executeXpathCommand: () => B(/* @__PURE__ */ R("path", { d: "M4 3l8 4.2-3.6 1.1L7 12z" })),
	javascript: () => B(/* @__PURE__ */ R("path", { d: "M6 4c-1.5 0-1.5 1-1.5 2S4 8 3 8c1 0 1.5 0 1.5 2s0 2 1.5 2M10 4c1.5 0 1.5 1 1.5 2s.5 2 1.5 2c-1 0-1.5 0-1.5 2s0 2-1.5 2" })),
	extractData: () => B(/* @__PURE__ */ R(S, { children: [/* @__PURE__ */ R("rect", {
		x: "2.5",
		y: "3",
		width: "11",
		height: "10",
		rx: "1.5"
	}), /* @__PURE__ */ R("path", { d: "M2.5 6.5h11M6.5 6.5V13" })] })),
	if: () => B(/* @__PURE__ */ R(S, { children: [
		/* @__PURE__ */ R("circle", {
			cx: "4",
			cy: "4",
			r: "1.5"
		}),
		/* @__PURE__ */ R("circle", {
			cx: "12",
			cy: "4",
			r: "1.5"
		}),
		/* @__PURE__ */ R("circle", {
			cx: "8",
			cy: "12.5",
			r: "1.5"
		}),
		/* @__PURE__ */ R("path", { d: "M8 11V8.5L4 5.5M8 8.5l4-3" })
	] })),
	switch: () => B(/* @__PURE__ */ R(S, { children: [/* @__PURE__ */ R("circle", {
		cx: "3.5",
		cy: "8",
		r: "1.5"
	}), /* @__PURE__ */ R("path", { d: "M5 8h2.5M7.5 8l5-4M7.5 8h5M7.5 8l5 4" })] })),
	delay: () => B(/* @__PURE__ */ R(S, { children: [/* @__PURE__ */ R("circle", {
		cx: "8",
		cy: "8",
		r: "5.5"
	}), /* @__PURE__ */ R("path", { d: "M8 5v3.2l2 1.3" })] })),
	download: () => B(/* @__PURE__ */ R("path", { d: "M8 3v7.5M4.5 7L8 10.5 11.5 7M3 13h10" })),
	agent: () => B(/* @__PURE__ */ R(S, { children: [/* @__PURE__ */ R("path", { d: "M3 4.5A1.5 1.5 0 0 1 4.5 3h7A1.5 1.5 0 0 1 13 4.5v5a1.5 1.5 0 0 1-1.5 1.5H7l-3 2.5V11h0A1 1 0 0 1 3 10z" }), /* @__PURE__ */ R("path", { d: "M8 5.2l.5 1.3 1.3.5-1.3.5L8 8.8l-.5-1.3-1.3-.5 1.3-.5z" })] })),
	ask: () => B(/* @__PURE__ */ R(S, { children: [/* @__PURE__ */ R("rect", {
		x: "2.5",
		y: "2.5",
		width: "11",
		height: "11",
		rx: "1.5"
	}), /* @__PURE__ */ R("path", { d: "M5 8l2 2 4-4.5" })] })),
	manual: () => B(/* @__PURE__ */ R("path", { d: "M5.5 8V4.2a1 1 0 0 1 2 0V7.5M7.5 7V3.2a1 1 0 0 1 2 0V7.5M9.5 7.5V4.5a1 1 0 0 1 2 0V9c0 2.5-1.5 4.5-4 4.5-1.8 0-2.7-.8-3.7-2.3L2.6 8.7a1 1 0 0 1 1.6-1.1l1.3 1.4" }))
};
function qe({ type: e }) {
	let { t } = L();
	return /* @__PURE__ */ R("span", {
		class: "st pending",
		title: t(`stepType.${e}`),
		children: V[e]()
	});
}
function Je({ status: e }) {
	let { t } = L();
	return /* @__PURE__ */ R("span", {
		class: `pill ${{
			running: "run",
			waiting_manual: "warn",
			waiting_agent: "warn",
			waiting_user: "warn",
			success: "ok",
			failure: "bad",
			stopped: "muted"
		}[e]}`,
		children: t(`status.${e}`)
	});
}
function Ye({ status: e }) {
	let { t } = L();
	return /* @__PURE__ */ R("span", {
		class: `dot ${e === "success" ? "ok" : e === "failure" ? "bad" : e === "running" ? "run" : e === "waiting_manual" || e === "waiting_agent" || e === "waiting_user" ? "warn" : ""}`,
		title: t(e ? `status.${e}` : "status.never")
	});
}
function H({ title: e, sub: t, right: n }) {
	let r = z(), { t: i } = L();
	return /* @__PURE__ */ R(S, { children: [r.canBack && /* @__PURE__ */ R("button", {
		class: "back",
		onClick: r.back,
		children: i("common.back")
	}), /* @__PURE__ */ R("div", {
		class: "hd",
		children: [/* @__PURE__ */ R("div", {
			class: "hd-main",
			children: [/* @__PURE__ */ R("h1", {
				class: "title",
				children: e
			}), t && /* @__PURE__ */ R("div", {
				class: "sub",
				children: t
			})]
		}), n]
	})] });
}
function Xe({ label: e, children: t, initial: n = !1 }) {
	let [r, i] = P(n);
	return /* @__PURE__ */ R(S, { children: [/* @__PURE__ */ R("button", {
		class: "disclosure",
		"aria-expanded": r,
		onClick: () => i(!r),
		children: [V.chevron(), e]
	}), r && t] });
}
function Ze({ items: e }) {
	let [t, n] = P(!1), { t: r } = L();
	return /* @__PURE__ */ R("div", {
		class: "menu",
		children: [/* @__PURE__ */ R("button", {
			class: "icon-btn",
			"aria-label": r("common.moreActions"),
			"aria-expanded": t,
			onClick: () => n(!t),
			children: V.more()
		}), t && /* @__PURE__ */ R("div", {
			class: "menu-pop",
			role: "menu",
			onMouseLeave: () => n(!1),
			children: e.map((e) => /* @__PURE__ */ R("button", {
				role: "menuitem",
				onClick: () => {
					n(!1), e.onClick();
				},
				children: e.label
			}))
		})]
	});
}
function Qe({ runId: e, stepId: t, alt: n }) {
	let r = z(), { t: i } = L(), [a, o] = P(), [s, c] = P(!1);
	return F(() => {
		let n = !0;
		return o(void 0), r.bridge.call("ui_get_screenshot", {
			runId: e,
			stepId: t
		}).then((e) => {
			n && !e.isError && e.payload.dataUrl && o(e.payload.dataUrl);
		}).catch(() => {}), () => {
			n = !1;
		};
	}, [e, t]), a ? /* @__PURE__ */ R("button", {
		class: `shot${s ? " open" : ""}`,
		onClick: () => c(!s),
		"aria-label": i(s ? "fail.collapse" : "fail.expand"),
		children: /* @__PURE__ */ R("img", {
			src: a,
			alt: n
		})
	}) : null;
}
function U({ kind: e, children: t }) {
	let n = e === "ok" ? V.check() : e === "info" ? V.circle() : V.alert();
	return /* @__PURE__ */ R("div", {
		class: `note ${e}`,
		role: e === "bad" ? "alert" : "status",
		children: [n, /* @__PURE__ */ R("div", { children: t })]
	});
}
function W({ onClick: e, children: t, primary: n, ghost: r, disabled: i, "aria-label": a }) {
	let o = z(), [s, c] = P(!1);
	return /* @__PURE__ */ R("button", {
		class: `btn${n ? " primary" : ""}${r ? " ghost" : ""}`,
		"aria-label": a,
		disabled: s || i,
		onClick: async () => {
			c(!0);
			try {
				await o.lock(e);
			} finally {
				c(!1);
			}
		},
		children: [s && V.spinner(), t]
	});
}
async function $e(e, t, n) {
	return n && await e.updateContext(n).catch(() => {}), await e.sendMessage(t) ?? void 0;
}
function et({ result: e, again: t }) {
	let { t: n } = L(), [r, i] = P(!1), a = t && /* @__PURE__ */ R(S, { children: [" ", /* @__PURE__ */ R("button", {
		class: "link",
		onClick: t,
		children: n("ask.again")
	})] });
	return e ? e.delivered ? /* @__PURE__ */ R(U, {
		kind: "info",
		children: [n("panel.sent"), a]
	}) : /* @__PURE__ */ R("div", {
		class: "note info",
		style: "flex-direction:column;align-items:stretch;gap:8px",
		children: [/* @__PURE__ */ R("div", { children: n("panel.noAi") }), /* @__PURE__ */ R("div", {
			style: "display:flex;gap:6px",
			children: [/* @__PURE__ */ R("input", {
				class: "input",
				readOnly: !0,
				value: e.text,
				onFocus: (e) => e.target.select(),
				"aria-label": n("panel.copy")
			}), /* @__PURE__ */ R("button", {
				class: "btn",
				onClick: async () => {
					try {
						await navigator.clipboard.writeText(e.text), i(!0);
					} catch {}
				},
				children: n(r ? "panel.copied" : "panel.copy")
			})]
		})]
	}) : /* @__PURE__ */ R(U, {
		kind: "info",
		children: [n("ask.sent"), a]
	});
}
function tt({ message: e, context: t, placeholder: n, suggestions: r = [], label: i, allowEmpty: a = !1, heading: o }) {
	let s = z(), { t: c } = L(), [l, u] = P(""), [d, f] = P();
	if (d) return /* @__PURE__ */ R(et, {
		result: d.result,
		again: () => {
			u(""), f(void 0);
		}
	});
	let p = async () => {
		f({ result: await $e(s.bridge, e(l.trim()), t) });
	};
	return /* @__PURE__ */ R("div", {
		class: `ask${o ? " ask-view" : ""}`,
		children: [
			o && /* @__PURE__ */ R("div", {
				class: "ask-title",
				children: o
			}),
			r.length > 0 && !l && /* @__PURE__ */ R("div", {
				class: "chips",
				children: r.map((e) => /* @__PURE__ */ R("button", {
					class: "chip",
					onClick: () => u(e),
					children: e
				}))
			}),
			/* @__PURE__ */ R("div", {
				class: "ask-row",
				children: [/* @__PURE__ */ R("input", {
					class: "input",
					value: l,
					placeholder: n,
					"aria-label": n,
					onInput: (e) => u(e.target.value),
					onKeyDown: (e) => {
						e.key === "Enter" && (l.trim() || a) && p();
					}
				}), /* @__PURE__ */ R(W, {
					primary: !o,
					disabled: !l.trim() && !a,
					onClick: p,
					children: [V.sparkle(), i ?? c("ask.button")]
				})]
			})
		]
	});
}
function G({ children: e, lines: t = 3, block: n, class: r = "" }) {
	let { t: i } = L(), a = I(null), [o, s] = P(!1), [c, l] = P(!1);
	return Oe(() => {
		let e = a.current;
		if (!e || o) return;
		let t = () => l(e.scrollHeight > e.clientHeight + 2);
		if (t(), typeof ResizeObserver > "u") return;
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, [o, e]), /* @__PURE__ */ R("div", {
		class: `clamp-wrap ${r}`,
		children: [/* @__PURE__ */ R("div", {
			ref: a,
			class: `clamp${n ? " block" : ""}${o ? " open" : ""}${c && !o ? " over" : ""}`,
			style: { "--clamp-lines": String(t) },
			children: e
		}), (c || o) && /* @__PURE__ */ R("button", {
			type: "button",
			class: "link clamp-more",
			onClick: (e) => {
				e.preventDefault(), e.stopPropagation(), s(!o);
			},
			children: i(o ? "common.less" : "common.more")
		})]
	});
}
// ui/views/library.tsx
var nt = 5;
function rt() {
	let e = z(), { t } = L(), n = I(null), [r, i] = P();
	async function a(r) {
		let a = r.target.files?.[0];
		if (!a) return;
		if (i(void 0), a.size > 2e6) return i(t("lib.tooBig"));
		let o = await a.text();
		await e.open("import_workflow", {
			json: o,
			fileName: a.name
		}, "push"), n.current && (n.current.value = "");
	}
	return {
		pick: () => n.current?.click(),
		input: /* @__PURE__ */ R("input", {
			ref: n,
			type: "file",
			accept: ".json,application/json",
			class: "sr",
			onChange: a,
			tabIndex: -1
		}),
		error: r
	};
}
function it({ workflows: e, query: t }) {
	let n = z(), { t: r, ago: i } = L(), [a, o] = P(!1), [s, c] = P(""), l = rt(), u = n.bridge.surface === "panel", d = s.toLowerCase(), f = e.filter((e) => !d || `${e.name} ${e.host}`.toLowerCase().includes(d)), p = a ? f : f.slice(0, nt);
	return /* @__PURE__ */ R("div", {
		class: "w",
		children: [
			/* @__PURE__ */ R(H, {
				title: r("lib.title"),
				sub: t ? r("lib.matching", { q: t }) : r("lib.saved", { n: e.length })
			}),
			e.length === 0 ? /* @__PURE__ */ R("div", {
				class: "empty",
				children: /* @__PURE__ */ R("div", { children: r(u ? "panel.empty" : "lib.empty") })
			}) : /* @__PURE__ */ R(S, { children: [e.length > nt && /* @__PURE__ */ R("input", {
				class: "input",
				type: "search",
				placeholder: r("lib.filter"),
				value: s,
				onInput: (e) => c(e.target.value),
				"aria-label": r("lib.filter")
			}), /* @__PURE__ */ R("div", {
				class: "list",
				children: [
					p.map((e) => {
						let t = /* @__PURE__ */ R("button", {
							class: "row",
							style: u ? "flex:1;min-width:0" : void 0,
							onClick: () => n.open("show_workflow", { id: e.id }, "push"),
							children: [
								/* @__PURE__ */ R(Ye, { status: e.lastRun?.status }),
								/* @__PURE__ */ R("div", {
									class: "row-main",
									children: [/* @__PURE__ */ R("div", {
										class: "row-title",
										children: [e.name, e.example && /* @__PURE__ */ R("span", {
											class: "pill muted",
											style: "margin-left:6px",
											children: r("lib.example")
										})]
									}), /* @__PURE__ */ R("div", {
										class: "row-sub",
										children: [
											e.host || r("wf.hostFromInputs"),
											" · ",
											r("lib.steps", { n: e.stepCount })
										]
									})]
								}),
								/* @__PURE__ */ R("span", {
									class: "row-meta",
									children: e.lastRun ? `${e.lastRun.status ? `${r(`status.${e.lastRun.status}`)} · ` : ""}${i(e.lastRun.at)}` : r("lib.neverRun")
								})
							]
						});
						return u ? /* @__PURE__ */ R("div", {
							class: "row-wrap",
							style: "display:flex;align-items:center;gap:6px;padding-right:8px",
							children: [t, /* @__PURE__ */ R(W, {
								onClick: () => n.open("run_workflow", {
									id: e.id,
									form: !0
								}, "push"),
								"aria-label": `${r("panel.run")} ${e.name}`,
								children: [V.play(), r("panel.run")]
							})]
						}) : t;
					}),
					!p.length && /* @__PURE__ */ R("div", {
						class: "row",
						children: /* @__PURE__ */ R("span", {
							class: "muted",
							children: r("lib.noMatch")
						})
					}),
					!a && f.length > nt && /* @__PURE__ */ R("button", {
						class: "more",
						onClick: () => o(!0),
						children: r("common.showAll", { n: f.length })
					})
				]
			})] }),
			l.error && /* @__PURE__ */ R("div", {
				class: "field",
				children: /* @__PURE__ */ R("span", {
					class: "err",
					children: l.error
				})
			}),
			l.input,
			/* @__PURE__ */ R("div", {
				class: "actions",
				children: /* @__PURE__ */ R("button", {
					class: "btn primary",
					onClick: l.pick,
					children: [V.upload(), r("lib.import")]
				})
			})
		]
	});
}
// ui/views/importDraft.tsx
function at({ preview: e, pendingId: t }) {
	let n = z(), { t: r } = L(), [i, a] = P(!1);
	if (i) return /* @__PURE__ */ R("div", {
		class: "w",
		children: /* @__PURE__ */ R(U, {
			kind: "info",
			children: r("imp.cancelled")
		})
	});
	let o = (e) => r(`imp.err.${e.code}`, { arg: e.arg });
	if (!e.ok) {
		let t = e.errors.slice(0, 3);
		return /* @__PURE__ */ R("div", {
			class: "w",
			children: [
				/* @__PURE__ */ R(H, {
					title: r("imp.cantTitle"),
					sub: e.fileName
				}),
				/* @__PURE__ */ R("div", {
					class: "list",
					children: [t.map((e) => /* @__PURE__ */ R("div", {
						class: "row",
						children: [/* @__PURE__ */ R("span", {
							class: "st bad",
							children: V.x()
						}), /* @__PURE__ */ R("div", {
							class: "row-main",
							children: [/* @__PURE__ */ R("div", {
								class: "row-title mono",
								children: e.path
							}), /* @__PURE__ */ R("div", {
								class: "row-sub",
								style: "white-space:normal",
								children: o(e)
							})]
						})]
					})), e.errors.length > 3 && /* @__PURE__ */ R("div", {
						class: "row",
						children: /* @__PURE__ */ R("span", {
							class: "muted",
							children: r("imp.more", { n: e.errors.length - 3 })
						})
					})]
				}),
				/* @__PURE__ */ R("div", {
					class: "actions",
					children: [/* @__PURE__ */ R("button", {
						class: "btn ghost",
						onClick: () => a(!0),
						children: r("common.cancel")
					}), /* @__PURE__ */ R(W, {
						primary: !0,
						onClick: () => $e(n.bridge, r("msg.importFix", { file: e.fileName }), `The user's workflow file "${e.fileName}" failed validation:\n${e.errors.map((e) => `- ${e.path}: ${e.message}`).join("\n")}\nHelp fix the JSON (format: get_step_schema), then call import_workflow with the corrected content.`),
						children: [V.sparkle(), r("ask.fix")]
					})]
				})
			]
		});
	}
	let s = e.workflow;
	return /* @__PURE__ */ R("div", {
		class: "w",
		children: [
			/* @__PURE__ */ R(H, {
				title: r("imp.title", { name: s.name }),
				sub: e.fileName
			}),
			/* @__PURE__ */ R("div", {
				class: "list",
				children: [
					/* @__PURE__ */ R("div", {
						class: "row",
						children: /* @__PURE__ */ R("div", {
							class: "row-main",
							children: [/* @__PURE__ */ R("div", {
								class: "row-sub",
								children: r("imp.site")
							}), /* @__PURE__ */ R("div", {
								class: "row-title",
								children: s.host || r("wf.hostFromInputs")
							})]
						})
					}),
					/* @__PURE__ */ R("div", {
						class: "row",
						children: [/* @__PURE__ */ R("div", {
							class: "row-main",
							children: [/* @__PURE__ */ R("div", {
								class: "row-sub",
								children: r("imp.steps")
							}), /* @__PURE__ */ R("div", {
								class: "row-title",
								children: r("imp.allValid", { n: s.stepCount })
							})]
						}), /* @__PURE__ */ R("span", {
							class: "st ok",
							children: V.check()
						})]
					}),
					!!e.inputs?.length && /* @__PURE__ */ R("div", {
						class: "row",
						children: /* @__PURE__ */ R("div", {
							class: "row-main",
							children: [/* @__PURE__ */ R("div", {
								class: "row-sub",
								children: r("imp.asksFor")
							}), /* @__PURE__ */ R("div", {
								class: "row-title",
								children: e.inputs.join(", ")
							})]
						})
					})
				]
			}),
			e.existingVersion !== void 0 && /* @__PURE__ */ R(U, {
				kind: "warn",
				children: r("imp.exists", {
					id: s.id,
					v: e.existingVersion,
					next: e.existingVersion + 1
				})
			}),
			/* @__PURE__ */ R("div", {
				class: "actions",
				children: [/* @__PURE__ */ R("button", {
					class: "btn ghost",
					onClick: () => a(!0),
					children: r("common.cancel")
				}), /* @__PURE__ */ R(W, {
					primary: !0,
					onClick: () => n.open("ui_confirm_import", { pendingId: t }, "replace"),
					children: r("imp.save")
				})]
			})
		]
	});
}
function ot({ workflow: e, pendingId: t }) {
	let n = z(), { t: r } = L(), [i, a] = P(e.name);
	return /* @__PURE__ */ R("div", {
		class: "w",
		children: [
			/* @__PURE__ */ R(H, {
				title: e.name,
				sub: r("draft.sub", {
					host: e.host || r("wf.hostFromInputs"),
					n: e.steps.length
				})
			}),
			/* @__PURE__ */ R(Ra, {
				steps: e.steps,
				limit: 5
			}),
			e.variables.length > 0 && /* @__PURE__ */ R("div", {
				class: "chips",
				children: [/* @__PURE__ */ R("span", {
					class: "muted",
					children: r("draft.inputs")
				}), e.variables.map((e) => /* @__PURE__ */ R("span", {
					class: "tag",
					children: [e.title, e.required ? " *" : ""]
				}))]
			}),
			/* @__PURE__ */ R(tt, {
				heading: r("ask.draftTitle"),
				placeholder: r("ask.phDraft"),
				message: (e) => r("msg.editDraft", { text: e }),
				context: `The user wants to change the draft workflow "${e.name}" (${e.steps.length} steps) that you proposed with propose_workflow. It is not saved yet, so propose_change cannot be used on it. Answer with propose_workflow again, with the whole workflow changed as asked.`
			}, t),
			/* @__PURE__ */ R("div", {
				class: "field",
				children: [/* @__PURE__ */ R("label", {
					for: `name-${t}`,
					children: r("draft.name")
				}), /* @__PURE__ */ R("input", {
					id: `name-${t}`,
					class: "input",
					value: i,
					maxLength: 200,
					onInput: (e) => a(e.target.value)
				})]
			}),
			/* @__PURE__ */ R("div", {
				class: "actions",
				children: [/* @__PURE__ */ R(W, {
					disabled: !i.trim(),
					onClick: () => n.open("ui_save_draft", {
						pendingId: t,
						name: i.trim()
					}, "replace"),
					children: r("draft.save")
				}), /* @__PURE__ */ R(W, {
					primary: !0,
					onClick: () => n.open("ui_test_draft", { pendingId: t }, "push"),
					children: [V.play(), r("draft.testRun")]
				})]
			})
		]
	});
}
function st({ draft: e, primary: t }) {
	let n = z(), { t: r } = L(), [i, a] = P(e.name);
	return /* @__PURE__ */ R("div", {
		class: "draft-save",
		children: [
			/* @__PURE__ */ R("div", {
				class: "muted",
				style: "font-size:12.5px",
				children: r("draft.saveHint")
			}),
			/* @__PURE__ */ R("div", {
				class: "field",
				children: [/* @__PURE__ */ R("label", {
					for: `save-${e.pendingId}`,
					children: r("draft.name")
				}), /* @__PURE__ */ R("input", {
					id: `save-${e.pendingId}`,
					class: "input",
					value: i,
					maxLength: 200,
					onInput: (e) => a(e.target.value)
				})]
			}),
			/* @__PURE__ */ R("div", {
				class: "actions",
				children: /* @__PURE__ */ R(W, {
					primary: t,
					disabled: !i.trim(),
					onClick: () => n.open("ui_save_draft", {
						pendingId: e.pendingId,
						name: i.trim()
					}, "replace"),
					children: r("draft.save")
				})
			})
		]
	});
}
// ../../../node_modules/marked/lib/marked.esm.js
function ct() {
	return {
		async: !1,
		breaks: !1,
		extensions: null,
		gfm: !0,
		hooks: null,
		pedantic: !1,
		renderer: null,
		silent: !1,
		tokenizer: null,
		walkTokens: null
	};
}
var lt = ct();
function ut(e) {
	lt = e;
}
var dt = { exec: () => null };
function ft(e) {
	let t = [];
	return (n) => {
		let r = Math.max(0, Math.min(3, n - 1)), i = t[r];
		return i || (i = e(r), t[r] = i), i;
	};
}
function K(e, t = "") {
	let n = typeof e == "string" ? e : e.source, r = {
		replace: (e, t) => {
			let i = typeof t == "string" ? t : t.source;
			return i = i.replace(q.caret, "$1"), n = n.replace(e, i), r;
		},
		getRegex: () => new RegExp(n, t)
	};
	return r;
}
var pt = ((e = "") => {
	try {
		return !!RegExp("(?<=1)(?<!1)" + e);
	} catch {
		return !1;
	}
})(), q = {
	codeRemoveIndent: /^(?: {0,3}\t| {1,4})/gm,
	outputLinkReplace: /\\([\[\]])/g,
	indentCodeCompensation: /^(\s+)(?:```)/,
	beginningSpace: /^\s+/,
	endingHash: /#$/,
	startingSpaceChar: /^ /,
	endingSpaceChar: / $/,
	endingSpaceTabChar: /[ \t]$/,
	nonSpaceChar: /[^ ]/,
	newLineCharGlobal: /\n/g,
	tabCharGlobal: /\t/g,
	leadingSpaceTab: /^[ \t]+/,
	multipleSpaceGlobal: /\s+/g,
	blankLine: /^[ \t]*$/,
	doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
	blockquoteStart: /^ {0,3}>/,
	blockquoteSetextReplace: /\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,
	blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
	blockquoteMarkerWhitespace: /^( {0,3}>)([ \t]+)/gm,
	listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
	listIsTask: /^\[[ xX]\][ \t]+\S/,
	listReplaceTask: /^\[[ xX]\][ \t]+/,
	listTaskCheckbox: /\[[ xX]\]/,
	anyLine: /\n.*\n/,
	hrefBrackets: /^<(.*)>$/,
	tableDelimiter: /[:|]/,
	tableAlignChars: /^\||\| *$/g,
	tableRowBlankLine: /\n[ \t]*$/,
	tableAlignRight: /^ *-+: *$/,
	tableAlignCenter: /^ *:-+: *$/,
	tableAlignLeft: /^ *:-+ *$/,
	startATag: /^<a /i,
	endATag: /^<\/a>/i,
	startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
	endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
	startAngleBracket: /^</,
	endAngleBracket: />$/,
	pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
	unicodeAlphaNumeric: /[\p{L}\p{N}]/u,
	numericCharacterReference: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,
	numericCharacterReferenceOrAmpersand: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
	escapeTest: /[&<>"']/,
	escapeReplace: /[&<>"']/g,
	escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
	escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
	caret: /(^|[^\[])\^/g,
	percentDecode: /%25/g,
	findPipe: /\|/g,
	splitPipe: / \|/,
	slashPipe: /\\\|/g,
	carriageReturn: /\r\n|\r/g,
	spaceLine: /^ +$/gm,
	notSpaceStart: /^\S*/,
	endingNewline: /\n$/,
	listItemRegex: (e) => RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),
	nextBulletRegex: ft((e) => RegExp(`^ {0,${e}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),
	hrRegex: ft((e) => RegExp(`^ {0,${e}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),
	fencesBeginRegex: ft((e) => RegExp(`^ {0,${e}}(?:\`\`\`|~~~)`)),
	headingBeginRegex: ft((e) => RegExp(`^ {0,${e}}#{1,6}(?:\\s|$)`)),
	pedanticHeadingBeginRegex: ft((e) => RegExp(`^ {0,${e}}#`)),
	htmlBeginRegex: ft((e) => RegExp(`^ {0,${e}}(?:</?(?:${Ot})(?: +|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`, "i")),
	blockquoteBeginRegex: ft((e) => RegExp(`^ {0,${e}}>`))
}, mt = /^(?:[ \t]*(?:\n|$))+/, ht = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, gt = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*) *(?=\n|$)|$)/, _t = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, vt = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, yt = / {0,3}(?:[*+-]|\d{1,9}[.)])/, bt = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/, xt = K(bt).replace(/bull/g, yt).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}(?:\s|$)/).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), St = K(bt).replace(/bull/g, yt).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}(?:\s|$)/).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), Ct = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/, wt = /^[^\n]+/, Tt = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/, Et = K(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", Tt).replace("title", /(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex(), Dt = K(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g, yt).getRegex(), Ot = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", kt = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, At = K("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", kt).replace("tag", Ot).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), jt = (e) => K(Ct).replace("hr", _t).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", e).replace("html", " {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag", Ot).getRegex(), Mt = jt(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/), Nt = jt(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/), Pt = {
	blockquote: K(/^( {0,3}> ?(?:(?![ \t]*(?:\n|$))(paragraph)|[^\n]*)(?:\n|$))+/).replace("paragraph", Nt).getRegex(),
	code: ht,
	def: Et,
	fences: gt,
	heading: vt,
	hr: _t,
	html: At,
	lheading: xt,
	list: Dt,
	newline: mt,
	paragraph: Mt,
	table: dt,
	text: wt
}, Ft = K("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", _t).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", " {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html", " {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag", Ot).getRegex(), It = {
	...Pt,
	lheading: St,
	table: Ft,
	paragraph: K(Ct).replace("hr", _t).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", Ft).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", " {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]").replace("html", " {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag", Ot).getRegex()
}, Lt = {
	...Pt,
	html: K("^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:\"[^\"]*\"|'[^']*'|\\s[^'\"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))").replace("comment", kt).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
	def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
	heading: /^(#{1,6})(.*)(?:\n+|$)/,
	fences: dt,
	lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
	paragraph: K(Ct).replace("hr", _t).replace("heading", " *#{1,6} *[^\n]").replace("lheading", xt).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, Rt = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, zt = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, Bt = /^( {2,}|\\)\n(?!\s*$)[ \t]*/, Vt = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, Ht = /[\p{P}\p{S}]/u, Ut = /[\s\p{P}\p{S}]/u, Wt = /[^\s\p{P}\p{S}]/u, Gt = K(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, Ut).getRegex(), Kt = /[\p{Pi}\p{Ps}"']/u, qt = /(?!~)[\p{P}\p{S}]/u, Jt = /(?!~)[\s\p{P}\p{S}]/u, Yt = /(?:[^\s\p{P}\p{S}]|~)/u, Xt = K(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", pt ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex(), Zt = /^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/, Qt = K(Zt, "u").replace(/punct/g, Ht).getRegex(), $t = K(Zt, "u").replace(/punct/g, qt).getRegex(), en = K(/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/, "u").replace(/openQuote/g, Kt).replace(/punct/g, Ht).getRegex(), tn = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", nn = K(tn, "gu").replace(/notPunctSpace/g, Wt).replace(/punctSpace/g, Ut).replace(/punct/g, Ht).getRegex(), rn = K(tn, "gu").replace(/notPunctSpace/g, Yt).replace(/punctSpace/g, Jt).replace(/punct/g, qt).getRegex(), an = K("^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)", "gu").replace(/notPunctSpace/g, Wt).replace(/punctSpace/g, Ut).replace(/punct/g, Ht).getRegex(), on = K("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, Wt).replace(/punctSpace/g, Ut).replace(/punct/g, Ht).getRegex(), sn = K("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)", "gu").replace(/notPunctSpace/g, Wt).replace(/punctSpace/g, Ut).replace(/punct/g, Ht).getRegex(), cn = K(/^~~?(?:((?!~)punct)|[^\s~])/, "u").replace(/punct/g, Ht).getRegex(), ln = K("^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)", "gu").replace(/notPunctSpace/g, Wt).replace(/punctSpace/g, Ut).replace(/punct/g, Ht).getRegex(), un = K(/\\(punct)/, "gu").replace(/punct/g, Ht).getRegex(), dn = K(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/, "gu").replace(/punct/g, Ht).getRegex(), fn = K(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), pn = K(kt).replace("(?:-->|$)", "-->").getRegex(), mn = K("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", pn).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), hn = /\[(?:\\[\s\S]|[^\[\]\\])*\]/, gn = K(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets", hn).getRegex(), _n = K(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label", gn).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]+|(?=\))/).replace("title", /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^)\\])*\)/).getRegex(), vn = K(/^!?\[(label)\]\[(ref)\]/).replace("label", gn).replace("ref", Tt).getRegex(), yn = K(/^!?\[(ref)\](?:\[\])?/).replace("ref", Tt).getRegex(), bn = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/, xn = K(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets", hn).getRegex(), Sn = K("reflink|nolink(?!\\()", "g").replace("reflink", K(/^!?\[(label)\]\[(ref)\]/).replace("label", xn).replace("ref", bn).getRegex()).replace("nolink", K(/^!?\[(ref)\](?:\[\])?/).replace("ref", bn).getRegex()).getRegex(), Cn = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/, wn = K(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g, /[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(), Tn = {
	_backpedal: dt,
	anyPunctuation: un,
	anyPunctuationOutsideCode: dn,
	autolink: fn,
	blockSkip: Xt,
	br: Bt,
	code: zt,
	del: dt,
	delLDelim: dt,
	delRDelim: dt,
	emStrongLDelim: Qt,
	emStrongRDelimAst: nn,
	emStrongRDelimUnd: on,
	escape: Rt,
	link: _n,
	nolink: yn,
	punctuation: Gt,
	reflink: vn,
	reflinkSearch: Sn,
	tag: mn,
	text: Vt,
	url: dt
}, En = {
	...Tn,
	emStrongLDelim: en,
	emStrongRDelimAst: an,
	emStrongRDelimUnd: sn,
	link: K(/^!?\[(label)\]\((.*?)\)/).replace("label", gn).getRegex(),
	reflink: K(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", gn).getRegex()
}, Dn = {
	...Tn,
	emStrongRDelimAst: rn,
	emStrongLDelim: $t,
	delLDelim: cn,
	delRDelim: ln,
	url: K(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol", wn).replace("protocol", Cn).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),
	_backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
	del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,
	text: K(/^(?:[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace("protocol", Cn).replace(/emailProtocol/g, /(?:mailto|xmpp):/).replace("wwwStart", pt ? "(?<![^\\s*_~(])www\\." : "www\\.").getRegex()
}, On = {
	...Dn,
	br: K(Bt).replace("{2,}", "*").getRegex(),
	text: K(Dn.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, kn = {
	normal: Pt,
	gfm: It,
	pedantic: Lt
}, An = {
	normal: Tn,
	gfm: Dn,
	breaks: On,
	pedantic: En
}, jn = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}, Mn = (e) => jn[e];
function Nn(e, t) {
	if (t) {
		if (q.escapeTest.test(e)) return e.replace(q.escapeReplace, Mn);
	} else if (q.escapeTestNoEncode.test(e)) return e.replace(q.escapeReplaceNoEncode, Mn);
	return e;
}
function Pn(e) {
	return q.numericCharacterReference.test(e) ? e.replace(q.numericCharacterReferenceOrAmpersand, (e, t, n) => {
		if (t === void 0 && n === void 0) return "&amp;";
		let r = t === void 0 ? Number.parseInt(n, 16) : Number.parseInt(t, 10);
		return r === 0 || r > 1114111 || r >= 55296 && r <= 57343 ? "�" : r === 38 ? "&amp;" : String.fromCodePoint(r);
	}) : e;
}
function Fn(e) {
	try {
		e = encodeURI(e).replace(q.percentDecode, "%");
	} catch {
		return null;
	}
	return e;
}
function In(e, t) {
	let n = e.replace(q.findPipe, (e, t, n) => {
		let r = !1, i = t;
		for (; --i >= 0 && n[i] === "\\";) r = !r;
		return r ? "|" : " |";
	}).split(q.splitPipe), r = 0;
	if (n[0].trim() || n.shift(), n.length > 0 && !n.at(-1)?.trim() && n.pop(), t) {
		if (n.length > t) n.splice(t);
		else for (; n.length < t;) n.push("");
	}
	for (; r < n.length; r++) n[r] = n[r].trim().replace(q.slashPipe, "|");
	return n;
}
function Ln(e, t, n) {
	let r = e.length;
	if (r === 0) return "";
	let i = 0;
	for (; i < r;) {
		let a = e.charAt(r - i - 1);
		if (a === t && !n) i++;
		else if (a !== t && n) i++;
		else break;
	}
	return e.slice(0, r - i);
}
function Rn(e) {
	let t = e.split("\n"), n = t.length - 1;
	for (; n >= 0 && q.blankLine.test(t[n]);) n--;
	return t.length - n <= 2 ? e : t.slice(0, n + 1).join("\n");
}
function zn(e) {
	return e.trim().replace(q.multipleSpaceGlobal, " ").toLowerCase().toUpperCase().toLowerCase();
}
function Bn(e, t) {
	if (e.indexOf(t[0]) === -1 && e.indexOf(t[1]) === -1) return -1;
	let n = 0;
	for (let r = 0; r < e.length; r++) if (e[r] === "\\") r++;
	else if (e[r] === t[0]) n++;
	else if (e[r] === t[1] && (n--, n < 0)) return r;
	return n > 0 ? -2 : -1;
}
var Vn = /* @__PURE__ */ new WeakMap();
function Hn(e) {
	let t = {
		"*": -1,
		_: -1
	}, n = -1, r = e.length;
	for (let i = 0; i < r; i++) {
		let a = e[i];
		if (a !== "*" && a !== "_" && a !== "~") continue;
		let o = i === 0 ? "\n" : e[i - 1], s = i + 1;
		for (; s < r && e[s] === a;) s++;
		o !== " " && o !== "	" && o !== "\n" && o !== "\r" && o !== "\f" && (a === "~" ? n = i : t[a] = i), i = s - 1;
	}
	return {
		maskedSrc: e,
		lastPossibleEmStrongCloserIndex: t,
		lastPossibleDelCloserIndex: n
	};
}
function Un(e, t) {
	let n = Hn(t), r = Vn.get(e);
	r ? r.push(n) : Vn.set(e, [n]);
}
function Wn(e) {
	let t = Vn.get(e);
	t && (t.pop(), t.length === 0 && Vn.delete(e));
}
function Gn(e, t, n) {
	let r = Vn.get(e)?.at(-1);
	return r && r.maskedSrc === t ? r.lastPossibleEmStrongCloserIndex[n] : Hn(t).lastPossibleEmStrongCloserIndex[n];
}
function Kn(e, t) {
	let n = Vn.get(e)?.at(-1);
	return n && n.maskedSrc === t ? n.lastPossibleDelCloserIndex : Hn(t).lastPossibleDelCloserIndex;
}
function qn(e, t = 0) {
	let n = t, r = "";
	for (let t of e) if (t === "	") {
		let e = 4 - n % 4;
		r += " ".repeat(e), n += e;
	} else r += t, n++;
	return r;
}
function Jn(e, t, n, r, i) {
	let a = t.href, o = t.title || null, s = e[1].replace(i.other.outputLinkReplace, "$1"), c = e[0].charAt(0) === "!", l = r.state.inLink, u = r.state.linkEmitted, d = r.state.inRawBlock;
	r.state.inLink = !0, r.state.linkEmitted = !1;
	let f = r.inlineTokens(s), p = r.state.linkEmitted;
	if (r.state.linkEmitted = u, r.state.inLink = l, !c) {
		if (p) {
			r.state.inRawBlock = d;
			return;
		}
		r.state.linkEmitted = !0;
	}
	return {
		type: c ? "image" : "link",
		raw: n,
		href: a,
		title: o,
		text: s,
		tokens: f
	};
}
function Yn(e, t, n) {
	let r = e.match(n.other.indentCodeCompensation);
	if (r === null) return t;
	let i = r[1];
	return t.split("\n").map((e) => {
		let t = e.match(n.other.beginningSpace);
		if (t === null) return e;
		let [r] = t;
		return e.slice(Math.min(r.length, i.length));
	}).join("\n");
}
function Xn(e, t, n, r) {
	if (!t.includes("<")) return !1;
	for (let i = 0; i < t.length; i++) {
		if (t[i] === "\\") {
			i++;
			continue;
		}
		if (t[i] === "`") {
			let e = r.inline.code.exec(t.slice(i));
			if (e) {
				i += e[0].length - 1;
				continue;
			}
		}
		if (t[i] !== "<") continue;
		let a = e.slice(n + i), o = r.inline.tag.exec(a) || r.inline.autolink.exec(a);
		if (o) {
			if (o[0].length > t.length - i) return !0;
			i += o[0].length - 1;
		}
	}
	return !1;
}
var Zn = class {
	options;
	rules;
	lexer;
	constructor(e) {
		this.options = e || lt;
	}
	space(e) {
		let t = this.rules.block.newline.exec(e);
		if (t && t[0].length > 0) return {
			type: "space",
			raw: t[0]
		};
	}
	code(e) {
		let t = this.rules.block.code.exec(e);
		if (t) {
			let e = this.options.pedantic ? t[0] : Rn(t[0]);
			return {
				type: "code",
				raw: e,
				codeBlockStyle: "indented",
				text: e.replace(this.rules.other.codeRemoveIndent, "")
			};
		}
	}
	fences(e) {
		let t = this.rules.block.fences.exec(e);
		if (t) {
			let e = t[0], n = Yn(e, t[3] || "", this.rules);
			return {
				type: "code",
				raw: e,
				lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2],
				text: n
			};
		}
	}
	heading(e) {
		let t = this.rules.block.heading.exec(e);
		if (t) {
			let e = t[2].trim();
			if (this.rules.other.endingHash.test(e)) {
				let t = Ln(e, "#");
				(this.options.pedantic || !t || this.rules.other.endingSpaceTabChar.test(t)) && (e = t.trim());
			}
			return {
				type: "heading",
				raw: Ln(t[0], "\n"),
				depth: t[1].length,
				text: e,
				tokens: this.lexer.inline(e)
			};
		}
	}
	hr(e) {
		let t = this.rules.block.hr.exec(e);
		if (t) return {
			type: "hr",
			raw: Ln(t[0], "\n")
		};
	}
	blockquote(e) {
		let t = this.rules.block.blockquote.exec(e);
		if (t) {
			let e = Ln(t[0], "\n").split("\n"), n = "", r = "", i = [];
			for (; e.length > 0;) {
				let t = !1, a = [], o = 0;
				for (; o < e.length; o++) if (this.rules.other.blockquoteStart.test(e[o])) a.push(e[o]), t = !0;
				else if (!t) a.push(e[o]);
				else break;
				e = e.slice(o);
				let s = a.join("\n"), c = s.replace(this.rules.other.blockquoteMarkerWhitespace, (e, t, n) => t + qn(n, t.length)).replace(this.rules.other.blockquoteSetextReplace, "\n    $1").replace(this.rules.other.blockquoteSetextReplace2, "");
				n = n ? `${n}
${s}` : s, r = r ? `${r}
${c}` : c;
				let l = this.lexer.state.top;
				if (this.lexer.state.top = !0, this.lexer.blockTokens(c, i, !0), this.lexer.state.top = l, e.length === 0) break;
				let u = i.at(-1);
				if (u?.type === "code" || u?.type === "heading" || u?.type === "hr" || u?.type === "html" || u?.type === "table") break;
				if (u?.type === "blockquote") {
					let t = u, a = e.join("\n"), o = t.raw + "\n" + a.replace(this.rules.other.blockquoteSetextReplace2, ""), s = this.blockquote(o);
					i[i.length - 1] = s;
					let c = o.substring(s.raw.length).replace(/^\n/, ""), l = c ? c.split("\n").length : 0, d = l ? e.slice(0, -l) : e;
					if (d.length > 0 && (n = `${n}
${d.join("\n")}`), r = r.substring(0, r.length - t.text.length) + s.text, e = e.slice(d.length), e.length > 0 && this.rules.other.blockquoteStart.test(e[0])) continue;
					break;
				}
				if (u?.type === "list") {
					let t = u, a = t.raw + "\n" + e.join("\n"), o = this.list(a);
					i[i.length - 1] = o;
					let s = o.raw.length > t.raw.length ? a.slice(t.raw.length + 1, o.raw.length).split("\n").length : 0;
					if (s > 0) {
						let t = e.slice(0, s).join("\n");
						n = `${n}
${t}`, r = `${r}
${t}`;
					}
					e = e.slice(s);
				}
			}
			return {
				type: "blockquote",
				raw: n,
				tokens: i,
				text: r
			};
		}
	}
	list(e) {
		let t = this.rules.block.list.exec(e);
		if (t) {
			let n = e, r = () => n.length - e.length, i = t[1].trim(), a = i.length > 1, o = {
				type: "list",
				raw: "",
				ordered: a,
				start: a ? +i.slice(0, -1) : "",
				loose: !1,
				items: []
			};
			i = a ? `\\d{1,9}\\${i.slice(-1)}` : `\\${i}`, this.options.pedantic && (i = a ? i : "[*+-]");
			let s = this.rules.other.listItemRegex(i), c = !1;
			for (; e;) {
				let i = !1, a = "";
				if (!(t = s.exec(e)) || this.rules.block.hr.test(e)) break;
				let l = r();
				e = e.substring(t[0].length);
				let u = t[2].split("\n", 1)[0], d = t[1].length, f = this.options.pedantic ? qn(u, d) : u.replace(this.rules.other.leadingSpaceTab, (e) => qn(e, d)), p = e.split("\n", 1)[0], m = !f.trim(), h = 0;
				if (this.options.pedantic ? (h = 2, a = f.trimStart()) : m ? h = d + 1 : (h = f.search(this.rules.other.nonSpaceChar), h = h > 4 ? 1 : h, a = f.slice(h), h += d), m && this.rules.other.blankLine.test(p) && (e = e.substring(p.length + 1), i = !0), !i) {
					let t = this.rules.other.nextBulletRegex(h), n = this.rules.other.hrRegex(h), r = this.rules.other.fencesBeginRegex(h), i = this.options.pedantic ? this.rules.other.pedanticHeadingBeginRegex(h) : this.rules.other.headingBeginRegex(h), o = this.rules.other.htmlBeginRegex(h), s = this.rules.other.blockquoteBeginRegex(h);
					for (; e;) {
						let c = e.split("\n", 1)[0], l;
						if (p = c, this.options.pedantic ? (p = p.replace(this.rules.other.listReplaceNesting, "  "), l = p) : l = p.replace(this.rules.other.leadingSpaceTab, (e) => qn(e)), r.test(p) || i.test(p) || o.test(p) || s.test(p) || t.test(p) || n.test(p)) break;
						if (l.search(this.rules.other.nonSpaceChar) >= h || !p.trim()) a += "\n" + l.slice(h);
						else {
							if (m || f.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || r.test(f) || i.test(f) || o.test(f) || n.test(f)) break;
							let e = !this.options.pedantic && /^ {0,3}(?:=+|-+) *$/.test(p) && this.rules.block.lheading.test(`${f}
${p}`) ? `    ${l.replace(/^ {0,3}/, "")}` : p;
							a += "\n" + e;
						}
						m = !p.trim(), e = e.substring(c.length + 1), f = l.slice(h);
					}
				}
				let g = n.slice(l, r());
				o.loose || (c ? o.loose = !0 : this.rules.other.doubleBlankLine.test(g) && (c = !0)), o.items.push({
					type: "list_item",
					raw: g,
					task: !!this.options.gfm && this.rules.other.listIsTask.test(a),
					loose: !1,
					text: a,
					tokens: []
				});
			}
			let l = o.items.at(-1);
			if (l) l.raw = l.raw.trimEnd(), l.text = l.text.trimEnd();
			else return;
			o.raw = n.slice(0, r()).trimEnd();
			for (let e of o.items) if (this.lexer.state.top = !1, e.tokens = this.lexer.blockTokens(e.text, []), !o.loose) {
				let t = e.tokens.filter((e) => e.type === "space");
				o.loose = t.length > 0 && t.some((e) => this.rules.other.anyLine.test(e.raw));
			}
			for (let e of o.items) {
				let t = e.tokens[0];
				if (e.task && (t?.type === "text" || t?.type === "paragraph")) {
					e.text = e.text.replace(this.rules.other.listReplaceTask, ""), t.raw = t.raw.replace(this.rules.other.listReplaceTask, ""), t.text = t.text.replace(this.rules.other.listReplaceTask, "");
					for (let e = this.lexer.inlineQueue.length - 1; e >= 0; e--) if (this.rules.other.listIsTask.test(this.lexer.inlineQueue[e].src)) {
						this.lexer.inlineQueue[e].src = this.lexer.inlineQueue[e].src.replace(this.rules.other.listReplaceTask, "");
						break;
					}
					let n = this.rules.other.listTaskCheckbox.exec(e.raw);
					if (n) {
						let t = {
							type: "checkbox",
							raw: n[0] + " ",
							checked: n[0] !== "[ ]"
						};
						e.checked = t.checked, o.loose ? e.tokens[0] && ["paragraph", "text"].includes(e.tokens[0].type) && "tokens" in e.tokens[0] && e.tokens[0].tokens ? (e.tokens[0].raw = t.raw + e.tokens[0].raw, e.tokens[0].text = t.raw + e.tokens[0].text, e.tokens[0].tokens.unshift(t)) : e.tokens.unshift({
							type: "paragraph",
							raw: t.raw,
							text: t.raw,
							tokens: [t]
						}) : e.tokens.unshift(t);
					}
				} else e.task &&= !1;
			}
			if (o.loose) for (let e of o.items) {
				e.loose = !0;
				for (let t of e.tokens) t.type === "text" && (t.type = "paragraph");
			}
			return o;
		}
	}
	html(e) {
		let t = this.rules.block.html.exec(e);
		if (t) {
			let e = Rn(t[0]);
			return {
				type: "html",
				block: !0,
				raw: e,
				pre: t[1] === "pre" || t[1] === "script" || t[1] === "style",
				text: e
			};
		}
	}
	def(e) {
		let t = this.rules.block.def.exec(e);
		if (t) {
			if (!this.rules.other.startAngleBracket.test(t[2]) && Bn(t[2], "()") !== -1) return;
			let e = zn(t[1]), n = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", r = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
			return {
				type: "def",
				tag: e,
				raw: Ln(t[0], "\n"),
				href: n,
				title: r
			};
		}
	}
	table(e) {
		let t = this.rules.block.table.exec(e);
		if (!t || !this.rules.other.tableDelimiter.test(t[2])) return;
		let n = In(t[1]), r = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), i = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split("\n") : [], a = {
			type: "table",
			raw: Ln(t[0], "\n"),
			header: [],
			align: [],
			rows: []
		};
		if (n.length === r.length) {
			for (let e of r) this.rules.other.tableAlignRight.test(e) ? a.align.push("right") : this.rules.other.tableAlignCenter.test(e) ? a.align.push("center") : this.rules.other.tableAlignLeft.test(e) ? a.align.push("left") : a.align.push(null);
			for (let e = 0; e < n.length; e++) a.header.push({
				text: n[e],
				tokens: this.lexer.inline(n[e]),
				header: !0,
				align: a.align[e]
			});
			for (let e of i) a.rows.push(In(e, a.header.length).map((e, t) => ({
				text: e,
				tokens: this.lexer.inline(e),
				header: !1,
				align: a.align[t]
			})));
			return a;
		}
	}
	lheading(e) {
		let t = this.rules.block.lheading.exec(e);
		if (t) {
			let e = t[1].trim();
			return {
				type: "heading",
				raw: Ln(t[0], "\n"),
				depth: t[2].charAt(0) === "=" ? 1 : 2,
				text: e,
				tokens: this.lexer.inline(e)
			};
		}
	}
	paragraph(e) {
		let t = this.rules.block.paragraph.exec(e);
		if (t) {
			let e = t[1].charAt(t[1].length - 1) === "\n" ? t[1].slice(0, -1) : t[1];
			return {
				type: "paragraph",
				raw: t[0],
				text: e,
				tokens: this.lexer.inline(e)
			};
		}
	}
	text(e) {
		let t = this.rules.block.text.exec(e);
		if (t) return {
			type: "text",
			raw: t[0],
			text: t[0],
			tokens: this.lexer.inline(t[0])
		};
	}
	escape(e) {
		let t = this.rules.inline.escape.exec(e);
		if (t) return {
			type: "escape",
			raw: t[0],
			text: t[1]
		};
	}
	tag(e) {
		let t = this.rules.inline.tag.exec(e);
		if (t) return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = !1), {
			type: "html",
			raw: t[0],
			inLink: this.lexer.state.inLink,
			inRawBlock: this.lexer.state.inRawBlock,
			block: !1,
			text: t[0]
		};
	}
	link(e) {
		if (this.lexer.state.linkParenPossible === !1) return;
		let t = this.rules.inline.link.exec(e);
		if (t) {
			let n = t[0].charAt(0) === "!" ? 2 : 1;
			if (!this.options.pedantic && Xn(e, t[1], n, this.rules)) return;
			let r = t[2].trim();
			if (!this.options.pedantic && this.rules.other.startAngleBracket.test(r)) {
				if (!this.rules.other.endAngleBracket.test(r)) return;
				let e = Ln(r.slice(0, -1), "\\");
				if ((r.length - e.length) % 2 == 0) return;
			} else {
				let e = Bn(t[2], "()");
				if (e === -2) return;
				if (e > -1) {
					let n = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + e;
					t[2] = t[2].substring(0, e), t[0] = t[0].substring(0, n).trim(), t[3] = "";
				}
			}
			let i = Ln(t[0].slice(0, -1), "\\");
			if ((t[0].length - i.length) % 2 == 0) return;
			let a = t[2], o = "";
			if (this.options.pedantic) {
				let e = this.rules.other.pedanticHrefTitle.exec(a);
				e && (a = e[1], o = e[3]);
			} else o = t[3] ? t[3].slice(1, -1) : "";
			return a = a.trim(), this.rules.other.startAngleBracket.test(a) && (a = this.options.pedantic && !this.rules.other.endAngleBracket.test(r) ? a.slice(1) : a.slice(1, -1)), Jn(t, {
				href: a && a.replace(this.rules.inline.anyPunctuation, "$1"),
				title: o && o.replace(this.rules.inline.anyPunctuation, "$1")
			}, t[0], this.lexer, this.rules);
		}
	}
	reflink(e, t) {
		let n;
		if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
			let r = n[0].charAt(0) === "!" ? 2 : 1;
			if (!this.options.pedantic && Xn(e, n[1], r, this.rules)) return;
			let i = t[zn(n[2] || n[1])];
			if (!i) {
				let e = n[0].charAt(0);
				return {
					type: "text",
					raw: e,
					text: e
				};
			}
			return Jn(n, i, n[0], this.lexer, this.rules);
		}
	}
	emStrong(e, t, n = "") {
		let r = this.rules.inline.emStrongLDelim.exec(e);
		if (!r || !r[1] && !r[2] && !r[3] && !r[4]) return;
		let i = r[0][0], a = n === i, o = t.length - e.length, s = o;
		for (; !this.options.pedantic && s > 0 && t[s - 1] === i;) s--;
		let c = [...t.slice(Math.max(0, s - 2), s)].at(-1) ?? "", l = c === "*" || c === "_" || !!this.rules.inline.punctuation.exec(c);
		s < o && (n = c);
		let u = s < o ? l : !!this.rules.inline.punctuation.exec(n);
		if (r[4] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
		let d = r[1] || r[3] || "";
		if (!d || !n || u) {
			let n = [...r[0]].length - 1, u, f, p = n, m = 0, h = o - s + n, g = !this.options.pedantic && !!c.trim() && (!!d || i === "*" && !l);
			if (i !== "*" && i !== "_") return;
			let _ = i === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd, v = Gn(this, t, i), y = t.length - e.length + n;
			if (v < y) return;
			t = t.slice(-1 * e.length + n);
			let ee = v - y;
			for (_.lastIndex = 0; (r = _.exec(t)) !== null && !(r.index > ee);) {
				if (u = r[1] || r[2] || r[3] || r[4] || r[5] || r[6], !u) continue;
				if (f = [...u].length, r[3] || r[4]) {
					p += f;
					continue;
				}
				if (r[5] || r[6] || g) {
					if (a && (r[5] || r[6])) break;
					if (h % 3 && !((h + f) % 3)) {
						m += f;
						continue;
					}
				}
				if (p -= f, p > 0) continue;
				f = Math.min(f, f + p + m);
				let t = [...r[0]][0].length, i = e.slice(0, n + r.index + t + f);
				if (Math.min(n, f) % 2) {
					let e = i.slice(1, -1);
					return {
						type: "em",
						raw: i,
						text: e,
						tokens: this.lexer.inlineTokens(e)
					};
				}
				let o = i.slice(2, -2);
				return {
					type: "strong",
					raw: i,
					text: o,
					tokens: this.lexer.inlineTokens(o)
				};
			}
		}
	}
	codespan(e) {
		let t = this.rules.inline.code.exec(e);
		if (t) {
			let e = t[2].replace(this.rules.other.newLineCharGlobal, " "), n = this.rules.other.nonSpaceChar.test(e), r = this.rules.other.startingSpaceChar.test(e) && this.rules.other.endingSpaceChar.test(e);
			return n && r && (e = e.substring(1, e.length - 1)), {
				type: "codespan",
				raw: t[0],
				text: e
			};
		}
	}
	br(e) {
		let t = this.rules.inline.br.exec(e);
		if (t) return {
			type: "br",
			raw: t[0]
		};
	}
	del(e, t, n = "") {
		let r = this.rules.inline.delLDelim.exec(e);
		if (r && (!r[1] || !n || this.rules.inline.punctuation.exec(n))) {
			let n = [...r[0]].length - 1, i, a, o = n, s = this.rules.inline.delRDelim, c = Kn(this, t), l = t.length - e.length + n;
			if (c < l) return;
			t = t.slice(-1 * e.length + n);
			let u = c - l;
			for (s.lastIndex = 0; (r = s.exec(t)) !== null && !(r.index > u);) {
				if (i = r[1] || r[2] || r[3] || r[4] || r[5] || r[6], !i || (a = [...i].length, a !== n)) continue;
				if (r[3] || r[4]) {
					o += a;
					continue;
				}
				if (o -= a, o > 0) continue;
				a = Math.min(a, a + o);
				let t = [...r[0]][0].length, s = e.slice(0, n + r.index + t + a), c = s.slice(n, -n);
				return {
					type: "del",
					raw: s,
					text: c,
					tokens: this.lexer.inlineTokens(c)
				};
			}
		}
	}
	autolink(e) {
		let t = this.rules.inline.autolink.exec(e);
		if (t) {
			let e, n;
			return t[2] === "@" ? (e = t[1], n = "mailto:" + e) : (e = t[1], n = e), {
				type: "link",
				raw: t[0],
				text: e,
				href: n,
				autolink: !0,
				tokens: [{
					type: "text",
					raw: e,
					text: e
				}]
			};
		}
	}
	url(e) {
		let t;
		if (t = this.rules.inline.url.exec(e)) {
			let e, n;
			if (t[2] === "@") e = t[0], n = "mailto:" + e;
			else {
				let r;
				do
					r = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
				while (r !== t[0]);
				e = t[0], n = t[1] === "www." ? "http://" + t[0] : t[0];
			}
			return {
				type: "link",
				raw: t[0],
				text: e,
				href: n,
				autolink: !0,
				tokens: [{
					type: "text",
					raw: e,
					text: e
				}]
			};
		}
	}
	inlineText(e) {
		let t = this.rules.inline.text.exec(e);
		if (t) {
			let e = this.lexer.state.inRawBlock;
			return {
				type: "text",
				raw: t[0],
				text: e ? t[0] : Pn(t[0]),
				escaped: e
			};
		}
	}
}, Qn = class e {
	tokens;
	options;
	state;
	inlineQueue;
	tokenizer;
	constructor(e) {
		this.tokens = [], this.tokens.links = Object.create(null), this.options = e || lt, this.options.tokenizer = this.options.tokenizer || new Zn(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
			inLink: !1,
			inRawBlock: !1,
			linkEmitted: !1,
			linkParenPossible: !0,
			top: !0
		};
		let t = {
			other: q,
			block: kn.normal,
			inline: An.normal
		};
		this.options.pedantic ? (t.block = kn.pedantic, t.inline = An.pedantic) : this.options.gfm && (t.block = kn.gfm, t.inline = this.options.breaks ? An.breaks : An.gfm), this.tokenizer.rules = t;
	}
	static get rules() {
		return {
			block: kn,
			inline: An
		};
	}
	static lex(t, n) {
		return new e(n).lex(t);
	}
	static lexInline(t, n) {
		return new e(n).inlineTokens(t);
	}
	lex(e) {
		e = e.replace(q.carriageReturn, "\n"), this.blockTokens(e, this.tokens);
		for (let e = 0; e < this.inlineQueue.length; e++) {
			let t = this.inlineQueue[e];
			this.state.inRawBlock = !1, this.inlineTokens(t.src, t.tokens);
		}
		return this.inlineQueue = [], this.tokens;
	}
	blockTokens(e, t = [], n = !1) {
		this.tokenizer.lexer = this, this.options.pedantic && (e = e.replace(q.tabCharGlobal, "    ").replace(q.spaceLine, ""));
		let r = 1 / 0;
		for (; e;) {
			if (e.length < r) r = e.length;
			else {
				this.infiniteLoopError(e.charCodeAt(0));
				break;
			}
			let i;
			if (this.options.extensions?.block?.some((n) => (i = n.call({ lexer: this }, e, t)) ? (e = e.substring(i.raw.length), t.push(i), !0) : !1)) continue;
			if (i = this.tokenizer.space(e)) {
				e = e.substring(i.raw.length);
				let n = t.at(-1);
				i.raw.length === 1 && n !== void 0 ? n.raw += "\n" : t.push(i);
				continue;
			}
			if (i = this.tokenizer.code(e)) {
				e = e.substring(i.raw.length);
				let n = t.at(-1);
				n?.type === "paragraph" || n?.type === "text" ? (n.raw += (n.raw.endsWith("\n") ? "" : "\n") + i.raw, n.text += "\n" + i.text, this.inlineQueue.at(-1).src = n.text) : t.push(i);
				continue;
			}
			if ((i = this.tokenizer.fences(e)) || (i = this.tokenizer.heading(e)) || (i = this.tokenizer.hr(e)) || (i = this.tokenizer.blockquote(e)) || (i = this.tokenizer.list(e)) || (i = this.tokenizer.html(e))) {
				e = e.substring(i.raw.length), t.push(i);
				continue;
			}
			if (i = this.tokenizer.def(e)) {
				e = e.substring(i.raw.length);
				let n = t.at(-1);
				n?.type === "paragraph" || n?.type === "text" ? (n.raw += (n.raw.endsWith("\n") ? "" : "\n") + i.raw, n.text += "\n" + i.raw, this.inlineQueue.at(-1).src = n.text) : (this.tokens.links[i.tag] || (this.tokens.links[i.tag] = {
					href: i.href,
					title: i.title
				}), t.push(i));
				continue;
			}
			if ((i = this.tokenizer.table(e)) || (i = this.tokenizer.lheading(e))) {
				e = e.substring(i.raw.length), t.push(i);
				continue;
			}
			let a = e;
			if (this.options.extensions?.startBlock) {
				let t = 1 / 0, n = e.slice(1), r;
				this.options.extensions.startBlock.forEach((e) => {
					r = e.call({ lexer: this }, n), typeof r == "number" && r >= 0 && (t = Math.min(t, r));
				}), t < 1 / 0 && t >= 0 && (a = e.substring(0, t + 1));
			}
			if (this.state.top && (i = this.tokenizer.paragraph(a))) {
				let r = t.at(-1);
				n && r?.type === "paragraph" ? (r.raw += (r.raw.endsWith("\n") ? "" : "\n") + i.raw, r.text += "\n" + i.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = r.text) : t.push(i), n = a.length !== e.length, e = e.substring(i.raw.length);
			} else if (i = this.tokenizer.text(e)) {
				e = e.substring(i.raw.length);
				let n = t.at(-1);
				n?.type === "text" ? (n.raw += (n.raw.endsWith("\n") ? "" : "\n") + i.raw, n.text += "\n" + i.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = n.text) : t.push(i);
			} else if (e) {
				this.infiniteLoopError(e.charCodeAt(0));
				break;
			}
		}
		return this.state.top = !0, t;
	}
	inline(e, t = []) {
		return this.inlineQueue.push({
			src: e,
			tokens: t
		}), t;
	}
	linkInText(e) {
		if (!e.includes("[")) return !1;
		let t = this.tokenizer.rules.inline.link;
		for (let n of e.matchAll(this.tokenizer.rules.inline.blockSkip)) if (t.test(n[0]) && e.charAt(n.index - 1) !== "!") return !0;
		for (let t of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)) {
			let e = t[0], n = e.lastIndexOf("[");
			if (e.charAt(0) !== "!" && Object.hasOwn(this.tokens.links, zn(e.slice(n + 1, -1))) && !(n > 1 && this.linkInText(e.slice(1, n - 1)))) return !0;
		}
		return !1;
	}
	inlineTokens(e, t = []) {
		this.tokenizer.lexer = this;
		let n = this.state.linkParenPossible;
		this.state.linkParenPossible = n && e.includes(")");
		try {
			return this.#e(e, t);
		} finally {
			this.state.linkParenPossible = n;
		}
	}
	#e(e, t) {
		let n = e.includes("*") || e.includes("_") || e.includes("~") || this.options.hooks?.emStrongMask || this.tokenizer.emStrong !== Zn.prototype.emStrong || this.tokenizer.del !== Zn.prototype.del ? this.#n(e) : e;
		Un(this.tokenizer, n);
		try {
			return this.#t(e, n, t);
		} finally {
			Wn(this.tokenizer);
		}
	}
	#t(e, t, n) {
		let r = !1, i = "", a = 1 / 0;
		for (; e;) {
			if (e.length < a) a = e.length;
			else {
				this.infiniteLoopError(e.charCodeAt(0));
				break;
			}
			r || (i = ""), r = !1;
			let o;
			if (this.options.extensions?.inline?.some((t) => (o = t.call({ lexer: this }, e, n)) ? (e = e.substring(o.raw.length), n.push(o), !0) : !1)) continue;
			if ((o = this.tokenizer.escape(e)) || (o = this.tokenizer.tag(e)) || (o = this.tokenizer.link(e))) {
				e = e.substring(o.raw.length), n.push(o);
				continue;
			}
			if (o = this.tokenizer.reflink(e, this.tokens.links)) {
				e = e.substring(o.raw.length);
				let t = n.at(-1);
				o.type === "text" && t?.type === "text" ? (t.raw += o.raw, t.text += o.text) : n.push(o);
				continue;
			}
			if ((o = this.tokenizer.emStrong(e, t, i)) || (o = this.tokenizer.codespan(e)) || (o = this.tokenizer.br(e)) || (o = this.tokenizer.del(e, t, i)) || (o = this.tokenizer.autolink(e)) || !this.state.inLink && (o = this.tokenizer.url(e))) {
				e = e.substring(o.raw.length), n.push(o);
				continue;
			}
			let s = e;
			if (this.options.extensions?.startInline) {
				let t = 1 / 0, n = e.slice(1), r;
				this.options.extensions.startInline.forEach((e) => {
					r = e.call({ lexer: this }, n), typeof r == "number" && r >= 0 && (t = Math.min(t, r));
				}), t < 1 / 0 && t >= 0 && (s = e.substring(0, t + 1));
			}
			if (o = this.tokenizer.inlineText(s)) {
				e = e.substring(o.raw.length), o.raw.slice(-1) !== "_" && (i = o.raw.slice(-1)), r = !0;
				let t = n.at(-1);
				t?.type === "text" ? (t.raw += o.raw, t.text += o.text) : n.push(o);
			} else if (e) {
				this.infiniteLoopError(e.charCodeAt(0));
				break;
			}
		}
		return n;
	}
	#n(e) {
		let t = e;
		if (this.tokens.links && e.includes("[")) {
			let e = this.tokenizer.rules.inline.reflinkSearch, n = (t) => {
				let r = t.lastIndexOf("[");
				if (!Object.hasOwn(this.tokens.links, zn(t.slice(r + 1, -1)))) return t;
				if (r > 1 && t.charAt(0) !== "!") {
					let i = t.slice(1, r - 1);
					if (this.linkInText(i)) return "[" + i.replace(e, n) + "][" + "a".repeat(t.length - r - 2) + "]";
				}
				return "[" + "a".repeat(t.length - 2) + "]";
			};
			t = t.replace(e, n);
		}
		return t = t.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode, (e, t, n) => n ? "+".repeat(e.length) : t ? t + e.slice(t.length, -t.length).replace(/`/g, "+") + t : e), t = t.replace(this.tokenizer.rules.inline.blockSkip, (e, t, n) => {
			let r = n ? n.length : 0;
			return e.slice(0, r) + "[" + "a".repeat(e.length - r - 2) + "]";
		}), t = this.options.hooks?.emStrongMask?.call({ lexer: this }, t) ?? t, t;
	}
	infiniteLoopError(e) {
		let t = "Infinite loop on byte: " + e;
		if (this.options.silent) console.error(t);
		else throw Error(t);
	}
}, $n = class {
	options;
	parser;
	constructor(e) {
		this.options = e || lt;
	}
	space(e) {
		return "";
	}
	code({ text: e, lang: t, escaped: n }) {
		let r = (t || "").match(q.notSpaceStart)?.[0], i = e ? e.replace(q.endingNewline, "") + "\n" : "";
		return r ? "<pre><code class=\"language-" + Nn(r) + "\">" + (n ? i : Nn(i, !0)) + "</code></pre>\n" : "<pre><code>" + (n ? i : Nn(i, !0)) + "</code></pre>\n";
	}
	blockquote({ tokens: e }) {
		return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
	}
	html({ text: e }) {
		return e;
	}
	def(e) {
		return "";
	}
	heading({ tokens: e, depth: t }) {
		return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
	}
	hr(e) {
		return "<hr>\n";
	}
	list(e) {
		let t = e.ordered, n = e.start, r = "";
		for (let t = 0; t < e.items.length; t++) {
			let n = e.items[t];
			r += this.listitem(n);
		}
		let i = t ? "ol" : "ul", a = t && n !== 1 ? " start=\"" + n + "\"" : "";
		return "<" + i + a + ">\n" + r + "</" + i + ">\n";
	}
	listitem(e) {
		return `<li>${this.parser.parse(e.tokens)}</li>
`;
	}
	checkbox({ checked: e }) {
		return "<input " + (e ? "checked=\"\" " : "") + "disabled=\"\" type=\"checkbox\"> ";
	}
	paragraph({ tokens: e }) {
		return `<p>${this.parser.parseInline(e)}</p>
`;
	}
	table(e) {
		let t = "", n = "";
		for (let t = 0; t < e.header.length; t++) n += this.tablecell(e.header[t]);
		t += this.tablerow({ text: n });
		let r = "";
		for (let t = 0; t < e.rows.length; t++) {
			let i = e.rows[t];
			n = "";
			for (let e = 0; e < i.length; e++) n += this.tablecell(i[e]);
			r += this.tablerow({ text: n });
		}
		return r &&= `<tbody>${r}</tbody>`, "<table>\n<thead>\n" + t + "</thead>\n" + r + "</table>\n";
	}
	tablerow({ text: e }) {
		return `<tr>
${e}</tr>
`;
	}
	tablecell(e) {
		let t = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
		return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
	}
	strong({ tokens: e }) {
		return `<strong>${this.parser.parseInline(e)}</strong>`;
	}
	em({ tokens: e }) {
		return `<em>${this.parser.parseInline(e)}</em>`;
	}
	codespan({ text: e }) {
		return `<code>${Nn(e, !0)}</code>`;
	}
	br(e) {
		return "<br>";
	}
	del({ tokens: e }) {
		return `<del>${this.parser.parseInline(e)}</del>`;
	}
	link({ href: e, title: t, text: n, tokens: r, autolink: i }) {
		let a = i ? Nn(n, !0) : this.parser.parseInline(r), o = Fn(e);
		if (o === null) return a;
		e = Nn(o, i);
		let s = "<a href=\"" + e + "\"";
		return t && (s += " title=\"" + Nn(t) + "\""), s += ">" + a + "</a>", s;
	}
	image({ href: e, title: t, text: n, tokens: r }) {
		r && (n = this.parser.parseInline(r, this.parser.textRenderer));
		let i = Fn(e);
		if (i === null) return Nn(n);
		e = i;
		let a = `<img src="${Nn(e)}" alt="${Nn(n)}"`;
		return t && (a += ` title="${Nn(t)}"`), a += ">", a;
	}
	text(e) {
		return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : Nn(e.text);
	}
}, er = class {
	parser;
	strong({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	em({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	codespan({ text: e }) {
		return e;
	}
	del({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	html({ text: e }) {
		return e;
	}
	text({ text: e }) {
		return e;
	}
	link({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	image({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	br() {
		return "";
	}
	checkbox({ raw: e }) {
		return e;
	}
}, tr = class e {
	options;
	renderer;
	textRenderer;
	constructor(e) {
		this.options = e || lt, this.options.renderer = this.options.renderer || new $n(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new er(), this.textRenderer.parser = this;
	}
	static parse(t, n) {
		return new e(n).parse(t);
	}
	static parseInline(t, n) {
		return new e(n).parseInline(t);
	}
	parse(e) {
		this.renderer.parser = this;
		let t = "";
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (this.options.extensions?.renderers?.[r.type]) {
				let e = r, n = this.options.extensions.renderers[e.type].call({ parser: this }, e);
				if (n !== !1 || ![
					"space",
					"hr",
					"heading",
					"code",
					"table",
					"blockquote",
					"list",
					"checkbox",
					"html",
					"def",
					"paragraph",
					"text"
				].includes(e.type)) {
					t += n || "";
					continue;
				}
			}
			let i = r;
			switch (i.type) {
				case "space":
					t += this.renderer.space(i);
					break;
				case "hr":
					t += this.renderer.hr(i);
					break;
				case "heading":
					t += this.renderer.heading(i);
					break;
				case "code":
					t += this.renderer.code(i);
					break;
				case "table":
					t += this.renderer.table(i);
					break;
				case "blockquote":
					t += this.renderer.blockquote(i);
					break;
				case "list":
					t += this.renderer.list(i);
					break;
				case "checkbox":
					t += this.renderer.checkbox(i);
					break;
				case "html":
					t += this.renderer.html(i);
					break;
				case "def":
					t += this.renderer.def(i);
					break;
				case "paragraph":
					t += this.renderer.paragraph(i);
					break;
				case "text":
					t += this.renderer.text(i);
					break;
				default: {
					let e = "Token with \"" + i.type + "\" type was not found.";
					if (this.options.silent) return console.error(e), "";
					throw Error(e);
				}
			}
		}
		return t;
	}
	parseInline(e, t = this.renderer) {
		this.renderer.parser = this;
		let n = "";
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (this.options.extensions?.renderers?.[i.type]) {
				let e = this.options.extensions.renderers[i.type].call({ parser: this }, i);
				if (e !== !1 || ![
					"escape",
					"html",
					"link",
					"image",
					"checkbox",
					"strong",
					"em",
					"codespan",
					"br",
					"del",
					"text"
				].includes(i.type)) {
					n += e || "";
					continue;
				}
			}
			let a = i;
			switch (a.type) {
				case "escape":
					n += t.text(a);
					break;
				case "html":
					n += t.html(a);
					break;
				case "link":
					n += t.link(a);
					break;
				case "image":
					n += t.image(a);
					break;
				case "checkbox":
					n += t.checkbox(a);
					break;
				case "strong":
					n += t.strong(a);
					break;
				case "em":
					n += t.em(a);
					break;
				case "codespan":
					n += t.codespan(a);
					break;
				case "br":
					n += t.br(a);
					break;
				case "del":
					n += t.del(a);
					break;
				case "text":
					n += t.text(a);
					break;
				default: {
					let e = "Token with \"" + a.type + "\" type was not found.";
					if (this.options.silent) return console.error(e), "";
					throw Error(e);
				}
			}
		}
		return n;
	}
}, nr = class {
	options;
	block;
	constructor(e) {
		this.options = e || lt;
	}
	static passThroughHooks = /* @__PURE__ */ new Set([
		"preprocess",
		"postprocess",
		"processAllTokens",
		"emStrongMask"
	]);
	static passThroughHooksRespectAsync = /* @__PURE__ */ new Set([
		"preprocess",
		"postprocess",
		"processAllTokens"
	]);
	preprocess(e) {
		return e;
	}
	postprocess(e) {
		return e;
	}
	processAllTokens(e) {
		return e;
	}
	emStrongMask(e) {
		return e;
	}
	provideLexer(e = this.block) {
		return e ? Qn.lex : Qn.lexInline;
	}
	provideParser(e = this.block) {
		return e ? tr.parse : tr.parseInline;
	}
};
function rr(e, t) {
	if (Array.isArray(t)) for (let n = 0; n < t.length; n++) e.push(t[n]);
	else e.push(t);
}
var ir = class {
	defaults = ct();
	options = this.setOptions;
	parse = this.parseMarkdown(!0);
	parseInline = this.parseMarkdown(!1);
	Parser = tr;
	Renderer = $n;
	TextRenderer = er;
	Lexer = Qn;
	Tokenizer = Zn;
	Hooks = nr;
	constructor(...e) {
		this.use(...e);
	}
	walkTokens(e, t) {
		let n = [];
		for (let r of e) switch (rr(n, t.call(this, r)), r.type) {
			case "table": {
				let e = r;
				for (let r of e.header) rr(n, this.walkTokens(r.tokens, t));
				for (let r of e.rows) for (let e of r) rr(n, this.walkTokens(e.tokens, t));
				break;
			}
			case "list": {
				let e = r;
				rr(n, this.walkTokens(e.items, t));
				break;
			}
			default: {
				let e = r;
				this.defaults.extensions?.childTokens?.[e.type] ? this.defaults.extensions.childTokens[e.type].forEach((r) => {
					let i = e[r].flat(1 / 0);
					rr(n, this.walkTokens(i, t));
				}) : e.tokens && rr(n, this.walkTokens(e.tokens, t));
			}
		}
		return n;
	}
	use(...e) {
		let t = this.defaults.extensions || {
			renderers: Object.create(null),
			childTokens: Object.create(null)
		};
		return e.forEach((e) => {
			let n = { ...e };
			if (n.async = this.defaults.async || n.async || !1, e.extensions && (e.extensions.forEach((e) => {
				if (!e.name) throw Error("extension name required");
				if ("renderer" in e) {
					let n = t.renderers[e.name];
					n ? t.renderers[e.name] = function(...t) {
						let r = e.renderer.apply(this, t);
						return r === !1 && (r = n.apply(this, t)), r;
					} : t.renderers[e.name] = e.renderer;
				}
				if ("tokenizer" in e) {
					if (!e.level || e.level !== "block" && e.level !== "inline") throw Error("extension level must be 'block' or 'inline'");
					let n = t[e.level];
					n ? n.unshift(e.tokenizer) : t[e.level] = [e.tokenizer], e.start && (e.level === "block" ? t.startBlock ? t.startBlock.push(e.start) : t.startBlock = [e.start] : e.level === "inline" && (t.startInline ? t.startInline.push(e.start) : t.startInline = [e.start]));
				}
				"childTokens" in e && e.childTokens && (t.childTokens[e.name] = e.childTokens);
			}), n.extensions = t), e.renderer) {
				let t = this.defaults.renderer || new $n(this.defaults);
				for (let n in e.renderer) {
					if (!(n in t)) throw Error(`renderer '${n}' does not exist`);
					if (["options", "parser"].includes(n)) continue;
					let r = n, i = e.renderer[r], a = t[r];
					t[r] = (...e) => {
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n === !1 ? "" : n ?? "";
					};
				}
				n.renderer = t;
			}
			if (e.tokenizer) {
				let t = this.defaults.tokenizer || new Zn(this.defaults);
				for (let n in e.tokenizer) {
					if (!(n in t)) throw Error(`tokenizer '${n}' does not exist`);
					if ([
						"options",
						"rules",
						"lexer"
					].includes(n)) continue;
					let r = n, i = e.tokenizer[r], a = t[r];
					t[r] = (...e) => {
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n;
					};
				}
				n.tokenizer = t;
			}
			if (e.hooks) {
				let t = this.defaults.hooks || new nr();
				for (let n in e.hooks) {
					if (!(n in t)) throw Error(`hook '${n}' does not exist`);
					if (["options", "block"].includes(n)) continue;
					let r = n, i = e.hooks[r], a = t[r];
					t[r] = nr.passThroughHooks.has(n) ? (e) => {
						if (t.options.async && nr.passThroughHooksRespectAsync.has(n)) return (async () => {
							let n = await i.call(t, e);
							return a.call(t, n);
						})();
						let r = i.call(t, e);
						return a.call(t, r);
					} : (...e) => {
						if (t.options.async) return (async () => {
							let n = await i.apply(t, e);
							return n === !1 && (n = await a.apply(t, e)), n;
						})();
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n;
					};
				}
				n.hooks = t;
			}
			if (e.walkTokens) {
				let t = this.defaults.walkTokens, r = e.walkTokens;
				n.walkTokens = function(e) {
					let n = [];
					return rr(n, r.call(this, e)), t && rr(n, t.call(this, e)), n;
				};
			}
			this.defaults = {
				...this.defaults,
				...n
			};
		}), this;
	}
	setOptions(e) {
		return this.defaults = {
			...this.defaults,
			...e
		}, this;
	}
	lexer(e, t) {
		return Qn.lex(e, t ?? this.defaults);
	}
	parser(e, t) {
		return tr.parse(e, t ?? this.defaults);
	}
	parseMarkdown(e) {
		return (t, n) => {
			let r = { ...n }, i = {
				...this.defaults,
				...r
			}, a = this.onError(!!i.silent, !!i.async);
			if (this.defaults.async === !0 && r.async === !1) return a(/* @__PURE__ */ Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
			if (typeof t > "u" || t === null) return a(/* @__PURE__ */ Error("marked(): input parameter is undefined or null"));
			if (typeof t != "string") return a(/* @__PURE__ */ Error("marked(): input parameter is of type " + Object.prototype.toString.call(t) + ", string expected"));
			if (i.hooks && (i.hooks.options = i, i.hooks.block = e), i.async) return (async () => {
				let n = i.hooks ? await i.hooks.preprocess(t) : t, r = await (i.hooks ? await i.hooks.provideLexer(e) : e ? Qn.lex : Qn.lexInline)(n, i), a = i.hooks ? await i.hooks.processAllTokens(r) : r;
				i.walkTokens && await Promise.all(this.walkTokens(a, i.walkTokens));
				let o = await (i.hooks ? await i.hooks.provideParser(e) : e ? tr.parse : tr.parseInline)(a, i);
				return i.hooks ? await i.hooks.postprocess(o) : o;
			})().catch(a);
			try {
				i.hooks && (t = i.hooks.preprocess(t));
				let n = (i.hooks ? i.hooks.provideLexer(e) : e ? Qn.lex : Qn.lexInline)(t, i);
				i.hooks && (n = i.hooks.processAllTokens(n)), i.walkTokens && this.walkTokens(n, i.walkTokens);
				let r = (i.hooks ? i.hooks.provideParser(e) : e ? tr.parse : tr.parseInline)(n, i);
				return i.hooks && (r = i.hooks.postprocess(r)), r;
			} catch (e) {
				return a(e);
			}
		};
	}
	onError(e, t) {
		return (n) => {
			if (n.message += "\nPlease report this to https://github.com/markedjs/marked.", e) {
				let e = "<p>An error occurred:</p><pre>" + Nn(n.message + "", !0) + "</pre>";
				return t ? Promise.resolve(e) : e;
			}
			if (t) return Promise.reject(n);
			throw n;
		};
	}
}, ar = new ir();
function J(e, t) {
	return ar.parse(e, t);
}
J.options = J.setOptions = function(e) {
	return ar.setOptions(e), J.defaults = ar.defaults, ut(J.defaults), J;
}, J.getDefaults = ct, J.defaults = lt;
function or(...e) {
	return ar.use(...e), J.defaults = ar.defaults, ut(J.defaults), J;
}
J.use = or, J.walkTokens = function(e, t) {
	return ar.walkTokens(e, t);
}, J.parseInline = ar.parseInline, J.Parser = tr, J.parser = tr.parse, J.Renderer = $n, J.TextRenderer = er, J.Lexer = Qn, J.lexer = Qn.lex, J.Tokenizer = Zn, J.Hooks = nr, J.parse = J, J.options, J.setOptions, J.walkTokens, J.parseInline, tr.parse, Qn.lex;
// ../../../node_modules/dompurify/dist/purify.es.mjs
function sr(e, t) {
	this.v = e, this.k = t;
}
function cr(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function lr(e) {
	if (Array.isArray(e)) return e;
}
function ur(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function dr() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function fr(e, t) {
	return lr(e) || ur(e, t) || pr(e, t) || dr();
}
function pr(e, t) {
	if (e) {
		if (typeof e == "string") return cr(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? cr(e, t) : void 0;
	}
}
function mr(e) {
	var t, n;
	function r(t, n) {
		try {
			var a = e[t](n), o = a.value, s = o instanceof sr;
			Promise.resolve(s ? o.v : o).then(function(n) {
				if (s) {
					var c = t === "return" && o.k ? t : "next";
					if (!o.k || n.done) return r(c, n);
					n = e[c](n).value;
				}
				i(!!a.done, n);
			}, function(e) {
				r("throw", e);
			});
		} catch (e) {
			i(2, e);
		}
	}
	function i(e, i) {
		e === 2 ? t.reject(i) : t.resolve({
			value: i,
			done: e
		}), (t = t.next) ? r(t.key, t.arg) : n = null;
	}
	this._invoke = function(e, i) {
		return new Promise(function(a, o) {
			var s = {
				key: e,
				arg: i,
				resolve: a,
				reject: o,
				next: null
			};
			n ? n = n.next = s : (t = n = s, r(e, i));
		});
	}, typeof e.return != "function" && (this.return = void 0);
}
mr.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, mr.prototype.next = function(e) {
	return this._invoke("next", e);
}, mr.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, mr.prototype.return = function(e) {
	return this._invoke("return", e);
};
var hr = Object.entries, gr = Object.setPrototypeOf, _r = Object.isFrozen, vr = Object.getPrototypeOf, yr = Object.getOwnPropertyDescriptor, Y = Object.freeze, br = Object.seal, xr = Object.create, Sr = typeof Reflect < "u" && Reflect, Cr = Sr.apply, wr = Sr.construct;
Y ||= function(e) {
	return e;
}, br ||= function(e) {
	return e;
}, Cr ||= function(e, t) {
	var n = [...arguments].slice(2);
	return e.apply(t, n);
}, wr ||= function(e) {
	return new e(...[...arguments].slice(1));
};
var Tr = Z(Array.prototype.forEach);
Array.prototype.indexOf;
var Er = Z(Array.prototype.lastIndexOf), Dr = Z(Array.prototype.pop), Or = Z(Array.prototype.push), kr = Z(Array.prototype.slice), Ar = Z(Array.prototype.splice), jr = Array.isArray, Mr = Jr(Set), Nr = Z(Set.prototype.add), Pr = Z(Set.prototype.has), Fr = Z(String.prototype.toLowerCase), Ir = Z(String.prototype.toString), Lr = Z(String.prototype.match), Rr = Z(String.prototype.replace), zr = Z(String.prototype.indexOf), Br = Z(String.prototype.trim), Vr = Z(Number.prototype.toString), Hr = Z(Boolean.prototype.toString), Ur = typeof BigInt > "u" ? null : Z(BigInt.prototype.toString), Wr = typeof Symbol > "u" ? null : Z(Symbol.prototype.toString), Gr = Z(Object.prototype.hasOwnProperty), Kr = Z(Object.prototype.toString), X = Z(RegExp.prototype.test), qr = Jr(TypeError);
function Z(e) {
	return function(t) {
		t instanceof RegExp && (t.lastIndex = 0);
		var n = [...arguments].slice(1);
		return Cr(e, t, n);
	};
}
function Jr(e) {
	return function() {
		return wr(e, [...arguments]);
	};
}
function Q(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Fr;
	if (gr && gr(e, null), !jr(t)) return e;
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		if (typeof i == "string") {
			let e = n(i);
			e !== i && (_r(t) || (t[r] = e), i = e);
		}
		e[i] = !0;
	}
	return e;
}
function Yr(e) {
	for (let t = 0; t < e.length; t++) Gr(e, t) || (e[t] = null);
	return e;
}
function Xr(e) {
	let t = xr(null);
	for (let r of hr(e)) {
		var n = fr(r, 2);
		let i = n[0], a = n[1];
		Gr(e, i) && (t[i] = jr(a) ? Yr(a) : a && typeof a == "object" && a.constructor === Object ? Xr(a) : a);
	}
	return t;
}
function Zr(e) {
	switch (typeof e) {
		case "string": return e;
		case "number": return Vr(e);
		case "boolean": return Hr(e);
		case "bigint": return Ur ? Ur(e) : "0";
		case "symbol": return Wr ? Wr(e) : "Symbol()";
		case "undefined": return Kr(e);
		case "function":
		case "object": {
			if (e === null) return Kr(e);
			let t = e, n = Qr(t, "toString");
			if (typeof n == "function") {
				let e = n(t);
				return typeof e == "string" ? e : Kr(e);
			}
			return Kr(e);
		}
		default: return Kr(e);
	}
}
function Qr(e, t) {
	for (; e !== null;) {
		let n = yr(e, t);
		if (n) {
			if (n.get) return Z(n.get);
			if (typeof n.value == "function") return Z(n.value);
		}
		e = vr(e);
	}
	function n() {
		return null;
	}
	return n;
}
function $r(e, t) {
	for (; e !== null;) {
		let n = yr(e, t);
		if (n) return n.get ? Z(n.get) : null;
		e = vr(e);
	}
	return null;
}
function ei(e) {
	try {
		return X(e, ""), !0;
	} catch {
		return !1;
	}
}
var ti = Y(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), ni = Y(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.enterkeyhint.exportparts.filter.font.g.glyph.glyphref.hkern.image.inputmode.line.lineargradient.marker.mask.metadata.mpath.part.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), ri = Y([
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence"
]), ii = Y([
	"animate",
	"color-profile",
	"cursor",
	"discard",
	"font-face",
	"font-face-format",
	"font-face-name",
	"font-face-src",
	"font-face-uri",
	"foreignobject",
	"hatch",
	"hatchpath",
	"mesh",
	"meshgradient",
	"meshpatch",
	"meshrow",
	"missing-glyph",
	"script",
	"set",
	"solidcolor",
	"unknown",
	"use"
]), ai = Y(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), oi = Y([
	"maction",
	"maligngroup",
	"malignmark",
	"mlongdiv",
	"mscarries",
	"mscarry",
	"msgroup",
	"mstack",
	"msline",
	"msrow",
	"semantics",
	"annotation",
	"annotation-xml",
	"mprescripts",
	"none"
]), si = Y(["#text"]), ci = Y(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns".split(".")), li = Y(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), ui = Y(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), di = Y([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), fi = br(/{{[\w\W]*|^[\w\W]*}}/g), pi = br(/<%[\w\W]*|^[\w\W]*%>/g), mi = br(/\${[\w\W]*/g), hi = br(/^data-[\-\w.\u00B7-\uFFFF]+$/), gi = br(/^aria-[\-\w]+$/), _i = br(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), vi = br(/^(?:\w+script|data):/i), yi = br(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), bi = br(/^html$/i), xi = br(/^[a-z][.\w]*(-[.\w]+)+$/i), Si = br(/<[/\w!]/g), Ci = br(/<[/\w]/g), wi = br(/<\/no(script|embed|frames)/i), Ti = br(/\/>/i), $ = {
	element: 1,
	attribute: 2,
	text: 3,
	cdataSection: 4,
	entityReference: 5,
	entityNode: 6,
	processingInstruction: 7,
	comment: 8,
	document: 9,
	documentType: 10,
	documentFragment: 11,
	notation: 12
}, Ei = Y(Q({}, [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
])), Di = function() {
	return typeof window > "u" ? null : window;
}, Oi = function(e, t) {
	if (typeof e != "object" || typeof e.createPolicy != "function") return null;
	let n = null, r = "data-tt-policy-suffix";
	t && t.hasAttribute(r) && (n = t.getAttribute(r));
	let i = "dompurify" + (n ? "#" + n : "");
	try {
		return e.createPolicy(i, {
			createHTML(e) {
				return e;
			},
			createScriptURL(e) {
				return e;
			}
		});
	} catch {
		return console.warn("TrustedTypes policy " + i + " could not be created."), null;
	}
}, ki = function() {
	return {
		afterSanitizeAttributes: [],
		afterSanitizeElements: [],
		afterSanitizeShadowDOM: [],
		beforeSanitizeAttributes: [],
		beforeSanitizeElements: [],
		beforeSanitizeShadowDOM: [],
		uponSanitizeAttribute: [],
		uponSanitizeElement: [],
		uponSanitizeShadowNode: []
	};
}, Ai = function(e, t, n, r) {
	return Gr(e, t) && jr(e[t]) ? Q(r.base ? Xr(r.base) : {}, e[t], r.transform) : n;
}, ji = function(e, t, n) {
	let r = Gr(e, t) ? e[t] : void 0;
	return r && typeof r == "object" ? Xr(r) : n();
};
function Mi() {
	let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Di(), t = (e) => Mi(e);
	if (t.version = "3.4.17", t.removed = [], !e || !e.document || e.document.nodeType !== $.document || !e.Element) return t.isSupported = !1, t;
	let n = e.document, r = n, i = r.currentScript;
	e.DocumentFragment;
	let a = e.HTMLTemplateElement, o = e.Node, s = e.Element, c = e.NodeFilter;
	e.NamedNodeMap === void 0 && (e.NamedNodeMap || e.MozNamedAttrMap), e.HTMLFormElement;
	let l = e.DOMParser, u = e.trustedTypes, d = s.prototype, f = Qr(d, "cloneNode"), p = Qr(d, "remove"), m = Qr(d, "removeAttributeNode"), h = Qr(d, "nextSibling"), g = Qr(d, "childNodes"), _ = Qr(d, "parentNode"), v = Qr(d, "shadowRoot"), y = Qr(d, "attributes"), ee = o && o.prototype ? Qr(o.prototype, "nodeType") : null, b = o && o.prototype ? Qr(o.prototype, "nodeName") : null, x = o && o.prototype ? Qr(o.prototype, "ownerDocument") : null, S = function(e) {
		return ee ? ee(e) : e.nodeType;
	}, C = function(e) {
		return b ? b(e) : e.nodeName;
	}, te = $r(d, "namespaceURI"), w = function(e) {
		return te ? te(e) : e.namespaceURI;
	};
	if (typeof a == "function") {
		let e = n.createElement("template");
		e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
	}
	let T, E = "", D, ne = !1, re = 0, ie = function() {
		if (re > 0) throw qr("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	}, ae = function(e) {
		ie(), re++;
		try {
			return T.createHTML(e);
		} finally {
			re--;
		}
	}, oe = function(e) {
		ie(), re++;
		try {
			return T.createScriptURL(e);
		} finally {
			re--;
		}
	}, O = function() {
		return ne ||= (D = Oi(u, i), !0), D;
	}, se = n, ce = se.implementation, le = se.createNodeIterator, ue = se.createDocumentFragment, de = se.getElementsByTagName, fe = r.importNode, k = ki();
	t.isSupported = typeof hr == "function" && typeof _ == "function" && ce && ce.createHTMLDocument !== void 0;
	let pe = fi, me = pi, he = mi, ge = hi, _e = gi, A = vi, ve = yi, ye = xi, be = _i, j = null, M = Q({}, [
		...ti,
		...ni,
		...ri,
		...ai,
		...si
	]), N = null, xe = Q({}, [
		...ci,
		...li,
		...ui,
		...di
	]), Se = Object.seal(xr(null, {
		tagNameCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		attributeNameCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		allowCustomizedBuiltInElements: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: !1
		}
	})), Ce = null, we = null, Te = Object.seal(xr(null, {
		tagCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		attributeCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		}
	})), Ee = !0, P = !0, De = !1, F = !0, Oe = !1, I = !0, ke = !1, Ae = !1, je = null, Me = null, Ne = !1, Pe = !1, Fe = !1, Ie = !1, Le = !0, Re = !1, ze = "user-content-", Be = !0, Ve = !1, He = null, Ue = {}, We = null, L = Q({}, /* @__PURE__ */ "annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp".split(".")), Ge = null, R = Q({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), Ke = null, z = Q({}, [
		"alt",
		"class",
		"for",
		"id",
		"label",
		"name",
		"pattern",
		"placeholder",
		"role",
		"summary",
		"title",
		"value",
		"style",
		"xmlns"
	]), B = "http://www.w3.org/1998/Math/MathML", V = "http://www.w3.org/2000/svg", qe = "http://www.w3.org/1999/xhtml", Je = qe, Ye = !1, H = null, Xe = Q({}, [
		B,
		V,
		qe
	], Ir), Ze = Y([
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	]), Qe = Q({}, Ze), U = Y(["annotation-xml"]), W = Q({}, U), $e = Q({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), et = null, tt = ["application/xhtml+xml", "text/html"], G = null, nt = null, rt = n.createElement("form"), it = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, at = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		if (nt && nt === e) return;
		e && typeof e == "object" || (e = {}), e = Xr(e), et = tt.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, G = et === "application/xhtml+xml" ? Ir : Fr, j = Ai(e, "ALLOWED_TAGS", M, { transform: G }), N = Ai(e, "ALLOWED_ATTR", xe, { transform: G }), H = Ai(e, "ALLOWED_NAMESPACES", Xe, { transform: Ir }), Ke = Ai(e, "ADD_URI_SAFE_ATTR", z, {
			transform: G,
			base: z
		}), Ge = Ai(e, "ADD_DATA_URI_TAGS", R, {
			transform: G,
			base: R
		}), We = Ai(e, "FORBID_CONTENTS", L, { transform: G }), Ce = Ai(e, "FORBID_TAGS", Xr({}), { transform: G }), we = Ai(e, "FORBID_ATTR", Xr({}), { transform: G }), Ue = Gr(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? Xr(e.USE_PROFILES) : e.USE_PROFILES : !1, Ee = e.ALLOW_ARIA_ATTR !== !1, P = e.ALLOW_DATA_ATTR !== !1, De = e.ALLOW_UNKNOWN_PROTOCOLS || !1, F = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Oe = e.SAFE_FOR_TEMPLATES || !1, I = e.SAFE_FOR_XML !== !1, ke = e.WHOLE_DOCUMENT || !1, Pe = e.RETURN_DOM || !1, Fe = e.RETURN_DOM_FRAGMENT || !1, Ie = e.RETURN_TRUSTED_TYPE || !1, Ne = e.FORCE_BODY || !1, Le = e.SANITIZE_DOM !== !1, Re = e.SANITIZE_NAMED_PROPS || !1, Be = e.KEEP_CONTENT !== !1, Ve = e.IN_PLACE || !1, be = ei(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : _i, Je = typeof e.NAMESPACE == "string" ? e.NAMESPACE : qe, Qe = ji(e, "MATHML_TEXT_INTEGRATION_POINTS", () => Q({}, Ze)), W = ji(e, "HTML_INTEGRATION_POINTS", () => Q({}, U));
		let t = ji(e, "CUSTOM_ELEMENT_HANDLING", () => xr(null));
		if (Se = xr(null), Gr(t, "tagNameCheck") && it(t.tagNameCheck) && (Se.tagNameCheck = t.tagNameCheck), Gr(t, "attributeNameCheck") && it(t.attributeNameCheck) && (Se.attributeNameCheck = t.attributeNameCheck), Gr(t, "allowCustomizedBuiltInElements") && typeof t.allowCustomizedBuiltInElements == "boolean" && (Se.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), br(Se), Oe && (P = !1), Fe && (Pe = !0), Ue && (j = Q({}, si), N = xr(null), Ue.html === !0 && (Q(j, ti), Q(N, ci)), Ue.svg === !0 && (Q(j, ni), Q(N, li), Q(N, di)), Ue.svgFilters === !0 && (Q(j, ri), Q(N, li), Q(N, di)), Ue.mathMl === !0 && (Q(j, ai), Q(N, ui), Q(N, di))), Te.tagCheck = null, Te.attributeCheck = null, Gr(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? Te.tagCheck = e.ADD_TAGS : jr(e.ADD_TAGS) && (j === M && (j = Xr(j)), Q(j, e.ADD_TAGS, G))), Gr(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? Te.attributeCheck = e.ADD_ATTR : jr(e.ADD_ATTR) && (N === xe && (N = Xr(N)), Q(N, e.ADD_ATTR, G))), Gr(e, "ADD_FORBID_CONTENTS") && jr(e.ADD_FORBID_CONTENTS) && (We === L && (We = Xr(We)), Q(We, e.ADD_FORBID_CONTENTS, G)), Be && (j["#text"] = !0), ke && Q(j, [
			"html",
			"head",
			"body"
		]), j.table && (Q(j, ["tbody"]), delete Ce.tbody), e.TRUSTED_TYPES_POLICY) {
			if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw qr("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw qr("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			let t = T;
			T = e.TRUSTED_TYPES_POLICY;
			try {
				E = ae("");
			} catch (e) {
				throw T = t, e;
			}
		} else e.TRUSTED_TYPES_POLICY === null ? (T = void 0, E = "") : (T === void 0 && (T = O()), T && typeof E == "string" && (E = ae("")));
		Y && Y(e), nt = e;
	}, ot = Q({}, [
		...ni,
		...ri,
		...ii
	]), st = Q({}, [...ai, ...oi]), ct = function(e, t, n) {
		return t.namespaceURI === qe ? e === "svg" : t.namespaceURI === B ? e === "svg" && (n === "annotation-xml" || Qe[n]) : !!ot[e];
	}, lt = function(e, t, n) {
		return t.namespaceURI === qe ? e === "math" : t.namespaceURI === V ? e === "math" && W[n] : !!st[e];
	}, ut = function(e, t, n) {
		return t.namespaceURI === V && !W[n] || t.namespaceURI === B && !Qe[n] ? !1 : !st[e] && ($e[e] || !ot[e]);
	}, dt = function(e) {
		let t = w(e), n = Fr(C(e)), r = _(e), i, a;
		return r && S(r) === $.element ? (i = { namespaceURI: w(r) }, a = Fr(C(r))) : (i = { namespaceURI: Je }, a = "template"), H[t] ? t === V ? ct(n, i, a) : t === B ? lt(n, i, a) : t === qe ? ut(n, i, a) : !!(et === "application/xhtml+xml" && H[t]) : !1;
	}, ft = function(e) {
		Or(t.removed, { element: e });
		try {
			_(e).removeChild(e);
		} catch {
			if (p(e), !_(e)) throw qr("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		}
	}, K = function(e, t, n) {
		try {
			m(e, t);
		} catch {
			try {
				e.removeAttribute(n);
			} catch {}
		}
	}, pt = function(e) {
		gt(e);
		let t = g(e);
		t && Tr(kr(t), (e) => {
			try {
				p(e);
			} catch {}
		});
		let n = S(e) === $.element ? y(e) : null;
		if (n) for (let t = n.length - 1; t >= 0; --t) {
			let r = n[t], i = r && r.name;
			typeof i == "string" && K(e, r, i);
		}
	}, q = function(e, n, r) {
		if (!r) try {
			r = n.getAttributeNode(e);
		} catch {
			r = null;
		}
		Or(t.removed, {
			attribute: r || null,
			from: n
		});
		try {
			r ? m(n, r) : n.removeAttribute(e);
		} catch {
			try {
				n.removeAttribute(e);
			} catch {}
		}
		if (e === "is") {
			if (Pe || Fe) try {
				ft(n);
			} catch {}
			else try {
				n.setAttribute(e, "");
			} catch {}
		}
	}, mt = function(e) {
		let t = y(e);
		if (t) for (let n = t.length - 1; n >= 0; --n) {
			let r = t[n], i = r && r.name;
			typeof i != "string" || N[G(i)] || K(e, r, i);
		}
	}, ht = function(e, t) {
		let n = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r = [e];
		for (; r.length > 0;) {
			let e = r.pop();
			if (t(e) === !1) continue;
			if (n && S(e) === $.element) {
				let t = v(e);
				jt(t) && r.push(t);
			}
			let i = g(e);
			if (i) for (let e = i.length - 1; e >= 0; --e) r.push(i[e]);
		}
	}, gt = function(e) {
		ht(e, (e) => {
			S(e) === $.element && mt(e);
		});
	}, _t = function(e) {
		let t = [];
		return ht(e, (e) => {
			t.push(e);
		}, !0), t;
	}, vt = function(e, t) {
		let n = Mr();
		Tr(_t(e), (e) => {
			S(e) === $.element && Nr(n, e);
		}), Tr(t, (e) => {
			S(e) === $.element && !Pr(n, e) && mt(e);
		});
	}, yt = function(e, n) {
		let r = !1;
		return Tr(t.removed, (t) => {
			t.element && (r ||= t.element === e, gt(t.element));
		}), vt(e, n), r;
	}, bt = function(e, t) {
		let n = He, r = null, i = () => (r || (r = Mr(), Tr(t, (e) => {
			Nr(r, e);
		})), r);
		for (let t = 0;; t++) {
			let r = _t(e), a = [e], o = !1;
			if (Tr(r, (e) => {
				S(e) === $.documentFragment ? Or(a, e) : !o && !Pr(n, e) && (o = Pr(i(), e));
			}), !o) return;
			if (t >= 8) throw qr("the tree kept changing during in-place sanitization; refusing to return it");
			Tr(a, (t, n) => {
				xt(t, n > 0, e, i());
			});
		}
	}, xt = function(e, t, n, r) {
		let i = Et(e), a;
		for (; a = i.nextNode();) Pr(r, a) && !Pr(He, a) && (t && Nt(k.uponSanitizeShadowNode, a, null), zt(a, n), Kt(a, n), jt(a.content) && qt(a.content));
	}, St = function(e) {
		He && Nr(He, e);
	}, Ct = function(e, t) {
		return I ? e === "patchsrc" || e === "for" && t !== "label" && t !== "output" : !1;
	}, wt = function(e) {
		I && ht(e, (e) => {
			let t = S(e);
			if (t === $.processingInstruction || t === $.comment && X(Ci, e.data)) {
				try {
					p(e);
				} catch {}
				return !1;
			}
			if (t === $.element) {
				let t = e, n = G(C(e));
				try {
					t.hasAttribute && t.hasAttribute("patchsrc") && t.removeAttribute("patchsrc"), t.hasAttribute && t.hasAttribute("for") && Ct("for", n) && t.removeAttribute("for");
				} catch {}
			}
			return !0;
		});
	}, Tt = function(e) {
		let t = null, r = null;
		if (Ne) e = "<remove></remove>" + e;
		else {
			let t = Lr(e, /^[\r\n\t ]+/);
			r = t && t[0];
		}
		et === "application/xhtml+xml" && Je === qe && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = T ? ae(e) : e;
		if (Je === qe) try {
			t = new l().parseFromString(i, et);
		} catch {}
		if (!t || !t.documentElement) {
			t = ce.createDocument(Je, "template", null);
			try {
				t.documentElement.innerHTML = Ye ? E : i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return e && r && a.insertBefore(n.createTextNode(r), a.childNodes[0] || null), Je === qe ? de.call(t, ke ? "html" : "body")[0] : ke ? t.documentElement : a;
	}, Et = function(e) {
		let t = x ? x(e) : e.ownerDocument;
		return le.call(t || e, e, c.SHOW_ELEMENT | c.SHOW_COMMENT | c.SHOW_TEXT | c.SHOW_PROCESSING_INSTRUCTION | c.SHOW_CDATA_SECTION, null);
	}, Dt = function(e) {
		return e = Rr(e, pe, " "), e = Rr(e, me, " "), e = Rr(e, he, " "), e;
	}, Ot = function(e) {
		kt(e);
		let t = e.querySelectorAll?.call(e, "template");
		t && Tr(t, (e) => {
			jt(e.content) && Ot(e.content);
		});
	}, kt = function(e) {
		e.normalize();
		let t = x ? x(e) : e.ownerDocument, n = le.call(t || e, e, c.SHOW_TEXT | c.SHOW_COMMENT | c.SHOW_CDATA_SECTION | c.SHOW_PROCESSING_INSTRUCTION, null), r = n.nextNode();
		for (; r;) r.data = Dt(r.data), r = n.nextNode();
	}, At = function(e) {
		let t = b ? b(e) : null;
		return typeof t != "string" || G(t) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== y(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== ee(e) || e.childNodes !== g(e);
	}, jt = function(e) {
		if (!ee || typeof e != "object" || !e) return !1;
		try {
			return ee(e) === $.documentFragment;
		} catch {
			return !1;
		}
	}, Mt = function(e) {
		if (!ee || typeof e != "object" || !e) return !1;
		try {
			return typeof ee(e) == "number";
		} catch {
			return !1;
		}
	};
	function Nt(e, n, r) {
		e.length !== 0 && Tr(e, (e) => {
			e.call(t, n, r, nt);
		});
	}
	let Pt = function(e, t) {
		return !!(I && e.hasChildNodes() && !Mt(e.firstElementChild) && X(Si, e.textContent) && X(Si, e.innerHTML) || I && Ei[t] && S(e) === $.element && w(e) === qe && (Mt(e.firstElementChild) || typeof e.textContent == "string" && X(Si, e.textContent)) || e.nodeType === $.processingInstruction || I && e.nodeType === $.comment && X(Ci, e.data));
	}, Ft = function(e, t) {
		return e instanceof RegExp ? X(e, t) : e instanceof Function && !!e(t, ...[...arguments].slice(2));
	}, It = function(e, t, n) {
		if (!Ce[t] && Ht(t) && Ft(Se.tagNameCheck, t)) return !1;
		if (Be && !We[t] && !We[Fr(t)]) {
			let t = _(e), r = g(e);
			if (r && t) {
				let i = r.length;
				for (let a = i - 1; a >= 0; --a) {
					let i = e === n ? f(r[a], !0) : r[a];
					t.insertBefore(i, h(e));
				}
			}
		}
		return ft(e), !0;
	}, Lt = function(e, t, n, r) {
		return e.length === 0 ? t : t === n || t === r ? Xr(t) : t;
	}, Rt = function(e, t) {
		return e === t || _(e) !== null ? !1 : (Ve && gt(e), !0);
	}, zt = function(e, n) {
		if (St(e), Nt(k.beforeSanitizeElements, e, null), Rt(e, n)) return !0;
		if (At(e)) return ft(e), !0;
		let r = G(C(e));
		if (j = Lt(k.uponSanitizeElement, j, M, je), Nt(k.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: j
		}), Rt(e, n)) return !0;
		if (Pt(e, r)) return ft(e), !0;
		if (Ce[r] || !(Te.tagCheck instanceof Function && Te.tagCheck(r)) && !j[r]) {
			let t = It(e, r, n);
			return t === !1 && (Nt(k.afterSanitizeElements, e, null), Rt(e, n)) ? !0 : t;
		}
		if (S(e) === $.element && !dt(e) || (r === "noscript" || r === "noembed" || r === "noframes") && X(wi, e.innerHTML)) return ft(e), !0;
		if (Oe && e.nodeType === $.text) {
			let n = Dt(e.textContent);
			e.textContent !== n && (Or(t.removed, { element: e.cloneNode() }), e.textContent = n);
		}
		return Nt(k.afterSanitizeElements, e, null), Rt(e, n);
	}, Bt = function(e, t, r) {
		if (we[t] || Ct(t, e) || Le && (t === "id" || t === "name") && (r in n || r in rt)) return !1;
		let i = N[t] || Te.attributeCheck instanceof Function && Te.attributeCheck(t, e);
		return P && X(ge, t) || Ee && X(_e, t) ? !0 : i ? Ke[t] || X(be, Rr(r, ve, "")) || (t === "src" || t === "xlink:href" || t === "href") && e !== "script" && zr(r, "data:") === 0 && Ge[e] || De && !X(A, Rr(r, ve, "")) ? !0 : !r : Ht(e) && Ft(Se.tagNameCheck, e) && Ft(Se.attributeNameCheck, t, e) || t === "is" && Se.allowCustomizedBuiltInElements && Ft(Se.tagNameCheck, r);
	}, Vt = Q({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]), Ht = function(e) {
		return !Vt[Fr(e)] && X(ye, e);
	}, Ut = function(e, t, n, r) {
		if (T && typeof u == "object" && typeof u.getAttributeType == "function" && !n) switch (u.getAttributeType(e, t)) {
			case "TrustedHTML": return ae(r);
			case "TrustedScriptURL": return oe(r);
		}
		return r;
	}, Wt = function(e, t, n, r) {
		try {
			return n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r), !At(e) || (ft(e), !1);
		} catch {
			return q(t, e), !1;
		}
	}, Gt = function(e, t) {
		return I && X(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, t) ? !0 : Fr(e) === "attributename" && Lr(t, "href") !== null;
	}, Kt = function(e, n) {
		if (Nt(k.beforeSanitizeAttributes, e, null), Rt(e, n)) return;
		let r = e.attributes;
		if (!r || At(e)) return;
		N = Lt(k.uponSanitizeAttribute, N, xe, Me);
		let i = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: N,
			forceKeepAttr: void 0
		}, a = r.length, o = G(e.nodeName);
		for (; a--;) {
			let n = r[a], s = n.name, c = n.namespaceURI, l = n.value, u = G(s), d = l, f = s === "value" ? d : Br(d), p = !1;
			i.attrName = u, i.attrValue = f, i.keepAttr = !0, i.forceKeepAttr = void 0, Nt(k.uponSanitizeAttribute, e, i), f = i.attrValue, Re && (u === "id" || u === "name") && zr(f, ze) !== 0 && (q(s, e, n), f = ze + f, p = !0), Gt(s, f) ? q(s, e, n) : i.forceKeepAttr || (i.keepAttr ? !F && X(Ti, f) ? q(s, e, n) : (Oe && (f = Dt(f)), Bt(o, u, f) ? (f = Ut(o, u, c, f), f !== d && Wt(e, s, c, f) && p && Dr(t.removed)) : q(s, e, n)) : q(s, e, n));
		}
		Nt(k.afterSanitizeAttributes, e, null), Rt(e, n);
	}, qt = function(e) {
		let t = null, n = Et(e);
		for (Nt(k.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) if (Nt(k.uponSanitizeShadowNode, t, null), zt(t, e), Kt(t, e), jt(t.content) && qt(t.content), S(t) === $.element) {
			let e = v(t);
			jt(e) && (Jt(e), qt(e));
		}
		Oe && kt(e), Nt(k.afterSanitizeShadowDOM, e, null);
	}, Jt = function(e) {
		let t = [{
			node: e,
			shadow: null
		}];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.shadow) {
				qt(e.shadow);
				continue;
			}
			let n = e.node, r = S(n) === $.element, i = g(n);
			if (i) for (let e = i.length - 1; e >= 0; --e) t.push({
				node: i[e],
				shadow: null
			});
			if (r) {
				let e = b ? b(n) : null;
				if (typeof e == "string" && G(e) === "template") {
					let e = n.content;
					jt(e) && t.push({
						node: e,
						shadow: null
					});
				}
			}
			if (r) {
				let e = v(n);
				jt(e) && t.push({
					node: null,
					shadow: e
				}, {
					node: e,
					shadow: null
				});
			}
		}
	};
	return t.sanitize = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = null, a = null, o = null, s = null;
		if (Ye = !e, Ye && (e = "<!-->"), typeof e != "string" && !Mt(e) && (e = Zr(e), typeof e != "string")) throw qr("dirty is not a string, aborting");
		if (!t.isSupported) return e;
		Ae ? (j = je, N = Me) : at(n), (k.uponSanitizeElement.length > 0 || k.uponSanitizeAttribute.length > 0) && (j = Xr(j)), k.uponSanitizeAttribute.length > 0 && (N = Xr(N)), t.removed = [];
		let c = Ve && typeof e != "string" && Mt(e), l = [], u = He;
		if (c) {
			wt(e);
			let t = C(e);
			if (typeof t == "string") {
				let n = G(t);
				if (!j[n] || Ce[n]) throw pt(e), qr("root node is forbidden and cannot be sanitized in-place");
			}
			if (At(e)) throw pt(e), qr("root node is clobbered and cannot be sanitized in-place");
			l = _t(e), He = Mr();
		} else if (Mt(e)) i = Tt("<!---->"), a = i.ownerDocument.importNode(e, !0), a.nodeType === $.element && a.nodeName === "BODY" || a.nodeName === "HTML" ? i = a : i.appendChild(a), Jt(i);
		else {
			if (!Pe && !Oe && !ke && e.indexOf("<") === -1) return T && Ie ? ae(e) : e;
			if (i = Tt(e), !i) return Pe ? null : Ie ? E : "";
		}
		i && Ne && ft(i.firstChild);
		let d = c ? e : i;
		try {
			c && Jt(e);
			let t = Et(d);
			for (; o = t.nextNode();) zt(o, d), Kt(o, d), jt(o.content) && qt(o.content);
			c && bt(e, l);
		} catch (t) {
			throw c && (pt(e), yt(e, l)), t;
		} finally {
			He = u;
		}
		if (c) {
			if (yt(e, l)) throw qr("a node selected for removal could not be safely returned; refusing to sanitize in place");
			return Oe && Ot(e), e;
		}
		if (Pe) {
			if (Oe && Ot(i), Fe) for (s = ue.call(i.ownerDocument); i.firstChild;) s.appendChild(i.firstChild);
			else s = i;
			return (N.shadowroot || N.shadowrootmode) && (s = fe.call(r, s, !0)), s;
		}
		let f = ke ? i.outerHTML : i.innerHTML;
		return ke && j["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && X(bi, i.ownerDocument.doctype.name) && (f = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + f), Oe && (f = Dt(f)), T && Ie ? ae(f) : f;
	}, t.setConfig = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		at(e), Ae = !0, je = j, Me = N;
	}, t.clearConfig = function() {
		nt = null, Ae = !1, je = null, Me = null, T = D, E = "";
	}, t.isValidAttribute = function(e, t, n) {
		nt || at({});
		let r = G(e), i = G(t);
		return typeof n == "string" && (Gt(t, n) || !F && X(Ti, n)) ? !1 : Bt(r, i, n);
	}, t.addHook = function(e, t) {
		typeof t == "function" && Gr(k, e) && Or(k[e], t);
	}, t.removeHook = function(e, t) {
		if (Gr(k, e)) {
			if (t !== void 0) {
				let n = Er(k[e], t);
				return n === -1 ? void 0 : Ar(k[e], n, 1)[0];
			}
			return Dr(k[e]);
		}
	}, t.removeHooks = function(e) {
		Gr(k, e) && (k[e] = []);
	}, t.removeAllHooks = function() {
		k = ki();
	}, t;
}
var Ni = Mi(), Pi = new ir({
	gfm: !0,
	breaks: !0
}), Fi = Ni();
Fi.addHook("afterSanitizeAttributes", (e) => {
	e.tagName === "A" && (e.setAttribute("target", "_blank"), e.setAttribute("rel", "noopener noreferrer"));
});
var Ii = {
	USE_PROFILES: { html: !0 },
	FORBID_TAGS: [
		"style",
		"script",
		"iframe",
		"frame",
		"object",
		"embed",
		"form",
		"input",
		"button",
		"select",
		"textarea",
		"option",
		"link",
		"meta",
		"base"
	],
	FORBID_ATTR: ["style"]
};
function Li(e, t, n) {
	let r = t ? Object.assign([...t], { links: n ?? {} }) : Pi.lexer(e);
	return Fi.sanitize(Pi.parser(r), Ii);
}
var Ri = (e) => e.type === "code" && /^html\b/i.test((e.lang ?? "").trim());
function zi(e) {
	let t = Pi.lexer(e), n = [], r = [], i = () => {
		r.length && n.push({ html: Li("", r, t.links) }), r = [];
	};
	for (let e of t) Ri(e) ? (i(), n.push({ page: e.text })) : r.push(e);
	return i(), n;
}
async function Bi(e) {
	try {
		await navigator.clipboard.writeText(e);
		return;
	} catch {}
	let t = document.createElement("textarea");
	t.value = e, t.style.position = "fixed", t.style.opacity = "0", document.body.appendChild(t), t.select(), document.execCommand("copy"), t.remove();
}
var Vi = /^(https?:|mailto:)/i;
function Hi({ html: e }) {
	let t = z(), { t: n } = L(), r = I(null);
	return Oe(() => {
		let e = r.current;
		e && e.querySelectorAll("pre").forEach((e) => {
			if (e.parentElement?.classList.contains("md-code")) return;
			let t = document.createElement("div");
			t.className = "md-code";
			let r = document.createElement("div");
			r.className = "md-code-bar";
			let i = /language-(\S+)/.exec(e.querySelector("code")?.className ?? "")?.[1] ?? "", a = document.createElement("span");
			a.textContent = i;
			let o = document.createElement("button");
			o.type = "button", o.className = "md-copy", o.dataset.copy = "", o.textContent = n("md.copy"), r.append(a, o), e.replaceWith(t), t.append(r, e);
		});
	}, [e]), /* @__PURE__ */ R("div", {
		ref: r,
		class: "md",
		onClick: (e) => {
			let r = e.target, i = r.closest?.("[data-copy]");
			if (i) {
				Bi(i.closest(".md-code")?.querySelector("pre")?.textContent ?? ""), i.textContent = n("md.copied"), setTimeout(() => {
					i.textContent = n("md.copy");
				}, 2e3);
				return;
			}
			let a = r.closest?.("a");
			if (!a) return;
			e.preventDefault();
			let o = a.getAttribute("href") ?? "";
			Vi.test(o) && t.bridge.openLink(o);
		},
		dangerouslySetInnerHTML: { __html: e }
	});
}
function Ui({ code: e, lang: t }) {
	let { t: n } = L(), [r, i] = P(!1);
	return /* @__PURE__ */ R("div", {
		class: "md md-code",
		children: [/* @__PURE__ */ R("div", {
			class: "md-code-bar",
			children: [/* @__PURE__ */ R("span", { children: t }), /* @__PURE__ */ R("button", {
				type: "button",
				class: "md-copy",
				onClick: () => {
					Bi(e), i(!0), setTimeout(() => i(!1), 2e3);
				},
				children: n(r ? "md.copied" : "md.copy")
			})]
		}), /* @__PURE__ */ R("pre", { children: /* @__PURE__ */ R("code", { children: e }) })]
	});
}
var Wi = 0;
function Gi({ html: e }) {
	let t = z(), { t: n } = L(), r;
	try {
		r = t.bridge.frameUrl?.();
	} catch {
		r = void 0;
	}
	let [i, a] = P("preview"), o = ke(() => `p${++Wi}-${Math.random().toString(36).slice(2, 8)}`, []), s = I(null), [c, l] = P(120), u = I(!1), d = () => {
		let t = s.current?.contentWindow;
		t && !u.current && (u.current = !0, t.postMessage({
			bw: "html",
			id: o,
			html: e
		}, "*"));
	};
	if (Oe(() => {
		if (!r) return;
		u.current = !1;
		let e = (e) => {
			let t = s.current, n = e.data;
			t && e.source === t.contentWindow && n && n.bw === "frame" && (n.ready && n.id == null ? d() : n.id === o && typeof n.height == "number" && l(Math.max(24, Math.min(n.height, 2e4))));
		};
		return window.addEventListener("message", e), () => window.removeEventListener("message", e);
	}, [
		r,
		o,
		e
	]), !r) return /* @__PURE__ */ R(Ui, {
		code: e,
		lang: "html"
	});
	let f = /<title[^>]*>([^<]*)<\/title>/i.exec(e)?.[1]?.trim() || void 0;
	return /* @__PURE__ */ R("div", {
		class: "md-page",
		children: [
			/* @__PURE__ */ R("div", {
				class: "md-page-bar",
				children: [/* @__PURE__ */ R("div", {
					class: "seg",
					role: "group",
					children: [/* @__PURE__ */ R("button", {
						type: "button",
						"aria-pressed": i === "preview",
						onClick: () => a("preview"),
						children: n("md.preview")
					}), /* @__PURE__ */ R("button", {
						type: "button",
						"aria-pressed": i === "code",
						onClick: () => a("code"),
						children: n("md.code")
					})]
				}), t.bridge.openPreview && /* @__PURE__ */ R("button", {
					type: "button",
					class: "link",
					onClick: () => void t.bridge.openPreview(e, f),
					children: n("md.openTab")
				})]
			}),
			/* @__PURE__ */ R("div", {
				class: "md-page-view",
				hidden: i !== "preview",
				style: { maxHeight: "600px" },
				children: /* @__PURE__ */ R("iframe", {
					ref: s,
					src: r,
					title: f ?? n("md.preview"),
					style: { height: `${c}px` },
					onLoad: d
				})
			}),
			i === "code" && /* @__PURE__ */ R(Ui, {
				code: e,
				lang: "html"
			})
		]
	});
}
function Ki({ text: e }) {
	return /* @__PURE__ */ R(S, { children: ke(() => zi(e ?? ""), [e]).map((e, t) => "page" in e ? /* @__PURE__ */ R(Gi, { html: e.page }, `p${t}`) : /* @__PURE__ */ R(Hi, { html: e.html }, `h${t}`)) });
}
// ui/inputs/shared.ts
var qi = (e, t) => {
	let n = t && e && typeof e == "object" ? e[t] : e;
	return n == null ? "" : typeof n == "string" ? n : typeof n == "number" || typeof n == "boolean" ? String(n) : JSON.stringify(n);
}, Ji = (e) => /^https?:\/\//i.test(e) ? e : void 0, Yi = (e, t) => e.titleKey ?? e.columns?.[0]?.key ?? (t && typeof t == "object" ? [
	"title",
	"name",
	"label"
].find((e) => e in t) : void 0);
// ui/inputs/checklist.tsx
function Xi({ f: e, value: t, onChange: n }) {
	let { t: r } = L(), i = z(), a = e.items ?? [], o = new Set(t), s = (e) => n(o.has(e) ? t.filter((t) => t !== e) : [...t, e].sort((e, t) => e - t)), c = a.length ? Yi(e, a[0]) : void 0, l = (e.columns ?? []).map((e) => e.key).filter((e) => e !== c);
	return a.length ? /* @__PURE__ */ R("div", {
		class: "stack",
		style: "gap:6px",
		children: [/* @__PURE__ */ R("div", {
			class: "ask-bar",
			children: [/* @__PURE__ */ R("span", {
				class: "muted",
				children: r("form.ticked", {
					n: t.length,
					total: a.length
				})
			}), /* @__PURE__ */ R("span", { children: [
				/* @__PURE__ */ R("button", {
					type: "button",
					class: "link",
					onClick: () => n(a.map((e, t) => t).slice(0, e.max ?? a.length)),
					children: r("form.all")
				}),
				" · ",
				/* @__PURE__ */ R("button", {
					type: "button",
					class: "link",
					onClick: () => n([]),
					children: r("form.none")
				})
			] })]
		}), /* @__PURE__ */ R("div", {
			class: "list ask-list",
			children: a.map((t, n) => {
				let a = e.linkKey ? Ji(qi(t, e.linkKey)) : void 0, u = l.map((e) => qi(t, e)).filter(Boolean), d = u.filter((e) => e.length <= 40).join(" · "), f = u.filter((e) => e.length > 40);
				return /* @__PURE__ */ R("label", {
					class: `row ask-item${o.has(n) ? " on" : ""}`,
					children: [
						/* @__PURE__ */ R("input", {
							type: "checkbox",
							checked: o.has(n),
							onChange: () => s(n)
						}),
						/* @__PURE__ */ R("span", {
							class: "row-main",
							children: [
								/* @__PURE__ */ R("span", {
									class: "row-title wrap",
									children: qi(t, c) || r("form.item", { n: n + 1 })
								}),
								d && /* @__PURE__ */ R("span", {
									class: "row-sub wrap",
									children: d
								}),
								f.map((e) => /* @__PURE__ */ R(G, {
									class: "row-sub",
									children: e
								}))
							]
						}),
						a && /* @__PURE__ */ R("button", {
							type: "button",
							class: "link",
							onClick: (e) => {
								e.preventDefault(), i.bridge.openLink(a);
							},
							children: r("form.open")
						})
					]
				});
			})
		})]
	}) : /* @__PURE__ */ R("div", {
		class: "muted",
		children: r("form.noItems")
	});
}
// ui/inputs/choice.tsx
function Zi({ id: e, f: t, value: n, onChange: r }) {
	let i = t.options ?? [];
	if (t.multiple) {
		let e = Array.isArray(n) ? n : [];
		return /* @__PURE__ */ R("div", {
			class: "stack",
			style: "gap:2px",
			children: i.map((t) => /* @__PURE__ */ R("label", {
				class: "check",
				children: [/* @__PURE__ */ R("input", {
					type: "checkbox",
					checked: e.includes(t.value),
					onChange: () => r(e.includes(t.value) ? e.filter((e) => e !== t.value) : [...e, t.value])
				}), t.label ?? t.value]
			}))
		});
	}
	return /* @__PURE__ */ R("div", {
		class: "stack",
		style: "gap:6px",
		children: i.map((t) => /* @__PURE__ */ R("label", {
			class: `choice${n === t.value ? " on" : ""}`,
			children: [/* @__PURE__ */ R("input", {
				type: "radio",
				name: e,
				checked: n === t.value,
				onChange: () => r(t.value)
			}), /* @__PURE__ */ R("span", {
				class: "row-main",
				children: /* @__PURE__ */ R("span", {
					class: "row-title",
					children: t.label ?? t.value
				})
			})]
		}))
	});
}
// ui/inputs/confirm.tsx
function Qi({ id: e, label: t, value: n, onChange: r, shot: i }) {
	let { t: a } = L();
	return /* @__PURE__ */ R(S, { children: [i && /* @__PURE__ */ R(Qe, {
		runId: i.runId,
		stepId: i.stepId,
		alt: a("form.pageNow")
	}), /* @__PURE__ */ R("label", {
		class: "check",
		children: [/* @__PURE__ */ R("input", {
			id: e,
			type: "checkbox",
			checked: n === !0,
			onChange: (e) => r(e.target.checked)
		}), t]
	})] });
}
// ui/inputs/file.tsx
var $i = 20971520, ea = () => `f${(crypto.randomUUID?.() ?? `${Date.now()}${Math.random()}`).replace(/[^A-Za-z0-9]/g, "").slice(0, 30)}`;
function ta({ id: e, value: t, onChange: n, accept: r, invalid: i }) {
	let a = z(), { t: o } = L(), [s, c] = P({});
	if (!a.bridge.attach) {
		let r = t && typeof t == "object" ? String(t.path ?? "") : "";
		return /* @__PURE__ */ R("input", {
			id: e,
			class: `input${i ? " invalid" : ""}`,
			value: r,
			placeholder: o("form.filePath"),
			onInput: (e) => {
				let t = e.target.value.trim();
				n(t ? { path: t } : void 0);
			}
		});
	}
	let l = t && typeof t == "object" && "id" in t ? t : void 0, u = async (e) => {
		if (!e) return;
		if (e.size > $i) {
			c({ error: o("chat.fileBig", { name: e.name }) });
			return;
		}
		let t = {
			id: ea(),
			name: e.name,
			type: e.type || "application/octet-stream",
			size: e.size
		};
		c({ sending: e.name }), n(void 0);
		let r;
		try {
			r = await a.bridge.attach(t, new Uint8Array(await e.arrayBuffer()), !0);
		} catch (e) {
			r = String(e?.message ?? e);
		}
		c(r ? { error: r } : {}), r || n(t);
	};
	return /* @__PURE__ */ R("div", {
		class: "file-in",
		children: [
			/* @__PURE__ */ R("label", {
				class: `btn${i ? " invalid" : ""}`,
				children: [
					V.upload(),
					o(l ? "form.fileOther" : "form.file"),
					/* @__PURE__ */ R("input", {
						id: e,
						type: "file",
						accept: r,
						hidden: !0,
						onChange: (e) => void u(e.target.files?.[0])
					})
				]
			}),
			/* @__PURE__ */ R("span", {
				class: "row-sub",
				children: s.sending ? o("form.fileSending", { name: s.sending }) : l ? l.name : ""
			}),
			s.error && /* @__PURE__ */ R("span", {
				class: "err",
				children: s.error
			})
		]
	});
}
// ui/inputs/links.tsx
function na({ f: e }) {
	let t = z();
	return /* @__PURE__ */ R("div", {
		class: "list",
		children: (e.items ?? []).map((n) => {
			let r = Yi(e, n), i = Ji(qi(n, e.linkKey ?? (typeof n == "string" ? void 0 : "url"))), a = r ? qi(n, r) : qi(n);
			return i ? /* @__PURE__ */ R("button", {
				type: "button",
				class: "row",
				onClick: () => void t.bridge.openLink(i),
				children: [/* @__PURE__ */ R("span", {
					class: "row-main",
					children: /* @__PURE__ */ R("span", {
						class: "row-title wrap",
						children: a || i
					})
				}), V.chevron()]
			}) : /* @__PURE__ */ R("div", {
				class: "row",
				children: /* @__PURE__ */ R("span", {
					class: "row-title wrap",
					children: a
				})
			});
		})
	});
}
// ui/inputs/number.tsx
function ra({ id: e, value: t, onChange: n, min: r, max: i, step: a, placeholder: o, invalid: s }) {
	return /* @__PURE__ */ R("input", {
		id: e,
		class: `input${s ? " invalid" : ""}`,
		type: "number",
		min: r,
		max: i,
		step: a ?? "any",
		value: String(t ?? ""),
		placeholder: o,
		onInput: (e) => n(e.target.value)
	});
}
// ui/inputs/text.tsx
function ia({ id: e, value: t, onChange: n, placeholder: r, multiline: i, maxLength: a, invalid: o }) {
	let s = `input${i ? " area" : ""}${o ? " invalid" : ""}`;
	return i ? /* @__PURE__ */ R("textarea", {
		id: e,
		class: s,
		rows: 4,
		maxLength: a,
		value: String(t ?? ""),
		placeholder: r,
		onInput: (e) => n(e.target.value)
	}) : /* @__PURE__ */ R("input", {
		id: e,
		class: s,
		maxLength: a,
		value: String(t ?? ""),
		placeholder: r,
		onInput: (e) => n(e.target.value)
	});
}
// ui/inputs/field.tsx
function aa(e) {
	if (e.type === "checklist") return (e.items ?? []).map((e, t) => t).filter(() => e.checked);
	if (e.type === "confirm") return e.default === !0;
	if (e.type === "choice") return e.multiple ? Array.isArray(e.default) ? e.default : [] : e.default ?? "";
	if (e.type === "number" || e.type === "text") return e.default ?? "";
}
function oa(e, t, n) {
	if (e.type === "checklist") {
		let r = Array.isArray(t) ? t.length : 0, i = e.min ?? +!!e.required;
		return r < i ? n("form.min", { n: i }) : e.max !== void 0 && r > e.max ? n("form.max", { n: e.max }) : void 0;
	}
	if (e.type === "confirm") return e.required && t !== !0 ? n("form.mustConfirm") : void 0;
	if (e.type !== "links") {
		if (t === void 0 || t === "" || Array.isArray(t) && !t.length) return e.required ? n("setupRun.required") : void 0;
		if (e.type === "number") {
			let r = Number(t);
			if (!Number.isFinite(r)) return n("form.number");
			if (e.min !== void 0 && r < e.min) return n("form.atLeast", { n: e.min });
			if (e.max !== void 0 && r > e.max) return n("form.atMost", { n: e.max });
		}
	}
}
function sa(e, t) {
	let n = {};
	for (let r of e) {
		let e = t[r.name];
		r.type !== "links" && (r.type === "number" ? e !== "" && e !== void 0 && (n[r.name] = Number(e)) : e !== void 0 && e !== "" && (n[r.name] = e));
	}
	return n;
}
function ca({ f: e, value: t, onChange: n, error: r, shot: i, idPrefix: a = "ask" }) {
	let { t: o } = L(), s = `${a}-${e.name}`, c = e.label ?? e.name, l;
	switch (e.type) {
		case "checklist":
			l = /* @__PURE__ */ R(Xi, {
				f: e,
				value: Array.isArray(t) ? t : [],
				onChange: n
			});
			break;
		case "links":
			l = /* @__PURE__ */ R(na, { f: e });
			break;
		case "confirm":
			l = /* @__PURE__ */ R(Qi, {
				id: s,
				label: c,
				value: t,
				onChange: n,
				shot: e.screenshot ? i : void 0
			});
			break;
		case "choice":
			l = /* @__PURE__ */ R(Zi, {
				id: s,
				f: e,
				value: t,
				onChange: n
			});
			break;
		case "number":
			l = /* @__PURE__ */ R(ra, {
				id: s,
				value: t,
				onChange: n,
				min: e.min,
				max: e.max,
				step: e.step,
				placeholder: e.placeholder,
				invalid: !!r
			});
			break;
		case "file":
			l = /* @__PURE__ */ R(ta, {
				id: s,
				value: t,
				onChange: n,
				accept: e.accept,
				invalid: !!r
			});
			break;
		default: l = /* @__PURE__ */ R(ia, {
			id: s,
			value: t,
			onChange: n,
			placeholder: e.placeholder,
			multiline: e.multiline,
			maxLength: e.maxLength,
			invalid: !!r
		});
	}
	return /* @__PURE__ */ R("div", {
		class: "field",
		children: [
			e.type !== "confirm" && /* @__PURE__ */ R("label", {
				for: s,
				children: [c, e.required || e.type === "links" || e.type === "checklist" ? "" : ` ${o("setupRun.optional")}`]
			}),
			e.description && /* @__PURE__ */ R("span", {
				class: "hint",
				children: e.description
			}),
			l,
			r && /* @__PURE__ */ R("span", {
				class: "err",
				children: r
			})
		]
	});
}
// ui/views/ask.tsx
var la = 0;
function ua({ html: e, onAnswer: t }) {
	let n = z(), { t: r } = L(), i;
	try {
		i = n.bridge.frameUrl?.();
	} catch {
		i = void 0;
	}
	let a = ke(() => `a${++la}-${Math.random().toString(36).slice(2, 8)}`, []), o = I(null), [s, c] = P(160), l = I(!1), u = I(t);
	u.current = t;
	let d = () => {
		let t = o.current?.contentWindow;
		t && !l.current && (l.current = !0, t.postMessage({
			bw: "html",
			id: a,
			html: e
		}, "*"));
	};
	return Oe(() => {
		if (!i) return;
		l.current = !1;
		let e = (e) => {
			let t = o.current, n = e.data;
			t && e.source === t.contentWindow && n && n.bw === "frame" && (n.ready && n.id == null ? d() : n.id === a && typeof n.height == "number" ? c(Math.max(24, Math.min(n.height, 2e4))) : n.id === a && "answer" in n && u.current(n.answer));
		};
		return window.addEventListener("message", e), () => window.removeEventListener("message", e);
	}, [
		i,
		a,
		e
	]), i ? /* @__PURE__ */ R("div", {
		class: "md-page-view",
		style: { maxHeight: "600px" },
		children: /* @__PURE__ */ R("iframe", {
			ref: o,
			src: i,
			title: r("form.page"),
			style: { height: `${s}px` },
			onLoad: d
		})
	}) : /* @__PURE__ */ R(U, {
		kind: "info",
		children: r("form.htmlInPanel")
	});
}
function da({ label: e, title: t, description: n, children: r, refused: i, untilMs: a, actions: o }) {
	let { t: s } = L(), c = a ? Math.max(0, a - Date.now()) : 0;
	return /* @__PURE__ */ R("div", {
		class: "ask-card stack",
		children: [
			/* @__PURE__ */ R("div", {
				class: "stack",
				style: "gap:2px",
				children: [
					/* @__PURE__ */ R("div", {
						class: "section-label",
						children: [V.ask(), e]
					}),
					/* @__PURE__ */ R("div", {
						class: "row-title wrap ask-title",
						children: t
					}),
					n && /* @__PURE__ */ R(G, {
						class: "muted",
						children: n
					})
				]
			}),
			r,
			i && /* @__PURE__ */ R(U, {
				kind: "bad",
				children: i
			}),
			/* @__PURE__ */ R("div", {
				class: "ask-bar",
				children: [/* @__PURE__ */ R("span", {
					class: "muted",
					children: c > 0 ? s("form.timeLeft", { m: Math.max(1, Math.round(c / 6e4)) }) : ""
				}), /* @__PURE__ */ R("div", {
					class: "actions",
					style: "margin:0",
					children: o
				})]
			})
		]
	});
}
function fa({ run: e, onRun: t }) {
	let n = z(), { t: r } = L(), i = e.ask, a = i.fields ?? [], [o, s] = P(() => Object.fromEntries(a.map((e) => [e.name, aa(e)]))), [c, l] = P(!1), [u, d] = P(), f = Object.fromEntries(a.map((e) => [e.name, oa(e, o[e.name], r)]).filter(([, e]) => e)), p = async (r) => {
		d(void 0);
		let i = await n.bridge.call("ui_answer_ask", {
			runId: e.runId,
			...r
		});
		i.isError ? d(i.text) : i.payload && "run" in i.payload && t(i.payload.run);
	}, m = async () => {
		l(!0), Object.keys(f).length || await p({ answer: sa(a, o) });
	}, h = i.hasScreenshot ? {
		runId: e.runId,
		stepId: i.stepId
	} : void 0;
	return /* @__PURE__ */ R(da, {
		label: i.fromClaude ? r("form.fromClaude") : r("form.asks"),
		title: i.title,
		description: i.description,
		refused: u,
		untilMs: i.untilMs,
		actions: /* @__PURE__ */ R(S, { children: [/* @__PURE__ */ R(W, {
			ghost: !0,
			onClick: () => p({ stop: !0 }),
			children: r("run.stopRun")
		}), !i.html && /* @__PURE__ */ R(W, {
			primary: !0,
			onClick: m,
			children: i.submitLabel || r("form.send")
		})] }),
		children: i.html ? /* @__PURE__ */ R(ua, {
			html: i.html,
			onAnswer: (e) => void p({ answer: e && typeof e == "object" && !Array.isArray(e) ? e : { value: e } })
		}) : a.map((e) => /* @__PURE__ */ R(ca, {
			f: e,
			value: o[e.name],
			shot: h,
			onChange: (t) => s((n) => ({
				...n,
				[e.name]: t
			})),
			error: c ? f[e.name] : void 0
		}, e.name))
	});
}
function pa({ run: e, onRun: t }) {
	let n = z(), { t: r } = L(), [i, a] = P(!1), [o, s] = P(!1), c = async (r) => {
		let i = await n.bridge.call(r, { runId: e.runId });
		i.payload && "run" in i.payload && t(i.payload.run);
	};
	return /* @__PURE__ */ R(da, {
		label: r("manual.label"),
		title: e.manual.stepName,
		description: r("manual.where", { instruction: e.manual.instruction }),
		actions: /* @__PURE__ */ R(S, { children: [/* @__PURE__ */ R(W, {
			ghost: !0,
			onClick: () => c("ui_stop_run"),
			children: r("run.stop")
		}), /* @__PURE__ */ R(W, {
			primary: !0,
			onClick: async () => {
				s(!0), i && await c("ui_resume_manual");
			},
			children: r("run.resume")
		})] }),
		children: /* @__PURE__ */ R("div", {
			class: "field",
			children: [/* @__PURE__ */ R(Qi, {
				id: "manual-done",
				label: r("manual.done"),
				value: i,
				onChange: a
			}), o && !i && /* @__PURE__ */ R("span", {
				class: "err",
				children: r("form.mustConfirm")
			})]
		})
	});
}
function ma(e, t) {
	let n = e.answer;
	if (!n) return "";
	let r = e.fields ?? [], i = (e, n) => Array.isArray(n) ? n.length ? n.map((t) => e ? qi(t, Yi(e, t)) : qi(t)).filter(Boolean).join(", ") : t("form.noneChosen") : typeof n == "boolean" ? t(n ? "form.yes" : "form.no") : n && typeof n == "object" && "name" in n ? String(n.name) : qi(n);
	return Object.entries(n).map(([e, t]) => {
		let n = r.find((t) => t.name === e);
		return r.length <= 1 && n ? i(n, t) : `${n?.label ?? e}: ${i(n, t)}`;
	}).join(" · ").slice(0, 500);
}
function ha({ run: e }) {
	let { t } = L(), n = (e.asked ?? []).filter((e) => e.state !== "waiting");
	return n.length ? /* @__PURE__ */ R("div", {
		class: "stack",
		style: "gap:6px",
		children: [/* @__PURE__ */ R("div", {
			class: "section-label",
			children: [V.ask(), t("form.asked")]
		}), /* @__PURE__ */ R("div", {
			class: "list",
			children: n.map((e) => {
				let n = e.state === "ok" ? /* @__PURE__ */ R("span", {
					class: "st ok",
					children: V.check()
				}) : e.state === "failed" ? /* @__PURE__ */ R("span", {
					class: "st bad",
					children: V.x()
				}) : /* @__PURE__ */ R("span", {
					class: "st pending",
					children: V.skip()
				}), r = e.state === "ok" ? ma(e, t) : e.state === "failed" ? t("form.noAnswer") : t("form.stopped");
				return /* @__PURE__ */ R("div", {
					class: "row claude-ask",
					children: [n, /* @__PURE__ */ R("div", {
						class: "row-main",
						children: [/* @__PURE__ */ R("span", {
							class: "row-title wrap",
							children: e.title
						}), /* @__PURE__ */ R(G, {
							class: `row-sub${e.state === "failed" ? " bad" : ""}`,
							children: r
						})]
					})]
				});
			})
		})]
	}) : null;
}
// ui/views/run.tsx
function ga(e, t, n) {
	let r = e.errorType ?? e.type;
	if (r === "claude_unavailable") return t("err.claudeUnavailable");
	if (r === "agent_timeout") return t("err.agentTimeout");
	if (r === "ask_timeout") return t("err.askTimeout");
	if (r === "ended_by_claude") return t("err.endedByClaude", { note: n ?? e.reason ?? "" }).trim();
	let i = e.timeoutMs ? Math.round(e.timeoutMs / 1e3) : void 0;
	return r === "cant_get_web_element_xpath" && e.target ? t("err.notFound", {
		target: e.target,
		s: i
	}) : r === "timeout" && e.target === "run_limit" && e.timeoutMs ? t("err.runLimit", { m: Math.round(e.timeoutMs / 6e3) / 10 }) : r === "timeout" && i ? t("err.timeout", { s: i }) : e.reason ?? e.raw ?? "";
}
function _a({ value: e, onChange: t, missing: n }) {
	let { t: r } = L(), i = (n) => /* @__PURE__ */ R("label", {
		class: `choice${e === n ? " on" : ""}`,
		children: [/* @__PURE__ */ R("input", {
			type: "radio",
			name: "can-change",
			checked: e === n,
			onChange: () => t(n)
		}), /* @__PURE__ */ R("span", {
			class: "row-main",
			children: [/* @__PURE__ */ R("span", {
				class: "row-title",
				children: r(n ? "setupRun.yes" : "setupRun.no")
			}), /* @__PURE__ */ R("span", {
				class: "row-sub",
				children: r(n ? "setupRun.yesHint" : "setupRun.noHint")
			})]
		})]
	});
	return /* @__PURE__ */ R("fieldset", {
		class: "field choices",
		children: [
			/* @__PURE__ */ R("legend", { children: r("setupRun.canChange") }),
			i(!0),
			i(!1),
			n && /* @__PURE__ */ R("span", {
				class: "err",
				children: r("setupRun.pick")
			})
		]
	});
}
function va({ workflow: e, draft: t, claudeCanChange: n, askClaudeCanChange: r }) {
	let i = z(), { t: a } = L(), [o, s] = P(Object.fromEntries(e.variables.map((e) => [e.name, e.type === "file" ? void 0 : e.default ?? (e.type !== "boolean" && "")]))), [c, l] = P(!1), u = e.variables.filter((e) => e.required), d = e.variables.filter((e) => !e.required), f = u.filter((e) => o[e.name] === "" || o[e.name] === void 0), p = r || n !== void 0, [m, h] = P(n), g = p && m === void 0;
	async function _() {
		if (l(!0), f.length || g) return;
		let n = Object.fromEntries(Object.entries(o).filter(([, e]) => e !== void 0).map(([t, n]) => [t, e.variables.find((e) => e.name === t)?.type === "number" && n !== "" ? Number(n) : n])), r = p && m !== void 0 ? { claudeCanChange: m } : {};
		await i.open(t ? "ui_test_draft" : "run_workflow", t ? {
			pendingId: t.pendingId,
			variables: n,
			...r
		} : {
			id: e.id,
			variables: n,
			...r
		}, "replace");
	}
	let v = (e) => e.type === "file" ? /* @__PURE__ */ R("div", {
		class: "field",
		children: [
			/* @__PURE__ */ R("label", {
				for: `v-${e.name}`,
				children: [e.title, e.required ? "" : ` ${a("setupRun.optional")}`]
			}),
			e.description && /* @__PURE__ */ R("span", {
				class: "hint",
				children: e.description
			}),
			/* @__PURE__ */ R(ta, {
				id: `v-${e.name}`,
				value: o[e.name],
				invalid: c && e.required && f.includes(e),
				onChange: (t) => s((n) => ({
					...n,
					[e.name]: t
				}))
			}),
			c && e.required && f.includes(e) && /* @__PURE__ */ R("span", {
				class: "err",
				children: a("setupRun.required")
			})
		]
	}) : e.type === "boolean" ? /* @__PURE__ */ R("label", {
		class: "check",
		children: [/* @__PURE__ */ R("input", {
			type: "checkbox",
			checked: !!o[e.name],
			onChange: (t) => s({
				...o,
				[e.name]: t.target.checked
			})
		}), e.title]
	}) : /* @__PURE__ */ R("div", {
		class: "field",
		children: [
			/* @__PURE__ */ R("label", {
				for: `v-${e.name}`,
				children: [e.title, e.required ? "" : ` ${a("setupRun.optional")}`]
			}),
			e.type === "number" ? /* @__PURE__ */ R(ra, {
				id: `v-${e.name}`,
				value: o[e.name],
				placeholder: e.description,
				invalid: c && e.required && f.includes(e),
				onChange: (t) => s((n) => ({
					...n,
					[e.name]: t
				}))
			}) : /* @__PURE__ */ R(ia, {
				id: `v-${e.name}`,
				value: o[e.name],
				placeholder: e.description,
				invalid: c && e.required && f.includes(e),
				onChange: (t) => s((n) => ({
					...n,
					[e.name]: t
				}))
			}),
			c && e.required && f.includes(e) && /* @__PURE__ */ R("span", {
				class: "err",
				children: a("setupRun.required")
			})
		]
	});
	return /* @__PURE__ */ R("div", {
		class: "w",
		children: [
			/* @__PURE__ */ R(H, {
				title: a("setupRun.title", { name: e.name }),
				sub: t ? `${a("draft.testing")} · ${a("lib.steps", { n: e.steps.length })}` : a("setupRun.sub", {
					v: e.version,
					n: e.steps.length
				})
			}),
			/* @__PURE__ */ R("div", {
				class: "stack",
				children: [
					u.map(v),
					d.length > 0 && /* @__PURE__ */ R(Xe, {
						label: a("setupRun.more", { n: d.length }),
						initial: u.length === 0,
						children: /* @__PURE__ */ R("div", {
							class: "stack",
							children: d.map(v)
						})
					}),
					p && /* @__PURE__ */ R(_a, {
						value: m,
						onChange: h,
						missing: c && g
					})
				]
			}),
			/* @__PURE__ */ R("div", {
				class: "actions",
				children: /* @__PURE__ */ R(W, {
					primary: !0,
					disabled: g,
					onClick: _,
					children: [V.play(), a(t ? "draft.startTest" : "setupRun.start")]
				})
			}),
			t && /* @__PURE__ */ R(st, { draft: {
				pendingId: t.pendingId,
				name: e.name
			} })
		]
	});
}
function ya({ s: e, index: t, isStopAfter: n, runId: r }) {
	let i = z(), { t: a, dur: o } = L(), s = e.state === "ok" ? /* @__PURE__ */ R("span", {
		class: "st ok",
		children: V.check()
	}) : e.state === "failed" ? /* @__PURE__ */ R("span", {
		class: "st bad",
		children: V.x()
	}) : e.state === "running" ? /* @__PURE__ */ R("span", {
		class: "st run",
		children: V.spinner()
	}) : e.state === "waiting" ? /* @__PURE__ */ R("span", {
		class: "st warn",
		children: V.pause()
	}) : e.state === "skipped" ? /* @__PURE__ */ R("span", {
		class: "st pending",
		children: V.skip()
	}) : /* @__PURE__ */ R("span", {
		class: "st pending",
		children: V.circle()
	}), c = e.state === "pending" || e.state === "skipped" ? " is-pending" : e.state === "running" || e.state === "waiting" ? " is-active" : e.state === "failed" ? " is-failed" : "", l = e.state === "ok" || e.state === "failed", u = /* @__PURE__ */ R(S, { children: [
		/* @__PURE__ */ R("span", {
			class: "num",
			children: t + 1
		}),
		s,
		/* @__PURE__ */ R("div", {
			class: "row-main",
			children: /* @__PURE__ */ R("div", {
				class: "row-title",
				children: e.stepName
			})
		}),
		n && /* @__PURE__ */ R("span", {
			class: "tag",
			children: a("run.testStop")
		}),
		/* @__PURE__ */ R("span", {
			class: "row-meta",
			children: l ? o(e.durationMs) : ""
		}),
		l && /* @__PURE__ */ R("span", {
			class: "st pending",
			children: V.chevron()
		})
	] }), d = l ? /* @__PURE__ */ R("button", {
		class: `row${c}`,
		onClick: () => i.open("show_step", {
			runId: r,
			stepId: e.stepId
		}, "push"),
		children: u
	}) : /* @__PURE__ */ R("div", {
		class: `row${c}`,
		children: u
	});
	return e.download ? /* @__PURE__ */ R("div", {
		class: "row-wrap",
		children: [d, /* @__PURE__ */ R("div", {
			class: "row-expand",
			style: "padding-left:44px",
			children: /* @__PURE__ */ R(xa, {
				file: e.download,
				runId: r,
				stepId: e.stepId
			})
		})]
	}) : d;
}
function ba(e) {
	if (e < 1024) return `${e} B`;
	let t = [
		"KB",
		"MB",
		"GB"
	], n = e / 1024, r = 0;
	for (; n >= 1024 && r < t.length - 1;) n /= 1024, r++;
	return `${n >= 10 ? Math.round(n) : Math.round(n * 10) / 10} ${t[r]}`;
}
function xa({ file: e, runId: t, stepId: n }) {
	let r = z(), { t: i } = L(), [a, o] = P(!1), s = [e.folder, e.fileName].filter(Boolean).join("/");
	if (!e.done) {
		let t = e.received ?? e.bytes, n = e.total ? Math.min(100, Math.round(t / e.total * 100)) : void 0;
		return /* @__PURE__ */ R("div", {
			class: "stack",
			style: "gap:4px;width:100%",
			children: [/* @__PURE__ */ R("div", {
				class: "row-sub",
				children: [
					i("dl.saving", { name: s }),
					" ",
					e.total ? `${ba(t)} / ${ba(e.total)}` : ba(t)
				]
			}), /* @__PURE__ */ R("div", {
				class: "bar",
				children: n === void 0 ? /* @__PURE__ */ R("i", { style: { width: "30%" } }) : /* @__PURE__ */ R("i", { style: { width: `${n}%` } })
			})]
		});
	}
	return /* @__PURE__ */ R("div", {
		style: "display:flex;gap:8px;align-items:center;width:100%",
		children: [/* @__PURE__ */ R("div", {
			class: "row-main",
			children: [/* @__PURE__ */ R("div", {
				class: "row-title",
				title: s,
				children: i("dl.saved", { name: s })
			}), /* @__PURE__ */ R("div", {
				class: "row-sub",
				children: a ? i("dl.gone") : ba(e.bytes)
			})]
		}), /* @__PURE__ */ R(W, {
			onClick: async () => {
				let e = await r.bridge.call("ui_show_file", {
					runId: t,
					stepId: n
				});
				o(!e.payload?.shown);
			},
			children: i("dl.show")
		})]
	});
}
function Sa({ run: e }) {
	let t = e.steps.filter((e) => e.download);
	return t.length ? /* @__PURE__ */ R("div", {
		class: "list",
		children: t.map((t) => /* @__PURE__ */ R("div", {
			class: "row",
			children: /* @__PURE__ */ R(xa, {
				file: t.download,
				runId: e.runId,
				stepId: t.stepId
			})
		}))
	}) : null;
}
function Ca({ a: e }) {
	let { t } = L(), n = e.state === "waiting" ? /* @__PURE__ */ R("span", {
		class: "row-sub",
		children: t("ask.waiting")
	}) : e.state === "stopped" ? /* @__PURE__ */ R("span", {
		class: "row-sub",
		children: t("ask.stopped")
	}) : e.state === "failed" ? /* @__PURE__ */ R("span", {
		class: "row-sub bad",
		children: ga({ errorType: e.errorType }, t, e.note) || e.note
	}) : /* @__PURE__ */ R(G, {
		class: "row-sub",
		children: e.note || t("ask.answered")
	}), r = e.answer && Object.keys(e.answer).length ? Object.entries(e.answer).map(([e, t]) => `${e}: ${typeof t == "string" ? t : JSON.stringify(t)}`).join(" · ") : "";
	return /* @__PURE__ */ R("div", {
		class: "row claude-ask",
		children: [e.state === "ok" ? /* @__PURE__ */ R("span", {
			class: "st ok",
			children: V.check()
		}) : e.state === "failed" ? /* @__PURE__ */ R("span", {
			class: "st bad",
			children: V.x()
		}) : e.state === "waiting" ? /* @__PURE__ */ R("span", {
			class: "st warn",
			children: V.pause()
		}) : /* @__PURE__ */ R("span", {
			class: "st pending",
			children: V.skip()
		}), /* @__PURE__ */ R("div", {
			class: "row-main",
			children: [
				e.failedStepName && /* @__PURE__ */ R("span", {
					class: "row-sub",
					children: t("ask.after", { name: e.failedStepName })
				}),
				/* @__PURE__ */ R(G, {
					class: "row-title",
					children: e.question
				}),
				n,
				r && /* @__PURE__ */ R(G, {
					class: "row-sub mono",
					children: r
				}),
				e.actions?.length ? /* @__PURE__ */ R(wa, { list: e.actions }) : null
			]
		})]
	});
}
function wa({ list: e }) {
	let { t } = L();
	return /* @__PURE__ */ R(Xe, {
		label: t("ask.actions", { n: e.length }),
		children: /* @__PURE__ */ R("ol", {
			class: "actions-log",
			children: e.map((e) => /* @__PURE__ */ R("li", {
				class: e.refused ? "bad" : "",
				children: [
					/* @__PURE__ */ R("span", {
						class: "mono",
						children: e.tool
					}),
					e.target ? /* @__PURE__ */ R("span", {
						class: "mono",
						children: [" ", e.target]
					}) : null,
					e.refused ? /* @__PURE__ */ R("span", { children: [
						" · ",
						t("ask.refused"),
						": ",
						e.result
					] }) : e.result ? /* @__PURE__ */ R("span", {
						class: "muted",
						children: [" · ", e.result]
					}) : null
				]
			}))
		})
	});
}
function Ta({ run: e }) {
	let { t } = L();
	return e.asks?.length ? /* @__PURE__ */ R("div", {
		class: "stack",
		style: "gap:6px",
		children: [/* @__PURE__ */ R("div", {
			class: "section-label",
			children: [V.agent(), t("ask.inRun")]
		}), /* @__PURE__ */ R("div", {
			class: "list",
			children: e.asks.map((e) => /* @__PURE__ */ R(Ca, { a: e }))
		})]
	}) : null;
}
function Ea(e, t) {
	if (t || e.length <= 7) return e.map((e, t) => ({
		s: e,
		i: t
	}));
	let n = e.findIndex((e) => e.state === "running" || e.state === "waiting" || e.state === "failed"), r = n >= 0 ? n : Math.max(0, e.findIndex((e) => e.state === "pending") - 1), i = Math.max(0, Math.min(r - 3, e.length - 7));
	return e.slice(i, i + 7).map((e, t) => ({
		s: e,
		i: i + t
	}));
}
function Da({ run: e }) {
	let { t } = L(), [n, r] = P(!1), i = Ea(e.steps, n);
	return /* @__PURE__ */ R("div", {
		class: "list",
		children: [
			i[0]?.i > 0 && /* @__PURE__ */ R("div", {
				class: "row is-pending",
				children: [/* @__PURE__ */ R("span", { class: "num" }), /* @__PURE__ */ R("span", {
					class: "muted",
					children: t("run.earlier", { n: i[0].i })
				})]
			}),
			i.map(({ s: t, i: n }) => /* @__PURE__ */ R(ya, {
				s: t,
				index: n,
				runId: e.runId,
				isStopAfter: t.stepId === e.stopAfterStepId
			})),
			!n && i.length < e.steps.length && /* @__PURE__ */ R("button", {
				class: "more",
				onClick: () => r(!0),
				children: t("common.showAll", { n: e.steps.length })
			})
		]
	});
}
function Oa({ run: e, children: t }) {
	let { t: n } = L(), r = Object.entries(e.variables ?? {}).filter(([, e]) => e !== void 0 && e !== "");
	return /* @__PURE__ */ R(Xe, {
		label: n("common.details"),
		children: /* @__PURE__ */ R("div", {
			class: "stack",
			children: [
				/* @__PURE__ */ R("div", {
					class: "section-label",
					children: n("run.steps", { n: e.steps.length })
				}),
				/* @__PURE__ */ R(Da, { run: e }),
				/* @__PURE__ */ R(ha, { run: e }),
				/* @__PURE__ */ R(Ta, { run: e }),
				r.length > 0 && /* @__PURE__ */ R("div", {
					class: "stack",
					style: "gap:6px",
					children: [/* @__PURE__ */ R("div", {
						class: "section-label",
						children: n("run.inputs")
					}), /* @__PURE__ */ R("dl", {
						class: "kv",
						children: r.map(([e, t]) => /* @__PURE__ */ R(S, { children: [/* @__PURE__ */ R("dt", { children: e }), /* @__PURE__ */ R("dd", {
							class: "mono",
							children: typeof t == "string" ? t : t && typeof t == "object" && "name" in t ? String(t.name) : JSON.stringify(t)
						})] }))
					})]
				}),
				t
			]
		})
	});
}
function ka({ run: e }) {
	let { t } = L(), n = e.steps.filter((e) => e.state === "ok").length, r = e.stopAfterStepId ? e.steps.findIndex((t) => t.stepId === e.stopAfterStepId) + 1 : e.steps.length, i = e.steps.findIndex((e) => e.state === "running" || e.state === "waiting"), a = e.status === "waiting_agent" ? e.agent : void 0;
	return /* @__PURE__ */ R("div", {
		class: "stack",
		style: "gap:6px",
		children: [/* @__PURE__ */ R("div", {
			class: "bar",
			children: /* @__PURE__ */ R("i", { style: { width: `${Math.round(n / Math.max(1, r) * 100)}%` } })
		}), a ? /* @__PURE__ */ R("div", {
			class: "stack",
			style: "gap:2px",
			children: [/* @__PURE__ */ R(G, {
				class: "row-title",
				children: a.failedStepName ? t("run.waitingClaudeAfter", {
					name: a.failedStepName,
					question: a.question
				}) : t("run.claudeWorking", { question: a.question })
			}), a.actions?.length ? /* @__PURE__ */ R("span", {
				class: "muted",
				children: t("run.claudeActions", { n: a.actions.filter((e) => !e.refused).length })
			}) : null]
		}) : /* @__PURE__ */ R("div", {
			class: "muted",
			children: t("run.atStep", {
				n: (i >= 0 ? i : n) + 1 > r ? r : (i >= 0 ? i : n) + 1,
				total: r
			})
		})]
	});
}
function Aa({ run: e }) {
	let t = z(), { t: n, dur: r } = L(), [i, a] = P(e), o = I(), s = I(e.status === "running" || e.status === "waiting_manual" || e.status === "waiting_agent" || e.status === "waiting_user");
	F(() => a(e), [e]);
	let c = i.status === "running" || i.status === "waiting_manual" || i.status === "waiting_agent" || i.status === "waiting_user", l = i.live?.url, u = I(i.status);
	if (u.current = i.status, F(() => {
		if (!c) return;
		let e = !1, n = !1, r = !1, o = async () => {
			if (n) r = !0;
			else {
				n = !0;
				try {
					do {
						r = !1;
						let n = await t.bridge.call("show_run", { runId: i.runId });
						!e && "run" in n.payload && a(n.payload.run);
					} while (r && !e);
				} catch {} finally {
					n = !1;
				}
			}
		}, s, d = (e) => {
			s ??= setInterval(o, e);
		}, f, p;
		if (l && typeof EventSource < "u") {
			let e = Date.now();
			try {
				f = new EventSource(l);
				let t = !0, n = (n) => {
					e = Date.now();
					let r = null;
					try {
						r = JSON.parse(n.data)?.data ?? null;
					} catch {}
					let i = t || !r?.status || !r.steps;
					if (t = !1, r?.status && r.steps) {
						let e = r.steps;
						if (a((t) => ({
							...t,
							steps: t.steps.map((t) => {
								let n = e[t.stepId];
								return n ? {
									...t,
									state: n[0] === "stopped" ? "skipped" : n[0],
									durationMs: n[1] ?? t.durationMs
								} : t;
							})
						})), r.status !== "running" || u.current !== "running") {
							o();
							return;
						}
					}
					i && o();
				};
				f.addEventListener("put", n), f.addEventListener("patch", n), f.addEventListener("keep-alive", () => {
					e = Date.now();
				}), f.onerror = () => {
					f?.readyState === EventSource.CLOSED && d(3e3);
				}, p = setInterval(() => {
					Date.now() - e > 7e4 && (e = Date.now(), o());
				}, 1e4);
			} catch {
				d(3e3);
			}
		} else d(1e3);
		return () => {
			e = !0, f?.close(), s && clearInterval(s), p && clearInterval(p);
		};
	}, [
		c,
		i.runId,
		l
	]), F(() => {
		if (c || !s.current || o.current === i.status) return;
		o.current = i.status;
		let e = i.failure;
		t.bridge.updateContext(e ? `Run ${i.runId} of ${i.workflowName} failed at step ${e.stepIndex + 1} "${e.stepName}": ${e.reason}` : `Run ${i.runId} of ${i.workflowName} finished: ${i.status}${i.result ? `, ${i.result.rows} rows` : ""}`).catch(() => {});
	}, [i.status]), i.status === "failure") return /* @__PURE__ */ R(ja, { run: i });
	i.steps.filter((e) => e.state === "ok").length;
	let d = i.stopAfterStepId ? i.steps.findIndex((e) => e.stepId === i.stopAfterStepId) + 1 : i.steps.length, f = i.steps.reduce((e, t) => e + (t.durationMs ?? 0), 0), p = () => i.draft ? t.open("ui_test_draft", {
		pendingId: i.draft.pendingId,
		variables: i.variables
	}, "replace") : t.open("run_workflow", {
		id: i.workflowId,
		variables: i.variables
	}, "replace"), m = i.draft && /* @__PURE__ */ R(st, {
		draft: i.draft,
		primary: i.status === "success"
	}, i.runId), h = t.canBack && /* @__PURE__ */ R("button", {
		class: "back",
		onClick: t.back,
		children: n("common.back")
	});
	if (i.status === "success") {
		let e = i.stopAfterStepId;
		return /* @__PURE__ */ R("div", {
			class: "w",
			children: [
				h,
				/* @__PURE__ */ R("div", {
					class: "result",
					children: [/* @__PURE__ */ R("span", {
						class: "big ok",
						children: V.check()
					}), /* @__PURE__ */ R("div", {
						class: "hd-main",
						children: [/* @__PURE__ */ R("div", {
							class: "title",
							children: e ? n("run.changeWorks", { n: d }) : i.result?.rows ? n("run.doneItems", { n: i.result.rows }) : n("run.done", { n: i.steps.length })
						}), /* @__PURE__ */ R("div", {
							class: "sub",
							children: [
								i.workflowName,
								" ",
								i.version === 0 ? `· ${n("draft.testing")}` : `v${i.version}`,
								" · ",
								r(f),
								!e && i.result ? ` · ${n("run.items", { n: i.result.rows })}` : ""
							]
						})]
					})]
				}),
				/* @__PURE__ */ R(Sa, { run: i }),
				/* @__PURE__ */ R(tt, {
					heading: n("ask.runTitle"),
					placeholder: n("ask.phRun"),
					message: (e) => n("msg.aboutRun", {
						runId: i.runId,
						text: e
					}),
					context: `The user is asking about run ${i.runId} of workflow "${i.workflowName}" (id ${i.workflowId}, v${i.version}), which finished OK${e ? " (a test that stopped after one step on purpose)" : ""}. Read it with get_run and get_run_data, and a step with get_step. If the workflow should change, answer with propose_change.`
				}, i.runId),
				/* @__PURE__ */ R("div", {
					class: "actions",
					children: e ? /* @__PURE__ */ R(W, {
						primary: !0,
						onClick: p,
						children: [V.play(), n("run.runFull")]
					}) : /* @__PURE__ */ R(S, { children: [/* @__PURE__ */ R(W, {
						ghost: !0,
						onClick: p,
						children: n(i.draft ? "draft.testAgain" : "run.runAgain")
					}), /* @__PURE__ */ R(W, {
						primary: !i.draft,
						onClick: () => t.open("show_run_data", { runId: i.runId }, "push"),
						children: n("run.viewData")
					})] })
				}),
				/* @__PURE__ */ R(Oa, { run: i }),
				m
			]
		});
	}
	if (i.status === "stopped") {
		let e = i.steps.findIndex((e) => e.state === "skipped" || e.state === "pending");
		return /* @__PURE__ */ R("div", {
			class: "w",
			children: [
				h,
				/* @__PURE__ */ R("div", {
					class: "result",
					children: [/* @__PURE__ */ R("span", {
						class: "big",
						style: "background:var(--bg-2);color:var(--fg-2)",
						children: V.skip()
					}), /* @__PURE__ */ R("div", {
						class: "hd-main",
						children: [/* @__PURE__ */ R("div", {
							class: "title",
							children: n("run.stoppedAt", { n: e + 1 })
						}), /* @__PURE__ */ R("div", {
							class: "sub",
							children: [
								i.workflowName,
								" ",
								i.version === 0 ? `· ${n("draft.testing")}` : `v${i.version}`
							]
						})]
					})]
				}),
				/* @__PURE__ */ R("div", {
					class: "actions",
					children: /* @__PURE__ */ R(W, {
						primary: !i.draft,
						onClick: p,
						children: n(i.draft ? "draft.testAgain" : "run.runAgain")
					})
				}),
				/* @__PURE__ */ R(Oa, { run: i }),
				m
			]
		});
	}
	let g = async (e) => {
		let n = await t.bridge.call(e, { runId: i.runId });
		"run" in n.payload && a(n.payload.run);
	}, _ = i.status === "waiting_user" && i.ask ? /* @__PURE__ */ R(fa, {
		run: i,
		onRun: a
	}, `${i.runId}-${i.ask.stepId}-${i.ask.untilMs}`) : i.manual ? /* @__PURE__ */ R(pa, {
		run: i,
		onRun: a
	}, `${i.runId}-${i.manual.stepName}`) : null;
	return /* @__PURE__ */ R("div", {
		class: "w",
		children: [
			/* @__PURE__ */ R(H, {
				title: i.workflowName,
				sub: /* @__PURE__ */ R(S, { children: [i.version === 0 ? n("draft.testing") : `v${i.version}`, i.stopAfterStepId ? ` · ${n("run.testing")}` : ""] }),
				right: /* @__PURE__ */ R(Je, { status: i.status })
			}),
			_ ?? /* @__PURE__ */ R(ka, { run: i }),
			!_ && /* @__PURE__ */ R("div", {
				class: "actions",
				children: /* @__PURE__ */ R(W, {
					onClick: () => g("ui_stop_run"),
					children: n("run.stopRun")
				})
			}),
			/* @__PURE__ */ R(Oa, { run: i }),
			m
		]
	});
}
function ja({ run: e, inspecting: t }) {
	let n = z(), { t: r } = L(), i = e.failure, a = ga(i, r, e.asks?.filter((e) => e.note).at(-1)?.note), o = e.version === 0 ? `Test run ${e.runId} of the proposed workflow "${e.workflowName}" (id ${e.workflowId}, not saved yet) failed at step ${i.stepIndex + 1} [${i.stepId}] "${i.stepName}". Call get_failure("${e.runId}") for the error, screenshot and HTML, then answer with propose_workflow: the whole workflow, fixed (propose_change cannot be used, it is not saved).` : `Run ${e.runId} of workflow "${e.workflowName}" (id ${e.workflowId}, v${e.version}) failed at step ${i.stepIndex + 1} [${i.stepId}] "${i.stepName}". Call get_failure("${e.runId}") for the error, screenshot and HTML, then propose_change with runId "${e.runId}".`, s = () => e.draft ? n.open("ui_test_draft", {
		pendingId: e.draft.pendingId,
		variables: e.variables
	}, "replace") : n.open("run_workflow", {
		id: e.workflowId,
		variables: e.variables
	}, "replace"), c = i.errorType === "browser_unavailable";
	return /* @__PURE__ */ R("div", {
		class: "w",
		children: [
			/* @__PURE__ */ R(H, {
				title: i.stepIndex >= 0 ? r("fail.title", {
					n: i.stepIndex + 1,
					total: e.steps.length
				}) : r("fail.askTitle"),
				sub: `${e.workflowName} · ${e.version === 0 ? r("draft.testing") : `v${e.version}`}`,
				right: /* @__PURE__ */ R(Je, { status: "failure" })
			}),
			/* @__PURE__ */ R("div", {
				class: "stack",
				style: "gap:4px",
				children: [/* @__PURE__ */ R("div", {
					class: "row-title",
					children: i.stepName
				}), /* @__PURE__ */ R(G, {
					class: "bad-text",
					children: a
				})]
			}),
			i.hasScreenshot && /* @__PURE__ */ R(Qe, {
				runId: e.runId,
				stepId: i.stepId,
				alt: r("fail.shotAlt", { n: i.stepIndex + 1 })
			}),
			/* @__PURE__ */ R(Oa, {
				run: e,
				children: [
					/* @__PURE__ */ R("dl", {
						class: "kv",
						children: [
							/* @__PURE__ */ R("dt", { children: r("fail.url") }),
							/* @__PURE__ */ R("dd", {
								class: "mono",
								children: i.url
							}),
							/* @__PURE__ */ R("dt", { children: r("fail.error") }),
							/* @__PURE__ */ R("dd", {
								class: "mono",
								children: i.errorType
							}),
							/* @__PURE__ */ R("dt", { children: r("fail.console") }),
							/* @__PURE__ */ R("dd", { children: i.consoleErrors.length ? i.consoleErrors.join("; ") : r("fail.noErrors") })
						]
					}),
					/* @__PURE__ */ R("pre", {
						class: "code",
						children: i.stack
					}),
					/* @__PURE__ */ R("pre", {
						class: "code",
						children: JSON.stringify(i.variables, null, 2)
					})
				]
			}),
			t ? /* @__PURE__ */ R(U, {
				kind: "info",
				children: r("fail.inspecting")
			}) : c ? /* @__PURE__ */ R("div", {
				class: "actions",
				children: /* @__PURE__ */ R(W, {
					primary: !0,
					onClick: s,
					children: r(e.draft ? "draft.testAgain" : "run.runAgain")
				})
			}) : /* @__PURE__ */ R(S, { children: [/* @__PURE__ */ R(tt, {
				label: r("ask.fix"),
				allowEmpty: !0,
				placeholder: r("ask.phFailed"),
				message: (t) => t ? `${r("msg.fixRun", { runId: e.runId })} ${t}` : r("msg.fixRun", { runId: e.runId }),
				context: o
			}, e.runId), /* @__PURE__ */ R("div", {
				class: "actions",
				children: /* @__PURE__ */ R(W, {
					ghost: !0,
					onClick: s,
					children: r(e.draft ? "draft.testAgain" : "run.runAgain")
				})
			})] }),
			e.draft && /* @__PURE__ */ R(st, { draft: e.draft }, e.runId)
		]
	});
}
// ui/views/runs.tsx
var Ma = 5;
function Na({ runs: e }) {
	let t = z(), { t: n, ago: r, dur: i } = L(), [a, o] = P(!1);
	if (!e.length) return /* @__PURE__ */ R("div", {
		class: "empty",
		children: n("runs.none")
	});
	let s = a ? e : e.slice(0, Ma), c = (e) => e.status === "success" ? e.testUntilStep ? n("runs.testPassed", { n: e.testUntilStep }) : n("runs.done", { n: e.stepCount }) : e.status === "failure" ? n("runs.failedAt", {
		n: e.atStep,
		name: e.atStepName
	}) : e.status === "stopped" ? n("runs.stoppedAt", { n: e.atStep }) : e.status === "waiting_manual" ? n("runs.waiting") : e.status === "waiting_agent" ? n("runs.waitingClaude") : e.status === "waiting_user" ? n("runs.waitingYou") : n("runs.runningAt", { n: e.atStep });
	return /* @__PURE__ */ R("div", {
		class: "list",
		children: [s.map((e) => /* @__PURE__ */ R("button", {
			class: "row",
			onClick: () => t.open("show_run", { runId: e.runId }, "push"),
			children: [
				/* @__PURE__ */ R(Ye, { status: e.status }),
				/* @__PURE__ */ R("div", {
					class: "row-main",
					children: [/* @__PURE__ */ R("div", {
						class: "row-title",
						children: c(e)
					}), /* @__PURE__ */ R("div", {
						class: "row-sub",
						children: [
							r(e.at),
							" · v",
							e.version,
							e.rows === void 0 ? "" : ` · ${n("data.items", { n: e.rows })}`,
							e.testUntilStep ? ` · ${n("runs.test")}` : ""
						]
					})]
				}),
				/* @__PURE__ */ R("span", {
					class: "row-meta",
					children: i(e.durationMs)
				})
			]
		})), !a && e.length > Ma && /* @__PURE__ */ R("button", {
			class: "more",
			onClick: () => o(!0),
			children: n("common.showAll", { n: e.length })
		})]
	});
}
function Pa({ workflowName: e, runs: t }) {
	let { t: n } = L();
	return /* @__PURE__ */ R("div", {
		class: "w",
		children: [/* @__PURE__ */ R(H, {
			title: n("runs.title"),
			sub: e
		}), /* @__PURE__ */ R(Na, { runs: t })]
	});
}
function Fa({ step: e }) {
	let { t, dur: n } = L(), r = e.state === "failed", i = e.error ? ga(e.error, t) : void 0, a = e.state === "ok" ? /* @__PURE__ */ R(Je, { status: "success" }) : r ? /* @__PURE__ */ R(Je, { status: "failure" }) : /* @__PURE__ */ R("span", {
		class: "pill muted",
		children: t(e.state === "skipped" ? "sr.skipped" : e.state === "waiting" ? "sr.waiting" : e.state === "running" ? "sr.running" : "sr.notReached")
	}), o = t(`stepType.${e.stepType}`);
	return /* @__PURE__ */ R("div", {
		class: "w",
		children: [
			/* @__PURE__ */ R(H, {
				title: `${e.stepIndex + 1}. ${e.stepName}`,
				sub: `${e.workflowName} · v${e.version} · ${e.runId}${e.durationMs === void 0 ? "" : ` · ${n(e.durationMs)}`}`,
				right: a
			}),
			/* @__PURE__ */ R("div", {
				class: "mono muted",
				style: "overflow-wrap:anywhere",
				children: [
					o,
					" · ",
					e.detail
				]
			}),
			i && /* @__PURE__ */ R("div", {
				style: "color:var(--bad);font-size:13px",
				children: i
			}),
			e.download && /* @__PURE__ */ R("div", {
				class: "list",
				children: /* @__PURE__ */ R("div", {
					class: "row",
					children: /* @__PURE__ */ R(xa, {
						file: e.download,
						runId: e.runId,
						stepId: e.stepId
					})
				})
			}),
			e.hasScreenshot && /* @__PURE__ */ R(Qe, {
				runId: e.runId,
				stepId: e.stepId,
				alt: t("sr.alt", { n: e.stepIndex + 1 })
			}),
			e.output && /* @__PURE__ */ R(Xe, {
				label: t("common.output"),
				initial: e.stepType === "extractData",
				children: /* @__PURE__ */ R("pre", {
					class: "code",
					children: e.output
				})
			}),
			e.apiCalls && /* @__PURE__ */ R(Xe, {
				label: t("sr.requests", { n: e.apiCallCount ?? e.apiCalls.length }),
				children: /* @__PURE__ */ R("pre", {
					class: "code",
					children: e.apiCalls.map((e) => `${e.method} ${e.url}`).join("\n")
				})
			}),
			/* @__PURE__ */ R(Xe, {
				label: t("common.details"),
				children: [/* @__PURE__ */ R("dl", {
					class: "kv",
					children: [
						e.url && /* @__PURE__ */ R(S, { children: [/* @__PURE__ */ R("dt", { children: t("fail.url") }), /* @__PURE__ */ R("dd", {
							class: "mono",
							children: e.url
						})] }),
						/* @__PURE__ */ R("dt", { children: t("sr.stepId") }),
						/* @__PURE__ */ R("dd", {
							class: "mono",
							children: e.stepId
						})
					]
				}), /* @__PURE__ */ R("pre", {
					class: "code",
					children: JSON.stringify(e.variablesBefore, null, 2)
				})]
			}),
			e.state === "ok" || r ? /* @__PURE__ */ R(tt, {
				label: t(r ? "ask.fix" : "ask.button"),
				allowEmpty: r,
				placeholder: t(r ? "ask.phFailed" : "ask.phEdit"),
				suggestions: r ? [] : e.stepType === "extractData" ? [t("sug.rowsMissing"), t("sug.addField")] : [t("sug.wrongThing")],
				message: (n) => t(r ? "msg.stepFailed" : "msg.stepOk", {
					runId: e.runId,
					stepId: e.stepId,
					text: n
				}),
				context: `The user is asking about step ${e.stepIndex + 1} [${e.stepId}] "${e.stepName}" in run ${e.runId} of workflow "${e.workflowName}" (id ${e.workflowId}, v${e.version}); the step ${r ? "failed" : "finished OK"}. Read it with get_step(runId, stepId)${r ? " and get_failure(runId)" : ""}, then propose_change${r ? " with runId" : ""}.`
			}) : /* @__PURE__ */ R("div", {
				class: "muted",
				children: [
					V.circle(),
					" ",
					t("sr.didntRun")
				]
			})
		]
	});
}
// ui/views/workflow.tsx
var Ia = 6, La = {
	executeXpathCommand: ["sug.stableSelector", "sug.waitFirst"],
	extractData: ["sug.alsoLink", "sug.skipEmpty"],
	navigate: ["sug.otherUrl"],
	delay: ["sug.waitElement"],
	javascript: ["sug.explainJs"],
	if: ["sug.explainIf"],
	switch: ["sug.explainSwitch"],
	manual: ["sug.automate"],
	download: ["sug.fileName", "sug.otherFile"],
	agent: ["sug.otherQuestion"],
	ask: ["sug.askOther"]
};
function Ra({ steps: e, limit: t = Ia, workflow: n }) {
	let { t: r } = L(), [i, a] = P(), [o, s] = P(!1);
	return /* @__PURE__ */ R("div", {
		class: "list",
		children: [(o ? e : e.slice(0, t)).map((e, t) => {
			let o = r(`stepType.${e.stepType}`), s = e.detail.startsWith("waitFor") ? ["sug.stableSelector", "sug.waitLonger"] : La[e.stepType];
			return /* @__PURE__ */ R("div", {
				class: "row-wrap",
				children: [/* @__PURE__ */ R("button", {
					class: "row",
					"aria-expanded": i === e.id,
					onClick: () => a(i === e.id ? void 0 : e.id),
					children: [
						/* @__PURE__ */ R("span", {
							class: "num",
							children: t + 1
						}),
						/* @__PURE__ */ R(qe, { type: e.stepType }),
						/* @__PURE__ */ R("div", {
							class: "row-main",
							children: [/* @__PURE__ */ R("div", {
								class: "row-title",
								children: e.stepName
							}), /* @__PURE__ */ R("div", {
								class: "row-sub mono",
								children: e.detail
							})]
						})
					]
				}), i === e.id && /* @__PURE__ */ R("div", {
					class: "row-expand",
					children: [
						/* @__PURE__ */ R("div", { children: [
							/* @__PURE__ */ R("span", {
								class: "tag",
								children: o
							}),
							" ",
							/* @__PURE__ */ R("span", {
								class: "mono",
								children: e.id
							})
						] }),
						e.description && /* @__PURE__ */ R("div", { children: e.description }),
						e.code && /* @__PURE__ */ R("pre", {
							class: "code",
							children: e.code
						}),
						n && /* @__PURE__ */ R(tt, {
							placeholder: r("ask.phEdit"),
							suggestions: s.map((e) => r(e)),
							message: (t) => r("msg.editStep", {
								id: n.id,
								stepId: e.id,
								text: t
							}),
							context: `The user wants to change step ${t + 1} [${e.id}] "${e.stepName}" (${e.stepType}) of workflow "${n.name}" (id ${n.id}, v${n.version}). Read it with get_workflow, then answer with propose_change.`
						}, e.id)
					]
				})]
			});
		}), !o && e.length > t && /* @__PURE__ */ R("button", {
			class: "more",
			onClick: () => s(!0),
			children: r("common.showAll", { n: e.length })
		})]
	});
}
function za(e, t) {
	return e.kind === "saved" ? t("wf.saved", { v: e.version }) : e.kind === "restored" ? t("wf.restored", {
		v: e.version,
		from: e.from
	}) : t("wf.discarded", { v: e.version });
}
async function Ba(e, t, n) {
	let r = await e.bridge.call("get_workflow", { id: t }), i = r.text.indexOf("Full definition:\n");
	if (r.isError || i < 0) return;
	let a = r.text.slice(i + 17, r.text.lastIndexOf("}") + 1);
	await e.bridge.download(`${n.toLowerCase().replace(/\W+/g, "-") || t}.json`, "application/json", a);
}
function Va({ workflow: e, notice: t }) {
	let n = z(), { t: r } = L(), [i, a] = P("steps"), [o, s] = P();
	return F(() => {
		i !== "runs" || o || n.bridge.call("list_runs", { workflowId: e.id }).then((e) => {
			e.payload.view === "runs" && s(e.payload.runs);
		});
	}, [i]), /* @__PURE__ */ R("div", {
		class: "w",
		children: [
			/* @__PURE__ */ R(H, {
				title: e.name,
				sub: `${e.host || r("wf.hostFromInputs")} · v${e.version}`,
				right: /* @__PURE__ */ R(Ze, { items: [{
					label: r("wf.history"),
					onClick: () => n.open("show_history", { id: e.id }, "push")
				}, {
					label: r("wf.export"),
					onClick: () => Ba(n, e.id, e.name)
				}] })
			}),
			t && /* @__PURE__ */ R(U, {
				kind: t.kind === "discarded" ? "info" : "ok",
				children: za(t, r)
			}),
			/* @__PURE__ */ R("div", {
				class: "seg",
				role: "group",
				children: [/* @__PURE__ */ R("button", {
					"aria-pressed": i === "steps",
					onClick: () => a("steps"),
					children: r("wf.stepsTab", { n: e.steps.length })
				}), /* @__PURE__ */ R("button", {
					"aria-pressed": i === "runs",
					onClick: () => a("runs"),
					children: r("wf.runsTab")
				})]
			}),
			i === "steps" ? /* @__PURE__ */ R(Ra, {
				steps: e.steps,
				workflow: e
			}) : o ? /* @__PURE__ */ R(Na, { runs: o }) : /* @__PURE__ */ R("div", {
				class: "stack",
				"aria-busy": "true",
				children: [/* @__PURE__ */ R("div", { class: "skel" }), /* @__PURE__ */ R("div", { class: "skel" })]
			}),
			/* @__PURE__ */ R(tt, {
				heading: r("ask.wfTitle"),
				placeholder: r("ask.phWorkflow"),
				message: (t) => r("msg.editWorkflow", {
					id: e.id,
					text: t
				}),
				context: `The user wants to change workflow "${e.name}" (id ${e.id}, v${e.version}) as a whole, not one step. Read it with get_workflow, explore the site with the page_* inspector tools when the change needs new selectors or code, then answer with propose_change.`
			}, e.id),
			/* @__PURE__ */ R("div", {
				class: "actions",
				children: /* @__PURE__ */ R(W, {
					primary: !0,
					onClick: () => n.open("run_workflow", {
						id: e.id,
						form: !0
					}, "push"),
					children: [V.play(), r("wf.run")]
				})
			})
		]
	});
}
// ui/views/misc.tsx
function Ha(e) {
	let t = z(), { t: n } = L(), [r, i] = P(!1);
	return r ? /* @__PURE__ */ R("div", {
		class: "w",
		children: /* @__PURE__ */ R(U, {
			kind: "info",
			children: n(e.isFix ? "chg.discardedFix" : "chg.discardedChange", {
				name: e.workflowName,
				v: e.fromVersion
			})
		})
	}) : /* @__PURE__ */ R("div", {
		class: "w",
		children: [
			/* @__PURE__ */ R(H, {
				title: n(e.isFix ? "chg.fixTitle" : "chg.changeTitle"),
				sub: `${e.workflowName} · v${e.fromVersion} → v${e.fromVersion + 1}`
			}),
			/* @__PURE__ */ R("div", {
				style: "font-size:13px",
				children: e.reason
			}),
			/* @__PURE__ */ R("div", {
				class: "list",
				children: e.changes.map((e) => /* @__PURE__ */ R("div", {
					class: "row-wrap",
					style: "padding:8px 10px;display:flex;flex-direction:column;gap:6px",
					children: [/* @__PURE__ */ R("div", {
						class: "row-title",
						children: [
							e.stepName,
							" ",
							/* @__PURE__ */ R("span", {
								class: "tag",
								children: n(`chg.${e.kind}`)
							})
						]
					}), /* @__PURE__ */ R("div", {
						class: "diff",
						children: [e.before && /* @__PURE__ */ R("div", {
							class: "del",
							"aria-label": n("chg.before"),
							children: e.before
						}), e.after && /* @__PURE__ */ R("div", {
							class: "add",
							"aria-label": n("chg.after"),
							children: e.after
						})]
					})]
				}))
			}),
			/* @__PURE__ */ R("div", {
				class: "actions",
				children: [/* @__PURE__ */ R(W, {
					ghost: !0,
					onClick: async () => {
						await t.bridge.call("ui_discard_change", { pendingId: e.pendingId }), i(!0);
					},
					children: n("chg.discard")
				}), /* @__PURE__ */ R(W, {
					primary: !0,
					onClick: () => t.open("ui_apply_change", { pendingId: e.pendingId }, "replace"),
					children: [V.play(), n("chg.apply")]
				})]
			})
		]
	});
}
function Ua(e, t) {
	let n = (e) => {
		let t = e == null ? "" : typeof e == "object" ? JSON.stringify(e) : String(e);
		return /[",\n]/.test(t) ? `"${t.replace(/"/g, "\"\"")}"` : t;
	};
	return [e.join(","), ...t.map((t) => e.map((e) => n(t[e])).join(","))].join("\n");
}
function Wa(e) {
	let t = z(), { t: n } = L(), [r, i] = P(!1), a = e.columns.slice(0, 3), o = r ? e.rows : e.rows.slice(0, 5), s = e.workflowName.toLowerCase().replace(/\W+/g, "-");
	return /* @__PURE__ */ R("div", {
		class: "w",
		children: [
			/* @__PURE__ */ R(H, {
				title: n("data.items", { n: e.total }),
				sub: `${e.workflowName} · ${e.runId}`
			}),
			/* @__PURE__ */ R("div", {
				class: "tbl-wrap",
				children: /* @__PURE__ */ R("table", { children: [/* @__PURE__ */ R("thead", { children: /* @__PURE__ */ R("tr", { children: a.map((e) => /* @__PURE__ */ R("th", { children: e })) }) }), /* @__PURE__ */ R("tbody", { children: o.map((e) => /* @__PURE__ */ R("tr", { children: a.map((t) => /* @__PURE__ */ R("td", {
					title: String(e[t] ?? ""),
					children: String(e[t] ?? "")
				})) })) })] })
			}),
			e.rows.length > 5 && !r || e.columns.length > 3 ? /* @__PURE__ */ R("div", {
				class: "actions",
				style: "justify-content:flex-start",
				children: [e.rows.length > 5 && !r && /* @__PURE__ */ R("button", {
					class: "link",
					onClick: () => i(!0),
					children: n("common.showAll", { n: e.total })
				}), e.columns.length > 3 && /* @__PURE__ */ R("span", {
					class: "muted",
					children: n("data.extraCols", { n: e.columns.length - 3 })
				})]
			}) : null,
			/* @__PURE__ */ R("div", {
				class: "actions",
				children: [/* @__PURE__ */ R(W, {
					ghost: !0,
					onClick: () => t.bridge.download(`${s}.json`, "application/json", JSON.stringify(e.rows, null, 2)),
					children: n("data.json")
				}), /* @__PURE__ */ R(W, {
					primary: !0,
					onClick: () => t.bridge.download(`${s}.csv`, "text/csv", Ua(e.columns, e.rows)),
					children: n("data.csv")
				})]
			})
		]
	});
}
function Ga(e, t) {
	switch (e.kind) {
		case "initial": return t("hist.ev.initial");
		case "create": return t("hist.ev.create");
		case "import": return e.file ? t("hist.ev.import", { file: e.file }) : t("hist.ev.importNoFile");
		case "restore": return t("hist.ev.restore", { from: e.from });
		case "change": {
			let [n, ...r] = e.steps;
			return n ? t(`hist.ev.${n.kind}`, { name: n.name }) + (r.length ? t("hist.ev.more", { n: r.length }) : "") : t("hist.ev.update", { name: "" });
		}
	}
}
function Ka(e) {
	let t = z(), { t: n, ago: r } = L(), [i, a] = P(), [o, s] = P(!1), c = o ? e.versions : e.versions.slice(0, 5);
	return /* @__PURE__ */ R("div", {
		class: "w",
		children: [
			/* @__PURE__ */ R(H, {
				title: n("hist.title"),
				sub: e.workflowName
			}),
			/* @__PURE__ */ R("div", {
				class: "list",
				children: [c.map((o) => /* @__PURE__ */ R("div", {
					class: "row-wrap",
					children: [/* @__PURE__ */ R("button", {
						class: "row",
						disabled: o.current,
						"aria-expanded": i === o.version,
						onClick: () => a(i === o.version ? void 0 : o.version),
						children: [
							/* @__PURE__ */ R("span", {
								class: "tag",
								style: "flex:none",
								children: ["v", o.version]
							}),
							/* @__PURE__ */ R("div", {
								class: "row-main",
								children: [/* @__PURE__ */ R("div", {
									class: "row-title",
									children: Ga(o.event, n)
								}), /* @__PURE__ */ R("div", {
									class: "row-sub",
									children: [
										n(`hist.who.${o.author}`),
										" · ",
										r(o.at)
									]
								})]
							}),
							o.current ? /* @__PURE__ */ R("span", {
								class: "pill ok",
								children: n("hist.current")
							}) : /* @__PURE__ */ R("span", {
								class: "st pending",
								children: V.chevron()
							})
						]
					}), i === o.version && /* @__PURE__ */ R("div", {
						class: "row-expand",
						style: "padding-left:10px;align-items:flex-end",
						children: /* @__PURE__ */ R(W, {
							primary: !0,
							onClick: () => t.open("ui_restore_version", {
								id: e.workflowId,
								version: o.version
							}, "replace"),
							children: n("hist.restore", { v: o.version })
						})
					})]
				})), !o && e.versions.length > 5 && /* @__PURE__ */ R("button", {
					class: "more",
					onClick: () => s(!0),
					children: n("common.showAll", { n: e.versions.length })
				})]
			}),
			e.versions.length === 1 && /* @__PURE__ */ R("div", {
				class: "muted",
				children: n("hist.onlyOne")
			})
		]
	});
}
function qa({ compact: e = !1 }) {
	let t = z(), { t: n, lang: r } = L(), i = e ? ["en", "vi"] : [
		"auto",
		"en",
		"vi"
	], a = (n) => e ? r === n : t.langPref === n;
	return /* @__PURE__ */ R("div", {
		class: `seg${e ? " seg-sm" : ""}`,
		role: "group",
		"aria-label": n("lang.label"),
		children: i.map((r) => /* @__PURE__ */ R("button", {
			"aria-pressed": a(r),
			onClick: () => t.setLang(r),
			title: r === "auto" ? void 0 : n(`lang.${r}`),
			children: e ? r.toUpperCase() : n(`lang.${r}`)
		}))
	});
}
function Ja(e) {
	return e.account.page === void 0 ? /* @__PURE__ */ R(Qa, { ...e }) : /* @__PURE__ */ R(Za, { ...e });
}
function Ya({ label: e, used: t, limit: n }) {
	return /* @__PURE__ */ R("div", {
		class: "meter",
		children: [/* @__PURE__ */ R("div", {
			class: "meter-top",
			children: [/* @__PURE__ */ R("span", { children: e }), /* @__PURE__ */ R("span", { children: n ? `${t} / ${n}` : t })]
		}), n > 0 && /* @__PURE__ */ R("div", {
			class: `bar${t / n > .9 ? " bad" : ""}`,
			children: /* @__PURE__ */ R("i", { style: { width: `${Math.min(100, t / n * 100)}%` } })
		})]
	});
}
function Xa({ a: e, limit: t, upgrade: n }) {
	let { t: r } = L(), i = e.usage, a = t.code.startsWith("limit_runs_") ? /* @__PURE__ */ R(Ya, {
		label: r(`acct.runs.${i.period}`),
		used: i.runs,
		limit: i.runsLimit
	}) : t.code.startsWith("limit_steps_") && i.steps !== void 0 ? /* @__PURE__ */ R(Ya, {
		label: r(`acct.steps.${i.period}`),
		used: i.steps,
		limit: i.stepsLimit ?? 0
	}) : t.code === "limit_workflows" ? /* @__PURE__ */ R(Ya, {
		label: r("acct.workflows"),
		used: i.workflows,
		limit: i.workflowsLimit
	}) : null;
	return /* @__PURE__ */ R(S, { children: [/* @__PURE__ */ R(U, {
		kind: "warn",
		children: [r(`error.${t.code}`, { arg: t.arg ?? "" }), n ? ` ${r("acct.limitUpgrade")}` : ""]
	}), a && /* @__PURE__ */ R("div", {
		class: "stack",
		children: a
	})] });
}
function Za({ account: e, limit: t, retry: n }) {
	let r = z(), { t: i } = L(), a = e.plan === "paid", [o, s] = P(!1), c = async () => {
		let e = await r.bridge.call("ui_account_page");
		e.payload.url && await r.bridge.openLink(e.payload.url);
	};
	if (e.anonymous) return /* @__PURE__ */ R("div", {
		class: "w",
		children: [
			/* @__PURE__ */ R(H, {
				title: i("acct.title"),
				sub: i("acct.trying"),
				right: /* @__PURE__ */ R(qa, { compact: !0 })
			}),
			t && /* @__PURE__ */ R(Xa, {
				a: e,
				limit: t,
				upgrade: !1
			}),
			/* @__PURE__ */ R("div", {
				class: "muted",
				children: i("acct.tryingHint")
			}),
			/* @__PURE__ */ R("div", {
				class: "actions",
				children: /* @__PURE__ */ R(W, {
					primary: !0,
					onClick: async () => {
						let e = await r.bridge.call("ui_account_link");
						e.payload.url && await r.bridge.openLink(e.payload.url);
					},
					children: i("acct.createOrLogin")
				})
			})
		]
	});
	let l = !a && e.links?.upgrade;
	return /* @__PURE__ */ R("div", {
		class: "w",
		children: [
			/* @__PURE__ */ R(H, {
				title: e.name || i("acct.title"),
				sub: a ? e.paidUntil ? i("acct.until", { date: e.paidUntil.slice(0, 10) }) : i("acct.planLife") : i("acct.planFree"),
				right: e.page ? /* @__PURE__ */ R("span", {
					class: `pill ${a ? "ok" : "muted"}`,
					children: i(a ? "acct.pro" : "acct.free")
				}) : /* @__PURE__ */ R(qa, { compact: !0 })
			}),
			t && /* @__PURE__ */ R(Xa, {
				a: e,
				limit: t,
				upgrade: !!l
			}),
			t && n && o && /* @__PURE__ */ R("div", {
				class: "actions",
				children: /* @__PURE__ */ R(W, {
					onClick: () => r.open(n.tool, n.args, "replace"),
					children: i("acct.tryAgain")
				})
			}),
			(l || e.page) && /* @__PURE__ */ R("div", {
				class: "actions",
				children: [l && e.page && /* @__PURE__ */ R("button", {
					class: "link",
					style: "margin-right:auto",
					onClick: c,
					children: i("acct.details")
				}), l ? /* @__PURE__ */ R(W, {
					primary: !0,
					onClick: async () => {
						await r.bridge.openLink(e.links.upgrade), s(!0);
					},
					children: i("acct.upgrade")
				}) : /* @__PURE__ */ R(W, {
					onClick: c,
					children: i("acct.details")
				})]
			})
		]
	});
}
function Qa({ account: e, limit: t, retry: n }) {
	let r = z(), { t: i } = L(), [a, o] = P(!1), s = (e.plan === "free" || e.paidUntil) && e.links?.upgrade, c = (e, t, n) => /* @__PURE__ */ R(Ya, {
		label: e,
		used: t,
		limit: n
	}), l = i("acct.storage.computer"), u = e.storage.kind === "computer" ? e.storage : void 0;
	return /* @__PURE__ */ R("div", {
		class: "w",
		children: [
			/* @__PURE__ */ R(H, {
				title: i("acct.title"),
				sub: e.anonymous ? i("acct.anonymous") : [e.name, e.paidUntil ? i("acct.until", { date: e.paidUntil.slice(0, 10) }) : ""].filter(Boolean).join(" · ") || void 0,
				right: /* @__PURE__ */ R("span", {
					class: `pill ${e.plan === "paid" ? "ok" : "muted"}`,
					children: e.plan === "paid" ? i("acct.pro") : i("acct.free")
				})
			}),
			e.offline && /* @__PURE__ */ R(U, {
				kind: "warn",
				children: i("acct.offline")
			}),
			t && /* @__PURE__ */ R(Xa, {
				a: e,
				limit: t,
				upgrade: !!s
			}),
			t && n && a && /* @__PURE__ */ R("div", {
				class: "actions",
				children: /* @__PURE__ */ R(W, {
					onClick: () => r.open(n.tool, n.args, "replace"),
					children: i("acct.tryAgain")
				})
			}),
			/* @__PURE__ */ R("div", {
				class: "stack",
				children: [
					c(i(`acct.runs.${e.usage.period}`), e.usage.runs, e.usage.runsLimit),
					e.usage.steps !== void 0 && c(i(`acct.steps.${e.usage.period}`), e.usage.steps, e.usage.stepsLimit ?? 0),
					c(i("acct.workflows"), e.usage.workflows, e.usage.workflowsLimit)
				]
			}),
			/* @__PURE__ */ R("div", {
				class: "list",
				children: [
					e.anonymous && /* @__PURE__ */ R($a, { refresh: !0 }),
					e.anonymous && e.name && /* @__PURE__ */ R("div", {
						class: "row",
						style: "flex-direction:column;align-items:stretch;gap:8px",
						children: [/* @__PURE__ */ R("div", {
							class: "row-main",
							children: /* @__PURE__ */ R("div", {
								class: "row-sub",
								style: "white-space:normal",
								children: i("acct.loginHint")
							})
						}), /* @__PURE__ */ R("div", { children: /* @__PURE__ */ R(W, {
							onClick: () => r.open("ui_sign_in", {}, "replace"),
							children: i("acct.login")
						}) })]
					}),
					/* @__PURE__ */ R("div", {
						class: "row",
						children: /* @__PURE__ */ R("div", {
							class: "row-main",
							children: [
								/* @__PURE__ */ R("div", {
									class: "row-sub",
									children: i("acct.storedIn")
								}),
								/* @__PURE__ */ R("div", {
									class: "row-title",
									children: l
								}),
								e.retentionDays ? /* @__PURE__ */ R("div", {
									class: "row-sub",
									children: i("acct.retention", { n: e.retentionDays })
								}) : null,
								u ? /* @__PURE__ */ R("div", {
									class: "row-sub",
									style: "white-space:normal",
									children: i("acct.storage.computerNote")
								}) : null,
								u ? /* @__PURE__ */ R("div", {
									class: "row-sub",
									style: "white-space:normal",
									children: [i("acct.keepRuns", { n: u.keepRuns }), u.bytes === void 0 ? "" : ` · ${i("acct.localUsed", {
										mb: Math.round(u.bytes / 1024 / 1024),
										n: u.runs ?? 0
									})}`]
								}) : null
							]
						})
					}),
					u?.warn && /* @__PURE__ */ R(U, {
						kind: "warn",
						children: i("acct.localWarn")
					})
				]
			}),
			/* @__PURE__ */ R("div", {
				class: "field",
				children: [/* @__PURE__ */ R("label", { children: i("lang.label") }), /* @__PURE__ */ R(qa, {})]
			}),
			/* @__PURE__ */ R("div", {
				class: "actions",
				children: [!e.anonymous && e.name && /* @__PURE__ */ R("button", {
					class: "link",
					style: "margin-right:auto",
					onClick: () => r.open("ui_sign_out", {}, "replace"),
					children: i("acct.logout")
				}), s ? /* @__PURE__ */ R(W, {
					primary: !0,
					onClick: async () => {
						await r.bridge.openLink(e.links.upgrade), o(!0);
					},
					children: i("acct.upgrade")
				}) : e.plan === "paid" && e.links?.manage ? /* @__PURE__ */ R(W, {
					onClick: () => r.bridge.openLink(e.links.manage),
					children: i("acct.manage")
				}) : null]
			})
		]
	});
}
function $a({ onOpened: e, refresh: t }) {
	let n = z(), { t: r } = L(), [i, a] = P(!1);
	return /* @__PURE__ */ R("div", {
		class: "row",
		style: "flex-direction:column;align-items:stretch;gap:8px",
		children: [/* @__PURE__ */ R("div", {
			class: "row-main",
			children: [/* @__PURE__ */ R("div", {
				class: "row-title",
				children: r("acct.createTitle")
			}), /* @__PURE__ */ R("div", {
				class: "row-sub",
				style: "white-space:normal",
				children: r(i ? "acct.createOpened" : "acct.createHint")
			})]
		}), /* @__PURE__ */ R("div", { children: [/* @__PURE__ */ R(W, {
			primary: !i,
			onClick: async () => {
				let t = await n.bridge.call("ui_account_link");
				t.payload.url && (await n.bridge.openLink(t.payload.url), a(!0), e?.());
			},
			children: r(i ? "acct.createAgain" : "acct.create")
		}), i && t && /* @__PURE__ */ R(S, { children: [" ", /* @__PURE__ */ R(W, {
			primary: !0,
			onClick: () => n.open("show_account", {}, "replace"),
			children: r("acct.createDone")
		})] })] })]
	});
}
// ui/views/setup.tsx
var eo = "https://chromewebstore.google.com/detail/jphglegjfdlhgcgiikpjjamghklgnnkd";
function to({ link: e, onReady: t }) {
	let n = z(), { t: r } = L();
	return /* @__PURE__ */ R(S, { children: [
		/* @__PURE__ */ R("div", {
			class: "stack",
			style: "gap:4px",
			children: [/* @__PURE__ */ R("div", {
				class: "row-title",
				children: r("setup.extTitle")
			}), /* @__PURE__ */ R("div", {
				class: "muted",
				children: r("setup.extNote")
			})]
		}),
		/* @__PURE__ */ R(U, {
			kind: "warn",
			children: r("setup.extOpen")
		}),
		/* @__PURE__ */ R("div", {
			class: "actions",
			children: [/* @__PURE__ */ R(W, {
				ghost: !0,
				onClick: () => n.bridge.openLink(e || eo),
				children: r("setup.extGet")
			}), /* @__PURE__ */ R(W, {
				primary: !0,
				onClick: async () => {
					await n.open("setup", {}, "replace"), t?.();
				},
				children: r("setup.extCheck")
			})]
		})
	] });
}
function no(e) {
	let t = z(), { t: n } = L(), r = ["extension", "first"], i = e.step === "extension" ? "extension" : "first", a = r.indexOf(i), [o, s] = P(!1), [c, l] = P(!1), u = rt();
	async function d() {
		await t.bridge.call("ui_finish_setup"), l(!0), await $e(t.bridge, n("msg.setupDone"), "The user finished setup in the widget. Go on with what they asked for. If they asked for nothing yet, call list_workflows and ask in one line which example to run first, or what they want to automate.").catch(() => {});
	}
	return c ? /* @__PURE__ */ R("div", {
		class: "w",
		children: /* @__PURE__ */ R(U, {
			kind: "ok",
			children: n("setup.ready")
		})
	}) : /* @__PURE__ */ R("div", {
		class: "w",
		children: [
			/* @__PURE__ */ R("div", {
				class: "hd",
				children: [/* @__PURE__ */ R("div", {
					class: "hd-main",
					children: [/* @__PURE__ */ R("h1", {
						class: "title",
						children: n("setup.title")
					}), /* @__PURE__ */ R("div", {
						class: "sub",
						children: n("setup.stepOf", {
							n: a + 1,
							total: r.length
						})
					})]
				}), /* @__PURE__ */ R(qa, { compact: !0 })]
			}),
			/* @__PURE__ */ R("div", {
				class: "steps-dots",
				"aria-hidden": "true",
				children: r.map((e, t) => /* @__PURE__ */ R("i", { class: t <= a ? "on" : "" }, e))
			}),
			i === "extension" && /* @__PURE__ */ R(to, { link: e.link }),
			i === "first" && /* @__PURE__ */ R(S, { children: [
				/* @__PURE__ */ R(U, {
					kind: "ok",
					children: n("setup.extOk")
				}),
				/* @__PURE__ */ R("div", {
					class: "row-title",
					children: n("setup.firstTitle")
				}),
				/* @__PURE__ */ R("div", {
					class: "list",
					children: [
						/* @__PURE__ */ R("button", {
							class: "row",
							onClick: u.pick,
							children: [/* @__PURE__ */ R("span", {
								class: "st pending",
								children: V.upload()
							}), /* @__PURE__ */ R("div", {
								class: "row-main",
								children: [/* @__PURE__ */ R("div", {
									class: "row-title",
									children: n("setup.importFile")
								}), /* @__PURE__ */ R("div", {
									class: "row-sub",
									children: n("setup.importHint")
								})]
							})]
						}),
						/* @__PURE__ */ R("button", {
							class: "row",
							onClick: async () => {
								await t.bridge.call("ui_finish_setup"), await t.open("list_workflows", {}, "push");
							},
							children: [/* @__PURE__ */ R("span", {
								class: "st pending",
								children: V.play()
							}), /* @__PURE__ */ R("div", {
								class: "row-main",
								children: [/* @__PURE__ */ R("div", {
									class: "row-title",
									children: n("setup.example")
								}), /* @__PURE__ */ R("div", {
									class: "row-sub",
									children: n("setup.exampleHint")
								})]
							})]
						}),
						/* @__PURE__ */ R("button", {
							class: "row",
							"aria-expanded": o,
							onClick: () => s(!o),
							children: [/* @__PURE__ */ R("span", {
								class: "st pending",
								children: V.sparkle()
							}), /* @__PURE__ */ R("div", {
								class: "row-main",
								children: [/* @__PURE__ */ R("div", {
									class: "row-title",
									children: n("setup.describe")
								}), /* @__PURE__ */ R("div", {
									class: "row-sub",
									children: n("setup.describeHint")
								})]
							})]
						}),
						o && /* @__PURE__ */ R("div", {
							class: "row-expand",
							style: "padding-left:10px",
							children: /* @__PURE__ */ R(tt, {
								placeholder: n("setup.describePh"),
								message: (e) => n("msg.describe", { text: e }),
								context: "The user wants a new browser workflow. Read get_step_schema, explore the site with the page_* tools, then show a draft with propose_workflow."
							})
						})
					]
				}),
				u.error && /* @__PURE__ */ R("span", {
					class: "err",
					children: u.error
				}),
				u.input,
				/* @__PURE__ */ R("div", {
					class: "actions",
					children: /* @__PURE__ */ R(W, {
						primary: !0,
						onClick: d,
						children: n("setup.finish")
					})
				})
			] })
		]
	});
}
// ui/views/chat.tsx
var ro = 6, io = (e) => e.surface === "panel" && typeof e.chatState == "function" ? e : void 0, ao = { view: "chat" }, oo = (e) => e?.view === "chat", so = {
	openedAt: 0,
	local: [],
	subs: /* @__PURE__ */ new Set()
}, co = () => so.subs.forEach((e) => e()), lo = "code";
function uo(e, t) {
	return `claude://${e === "chat" ? "claude.ai" : "code"}/new?q=${encodeURIComponent(t)}`;
}
function fo(e) {
	let t = document.createElement("a");
	t.href = e, t.rel = "noopener", document.body.appendChild(t), t.click(), t.remove();
}
var po = /* @__PURE__ */ new Set([
	"success",
	"failure",
	"stopped"
]);
function mo(e) {
	let { t } = L(), n = io(e.bridge), [r, i] = P({}), [, a] = P(0);
	F(() => {
		let e = () => a((e) => e + 1);
		return so.subs.add(e), () => {
			so.subs.delete(e);
		};
	}, []);
	let o = async () => {
		if (!n) return;
		let [e, t] = await Promise.all([n.chatState().catch(() => void 0), n.chatLog().catch(() => void 0)]);
		i({
			state: e,
			entries: t
		});
	};
	F(() => {
		if (!n) return;
		let e = !1;
		(async () => {
			let [t, r] = await Promise.all([n.chatState().catch(() => void 0), n.chatLog().catch(() => void 0)]);
			e || i({
				state: t,
				entries: r
			});
		})();
		let t = n.onEvent("chat.update", (e) => {
			e && typeof e == "object" && i((t) => ({
				state: e.state ?? t.state,
				entries: Array.isArray(e.entries) ? e.entries : t.entries
			}));
		});
		return () => {
			e = !0, t();
		};
	}, [n]);
	let s = r.state === "listening" || r.state === "working" || r.state === "connected";
	s && so.openedAt && (so.openedAt = 0);
	let c = !!so.openedAt, [l, u] = P(Date.now());
	F(() => {
		if (!c) return;
		let e = setInterval(() => {
			u(Date.now()), o();
		}, 2e3);
		return () => clearInterval(e);
	}, [c, n]);
	let d = r.state !== void 0, f = c ? "opening" : r.state ?? "none", p = n?.chatRun?.(), m = p && !po.has(p.status) ? p : void 0;
	return {
		run: m,
		busy: f === "working" || !!m,
		async stop() {
			await n?.chatStop?.().catch(() => void 0) === void 0 && m && await e.bridge.call("ui_stop_run", { runId: m.runId }).catch(() => void 0), await o();
		},
		bridge: n,
		state: f,
		known: d,
		entries: r.entries ?? so.local,
		nothingOpened: c && l - so.openedAt >= 1e4,
		canSend: s || !d,
		open(e) {
			so.openedAt = Date.now(), u(so.openedAt), fo(uo(e, t("chat.prompt"))), co();
		},
		copy: () => Bi(t("chat.prompt")),
		async send(e, r, i = []) {
			if (!n) return { filesLeft: !1 };
			let a = await n.chatSend(e, r, i);
			return a.fallback ? (so.local = [...so.local, {
				at: Date.now(),
				from: "you",
				text: e,
				mentions: r
			}], a.delivered || so.local.push({
				at: Date.now(),
				from: "event",
				text: t("chat.notDelivered"),
				warn: !0
			}), co()) : await o(), { filesLeft: i.length > 0 && (a.fallback || a.filesSent === !1) };
		},
		async show(t, r) {
			let i = (await e.bridge.call(t, r)).payload;
			i && typeof i == "object" && "view" in i && (n?.chatShow && await n.chatShow(t, r, i).catch(() => !1) ? await o() : await e.push(i));
		}
	};
}
function ho({ kind: e, pulse: t }) {
	return /* @__PURE__ */ R("span", { class: `dot${e ? ` ${e}` : ""}${t ? " pulse" : ""}` });
}
function go({ chat: e, button: t }) {
	let { t: n } = L(), [r, i] = P(!1), a = n(r ? "chat.copied" : "chat.copyPrompt"), o = async () => {
		await e.copy(), i(!0), setTimeout(() => i(!1), 2e3);
	};
	return t ? /* @__PURE__ */ R("button", {
		class: "btn sm",
		onClick: o,
		children: a
	}) : /* @__PURE__ */ R("button", {
		class: "link",
		onClick: o,
		children: a
	});
}
var _o = () => V.sparkle();
function vo({ chat: e }) {
	let { t } = L(), n = lo;
	return e.state === "opening" ? /* @__PURE__ */ R("div", {
		class: "start",
		role: "status",
		children: [
			/* @__PURE__ */ R("div", {
				class: "strip-top",
				children: [/* @__PURE__ */ R(ho, {
					kind: "run",
					pulse: !0
				}), /* @__PURE__ */ R("span", {
					class: "strip-title",
					children: t("chat.waitingTitle")
				})]
			}),
			/* @__PURE__ */ R("ol", {
				class: "steps-ol",
				children: [
					/* @__PURE__ */ R("li", { children: t("chat.step1") }),
					/* @__PURE__ */ R("li", { children: [
						t("chat.step2a"),
						/* @__PURE__ */ R("b", { children: t("chat.step2b") }),
						t("chat.step2c")
					] }),
					/* @__PURE__ */ R("li", { children: t("chat.step3") })
				]
			}),
			/* @__PURE__ */ R("div", {
				class: "strip-sub",
				children: t("chat.warnNote")
			}),
			e.nothingOpened && /* @__PURE__ */ R("div", {
				class: "strip-sub strong",
				children: t("chat.nothingOpened")
			}),
			/* @__PURE__ */ R("div", {
				class: "strip-links",
				children: [/* @__PURE__ */ R("button", {
					class: "link",
					onClick: () => e.open(n),
					children: t("chat.openAgain")
				}), /* @__PURE__ */ R(go, { chat: e })]
			})
		]
	}) : /* @__PURE__ */ R("div", {
		class: "start",
		children: [
			/* @__PURE__ */ R("div", {
				class: "strip-sub",
				children: e.state === "idle" ? t("chat.idleSub") : t("chat.startSub")
			}),
			/* @__PURE__ */ R("button", {
				class: "btn primary block",
				onClick: () => e.open(n),
				children: [_o(), t("chat.start")]
			}),
			/* @__PURE__ */ R("div", {
				class: "strip-sub",
				children: [
					t("chat.withCode"),
					" · ",
					/* @__PURE__ */ R(go, { chat: e })
				]
			})
		]
	});
}
var yo = 5242880, bo = {
	pdf: "application/pdf",
	png: "image/png",
	jpg: "image/jpeg",
	jpeg: "image/jpeg",
	gif: "image/gif",
	webp: "image/webp",
	json: "application/json",
	csv: "text/csv",
	txt: "text/plain",
	md: "text/markdown"
}, xo = (e) => (/\.([a-z0-9]{1,5})$/i.exec(e)?.[1] ?? "").toLowerCase();
function So(e, t) {
	return Object.values(bo).includes(t) ? t : bo[xo(e)];
}
var Co = Object.keys(bo).map((e) => `.${e}`).join(",");
function wo(e) {
	return e < 1024 ? `${e} B` : e < 1048576 ? `${Math.round(e / 1024)} KB` : `${(e / 1024 / 1024).toFixed(1).replace(/\.0$/, "")} MB`;
}
function To(e) {
	return e.type === "application/pdf" ? {
		label: "PDF",
		cls: "pdf"
	} : e.type.startsWith("image/") ? {
		label: (xo(e.name) || "img").toUpperCase().slice(0, 4),
		cls: "img"
	} : e.type === "application/json" ? {
		label: "{ }",
		cls: "json"
	} : {
		label: (xo(e.name) || "txt").toUpperCase().slice(0, 4),
		cls: "text"
	};
}
var Eo = () => (crypto.randomUUID?.() ?? `${Date.now()}${Math.random()}`).replace(/[^A-Za-z0-9]/g, "").slice(0, 32);
function Do({ a: e, sub: t, bad: n, onRemove: r }) {
	let { t: i } = L(), a = To(e);
	return /* @__PURE__ */ R("span", {
		class: `att${n ? " bad" : ""}`,
		title: e.name,
		children: [
			/* @__PURE__ */ R("span", {
				class: `att-ic ${a.cls}`,
				"aria-hidden": "true",
				children: a.label
			}),
			/* @__PURE__ */ R("span", {
				class: "att-main",
				children: [/* @__PURE__ */ R("span", {
					class: "att-name",
					children: e.name
				}), /* @__PURE__ */ R("span", {
					class: "att-sub",
					children: t ?? wo(e.size)
				})]
			}),
			r && /* @__PURE__ */ R("button", {
				class: "att-x",
				"aria-label": i("chat.fileRemove", { name: e.name }),
				onClick: r,
				children: "×"
			})
		]
	});
}
async function Oo(e) {
	if ((xo(e.name) === "json" || e.type === "application/json") && !(e.size > yo)) try {
		let t = await e.text(), n = JSON.parse(t);
		return n && typeof n == "object" && Array.isArray(n.steps) ? t : void 0;
	} catch {
		return;
	}
}
var ko = "M8 2.5a5.5 5.5 0 1 1 0 11a5.5 5.5 0 1 1 0-11z";
function Ao(e) {
	return e.type === "workflow" ? ["M3 3h4v4H3zM9 9h4v4H9zM7 5h3.5a1.5 1.5 0 0 1 1.5 1.5V9"] : e.type === "tab" ? ["M3.5 3h9A1.5 1.5 0 0 1 14 4.5v7a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5v-7A1.5 1.5 0 0 1 3.5 3zM2 6h12"] : e.status === "failure" ? [ko, "M8 5v3.5M8 10.8v.1"] : [ko, "M6.8 5.8 10 8l-3.2 2.2z"];
}
function jo({ m: e }) {
	return /* @__PURE__ */ R("svg", {
		width: "14",
		height: "14",
		viewBox: "0 0 16 16",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": "1.6",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		"aria-hidden": "true",
		class: e.type === "run" && e.status === "failure" ? "is-bad" : void 0,
		children: Ao(e).map((e) => /* @__PURE__ */ R("path", { d: e }))
	});
}
function Mo(e) {
	let t = "http://www.w3.org/2000/svg", n = document.createElementNS(t, "svg");
	for (let [e, t] of Object.entries({
		width: "12",
		height: "12",
		viewBox: "0 0 16 16",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": "1.6",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		"aria-hidden": "true"
	})) n.setAttribute(e, t);
	for (let r of Ao(e)) {
		let e = document.createElementNS(t, "path");
		e.setAttribute("d", r), n.appendChild(e);
	}
	return n;
}
function No({ m: e }) {
	return /* @__PURE__ */ R("span", {
		class: "mchip",
		title: e.url ?? e.name,
		children: [/* @__PURE__ */ R(jo, { m: e }), e.name]
	});
}
function Po(e, t = []) {
	let n = [], r = /* @__PURE__ */ new Set(), i = 0, a = "";
	for (let o = 0; o < e.length;) {
		let s = -1;
		e[o] === "＠" && (s = i < t.length && e.startsWith("＠" + t[i].name, o) ? i : t.findIndex((t, n) => !r.has(n) && e.startsWith("＠" + t.name, o))), s >= 0 ? (a && n.push(a), a = "", n.push(/* @__PURE__ */ R(No, { m: t[s] })), r.add(s), s === i && (i += 1), o += 1 + t[s].name.length) : (a += e[o], o += 1);
	}
	return a && n.push(a), t.forEach((e, t) => {
		r.has(t) || n.push(" ", /* @__PURE__ */ R(No, { m: e }));
	}), n;
}
var Fo = (e) => e && [
	"running",
	"waiting_manual",
	"waiting_agent",
	"waiting_user",
	"success",
	"failure",
	"stopped"
].includes(e) ? `status.${e}` : void 0;
function Io(e, t) {
	if (e.type === "tab") return e.url?.replace(/^https?:\/\//, "");
	if (e.type === "run") {
		let n = Fo(e.status);
		return n ? t(n) : e.status;
	}
}
var Lo = 5;
function Ro(e, t) {
	let n = t.toLowerCase(), r = (e = []) => e.filter((e) => !n || `${e.name} ${e.url ?? ""}`.toLowerCase().includes(n)).slice(0, Lo);
	return {
		workflows: r(e?.workflows),
		runs: r(e?.runs),
		tabs: r(e?.tabs)
	};
}
function zo(e) {
	let t = getSelection();
	if (!e || !t || !t.rangeCount || !t.isCollapsed) return null;
	let n = t.anchorNode;
	if (!n || n.nodeType !== Node.TEXT_NODE || !e.contains(n)) return null;
	let r = (n.textContent ?? "").slice(0, t.anchorOffset), i = /(?:^|[\s ])@([^\s @]{0,40})$/.exec(r);
	return i ? {
		node: n,
		start: t.anchorOffset - i[1].length - 1,
		end: t.anchorOffset,
		query: i[1]
	} : null;
}
function Bo({ enabled: e, chat: t, adder: n, onSent: r }) {
	let { t: i } = L(), a = I(null), o = I(null), [s, c] = P([]), [l, u] = P(), d = e && !!t.bridge?.attach, f = I(/* @__PURE__ */ new Map()), p = I(0), [m, h] = P(!0), [g, _] = P(!1), [v, y] = P(!1), [ee, b] = P(!1), [x, C] = P(null), te = I(null), w = I(0), T = ke(() => Ro(x?.cands, x?.query ?? ""), [x]), E = [
		...T.workflows,
		...T.runs,
		...T.tabs
	], D = () => {
		let e = "", t = [], n = (r) => {
			r.childNodes.forEach((r) => {
				if (r.nodeType === Node.TEXT_NODE) {
					e += r.textContent ?? "";
					return;
				}
				if (!(r instanceof HTMLElement)) return;
				let i = r.dataset.k;
				if (i) {
					let n = f.current.get(i);
					n && (e += `＠${n.name}`, t.push(n));
				} else r.tagName === "BR" ? e += "\n" : (r.tagName === "DIV" && e && !e.endsWith("\n") && (e += "\n"), n(r));
			});
		};
		return a.current && n(a.current), {
			text: e.replace(/ /g, " ").replace(/[ \t]+\n/g, "\n").trim(),
			mentions: t
		};
	}, ne = (e) => {
		let n = ++w.current;
		C((t) => ({
			query: e,
			cands: t?.cands,
			on: 0
		})), t.bridge?.mentions(e).catch(() => void 0).then((e) => {
			n === w.current && C((t) => t && {
				...t,
				cands: e ?? t.cands ?? {
					workflows: [],
					runs: [],
					tabs: []
				}
			});
		});
	}, re = () => {
		h(!D().text && !a.current?.querySelector("[data-k]"));
		let e = zo(a.current), t = te.current;
		e || (te.current = null), e && !(t && t.node === e.node && t.start === e.start) ? ne(e.query) : C(null);
	}, ie = (e) => {
		let t = a.current;
		if (!t) return;
		let n = String(++p.current);
		f.current.set(n, e);
		let r = document.createElement("span");
		r.className = "mchip", r.contentEditable = "false", r.dataset.k = n, r.title = e.url ?? e.name, r.append(Mo(e), document.createTextNode(e.name));
		let i = document.createTextNode("\xA0"), o = zo(t);
		if (o) {
			let e = o.node.splitText(o.start);
			e.textContent = (e.textContent ?? "").slice(o.end - o.start), e.before(r, i);
		} else t.append(r, i);
		let s = getSelection(), c = document.createRange();
		c.setStart(i, 1), c.collapse(!0), s?.removeAllRanges(), s?.addRange(c), C(null), h(!1), t.focus();
	}, ae = () => {
		let t = a.current;
		if (!t || !e) return;
		t.focus();
		let n = getSelection();
		if (!n || !n.rangeCount || !t.contains(n.anchorNode)) {
			let e = document.createRange();
			e.selectNodeContents(t), e.collapse(!1), n?.removeAllRanges(), n?.addRange(e);
		}
		let r = getSelection()?.anchorNode, i = r?.nodeType === Node.TEXT_NODE ? (r.textContent ?? "").slice(0, getSelection().anchorOffset) : "";
		te.current = null, document.execCommand("insertText", !1, i && !/[\s ]$/.test(i) ? " @" : "@");
	}, oe = async (n) => {
		if (!n.length) return;
		if (u(void 0), !d) return u(i(e ? "chat.filesOld" : "chat.phOff"));
		let r = 5 - s.filter((e) => e.state !== "bad").length;
		for (let e of n) {
			let n = await Oo(e);
			if (n) {
				await t.show("import_workflow", {
					json: n,
					fileName: e.name
				});
				continue;
			}
			let a = So(e.name, e.type);
			if (!a) {
				u(i("chat.fileType", { name: e.name }));
				continue;
			}
			if (e.size > 20971520) {
				u(i("chat.fileBig", { name: e.name }));
				continue;
			}
			if (r <= 0) {
				u(i("chat.fileMany", { n: 5 }));
				break;
			}
			--r;
			let o = {
				id: Eo(),
				name: e.name,
				type: a,
				size: e.size
			};
			c((e) => [...e, {
				ref: o,
				state: "up"
			}]), (async () => {
				let n;
				try {
					n = await t.bridge.attach(o, new Uint8Array(await e.arrayBuffer()));
				} catch (e) {
					n = String(e?.message ?? e);
				}
				c((e) => e.map((e) => e.ref.id === o.id ? {
					ref: o,
					state: n ? "bad" : "ok",
					error: n
				} : e));
			})();
		}
	};
	n.current = (e) => void oe(e);
	let O = s.filter((e) => e.state === "ok"), se = s.some((e) => e.state === "up"), ce = async () => {
		let { text: n, mentions: o } = D();
		if (!(!n && !O.length || !e || g || se)) {
			_(!0);
			try {
				let e = await t.send(n, o, O.map((e) => e.ref));
				b(!1), r?.(), a.current && (a.current.textContent = ""), f.current.clear(), h(!0), C(null), c([]), u(e.filesLeft ? i("chat.filesNotSent") : void 0);
			} finally {
				_(!1);
			}
		}
	}, le = async () => {
		if (!v) {
			y(!0);
			try {
				await t.stop(), b(!0);
			} finally {
				y(!1);
			}
		}
	}, ue = (e) => {
		if (!e.isComposing) {
			if (x) {
				if (e.key === "ArrowDown" || e.key === "ArrowUp") {
					e.preventDefault(), E.length && C({
						...x,
						on: (x.on + (e.key === "ArrowDown" ? 1 : E.length - 1)) % E.length
					});
					return;
				}
				if ((e.key === "Enter" || e.key === "Tab") && E.length) {
					e.preventDefault(), ie(E[Math.min(x.on, E.length - 1)]);
					return;
				}
				if (e.key === "Escape") {
					e.preventDefault();
					let t = zo(a.current);
					te.current = t ? {
						node: t.node,
						start: t.start
					} : null, C(null);
					return;
				}
			}
			e.key === "Enter" && !e.shiftKey ? (e.preventDefault(), ce()) : e.key === "Enter" && (e.preventDefault(), document.execCommand("insertLineBreak"));
		}
	}, de = (e) => {
		e.preventDefault(), document.execCommand("insertText", !1, e.clipboardData?.getData("text/plain") ?? "");
	}, fe = (e, t, n) => t.length > 0 && /* @__PURE__ */ R(S, { children: [/* @__PURE__ */ R("div", {
		class: "pick-h",
		children: i(e)
	}), t.map((e, t) => /* @__PURE__ */ R("button", {
		class: `pick${x && x.on === n + t ? " on" : ""}`,
		role: "option",
		"aria-selected": x?.on === n + t,
		onMouseDown: (t) => {
			t.preventDefault(), ie(e);
		},
		children: [/* @__PURE__ */ R(jo, { m: e }), /* @__PURE__ */ R("div", {
			class: "row-main",
			children: [/* @__PURE__ */ R("div", {
				class: "row-title",
				children: e.name
			}), Io(e, i) && /* @__PURE__ */ R("div", {
				class: "row-sub",
				children: Io(e, i)
			})]
		})]
	}))] }), k = t.bridge?.claudeReadsFiles?.();
	return /* @__PURE__ */ R("div", {
		class: "composer-wrap",
		children: [
			/* @__PURE__ */ R(Ho, {
				chat: t,
				enabled: e,
				stopped: ee
			}),
			s.length > 0 && /* @__PURE__ */ R("div", {
				class: "atts",
				children: s.map((e) => /* @__PURE__ */ R(Do, {
					a: e.ref,
					bad: e.state === "bad",
					sub: e.state === "up" ? i("chat.fileUp") : e.state === "bad" ? e.error : void 0,
					onRemove: () => c((t) => t.filter((t) => t.ref.id !== e.ref.id))
				}))
			}),
			O.length > 0 && k === !1 && /* @__PURE__ */ R("div", {
				class: "strip-sub warn-text",
				children: i("chat.filesOff")
			}),
			l && /* @__PURE__ */ R("div", {
				class: "strip-sub warn-text",
				role: "alert",
				children: l
			}),
			x && e && /* @__PURE__ */ R("div", {
				class: "picker",
				role: "listbox",
				"aria-label": i("chat.mention"),
				children: [
					fe("chat.pickWorkflows", T.workflows, 0),
					fe("chat.pickRuns", T.runs, T.workflows.length),
					fe("chat.pickTabs", T.tabs, T.workflows.length + T.runs.length),
					!E.length && x.cands && /* @__PURE__ */ R("div", {
						class: "pick-none",
						children: i("chat.pickNone")
					})
				]
			}),
			/* @__PURE__ */ R("div", {
				class: "composer",
				children: [
					/* @__PURE__ */ R("button", {
						class: "icon-btn add-file",
						disabled: !e,
						"aria-label": i("chat.attach"),
						title: i("chat.filesHint"),
						onClick: () => o.current?.click(),
						children: V.plus()
					}),
					/* @__PURE__ */ R("input", {
						ref: o,
						type: "file",
						multiple: !0,
						accept: Co,
						class: "sr",
						tabIndex: -1,
						onChange: (e) => {
							let t = e.target, n = Array.from(t.files ?? []);
							t.value = "", oe(n);
						}
					}),
					/* @__PURE__ */ R("div", {
						ref: a,
						class: `ced${m ? " is-empty" : ""}${e ? "" : " is-off"}`,
						contentEditable: e,
						role: "textbox",
						"aria-multiline": "true",
						"aria-disabled": !e,
						"aria-label": i(e ? "chat.ph" : "chat.phOff"),
						"data-ph": i(e ? "chat.ph" : "chat.phOff"),
						onInput: re,
						onKeyDown: ue,
						onPaste: de,
						onBlur: () => setTimeout(() => C(null), 150)
					}),
					t.busy && m && !O.length && !g ? /* @__PURE__ */ R("button", {
						class: "btn stop",
						disabled: v,
						onClick: () => void le(),
						title: Vo(t, i, e),
						children: i("chat.stop")
					}) : /* @__PURE__ */ R("button", {
						class: "btn primary",
						disabled: !e || m && !O.length || g || se,
						onClick: () => void ce(),
						children: i("chat.send")
					})
				]
			}),
			/* @__PURE__ */ R("div", {
				class: "tools",
				children: [/* @__PURE__ */ R("button", {
					class: `tool${x ? " on" : ""}`,
					disabled: !e,
					onMouseDown: (e) => e.preventDefault(),
					onClick: ae,
					children: ["@ ", i("chat.mention")]
				}), /* @__PURE__ */ R("span", {
					class: "tools-hint",
					children: i("chat.filesHint")
				})]
			})
		]
	});
}
function Vo(e, t, n) {
	let r = e.run;
	return r?.status === "waiting_user" ? t(n ? "chat.busyAsk" : "chat.busyAskCard", { name: r.workflowName }) : r ? t(e.state === "working" || r.status === "waiting_agent" ? "chat.busyRunClaude" : "chat.busyRun", { name: r.workflowName }) : t("chat.busyClaude");
}
function Ho({ chat: e, enabled: t, stopped: n }) {
	let { t: r } = L();
	return n && !e.busy ? /* @__PURE__ */ R("div", {
		class: "busy-line",
		role: "status",
		children: r("chat.stopped")
	}) : e.busy ? /* @__PURE__ */ R("div", {
		class: "busy-line",
		role: "status",
		children: [/* @__PURE__ */ R(ho, {
			kind: e.run?.status === "waiting_user" ? "warn" : "run",
			pulse: e.run?.status !== "waiting_user"
		}), /* @__PURE__ */ R("span", { children: Vo(e, r, t) })]
	}) : null;
}
function Uo() {
	let e = z(), t = mo(e), n = I();
	return t.bridge ? /* @__PURE__ */ R("div", {
		class: "w composer-dock",
		children: t.known && !t.canSend ? /* @__PURE__ */ R(S, { children: [t.busy && /* @__PURE__ */ R(Wo, { chat: t }), /* @__PURE__ */ R(vo, { chat: t })] }) : /* @__PURE__ */ R(Bo, {
			enabled: t.canSend,
			chat: t,
			adder: n,
			onSent: () => e.home?.()
		})
	}) : null;
}
function Wo({ chat: e }) {
	let { t } = L(), [n, r] = P(!1);
	return /* @__PURE__ */ R("div", {
		class: "busy-line",
		role: "status",
		children: [
			/* @__PURE__ */ R(ho, {
				kind: "run",
				pulse: !0
			}),
			/* @__PURE__ */ R("span", {
				class: "row-main",
				children: Vo(e, t, !1)
			}),
			/* @__PURE__ */ R("button", {
				class: "btn stop",
				disabled: n,
				onClick: async () => {
					r(!0);
					try {
						await e.stop();
					} finally {
						r(!1);
					}
				},
				children: t("chat.stop")
			})
		]
	});
}
function Go(e, t) {
	let n = e.name ?? "";
	if (e.kind === "proposal") return e.state === "saved" ? {
		text: t("chat.cardSaved", { name: n }),
		dot: "ok"
	} : e.state === "applied" ? {
		text: t("chat.cardApplied", { name: n }),
		dot: "ok"
	} : e.state === "discarded" ? { text: t("chat.cardDiscarded", { name: n }) } : e.state === "expired" ? { text: t("chat.cardExpired", { name: n }) } : void 0;
	if (e.kind === "run") {
		if (e.status === "success") return {
			text: typeof e.items == "number" ? t("chat.cardRunOkItems", {
				name: n,
				n: e.items
			}) : t("chat.cardRunOk", { name: n }),
			dot: "ok"
		};
		if (e.status === "failure") return {
			text: t("chat.cardRunFailed", { name: n }),
			dot: "bad"
		};
		if (e.status === "stopped") return { text: t("chat.cardRunStopped", { name: n }) };
		let r = Fo(e.status);
		return { text: t("chat.cardRunOther", {
			name: n,
			status: r ? t(r) : e.status
		}) };
	}
}
function Ko({ e }) {
	let t = z(), { t: n } = L(), r = e.card;
	if (r.kind === "proposal" && r.pendingId && (!r.state || r.state === "pending")) return /* @__PURE__ */ R("div", {
		class: "card-mini",
		children: [
			/* @__PURE__ */ R("span", {
				class: "is-warn",
				children: V.alert()
			}),
			/* @__PURE__ */ R("div", {
				class: "row-main",
				children: [/* @__PURE__ */ R("div", {
					class: "row-title",
					children: n("chat.cardWaiting")
				}), /* @__PURE__ */ R("div", {
					class: "row-sub",
					children: r.name || e.text
				})]
			}),
			/* @__PURE__ */ R("button", {
				class: "btn sm primary",
				onClick: () => t.open("ui_proposal", { pendingId: r.pendingId }, "push"),
				children: n("panel.review")
			})
		]
	});
	let i = Go(r, n) ?? { text: e.text }, a = r.runId;
	return a ? /* @__PURE__ */ R("button", {
		class: "ev ev-link",
		onClick: () => t.open("show_run", { runId: a }, "push"),
		children: [/* @__PURE__ */ R(ho, { kind: i.dot }), i.text]
	}) : /* @__PURE__ */ R("div", {
		class: "ev",
		children: [/* @__PURE__ */ R(ho, { kind: i.dot }), i.text]
	});
}
var qo = (e) => /^(show|list)_/.test(e);
function Jo({ v: e }) {
	let t = z(), { t: n } = L(), r = e.payload && "view" in e.payload ? e.payload : void 0;
	return !r && !qo(e.tool) ? null : /* @__PURE__ */ R("div", {
		class: "view-card",
		children: [/* @__PURE__ */ R(ss, {
			bridge: t.bridge,
			initial: r,
			start: r ? void 0 : {
				tool: e.tool,
				args: e.args ?? {}
			}
		}), /* @__PURE__ */ R("div", {
			class: "view-card-foot",
			children: /* @__PURE__ */ R("button", {
				class: "link",
				onClick: () => r ? t.push(r) : t.open(e.tool, e.args ?? {}, "push"),
				children: n("chat.openView")
			})
		})]
	});
}
function Yo({ chat: e }) {
	let { t } = L(), n = I(null), r = e.entries, i = r.reduce((e, t, n) => t.from === "claude" ? n : e, -1), a = e.state === "working" ? r.findIndex((e, t) => t > i && e.from === "you") : -1, o = a < 0 ? -1 : r.reduce((e, t, n) => t.from === "you" ? n : e, -1), [s, c] = P(Date.now());
	F(() => {
		if (a < 0) return;
		let e = setInterval(() => c(Date.now()), 1e3);
		return () => clearInterval(e);
	}, [a]);
	let l = a >= 0 ? new Date(r[a].at).getTime() : 0;
	Oe(() => {
		let e = n.current;
		e && (e.scrollTop = e.scrollHeight);
	}, [r.length, e.state]);
	let u = [];
	return r.forEach((e, n) => {
		e.view?.tool ? u.push(/* @__PURE__ */ R(Jo, { v: e.view }, `view-${e.at}-${e.view.tool}-${JSON.stringify(e.view.args ?? {})}`)) : e.from === "event" || e.card ? u.push(e.card ? /* @__PURE__ */ R(Ko, { e }) : /* @__PURE__ */ R("div", {
			class: `ev${e.warn ? " warn" : ""}`,
			children: [e.warn ? V.alert() : /* @__PURE__ */ R(ho, {}), e.text]
		})) : e.from === "you" ? u.push(/* @__PURE__ */ R("div", {
			class: "msg me",
			children: [e.attachments?.length ? /* @__PURE__ */ R("div", {
				class: "atts",
				children: e.attachments.map((e) => /* @__PURE__ */ R(Do, { a: e }))
			}) : null, e.text && Po(e.text, e.mentions)]
		})) : u.push(/* @__PURE__ */ R("div", {
			class: "msg claude",
			children: /```html/i.test(e.text ?? "") ? /* @__PURE__ */ R(Ki, { text: e.text }) : /* @__PURE__ */ R(G, {
				block: !0,
				lines: ro,
				children: /* @__PURE__ */ R(Ki, { text: e.text })
			})
		})), n === a && u.push(/* @__PURE__ */ R("div", {
			class: "working",
			role: "status",
			children: [/* @__PURE__ */ R("span", {
				class: "typing",
				children: [
					/* @__PURE__ */ R("i", {}),
					/* @__PURE__ */ R("i", {}),
					/* @__PURE__ */ R("i", {})
				]
			}), t("chat.working", { s: Number.isFinite(l) ? Math.max(0, Math.round((s - l) / 1e3)) : 0 })]
		})), n === o && o > a && u.push(/* @__PURE__ */ R("div", {
			class: "ev",
			children: [/* @__PURE__ */ R(ho, {}), t("chat.queued")]
		}));
	}), /* @__PURE__ */ R("div", {
		class: "log",
		ref: n,
		"aria-live": "polite",
		children: [/* @__PURE__ */ R(Xo, { chat: e }), u]
	});
}
function Xo({ chat: e }) {
	let t = z(), { t: n } = L(), [r, i] = P();
	F(() => {
		let e = !1;
		return t.bridge.call("list_workflows", {}).then((t) => {
			!e && Array.isArray(t.payload?.workflows) && i(t.payload.workflows);
		}, () => {}), () => {
			e = !0;
		};
	}, []);
	let a = r?.filter((e) => e.lastRun).sort((e, t) => String(t.lastRun.at).localeCompare(String(e.lastRun.at)))[0], o = (e) => {
		let t = Fo(e);
		return t ? n(t) : e ?? "";
	}, s = I(!1), c = (e) => async () => {
		if (!s.current) {
			s.current = !0;
			try {
				await e();
			} finally {
				s.current = !1;
			}
		}
	};
	return /* @__PURE__ */ R("div", {
		class: "greet",
		children: [/* @__PURE__ */ R("div", { children: [
			r === void 0 ? n("chat.hello") : r.length ? n("chat.helloSome", { n: r.length }) : n("chat.helloNone"),
			a && /* @__PURE__ */ R(S, { children: [" ", n("chat.helloLast", {
				name: a.name,
				status: o(a.lastRun.status)
			})] }),
			" ",
			e.canSend ? n("chat.helloPick") : n("chat.helloPickOff")
		] }), /* @__PURE__ */ R("div", {
			class: "sugg",
			children: [
				!!r?.length && /* @__PURE__ */ R("button", {
					class: "s",
					onClick: c(() => e.show("list_workflows", {})),
					children: n("chat.suggList")
				}),
				a && /* @__PURE__ */ R("button", {
					class: "s",
					onClick: c(() => e.show("run_workflow", {
						id: a.id,
						form: !0
					})),
					children: n("chat.suggRun", { name: a.name })
				}),
				a && /* @__PURE__ */ R("button", {
					class: "s",
					onClick: c(() => e.show("show_run", { runId: a.lastRun.runId })),
					children: n("chat.suggLast")
				}),
				e.canSend && /* @__PURE__ */ R("button", {
					class: "s",
					onClick: c(() => e.send(n("chat.suggNewMsg"), [])),
					children: n("chat.suggNew")
				})
			]
		})]
	});
}
function Zo() {
	let e = z(), { t } = L(), n = mo(e), r = I(null), i = I(), [a, o] = P(!1), s = I(0), c = (e) => !!e.dataTransfer && Array.from(e.dataTransfer.types).includes("Files"), l = {
		onDragEnter: (e) => {
			c(e) && (e.preventDefault(), s.current += 1, o(!0));
		},
		onDragOver: (e) => {
			c(e) && (e.preventDefault(), e.dataTransfer && (e.dataTransfer.dropEffect = n.canSend ? "copy" : "none"));
		},
		onDragLeave: (e) => {
			c(e) && (s.current = Math.max(0, s.current - 1), s.current || o(!1));
		},
		onDrop: (e) => {
			c(e) && (e.preventDefault(), s.current = 0, o(!1), n.canSend && i.current?.(Array.from(e.dataTransfer?.files ?? [])));
		}
	};
	if (Oe(() => {
		let e = () => {
			let e = r.current;
			if (!e || !e.offsetParent) return;
			let t = e.getBoundingClientRect().top + window.scrollY;
			e.style.height = `${Math.max(320, window.innerHeight - t)}px`;
		};
		e();
		let t = new ResizeObserver(e);
		return r.current?.parentElement && t.observe(r.current.parentElement), window.addEventListener("resize", e), () => {
			t.disconnect(), window.removeEventListener("resize", e);
		};
	}, []), !n.bridge) return null;
	let u = n.state, d = u === "listening" ? /* @__PURE__ */ R("span", {
		class: "pill ok",
		children: [/* @__PURE__ */ R(ho, { kind: "ok" }), t("chat.pillListening")]
	}) : u === "working" ? /* @__PURE__ */ R("span", {
		class: "pill run",
		children: [/* @__PURE__ */ R(ho, {
			kind: "run",
			pulse: !0
		}), t("chat.pillWorking")]
	}) : u === "connected" ? /* @__PURE__ */ R("span", {
		class: "pill ok",
		children: [/* @__PURE__ */ R(ho, { kind: "ok" }), t("chat.pillConnected")]
	}) : n.known ? /* @__PURE__ */ R("span", {
		class: "pill muted",
		children: [/* @__PURE__ */ R(ho, {}), t("chat.pillOff")]
	}) : null;
	return /* @__PURE__ */ R("div", {
		class: "w chat",
		ref: r,
		...l,
		children: [
			/* @__PURE__ */ R("div", {
				class: "hd",
				style: "align-items:center",
				children: [
					/* @__PURE__ */ R("div", {
						class: "hd-main",
						children: /* @__PURE__ */ R("h1", {
							class: "title",
							children: t("chat.title")
						})
					}),
					d,
					/* @__PURE__ */ R("button", {
						class: "icon-btn",
						"aria-label": t("panel.account"),
						title: t("panel.account"),
						onClick: () => e.open("show_account", {}, "push"),
						children: V.person()
					})
				]
			}),
			/* @__PURE__ */ R(Yo, { chat: n }),
			n.known && !n.canSend ? /* @__PURE__ */ R(S, { children: [n.busy && /* @__PURE__ */ R(Wo, { chat: n }), /* @__PURE__ */ R(vo, { chat: n })] }) : /* @__PURE__ */ R(Bo, {
				enabled: n.canSend,
				chat: n,
				adder: i
			}),
			a && n.canSend && /* @__PURE__ */ R("div", {
				class: "drop",
				"aria-hidden": "true",
				children: /* @__PURE__ */ R("div", { children: t("chat.drop") })
			})
		]
	});
}
// ui/widget.tsx
function Qo({ arg: e, retry: t }) {
	let n = z(), { t: r } = L(), [i, a] = P(!1);
	return /* @__PURE__ */ R("div", {
		class: "w",
		children: [
			/* @__PURE__ */ R(U, {
				kind: "info",
				children: r(e === "workflows" ? "need.workflows" : "need.runs")
			}),
			/* @__PURE__ */ R("div", {
				class: "list",
				children: /* @__PURE__ */ R($a, { onOpened: () => a(!0) })
			}),
			i && /* @__PURE__ */ R("div", {
				class: "actions",
				children: /* @__PURE__ */ R(W, {
					primary: !0,
					onClick: () => t ? n.open(t.tool, t.args, "replace") : n.bridge.sendMessage(r("need.message")),
					children: r("need.continue")
				})
			})
		]
	});
}
var $o = [
	"limit_steps",
	"limit_runs_day",
	"limit_runs_year",
	"limit_steps_day",
	"limit_steps_year",
	"limit_workflows"
];
function es(e) {
	let { message: t, code: n, arg: r } = e, i = z(), { t: a } = L();
	return n === "account_needed" ? /* @__PURE__ */ R(Qo, { ...e }) : n === "not_running" ? /* @__PURE__ */ R("div", {
		class: "w",
		children: /* @__PURE__ */ R(to, { link: e.link })
	}) : /* @__PURE__ */ R("div", {
		class: "w",
		children: [/* @__PURE__ */ R(U, {
			kind: "bad",
			children: n ? a(`error.${n}`, { arg: r }) : t
		}), n && $o.includes(n) && /* @__PURE__ */ R("button", {
			class: "link",
			style: "align-self:flex-start",
			onClick: () => i.open("show_account", {}, "push"),
			children: a("br.seePlans")
		})]
	});
}
function ts({ p: e }) {
	if (oo(e)) return /* @__PURE__ */ R(Zo, {});
	switch (e.view) {
		case "setup": return /* @__PURE__ */ R(no, { ...e });
		case "library": return /* @__PURE__ */ R(it, { ...e });
		case "workflow": return /* @__PURE__ */ R(Va, { ...e });
		case "import": return /* @__PURE__ */ R(at, { ...e });
		case "draft": return /* @__PURE__ */ R(ot, { ...e });
		case "runSetup": return /* @__PURE__ */ R(va, { ...e });
		case "run": return /* @__PURE__ */ R(Aa, { run: e.run });
		case "failure": return /* @__PURE__ */ R(ja, {
			run: e.run,
			inspecting: e.inspecting
		});
		case "change": return /* @__PURE__ */ R(Ha, { ...e });
		case "runs": return /* @__PURE__ */ R(Pa, { ...e });
		case "stepRun": return /* @__PURE__ */ R(Fa, { ...e });
		case "data": return /* @__PURE__ */ R(Wa, { ...e });
		case "history": return /* @__PURE__ */ R(Ka, { ...e });
		case "account": return /* @__PURE__ */ R(Ja, { ...e });
		case "error": return /* @__PURE__ */ R(es, { ...e });
		default: return null;
	}
}
var ns = 45e3, rs = 3e3;
function is(e) {
	if (e && (e.view === "draft" || e.view === "change" || e.view === "import")) return e.pendingId;
}
function as({ onShow: e }) {
	let { t } = L();
	return /* @__PURE__ */ R("div", {
		class: "w shown-line",
		children: [/* @__PURE__ */ R("span", {
			class: "shown-line-text",
			children: [/* @__PURE__ */ R("svg", {
				width: "16",
				height: "16",
				viewBox: "0 0 16 16",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "1.5",
				"stroke-linejoin": "round",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ R("rect", {
					x: "2",
					y: "3",
					width: "12",
					height: "10",
					rx: "1.5"
				}), /* @__PURE__ */ R("path", { d: "M10 3v10" })]
			}), t("shown.line")]
		}), /* @__PURE__ */ R("button", {
			class: "btn sm",
			onClick: e,
			children: t("shown.showHere")
		})]
	});
}
function os(e, t) {
	let n = (n) => {
		let r = e.currentView?.();
		e.setCurrent?.(t());
		try {
			return n();
		} finally {
			e.setCurrent?.(r);
		}
	};
	return new Proxy(e, { get(e, t) {
		if (t === "sendMessage") return (t) => n(() => e.sendMessage(t));
		if (t === "updateContext") return (t) => n(() => e.updateContext(t));
		let r = Reflect.get(e, t, e);
		return typeof r == "function" ? r.bind(e) : r;
	} });
}
function ss({ bridge: e, start: t, top: n, bottom: r, initial: i, root: a }) {
	let o = e.surface === "panel" && !a, s = I(), c = ke(() => o ? os(e, () => s.current) : e, [e, o]), l = i ?? a, u = I(+!!l), [d, f] = P(l ? [{
		key: 0,
		p: l
	}] : []), [p, m] = P(!1), [h, g] = P(), [_, v] = P(i?.lang ?? "auto"), [y, ee] = P(0), b = I(0);
	b.current = y;
	let x = (e, t) => {
		e.lang && v(e.lang);
		let n = {
			key: u.current++,
			p: e
		};
		f((e) => t === "reset" ? [n] : t === "push" ? [...e, n] : [...e.slice(0, -1), n]);
	};
	F(() => {
		if (!i) return c.onPayload((e) => {
			g(void 0), m(e.shownIn === "panel"), x(e, "reset");
		});
	}, [c]);
	let S = ke(() => Ue(He(_, c.hostLocale()), c.hostName()), [_, c]), C = async (e) => {
		let t = !0, n = () => {
			t && (t = !1, ee((e) => Math.max(0, e - 1)));
		};
		ee((e) => e + 1);
		let r = setTimeout(n, ns);
		try {
			return await e();
		} finally {
			clearTimeout(r), n();
		}
	}, te = ke(() => ({
		bridge: c,
		langPref: _,
		push: (e) => x(e, "push"),
		replace: (e) => x(e, "replace"),
		back: () => f((e) => e.length > 1 ? e.slice(0, -1) : e),
		home: () => f((e) => e.length > 1 ? e.slice(0, 1) : e),
		lock: C,
		open: (e, t = {}, n = "push") => C(async () => {
			g(void 0);
			try {
				let r = await c.call(e, t);
				if (!r.payload || !("view" in r.payload)) throw Error(r.text || "Unexpected response");
				if (r.payload.view === "error" && r.payload.code === "account_needed") {
					let n = {
						key: u.current++,
						p: {
							...r.payload,
							retry: {
								tool: e,
								args: t
							}
						}
					}, i = (e) => e?.view === "error" && e.code === "account_needed";
					f((e) => i(e[e.length - 1]?.p) ? [...e.slice(0, -1), n] : [...e, n]);
					return;
				}
				if (r.payload.view === "account" && r.payload.limit) {
					let n = {
						key: u.current++,
						p: {
							...r.payload,
							retry: {
								tool: e,
								args: t
							}
						}
					}, i = (e) => e?.view === "account" && !!e.limit;
					f((e) => i(e[e.length - 1]?.p) ? [...e.slice(0, -1), n] : [...e, n]);
					return;
				}
				x(r.payload, n);
			} catch (e) {
				g(e?.message ?? String(e));
			}
		}),
		async setLang(e) {
			v(e), await c.call("ui_set_language", { lang: e });
		}
	}), [c, _]), w = d[d.length - 1];
	s.current = w?.p, F(() => {
		!i && !o && c.setCurrent?.(w?.p);
	}, [w?.key]), F(() => {
		t && (a ? c.call(t.tool, t.args ?? {}).then((e) => {
			e.payload?.lang && v(e.payload.lang);
		}, () => {}) : te.open(t.tool, t.args ?? {}, "replace"));
	}, []);
	let T = is(w?.p), E = w?.key;
	F(() => {
		if (!T) return;
		let e = !1, t = !1, n = async () => {
			if (!(t || b.current > 0 || document.visibilityState === "hidden")) {
				t = !0;
				try {
					let t = await c.call("ui_proposal", { pendingId: T });
					if (e || b.current > 0 || !t.payload || !("view" in t.payload) || is(t.payload) === T) return;
					let n = {
						key: u.current++,
						p: t.payload
					};
					f((e) => e[e.length - 1]?.key === E ? [...e.slice(0, -1), n] : e);
				} catch {} finally {
					t = !1;
				}
			}
		}, r = setInterval(n, rs), i = () => {
			document.visibilityState === "visible" && n();
		};
		document.addEventListener("visibilitychange", i);
		let a = c.onEvent?.("proposal.update", (e) => {
			e?.pendingId && e.pendingId !== T || n();
		});
		return () => {
			e = !0, clearInterval(r), document.removeEventListener("visibilitychange", i), a?.();
		};
	}, [
		T,
		E,
		c
	]);
	let D = {
		...te,
		canBack: d.length > 1
	};
	return /* @__PURE__ */ R(We.Provider, {
		value: S,
		children: /* @__PURE__ */ R(Ke.Provider, {
			value: D,
			children: /* @__PURE__ */ R("div", {
				lang: S.lang,
				class: y ? "is-working" : void 0,
				inert: y > 0,
				"aria-busy": y > 0,
				children: [
					y > 0 && /* @__PURE__ */ R("div", {
						class: "working-bar",
						role: "progressbar",
						"aria-label": S.t("common.loading"),
						children: /* @__PURE__ */ R("i", {})
					}),
					n?.(D, w?.p),
					h && /* @__PURE__ */ R("div", {
						class: "w",
						style: "padding-bottom:0",
						children: /* @__PURE__ */ R(U, {
							kind: "bad",
							children: h
						})
					}),
					p && w ? /* @__PURE__ */ R(as, { onShow: () => m(!1) }) : w ? d.map((e, t) => /* @__PURE__ */ R("div", {
						hidden: t !== d.length - 1,
						children: /* @__PURE__ */ R(ts, { p: e.p })
					}, e.key)) : /* @__PURE__ */ R("div", {
						class: "w",
						"aria-busy": "true",
						"aria-label": S.t("common.loading"),
						children: [
							/* @__PURE__ */ R("div", {
								class: "skel",
								style: "width:55%;height:18px"
							}),
							/* @__PURE__ */ R("div", { class: "skel" }),
							/* @__PURE__ */ R("div", { class: "skel" })
						]
					}),
					w && r?.(D, w.p)
				]
			})
		})
	});
}
// ui/panel.tsx
function cs(e) {
	return e && typeof e == "object" && typeof e.runId == "string" ? {
		runId: e.runId,
		workflowName: String(e.workflowName ?? ""),
		status: String(e.status ?? "")
	} : null;
}
var ls = 524288;
function us(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
	return btoa(t);
}
function ds(e) {
	if (!e) return {};
	let t = e, n = t.run ?? t.step;
	return {
		view: e.view,
		workflowId: t.workflowId ?? t.workflow?.id ?? n?.workflowId,
		runId: t.runId ?? n?.runId,
		pendingId: is(e)
	};
}
var fs = class {
	runtime;
	tabs;
	storage;
	surface = "panel";
	current;
	files;
	run;
	context;
	contextTimer;
	constructor(e = chrome.runtime, t = chrome.tabs, n = chrome.storage) {
		this.runtime = e, this.tabs = t, this.storage = n;
	}
	async call(e, t = {}) {
		let n = await this.runtime.sendMessage({
			bw: "tools.call",
			name: e,
			args: t
		});
		if (!n?.ok) throw Error(n?.error ?? "Browser Workflow did not answer.");
		return {
			payload: n.result?.payload ?? {},
			text: n.result?.text ?? "",
			isError: !!n.result?.isError
		};
	}
	async sendMessage(e) {
		let t = this.context;
		this.context = void 0, clearTimeout(this.contextTimer);
		let n = {
			kind: "ask_claude",
			text: e,
			...ds(this.current),
			...t ? { context: t } : {}
		};
		return {
			delivered: !!(await this.runtime.sendMessage({
				bw: "user.action",
				action: n
			}).catch(() => void 0))?.delivered,
			text: e
		};
	}
	async updateContext(e) {
		this.context = e;
		let t = ds(this.current);
		clearTimeout(this.contextTimer), this.contextTimer = setTimeout(() => {
			if (this.context === void 0) return;
			let e = {
				kind: "context",
				text: this.context,
				silent: !0,
				...t
			};
			this.context = void 0, this.runtime.sendMessage({
				bw: "user.action",
				action: e
			}).catch(() => {});
		}, 50);
	}
	async openLink(e) {
		await this.tabs.create({ url: e });
	}
	async download(e, t, n) {
		let r = URL.createObjectURL(new Blob([n], { type: t })), i = document.createElement("a");
		i.href = r, i.download = e, document.body.appendChild(i), i.click(), i.remove(), setTimeout(() => URL.revokeObjectURL(r), 1e4);
	}
	frameUrl() {
		return this.runtime.getURL("sandbox/frame.html");
	}
	async openPreview(e, t) {
		let n = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
		await this.storage.session.set({ [`bw.preview.${n}`]: {
			html: e,
			...t ? { title: t } : {}
		} }), await this.tabs.create({ url: this.runtime.getURL(`preview/preview.html#${n}`) });
	}
	async ask(e) {
		try {
			return await this.runtime.sendMessage(e);
		} catch {
			return;
		}
	}
	async chatState() {
		let e = await this.ask({ bw: "chat.state" });
		return e && typeof e.attachments == "boolean" && (this.files = e.attachments), e && "run" in e && (this.run = cs(e.run)), [
			"none",
			"listening",
			"working",
			"idle",
			"connected"
		].includes(e?.state) ? e.state : void 0;
	}
	claudeReadsFiles() {
		return this.files;
	}
	chatRun() {
		return this.run;
	}
	async chatStop() {
		let e = await this.ask({ bw: "chat.stop" });
		return e && typeof e == "object" && "claude" in e ? {
			...e.run ? { run: String(e.run) } : {},
			claude: !!e.claude
		} : void 0;
	}
	async attach(e, t, n = !1) {
		for (let r = 0;; r += ls) {
			let i = t.subarray(r, r + ls), a = r + ls >= t.length, o = await this.ask({
				bw: "chat.attach",
				...e,
				offset: r,
				data: us(i),
				last: a,
				...n ? { keep: n } : {}
			});
			if (!o) return "Browser Workflow did not take the file: reload the side panel and try again.";
			if (!o.ok) return String(o.error ?? "The file could not be added.");
			if (a) return;
		}
	}
	async chatShow(e, t, n) {
		return !!(await this.ask({
			bw: "chat.view",
			tool: e,
			args: t,
			payload: n
		}))?.ok;
	}
	async chatLog() {
		let e = await this.ask({ bw: "chat.log" });
		return Array.isArray(e?.entries) ? e.entries : void 0;
	}
	async mentions(e) {
		let t = await this.ask({
			bw: "chat.mentions",
			query: e
		});
		if (t && (Array.isArray(t.workflows) || Array.isArray(t.runs) || Array.isArray(t.tabs))) return {
			workflows: t.workflows ?? [],
			runs: t.runs ?? [],
			tabs: t.tabs ?? []
		};
	}
	async chatSend(e, t, n = []) {
		let r = await this.ask({
			bw: "chat.send",
			text: e,
			mentions: t,
			...n.length ? { attachments: n } : {}
		});
		if (r && typeof r == "object" && "delivered" in r) return {
			delivered: !!r.delivered,
			fallback: !1,
			...typeof r.filesSent == "boolean" ? { filesSent: r.filesSent } : {}
		};
		let i = {
			kind: "chat",
			text: e,
			...t.length ? { mentions: t } : {}
		};
		return {
			delivered: !!(await this.ask({
				bw: "user.action",
				action: i
			}))?.delivered,
			fallback: !0
		};
	}
	onPayload() {}
	hostLocale() {
		return navigator.language;
	}
	hostName() {
		return "Claude";
	}
	onEvent(e, t) {
		let n = (n) => {
			n?.bw === "event" && n.name === e && (e === "chat.update" && typeof n.data?.attachments == "boolean" && (this.files = n.data.attachments), e === "chat.update" && n.data && "run" in n.data && (this.run = cs(n.data.run)), t(n.data));
		};
		return this.runtime.onMessage.addListener(n), () => this.runtime.onMessage.removeListener(n);
	}
	currentView() {
		return this.current;
	}
	setCurrent(e) {
		this.current = e;
	}
};
function ps({ nav: e, current: t }) {
	let { t: n } = L(), [r, i] = P([]);
	F(() => {
		let t = !1, n = async () => {
			try {
				let n = await e.bridge.call("ui_proposal", {});
				t || i(n.payload.proposals ?? []);
			} catch {}
		};
		n();
		let r = e.bridge.onEvent?.("proposal.update", () => void n()), a = setInterval(n, 3e4);
		return () => {
			t = !0, r?.(), clearInterval(a);
		};
	}, [e.bridge]);
	let a = oo(t), o = is(t), s = r.filter((e) => e.pendingId !== o);
	return a && !s.length ? null : /* @__PURE__ */ R("div", {
		class: "w panel-top",
		style: "padding-bottom:0",
		children: [!a && /* @__PURE__ */ R("div", {
			style: "display:flex;justify-content:space-between;align-items:center",
			children: [/* @__PURE__ */ R("button", {
				class: "back",
				onClick: () => e.home?.(),
				children: n("panel.chat")
			}), t?.view !== "account" && /* @__PURE__ */ R("button", {
				class: "link",
				onClick: () => e.open("show_account", {}, "push"),
				children: n("panel.account")
			})]
		}), s.length > 0 && /* @__PURE__ */ R("div", {
			class: "note warn",
			role: "status",
			style: "align-items:center",
			children: [
				V.alert(),
				/* @__PURE__ */ R("div", {
					class: "row-main",
					children: [/* @__PURE__ */ R("div", {
						class: "row-title",
						children: n("panel.waiting")
					}), /* @__PURE__ */ R("div", {
						class: "row-sub",
						children: s.length === 1 ? s[0].name : n("panel.waitingSub", { n: s.length })
					})]
				}),
				/* @__PURE__ */ R("button", {
					class: "btn primary",
					onClick: () => e.open("ui_proposal", { pendingId: s[0].pendingId }, "push"),
					children: n("panel.review")
				})
			]
		})]
	});
}
function ms(e, t = new fs()) {
	he(/* @__PURE__ */ R(ss, {
		bridge: t,
		root: ao,
		start: { tool: "list_workflows" },
		top: (e, t) => /* @__PURE__ */ R(ps, {
			nav: e,
			current: t
		}),
		bottom: (e, t) => oo(t) ? null : /* @__PURE__ */ R(Uo, {})
	}), e);
}
export { ls as ATTACH_PIECE, fs as PanelBridge, ms as mountPanel };
