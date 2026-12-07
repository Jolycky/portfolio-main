const stickyClasses = ["fixed", "h-14"];
const unstickyClasses = ["absolute", "h-20"];
const stickyClassesContainer = [
	"border-neutral-300/50",
	"bg-white/80",
	"dark:border-neutral-600/40",
	"dark:bg-neutral-900/60",
	"backdrop-blur-2xl",
];
const unstickyClassesContainer = ["border-transparent"];

const $ = (id) => document.getElementById(id);

function saveTheme(isDark) {
	try {
		localStorage.setItem("dark_mode", String(isDark));
	} catch {
		// Storage can be unavailable (private mode); the toggle still works for this page.
	}
}

function evaluateHeaderPosition() {
	const header = $("header");
	const menu = $("menu");
	const sticky = window.scrollY > 16;

	header.firstElementChild.classList.toggle("border-transparent", !sticky);
	for (const c of stickyClassesContainer) {
		header.firstElementChild.classList.toggle(c, sticky);
	}
	for (const c of stickyClasses) header.classList.toggle(c, sticky);
	for (const c of unstickyClasses) header.classList.toggle(c, !sticky);
	menu.classList.toggle("top-[56px]", sticky);
	menu.classList.toggle("top-[75px]", !sticky);
}

function showDay(animate) {
	$("sun").classList.remove("setting");
	$("moon").classList.remove("rising");
	if (animate) $("moon").classList.add("setting");

	setTimeout(
		() => {
			$("dayText").classList.remove("hidden");
			$("nightText").classList.add("hidden");
			$("moon").classList.add("hidden");
			$("sun").classList.remove("hidden");
			if (animate) {
				document.documentElement.classList.remove("dark");
				$("sun").classList.add("rising");
			}
		},
		animate ? 500 : 0,
	);
}

function showNight(animate) {
	$("moon").classList.remove("setting");
	$("sun").classList.remove("rising");
	if (animate) $("sun").classList.add("setting");

	setTimeout(
		() => {
			$("nightText").classList.remove("hidden");
			$("dayText").classList.add("hidden");
			$("sun").classList.add("hidden");
			$("moon").classList.remove("hidden");
			if (animate) {
				document.documentElement.classList.add("dark");
				$("moon").classList.add("rising");
			}
		},
		animate ? 500 : 0,
	);
}

function syncToggleLabel(isDark) {
	$("darkToggle").setAttribute(
		"aria-label",
		isDark ? "Switch to day mode" : "Switch to night mode",
	);
}

function openMobileMenu() {
	$("openMenu").classList.add("hidden");
	$("closeMenu").classList.remove("hidden");
	$("menu").classList.remove("hidden");
	$("openMenu").setAttribute("aria-expanded", "true");
	$("closeMenu").setAttribute("aria-expanded", "true");
	const bg = $("mobileMenuBackground");
	bg.classList.add("opacity-0");
	bg.classList.remove("hidden");
	setTimeout(() => bg.classList.remove("opacity-0"), 1);
	$("closeMenu").focus();
}

function closeMobileMenu() {
	if ($("menu").classList.contains("hidden")) return;
	$("closeMenu").classList.add("hidden");
	$("openMenu").classList.remove("hidden");
	$("menu").classList.add("hidden");
	$("mobileMenuBackground").classList.add("hidden");
	$("openMenu").setAttribute("aria-expanded", "false");
	$("closeMenu").setAttribute("aria-expanded", "false");
	$("openMenu").focus();
}

function markCurrentMenuItem() {
	for (const item of document.querySelectorAll("#menu a")) {
		if (item.pathname.replace(/\/$/, "") === window.location.pathname.replace(/\/$/, "")) {
			item.classList.add("text-neutral-900", "dark:text-white");
			item.setAttribute("aria-current", "page");
		}
	}
}

function init() {
	// The <html> class is already set before paint by the inline script in the layout.
	const isDark = document.documentElement.classList.contains("dark");
	if (isDark) showNight();
	else showDay();
	syncToggleLabel(isDark);

	$("darkToggle").addEventListener("click", () => {
		document.documentElement.classList.add("duration-300");
		const toDark = !document.documentElement.classList.contains("dark");
		saveTheme(toDark);
		syncToggleLabel(toDark);
		if (toDark) showNight(true);
		else showDay(true);
	});

	$("openMenu").addEventListener("click", openMobileMenu);
	$("closeMenu").addEventListener("click", closeMobileMenu);
	$("mobileMenuBackground").addEventListener("click", closeMobileMenu);
	document.addEventListener("keydown", (e) => {
		if (e.key === "Escape") closeMobileMenu();
	});

	markCurrentMenuItem();
	evaluateHeaderPosition();
	window.addEventListener("scroll", evaluateHeaderPosition, { passive: true });
}

// Bundled module scripts run after the document is parsed.
init();
