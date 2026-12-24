---
title: Settings
---

Settings control how the ROCTUS interface looks and behaves on this computer,
as well as how projects are saved. Changes apply straight away; there is no
Save button on the settings page.

## Opening and leaving settings

You can open settings in three ways:

- Click the **gear icon** at the right of the project's top bar.
- Click **Settings** at the bottom of the home screen sidebar.
- Press **Mod+,** (Ctrl+, on Windows and Linux, Cmd+, on macOS).

The settings page has a **Back** link and a section menu on the left. Click
**Back** or press **Esc** to return to the screen you came from. Clicking a
section name jumps straight to that section.

Each section has a **Reset to defaults** button in its heading. It is enabled
only when that section differs from the default, and resets only that section.

:::note What is stored where

**Appearance**, **Text**, **Motion** and **Keyboard** are interface
preferences. They are stored on this computer and apply before any project is
opened. **Projects** settings are stored by the ROCTUS backend and apply to
all projects on this installation.

:::

## Appearance

### Colour scheme

Choose one of four schemes:

| Scheme | Best for |
| --- | --- |
| **Light** | Bright rooms and the default ROCTUS look |
| **Dark** | Low-light environments and reducing glare |
| **High contrast** | Maximum legibility for low vision or bright screens |
| **Christmas** | A seasonal dark pine and cranberry look with festive effects |

### Christmas mode

**Christmas** is a seasonal scheme with dark pine backgrounds, a cranberry
accent and frost-pale text. While it is on, light snow falls across the window,
Larry's sleigh flies past whenever the solver runs, gifts parachute down after
it and the ROCTUS logo wears a Santa hat.

Switch it on or off with **View → Christmas mode**, or by clicking the logo five
times quickly. This manual has the same theme: use the snowflake button in the
top bar, or click the manual's logo five times. The choice is remembered on this
computer.

Festive effects follow the **Motion effects** setting below and your operating
system's reduce-motion preference. With motion turned off you keep the Christmas
colours without the snow, sleigh and gifts.

### Colours

Click **Customise** next to **Colours** to open the colour editor. Changes
apply only to the scheme that is currently selected, so you can give Light,
Dark, High contrast and Christmas their own palettes.

The editor groups colours by what they affect:

- **Interface** — backgrounds, panels, text, borders, buttons, accent and
  blocked time.
- **Status** — success, warning and danger colours and their backgrounds.
- **Activities** — the ten activity colours, each with an accent and a
  background.
- **Placement hints** — the five "better" and five "worse" hint levels shown
  while dragging activities.
- **Constraint violations** — the low, medium and high soft-violation colours.
- **Code editor** — background, comments, keywords, numbers and types used in
  the constraint editor.

The editor helps you check contrast so text stays readable. If a palette gets
confusing, use **Reset to defaults** in the Appearance section.

### Icons

Choose how toolbar and interface icons are drawn:

- **Match colour scheme** — picks the icon set that suits the current scheme.
- **Dark icons**
- **Light icons**

## Text

### Font size

Use the **−** and **+** buttons or the slider to change the interface text
size between **90%** and **180%**, in 10% steps. The current percentage is
shown next to the slider. The whole interface, including panels and the
schedule grid, scales with it.

### Font

Pick the font used throughout the application:

| Font | Notes |
| --- | --- |
| **Default** | Inter, a clean interface font |
| **Atkinson Hyperlegible** | Designed for readers with low vision; distinguishes similar letter shapes |
| **OpenDyslexic** | Designed to reduce letter confusion for readers with dyslexia |

### Preview

The **Preview** row shows a small sample schedule drawn with your current text
settings, so you can judge readability before returning to a project.

## Motion

The **Motion effects** switch controls animations and sliding panels. By
default it follows your operating system's "reduce motion" setting; once you
change it here, your choice is kept for ROCTUS.

Turn motion effects off if transitions distract you; the application remains
fully usable without them.

## Keyboard

### Show focus outline

Choose how the focus ring around the active button or field is displayed:

- **When using the keyboard** — shows the outline while navigating with the
  keyboard, keeps it out of the way for mouse use.
- **Always** — always shows the outline.

### Shortcuts

The shortcuts editor lists every shortcut in the application, grouped into
**App**, **Project** and **Schedule**. Use the **Search** box to filter by
name or by keys — for example, type `sidebar` or `Ctrl+B`.

To change a shortcut:

1. Find its row and click **Change**.
2. Press the new key combination, or press **Esc** to cancel.

A message below the search box confirms the change or explains why the keys
cannot be used:

- A shortcut must use **Ctrl** (or **Cmd** on macOS) or **Alt** with the key,
  so typing and navigation keep working. Function keys, **Esc**,
  **Backspace** and **Delete** are also allowed on their own.
- Combinations reserved for standard editing (**Mod+C**, **Mod+V**, **Mod+X**,
  **Mod+A**, **Mod+Q**, **Mod+W**) cannot be assigned.
- If another shortcut already uses the combination, ROCTUS tells you which
  one; change that shortcut first.

Open the **⋯** menu on a row to **Turn off** a shortcut or go **Back to** its
default keys. **Reset all shortcuts** restores every default at once. Changed
shortcuts are marked "changed".

See [Command palette and keyboard shortcuts](command-palette.md) for the full
table of default shortcuts.

## Projects

The **Projects** section is loaded from the ROCTUS backend. It controls
automatic saving of the project you are editing.

### Autosave

The **Autosave** switch turns automatic version saving on or off. When it is
on, ROCTUS saves a version of the open project once you stop editing for the
configured number of seconds. Set that delay next to **after ... seconds**.

If the switch is off, the delay field is hidden. Autosave versions appear in
the **Versions** menu in the project top bar, alongside manual versions and
solver proposals.

### Time between autosaves

**Time between autosaves** sets the shortest wait between two autosaves. It
prevents a long sequence of small pauses and edits from creating many nearly
identical versions. Set it next to **at least ... seconds**.

Each setting shows **Saving...** while it is being stored, then **Saved** for a
moment, or an error message if the backend rejects the value. Use **Reset to
defaults** in the Projects section to return both values to their defaults.

:::tip

If the Projects section shows an error, check that the ROCTUS backend is
running and try again. See [Troubleshooting](troubleshooting.md) and
[Command palette and keyboard shortcuts](command-palette.md) for related
controls.

:::
