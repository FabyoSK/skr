import { readdir, writeFile } from "node:fs/promises";
import { $, execa } from 'execa';
import { askInput, autocomplete, printHelp } from "./helpers.js";
import ora from "ora";

const errorLogger = (message) => {
    console.error('[skr] ' + message);
    process.exit(1);
};

const importEnv = async () => {
    const files = await readdir('.');
    const envFiles = files.filter((file) => file.includes('.env'));

    if (!envFiles.length || envFiles.length === 0) {
        errorLogger("No env files found");
    }

    const selectedEnvFile = await autocomplete({
        list: envFiles,
        placeholder: "Select an env file:",
    });

    const { stdout: listGopassWorkspaces } = await $`gopass list --flat`;

    const selectedGopassWorkspace = await autocomplete({
        list: listGopassWorkspaces.split('\n').map(
            (workspace) => {
                return {
                    name: workspace,
                    description: workspace,
                    value: workspace,
                };
            }
        ),
        placeholder: "Select a gopass workspace:",
    });

    const workspaceName = await askInput({
        question: "Enter workspace to save:",
        defaultValue: selectedGopassWorkspace,
    });

    const spinner = ora('Importing env file to gopass').start();
    await $`gopass fscopy ${selectedEnvFile} ${workspaceName}`;
    spinner.succeed();
};

const exportEnv = async () => {
    const { stdout: listGopassWorkspaces } = await $`gopass list --flat`;
    const selectedGopassWorkspace = await autocomplete({
        list: listGopassWorkspaces.split('\n').map(
            (workspace) => {
                return {
                    name: workspace,
                    description: workspace,
                    value: workspace,
                };
            }
        ),
        placeholder: "Select a gopass workspace:",
    });

    const outputFileName = await askInput({
        question: "Enter file name to save:",
        defaultValue: '.env',
    });

    const spinner = ora('Exporting gopass workspace to env file').start();
    const { stdout } = await $`gopass cat ${selectedGopassWorkspace}`;
    await writeFile(outputFileName, stdout);
    spinner.succeed();
};

if (!process.argv[2]) {
    const commands = [
        { name: 'import', description: 'Import env file to password store.', alias: 'i' },
        { name: 'export', description: 'Export password store workspace to env file.', alias: 'e' },
    ];

    const examples = [
        'import',
        'export'
    ];

    printHelp({
        name: 'skr',
        info: 'A CLI tool to import and export env files to and from gopass',
        items: commands,
        examples: examples,
    });

    process.exit(0);
}

switch (process.argv[2]) {
    case "import":
    case "i":
        importEnv().catch((e) => {
            errorLogger(e.message);
        });
        break;

    case "export":
    case "e":
        exportEnv().catch((e) => {
            errorLogger(e.message);
        });
        break;

    default:
        errorLogger("Invalid command");
}
