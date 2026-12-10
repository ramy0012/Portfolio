import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Check, i as Copy, r as Menu, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DpX8FRjp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var nav = [
	{
		href: "#work",
		label: "Work"
	},
	{
		href: "#approach",
		label: "Approach"
	},
	{
		href: "#services",
		label: "Services"
	}
];
function Home() {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-ink text-stone",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-ink/75 backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-6xl items-center justify-between px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#top",
							className: "text-sm font-bold tracking-[0.28em]",
							children: "ROMEO"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "hidden items-center gap-9 md:flex",
							children: [nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: item.href,
								className: "text-sm font-medium text-ash transition-colors hover:text-stone",
								children: item.label
							}, item.href)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#contact",
								className: "inline-flex h-10 items-center bg-gold px-4 text-sm font-bold text-ink",
								children: "Contact"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "grid h-11 w-11 place-items-center border border-line md:hidden",
							"aria-label": open ? "Close menu" : "Open menu",
							onClick: () => setOpen((v) => !v),
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 18 })
						})
					]
				}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-t border-line bg-ink px-6 py-5 md:hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-4",
						children: [nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: item.href,
							className: "text-base text-ash",
							onClick: () => setOpen(false),
							children: item.label
						}, item.href)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#contact",
							className: "inline-flex h-11 items-center justify-center bg-gold text-sm font-bold text-ink",
							onClick: () => setOpen(false),
							children: "Contact"
						})]
					})
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "top",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "relative flex min-h-screen items-end overflow-hidden pb-16 pt-28 md:items-center md:pb-20",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/penthouse.jpg",
								alt: "",
								className: "pointer-events-none absolute inset-0 h-full w-full object-cover object-[70%_center]"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hero-veil pointer-events-none absolute inset-0" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative mx-auto w-full max-w-6xl px-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mb-5 text-xs font-bold tracking-[0.28em] text-gold",
										children: "FULL-STACK LUAU · 4 YEARS"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
										className: "max-w-3xl text-5xl font-extrabold leading-[0.98] tracking-tight text-stone md:text-7xl",
										children: [
											"I build systems",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											"that don’t break."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-7 max-w-md text-lg font-medium leading-relaxed text-ash",
										children: [
											"Horror. Combat. Simulators. UI.",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											"Clean architecture. Production code. No mess left behind."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-10 flex flex-col gap-3 sm:flex-row",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "#contact",
											className: "inline-flex h-12 items-center justify-center bg-gold px-6 text-sm font-bold text-ink",
											children: "Start a project"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "#work",
											className: "inline-flex h-12 items-center justify-center border border-line bg-ink/40 px-6 text-sm font-semibold text-stone backdrop-blur-sm",
											children: "View work"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-14 flex gap-12",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cred, {
											label: "Discord",
											value: "romeothestar"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cred, {
											label: "Roblox",
											value: "XxromiostarxX"
										})]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "border-y border-line bg-panel",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-10 md:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									strong: "4+",
									label: "Years pure Luau"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									strong: "Full-stack",
									label: "Client + server"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									strong: "Self-taught",
									label: "No crutches"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									strong: "Hire",
									label: "Robux · Gift cards"
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-12 md:gap-16",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-4 text-xs font-bold tracking-[0.22em] text-gold",
								children: "ABOUT"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-4xl font-bold leading-tight tracking-tight md:text-5xl",
								children: [
									"I treat Roblox",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"like a real engine."
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5 text-base leading-relaxed text-ash md:col-span-7 md:pt-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Most Roblox codebases start clean and slowly rot. I write systems with clear ownership, predictable data flow, and boundaries that stay maintainable." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Four years of pure Luau, written by hand. That still shows in how I structure modules, handle state, and keep performance honest." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Tools speed me up. They do not replace understanding the problem." })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "work",
						className: "mx-auto max-w-6xl px-6 pb-24",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-4 text-xs font-bold tracking-[0.22em] text-gold",
								children: "WORK"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-10 text-4xl font-bold tracking-tight md:text-5xl",
								children: "Systems I ship."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "divide-y divide-line border-y border-line",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Work, {
										tag: "Horror",
										title: "Atmosphere & AI systems",
										body: "Stalker behavior, tension loops, dynamic lighting, and player state machines. Dread through systems, not cheap jumpscares.",
										points: [
											"Behavior-driven enemy AI",
											"Client prediction + server validation",
											"Performance-conscious architecture"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Work, {
										tag: "Combat",
										title: "Fight frameworks",
										body: "From responsive melee to ability-driven combat. Feel, timing, and fairness under latency.",
										points: [
											"Combo & ability systems",
											"Hit validation & lag compensation",
											"Clean VFX / SFX integration"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Work, {
										tag: "Simulators",
										title: "Progression engines",
										body: "Core loops, DataStore architecture, and monetization that scales without becoming unmaintainable.",
										points: [
											"Session-safe DataStore patterns",
											"Rebirth / prestige systems",
											"Pet, egg, inventory systems"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Work, {
										tag: "UI",
										title: "Player interfaces",
										body: "Inventories, hotbars, and menus that feel native to Roblox and still look intentional.",
										points: [
											"Responsive inventory systems",
											"Feedback that doesn’t fight the player",
											"Mobile + desktop ready"
										]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "approach",
						className: "border-y border-line bg-panel",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-6xl px-6 py-24",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-4 text-xs font-bold tracking-[0.22em] text-gold",
									children: "APPROACH"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mb-12 text-4xl font-bold tracking-tight md:text-5xl",
									children: "How the work happens."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-10 md:grid-cols-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Step, {
											n: "01",
											title: "Scope clearly",
											body: "Define exactly what the system needs to do and what success looks like before any code is written."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Step, {
											n: "02",
											title: "Architecture first",
											body: "Module boundaries, data flow, and ownership designed so the system stays maintainable."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Step, {
											n: "03",
											title: "Build & iterate",
											body: "Core functionality ships early. We refine feel, edge cases, and polish in the open."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Step, {
											n: "04",
											title: "Hand-off clean",
											body: "You get readable systems with clear extension points — not a black box."
										})
									]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "services",
						className: "mx-auto max-w-6xl px-6 py-24",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-4 text-xs font-bold tracking-[0.22em] text-gold",
								children: "SERVICES"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-10 text-4xl font-bold tracking-tight md:text-5xl",
								children: "Ways to work together."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 md:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
										title: "Full system builds",
										body: "End-to-end combat, horror, simulator, or UI systems — architecture through production-ready code."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
										title: "Architecture & refactor",
										body: "Your systems are getting hard to extend. I restructure them so new features land cleanly."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
										title: "Feature implementation",
										body: "You already have a foundation. You need one system designed and integrated properly."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
										title: "Ongoing collaboration",
										body: "Longer-term work. I own systems and iterate with you as the game evolves.",
										mark: "Most common"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-10 text-center text-sm leading-relaxed text-mist",
								children: [
									"Accepted: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-stone",
										children: "Robux"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mx-2 text-gold",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-stone",
										children: "Gift Cards"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"Clear scope before work begins. No surprise invoices."
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "contact",
						className: "px-6 pb-24",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-2xl border border-line bg-panel px-6 py-14 md:px-12",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-4 text-center text-xs font-bold tracking-[0.22em] text-gold",
									children: "CONTACT"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-center text-4xl font-bold tracking-tight",
									children: "Tell me what you’re building."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mx-auto mt-5 max-w-md text-center text-base leading-relaxed text-ash",
									children: "Game, the system you need, and any deadline. I’ll tell you if I’m the right fit and how I’d approach it."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-10 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										platform: "Discord",
										handle: "romeothestar",
										note: "Preferred"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										platform: "Roblox",
										handle: "XxromiostarxX",
										note: "Also fine"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-8 text-center text-sm text-mist",
									children: "Fastest on Discord. Copy the name and send enough context for a useful first reply."
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center justify-between px-6 py-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-bold tracking-[0.22em]",
						children: "ROMEO"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-mist",
						children: "Full-stack Luau systems"
					})]
				})
			})
		]
	});
}
function Cred({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-[11px] font-bold tracking-[0.18em] text-gold",
		children: label.toUpperCase()
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-1 text-sm font-medium text-stone",
		children: value
	})] });
}
function Stat({ strong, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-lg font-bold text-stone",
			children: strong
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs text-mist",
			children: label
		})]
	});
}
function Work({ tag, title, body, points }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "grid gap-3 py-10 md:grid-cols-12 md:gap-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-bold tracking-[0.16em] text-gold md:col-span-2",
			children: tag.toUpperCase()
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "md:col-span-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-2xl font-bold tracking-tight",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-xl text-base leading-relaxed text-ash",
					children: body
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 flex flex-wrap gap-x-6 gap-y-2",
					children: points.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-sm text-mist",
						children: p
					}, p))
				})
			]
		})]
	});
}
function Step({ n, title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-bold tracking-[0.16em] text-gold",
			children: n
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "mt-4 text-lg font-bold",
			children: title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm leading-relaxed text-ash",
			children: body
		})
	] });
}
function Card({ title, body, mark }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "relative border border-line bg-panel-2 p-7",
		children: [
			mark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute right-5 top-5 text-[11px] font-bold tracking-[0.14em] text-gold",
				children: mark.toUpperCase()
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "pr-24 text-lg font-bold",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm leading-relaxed text-ash",
				children: body
			})
		]
	});
}
function Row({ platform, handle, note }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	async function copy() {
		try {
			await navigator.clipboard.writeText(handle);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1600);
		} catch {
			setCopied(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-4 border border-line bg-ink px-5 py-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] font-bold tracking-[0.16em] text-mist",
				children: platform.toUpperCase()
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 truncate text-base font-semibold",
				children: handle
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex shrink-0 items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "hidden text-sm text-ash sm:block",
				children: note
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: copy,
				className: "inline-flex h-10 items-center gap-2 border border-line px-3 text-sm font-semibold text-stone",
				children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 14 }), copied ? "Copied" : "Copy"]
			})]
		})]
	});
}
//#endregion
export { Home as component };
