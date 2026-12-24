---
title: Command palette and keyboard shortcuts
---

The command palette is a searchable list of every action available on the
screen you are looking at. Instead of hunting through menus, press **Mod+K**,
type a few letters and press **Enter**.

**Mod** means **Ctrl** on Windows and Linux, and **Cmd** on macOS. Where this
manual writes `Mod+K`, Windows and Linux users press `Ctrl+K` and macOS users
press `Cmd+K`.

## Using the command palette

1. Press **Mod+K** anywhere in a project, or choose **View → Find a
   command...** from a menu.
2. Type one or more words from the command's name or menu, for example:

   | Type | Finds |
   | --- | --- |
   | `solver` | **Run solver...** |
   | `labels` | **Labels** |
   | `relations` | **Relations** |
   | `export` | **Export** |
   | `sidebar` | **Show or hide the sidebar** |
   | `undo` | **Undo** |

   Every word you type must appear in the command's menu name or label. The
   search is not case-sensitive.
3. Use **↑** and **↓** to move through the results, or point at one with the
   mouse.
4. Press **Enter** to run the highlighted command, or click it.
5. Press **Esc** or click outside the palette to close it.

A shortcut, when a command has one, is shown on the right of its row. Commands
that cannot run on the current screen, or that are temporarily unavailable,
appear greyed out and are skipped. The palette never lists **Find a
command...** itself.

:::tip

The palette searches all open commands at once. If you are unsure where a
setting or action lives, open the palette and type what you want to do.

:::

## Default keyboard shortcuts

These are the default shortcuts in ROCTUS. You can change, turn off or reset
any of them in [Settings → Keyboard](settings.md#keyboard).

### App

| Action | Shortcut |
| --- | --- |
| Open settings | `Mod+,` |
| Go to the home page | `Mod+Shift+H` |
| Find a command | `Mod+K` |

### Project and model

| Action | Shortcut |
| --- | --- |
| Undo the last action | `Mod+Z` |
| Redo the last undone action | `Mod+Shift+Z` |
| Show or hide the sidebar | `Mod+B` |
| Go to the schedule | `Mod+1` |
| Go to activities | `Mod+2` |
| Go to resources | `Mod+3` |
| Go to groups | `Mod+4` |
| Go to time | `Mod+5` |
| Go to labels | `Mod+6` |
| Go to attributes | `Mod+7` |
| Go to relations | `Mod+8` |
| Go to constraint types | `Mod+9` |
| Go to constraints in this schedule | `Mod+0` |
| Previous schedule | `Alt+↑` |
| Next schedule | `Alt+↓` |
| Run the solver | `Mod+Enter` |

### Schedule

| Action | Shortcut |
| --- | --- |
| Previous week or day | `Alt+←` |
| Next week or day | `Alt+→` |
| Go to today | `Alt+T` |
| Go to the best free slot for the selected activity | `Alt+S` |
| Show the details of the selected activity | `Mod+I` |
| Move the selected activity back to Unplaced | `Backspace` |
| Unselect the activity | `Esc` |

## Commands without a default shortcut

The following commands are available from menus and the command palette, but
have no default keys. You can give them one in
[Settings → Keyboard](settings.md#keyboard).

| Menu | Command |
| --- | --- |
| File | Save, Versions |
| File | Import into project..., Export, Restore from backup... |
| File | Duplicate project, Save as template... |
| Edit | Edit activity, Lock in place |
| View | Calendar, Overview by resource |
| View | Show problems |
| View | Christmas mode |
| Schedule | New schedule, Rename schedule, Duplicate schedule |
| Schedule | Export as CSV, Export as iCal |
| Schedule | Unplace everything |

## Learning shortcuts from the interface

- Hover a button in the top bar or sidebar: its tooltip shows the shortcut in
  parentheses, such as **Settings (Ctrl+,)**.
- The **Undo** and **Redo** tooltips name the action that will be undone or
  redone.
- Titles in the constraint pane and the schedule side panels show shortcuts on
  buttons that have them.
- Open **Mod+K** at any time to see the shortcut for every available command
  next to its name.
- **View → Christmas mode** is a check command that switches the seasonal
  theme on and off. It applies the pine and cranberry palette, snowfall,
  Larry's sleigh flyby when the solver runs, parachuting gifts and a Santa hat
  on the logo. Five quick clicks on the logo also toggle it. It has no default
  shortcut; assign one in [Settings → Keyboard](settings.md#keyboard) if you
  like. Effects are skipped while reduce motion is on; see
  [Settings → Christmas mode](settings.md#christmas-mode).

:::note

Shortcuts are ignored while you are typing in a text field, except for **Cmd**
or **Ctrl** combinations. This lets you type plain letters and use arrow keys
normally in editors and inputs.

:::
