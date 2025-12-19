# 🔐 SKR

> **Secure Keeper** - A CLI tool to effortlessly sync your `.env` files with [gopass](https://www.gopass.pw/).

[![npm version](https://img.shields.io/npm/v/@fabyosk/skr.svg?style=flat-square)](https://www.npmjs.com/package/@fabyosk/skr)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

**SKR** simplifies the management of local environment variables by leveraging the power of `gopass`. Whether you need to securely backup your local configuration or pull shared secrets for a team project, `skr` makes it a one-command process.

---

## ✨ Features

- **Import (`i`)**: Scan your local directory for `.env` files and securely upload them to a `gopass` workspace.
- **Export (`e`)**: Fetch configuration from any `gopass` workspace and save it as a local `.env` file.
- **Interactive CLI**: Features a user-friendly interactive prompt for selecting files and workspaces.
- **Automated**: Built on top of `gopass fscopy` and `gopass cat` for reliable secret handling.

---

## 🚀 Prerequisites

Before using `skr`, ensure you have **gopass** installed and configured on your machine.

- [Install gopass](https://github.com/gopasspw/gopass/blob/master/docs/setup.md)

You will also need **Node.js** (or Bun/Deno) to run the tool.

---

## 📦 Installation

You can run `skr` directly using `npx` or `bunx`, or install it globally.

### Using Bun (Recommended)
```bash
bun add -g @fabyosk/skr
```

### Using npm
```bash
npm install -g @fabyosk/skr
```

---

## 🛠 Usage

Simply run `skr` to see the help menu, or use one of the commands below.

### Import to gopass
Push a local `.env` file to your password store.

```bash
skr import
# or alias
skr i
```

*The workspace will prompt you to select an existing `.env` file and a target gopass path.*

### Export from gopass
Pull secrets from your password store into a local file.

```bash
skr export
# or alias
skr e
```

*You will be asked to select a gopass workspace and specify the output filename (default: `.env`).*

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License**.
