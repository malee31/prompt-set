const { input, select, checkbox, number, search, confirm } = require("@inquirer/prompts");

/**
 * Object responsible for configuring how Promptlets and PromptSets work
 * @memberOf module:Prompt-Set
 * @namespace Configurer
 * @static
 */
module.exports = {
	/**
	 * Map of input types names to Inquirer prompts for Promptlets to support.<br/>
	 * Directly modify this to extend or replace existing input types
	 * @memberOf module:Prompt-Set.Configurer
	 * @type {Object.<string, require("@inquirer/type").Prompt<any, any>>}
	 */
	registeredInputs: {
		input: input,
		select: select,
		checkbox: checkbox,
		number: number,
		search: search,
		confirm: confirm,
		// Backwards compatibility
		list: select,
	},
};
