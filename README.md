# LaunchDarkly for Visual Studio Code

[![Version](https://img.shields.io/visual-studio-marketplace/v/launchdarklyofficial.launchdarkly?style=for-the-badge&colorA=2c2c2c&colorB=23328c)](https://marketplace.visualstudio.com/items?itemName=launchdarklyofficial.launchdarkly)
[![Installs](https://img.shields.io/visual-studio-marketplace/i/launchdarklyofficial.launchdarkly?style=for-the-badge&colorA=2c2c2c&colorB=23328c)](https://marketplace.visualstudio.com/items?itemName=launchdarklyofficial.launchdarkly)
[![Downloads](https://img.shields.io/visual-studio-marketplace/d/launchdarklyofficial.launchdarkly?style=for-the-badge&colorA=2c2c2c&colorB=23328c)](https://marketplace.visualstudio.com/items?itemName=launchdarklyofficial.launchdarkly)
[![Ratings](https://img.shields.io/visual-studio-marketplace/r/launchdarklyofficial.launchdarkly?style=for-the-badge&colorA=2c2c2c&colorB=23328c)](https://marketplace.visualstudio.com/items?itemName=launchdarklyofficial.launchdarkly)

The LaunchDarkly VSCode extension provides utilities that make it easy to work with feature flags using LaunchDarkly without ever leaving VSCode. See details about feature flags defined in your code, toggle them on or off, search for usage, see all possible flag variations and more.

<img src="https://github.com/launchdarkly/ld-vscode/raw/master/images/screenshot.png?raw=true" alt="screenshot" width="100%">

## Authentication

The LaunchDarkly VS Code extension requires authentication using a **Personal Access Token** with **Writer** permissions or higher.

#### Important Notes:
- **Personal tokens only**: Service tokens are not supported
- **Permissions**: Your token must have permissions to perform actions available in the extension. Reader roles will be able to view flags but not perform any actions.
- **Token scope**: The token should have access to the projects and environments you want to work with

#### [Creating an Access Token](https://launchdarkly.com/docs/home/account/api-create?utm_source=github&utm_medium=sdk_readme&utm_campaign=devrel&utm_term=vscode&utm_content=ld_vscode_readme#create-access-tokens)


#### Sign in:

1. Open VS Code with the LaunchDarkly extension installed
2. Use the Command Palette (`Cmd/Ctrl + Shift + P`)
3. Run `LaunchDarkly: Sign In`
4. Select your LaunchDarkly instance (Commercial, Federal, EU, or Other)
5. Paste your Personal Access Token when prompted


## Features

- Feature flag details tooltip on hover
- Flag name autocomplete
- Open feature flags in LaunchDarkly (Default keybind: `ctrl+alt+g`/`⌘+alt+g`)
- [Feature flag explorer](#feature-flag-explorer): view a list of your feature flags and their settings in the explorer view
- [Create Boolean Flag](#create-boolean-flag)
- [Flag Actions](#flag-actions-command)
- [Quick Links](#quick-links) to LaunchDarkly
- [Flags in File](#flags-in-file)
- [Flag Lens](#flag-lens)

Read our official documentation about this extension at <https://launchdarkly.com/docs/home/getting-started/vscode?utm_source=github&utm_medium=sdk_readme&utm_campaign=devrel&utm_term=vscode&utm_content=ld_vscode_readme>

### Hover
Show LaunchDarkly feature flag information right in your code. Anywhere a feature flag key is wrapped in string delimiters or if your application leverages [Code References](https://launchdarkly.com/docs/home/flags/code-references?utm_source=github&utm_medium=sdk_readme&utm_campaign=devrel&utm_term=vscode&utm_content=ld_vscode_readme) you can find aliases throughout the code base and a informational hover will appear when you mouseover them.

<img src="https://github.com/launchdarkly/ld-vscode/raw/beta/images/hover.png?raw=true" width="350px" height="250px" alt="Hover in code">

### Create Boolean Flag
*Using Command Palette (CMD/CTRL + Shift + P)* &rarr; `LaunchDarkly: Create Boolean Flag`     

Create a boolean feature flag and have it automatically copied to your clipboard without leaving VSCode.

Information required:
* Flag name 
* Flag key, name from step 1 will convert to a flag key in the same format as the LaunchDarkly UI handles it.
* SDK Availability

<img src="https://github.com/launchdarkly/ld-vscode/raw/beta/images/create-boolean-flag.gif?raw=true" width="350px" height="300px" alt="Create feature flag command">

### Flag Actions Command
Use the `LaunchDarkly: Flag Actions` command to bring up a menu of options that you can choose from to interact with your feature flags.

![Flag Actions](images/flag-actions.png)

### Toggle Feature Flag
Change the enabled state of a feature flag without moving your hands from your keyboard.

*Using Command Palette (CMD/CTRL + Shift + P)* &rarr; `LaunchDarkly: Toggle Flag`

You can select from a list of all the feature flags in the project. The most recently toggled feature flags will be at the top of the list.

<img src="https://github.com/launchdarkly/ld-vscode/raw/beta/images/toggle-flag.gif?raw=true" width="350px" height="300px" alt="Toggle feature flag command">


### Quick Links
Each link to will open your browser to specific pages in LaunchDarkly UI.

<img src="https://github.com/launchdarkly/ld-vscode/raw/beta/images/quicklinks.png" width="250px" height="250px" alt="Quick links sidebar">



### Flags in File
 List of all flags found in the file. Added/Removed flags will not show until switching to another file and back.
 
<img src="https://github.com/launchdarkly/ld-vscode/raw/beta/images/flags-in-file.png" width="250px" height="150px" alt="Flags in file sidebar">


### Feature Flag Explorer
The feature flag explorer will automatically refresh whenever environment-specific configuration updates are made, like turning on your flag or adding a rule. For any changes that affect all environments, such as adding tags, the explorer can be manually refreshed.

New flags will automatically be added to the end of the feature flag list until next reload of the application.

<img src="https://github.com/launchdarkly/ld-vscode/raw/beta/images/feature-flag-explorer.png?raw=true" width="250px" height="250px" alt="Feature flag explorer sidebar">

Flag names in the treeview can be right-clicked where you can update a flag's state, default rule when on, and default off variation
 
 <img src="https://github.com/launchdarkly/ld-vscode/raw/beta/images/treeview-right-click.png?raw=true" width="350px" height="100px" alt="right click menu options">

### Flag Lens
The Flag Lens functionality shows insights about the usage and status of LaunchDarkly feature flags directly in the code. For a given feature flag in the codebase, the Flag Lens displays:

__Flag Name__: The feature flag's name as it appears in LaunchDarkly.
__Flag Status__: Whether the flag is currently enabled or disabled.
__Variation Information__: Which variation or value of the flag is currently being served.

This is OFF by default. It can be enabled through Settings > LaunchDarkly Extension > Enable Flag Lens.

## Contributing

LaunchDarkly for Visual Studio Code is an [open source project](https://github.com/launchdarkly/ld-vscode). If you experience any issues, please [log an issue on our issue tracker](https://github.com/launchdarkly/ld-vscode/issues). If you'd like to contribute, we're happily taking pull requests. See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

## Development

### Prerequisites
- Node.js (version 22 or higher)
- [Yarn](https://classic.yarnpkg.com/) v1
- [Visual Studio Code](https://code.visualstudio.com/) v1.82+

### Getting Started

**Install dependencies**
   ```bash
   yarn
   ```

**Build the extension**
   ```bash
   yarn build:setup && yarn compile
   ```

**Start debugging**
   - Press `F5` or go to `Run > Start Debugging`
   - This will open a new VS Code window with the extension loaded in development mode
   - The extension will be available as "LaunchDarkly" in the new window

### Development Workflow

- **Watch mode**: Run `yarn watch` to automatically recompile on file changes
- **Testing**: Run `yarn pretest && yarn test` to execute the test suite
- **Linting**: Run `yarn lint` to check code style
- **Formatting**: Run `yarn run prettier:check` to verify code formatting

### Debugging

- Set breakpoints in the TypeScript source files
- Use the Debug Console in the host VS Code window to inspect variables
- Check the Developer Tools (`Help > Toggle Developer Tools`) in the extension development host for console output



