import getAspectRatioFromPowa from "./index";

const buildPowaTag = (aspectRatio) =>
	`<div class="powa" id="powa-44fd9ccd-b70c-44c1-a493-3cc296698e5e" data-org="themesinternal" data-env="prod" data-uuid="44fd9ccd-b70c-44c1-a493-3cc296698e5e"${
		aspectRatio === undefined ? "" : ` data-aspect-ratio="${aspectRatio}"`
	} data-api="prod"></div>`;

describe("Should resolve the aspect ratio from the html tag ", () => {
	it.each`
		description                                                        | aspectRatio   | expected
		${"resolves 16:9 aspect ratio"}                                    | ${"0.562"}    | ${"16:9"}
		${"resolves 9:16 aspect ratio"}                                    | ${"1.778"}    | ${"9:16"}
		${"resolves 4:3 aspect ratio"}                                     | ${"0.75"}     | ${"4:3"}
		${"resolves 1:1 aspect ratio"}                                     | ${"1"}        | ${"1:1"}
		${"preserves a portrait aspect ratio that is not exactly 9:16"}    | ${"1.786"}    | ${"1:1.786"}
		${"preserves a landscape aspect ratio that is not a common ratio"} | ${"0.4167"}   | ${"1:0.4167"}
		${"defaults to 16:9 if no aspect ratio is set"}                    | ${undefined}  | ${"16:9"}
		${"defaults to 16:9 if the aspect ratio is invalid"}               | ${"abc"}      | ${"16:9"}
		${"defaults to 16:9 if the aspect ratio is empty"}                 | ${""}         | ${"16:9"}
		${"defaults to 16:9 if the aspect ratio is zero"}                  | ${"0"}        | ${"16:9"}
		${"defaults to 16:9 if the aspect ratio is negative"}              | ${"-1"}       | ${"16:9"}
		${"defaults to 16:9 if the aspect ratio is infinite"}              | ${"Infinity"} | ${"16:9"}
	`("$description", ({ aspectRatio, expected }) => {
		expect(getAspectRatioFromPowa(buildPowaTag(aspectRatio))).toEqual(expected);
	});

	it("defaults to 16:9 if there is no powa element", () => {
		expect(getAspectRatioFromPowa("<div></div>")).toEqual("16:9");
	});
});
