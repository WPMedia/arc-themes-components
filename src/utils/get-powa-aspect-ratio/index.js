/**
 * Function to determine if two numbers are within a given delta of each other
 *
 * @param n1 Number 1
 * @param n2 Number 2
 * @param delta Delta
 *
 * @returns True if the absolute difference between n1 and n2 is at most delta
 */
function isNear(n1, n2, delta) {
	const diff = Math.abs(n1 - n2);
	return diff <= delta;
}

/**
 * Function to convert a PoWa aspect ratio into a `width:height` string
 *
 * PoWa's `data-aspect-ratio` is height / width (e.g. 0.5625 for 16:9 landscape, 1.7778 for 9:16 portrait).
 * Common ratios (16:9, 1:1, 4:3, 9:16) are returned in their simplest form. Any other valid ratio is
 * returned as `1:<ratio>` so that videos whose renditions aren't exactly a common ratio (e.g. 1.786)
 * keep their orientation. Missing, non-numeric, zero or negative values default to 16:9.
 *
 * @param aspectRatio Height / width ratio as a number, e.g. 0.5625 or 1.786
 *
 * @returns A string of the form `width:height`, e.g. `16:9` or `1:1.786`
 */
function resolveAspectRatio(aspectRatio) {
	if (!Number.isFinite(aspectRatio) || aspectRatio <= 0) return "16:9";

	if (isNear(0.5625, aspectRatio, 0.001)) return "16:9";

	if (aspectRatio === 1) return "1:1";

	if (aspectRatio === 0.75) return "4:3";

	if (isNear(1.7777, aspectRatio, 0.001)) return "9:16";

	return `1:${aspectRatio}`;
}

/**
 * Helper function to resolve the aspect-ratio from a powa tag
 *
 * @param embedHTML HTML string with PoWa tag
 *
 * @returns A string of the form `width:height` (see resolveAspectRatio), `16:9` when embedHTML is
 * empty, or an empty string during server-side rendering
 */
const getAspectRatioFromPowa = (embedHTML) => {
	if (typeof window === "undefined" || typeof document === "undefined") {
		return ""; // disable this function for server-side rendering
	}
	if (embedHTML) {
		const parser = new DOMParser();
		const doc = parser.parseFromString(embedHTML, "text/html");
		const dataset = doc.body.querySelector(".powa")?.dataset;
		const aspectRatio = resolveAspectRatio(Number(dataset?.aspectRatio));
		return aspectRatio;
	}
	return "16:9";
};

export default getAspectRatioFromPowa;
