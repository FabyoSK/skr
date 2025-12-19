import { readdir } from "node:fs/promises";
import { input, select, search } from "@inquirer/prompts";
import pc from "picocolors";

export const autocomplete = async ({ list, placeholder }) => {
    const selected = await select({
        message: placeholder,
        choices: list,
    });

    return selected;
};

export const askInput = async ({
    question,
    defaultValue,
}) => {
    const result = await input({
        message: question,
        default: defaultValue,
        prefill: 'editable',
    });

    return result.trim();
}

export const searchFiles = async ({ placeholder, criteria }) => {
    const selected = await search({
        message: placeholder,
        source: async (input) => {
            if (!input) {
                return [];
            }

            const files = await readdir(input);

            if (criteria) {
                return files.filter(criteria);
            }

            return files;
        }
    });

    return selected;
};


/**
 * Generates and prints a formatted help menu for a CLI tool.
 * * @param {string} name - The name of the CLI tool.
 * @param {Array} items - List of objects containing 'name' and 'description'.
 * @param {Array} examples - List of strings showing usage examples.
 */
export const printHelp = ({ name, info, items, examples }) => {
    console.log(`Usage: ${pc.magenta(name)} [options] <command> [arguments]`);
    console.log();
    console.log(info);
    console.log();

    // Separate options from commands for logical grouping
    const options = items.filter(i => i.name.startsWith('-'));
    const commands = items.filter(i => !i.name.startsWith('-'));

    const printSection = (title, list) => {
        if (list.length === 0) return;

        console.log(`${title}:`);
        // Find the longest name to calculate dynamic padding
        const maxLength = Math.max(...list.map(i => i.name.length));

        list.forEach(item => {
            const padding = ' '.repeat(maxLength - item.name.length + 2);
            console.log(`  ${pc.blue(item.name)}${padding}${item.description} (alias: ${name} ${pc.yellow(item.alias)})`);
        });
        console.log();
    };

    printSection('Options', options);
    printSection('Commands', commands);

    if (examples && examples.length > 0) {
        console.log('Examples:');
        examples.forEach(ex => console.log(`  $ ${name} ${pc.green(ex)}`));
        console.log();
    }
}
