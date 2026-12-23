---
title: Time
---

## What is time?

Three related ideas define when activities can take place:

- A **time frame** is the temporal scope covered by a project. It may cover a
  continuous or non-contiguous set of periods and may be structured according
  to recurring or calendar-based divisions of time.
- A **time slot** (or *period*) is a pre-defined block of time used to arrange
  activities, as opposed to arbitrary hours and minutes.
- A **time slot layout** is a division of available time into fixed, bounded,
  but not necessarily continuous periods.

Defining all of these is necessary to build the foundation of your schedule,
upon which you will assemble all components.

:::note

A project needs a saved time frame before it can have a schedule. Until then,
**+ new** under **Schedules** in the sidebar is disabled and offers a shortcut
to the **Time** screen.

:::

## Creating a time frame

The time frame decides which days exist in your timetable. It is edited on the
**Time** screen.

1. Open **Time** from the sidebar, or press **Mod+4**.
2. In the left panel, find the **Time frame** card and click **Edit**.
3. Choose one of the three kinds of time frame described below. You can
   switch between them freely while the frame is being edited.
4. Configure the days you want. Use **Done** when finished.
5. Click **Save** at the top right of the Time screen. The header shows
   **Unsaved changes** while you have edits and **Saved at HH:MM** after a
   successful save. **Reset** discards unsaved changes and goes back to the
   last saved set-up.

The first time you save a time frame in a new project, ROCTUS also creates the
project's first schedule for you.

### Date range

![TimeFrameDataRange](../../../images/timeScreen/TimeFrameDataRange.png)

Use a **Date range** when the timetable follows real calendar dates, such as a
school term.

- Click the **first day**, then the **last day** of the range in the calendar.
- **Right-click** any day between them to leave that day out (for example a
  public holiday or an in-service day). Right-click it again to put it back.
- The selected range is shown to the right of the calendar. The arrow buttons
  shift the whole range backwards or forwards by its own length, so you can
  move a one-week range to the previous or next week easily.
- A date range can cover at most one year (366 days).

### Days of the week

![timeFrameDaysWeek](../../../images/timeScreen/timeFrameDaysWeek.png)

Use **Days of the week** when the timetable repeats by week rather than by
calendar dates, such as a generic two-week rota.

- **Click one day, then another** to pick all the days between them. Do this
  again to add another block.
- Clicking a block that is already picked unpicks it.
- **Right-click** a single day to pick or unpick just that day.
- **Clear** removes all picked days.
- The summary shows how many days and weeks are selected, for example
  "12 days over 3 weeks".
- A time frame can span up to 52 weeks. Every week must have the same days
  picked, starting from week 1 — you cannot pick different weekdays in
  different weeks. If the pattern is not consistent, ROCTUS says so before
  saving.

### Duration

![TimeFrameDuration](../../../images/timeScreen/TimeFrameDuration.png)

Use **Duration** when you only care about a number of generic days rather than
real dates or weekdays.

- Enter the **Duration** in days (1 to 366).
- Enter the days to exclude in **Exclude**, separated by commas, for example
  `5, 8` to skip the fifth and eighth day.
- Open **Advanced** to set a different **Start day** and **End day**. Changing
  the start day keeps the duration the same by moving the end day with it.
- A duration frame uses the same slots every day. Layouts for a duration
  frame have one column, "Every day".

### Finishing the time frame

Click **Done** to close the frame editor and return to the layout sheet. Then
click **Save** to store the time frame.

:::tip

Choices of kind are not interchangeable after saving. A saved frame keeps its
type: you cannot switch a saved **Date range** to **Days of the week** or
**Duration**, or the other way around. While the frame is still being edited
you can switch freely. If you need the other type after saving, create a new
project or restore a version saved before the change.

:::

## Creating and editing layouts

![timeBasic](../../../images/timeScreen/timeBasic.png)

At first, ROCTUS supplies three layouts you can use as they are or modify:

| Layout | Slots |
| --- | --- |
| **Lectures** | 105-minute slots at 08:45, 10:45, 13:30 and 15:30, Monday to Friday |
| **Hourly classes** | 60-minute slots from 08:00 to 16:00, Monday to Friday |
| **Saturday mornings** | 120-minute slots at 09:00 and 11:00 on Saturday |

Select a layout from the list under **Layouts** to open it, or click **New
layout** to start from an empty sheet. The name at the top of the sheet is an
editable text field. Use the **⋯** menu at the top right of a layout to delete
it.

![timeLayout](../../../images/timeScreen/timeLayout.png)

Here you can model your own time slots:

- **Drag over empty cells** to select a range of time. In the panel on the
  right, click **Make 1 slot** to cover the selection with one slot, or **Fill
  with N min slots** to divide it into slots of the layout's slot length.
  **Clear cells** removes slots from the selected range.
- **Click a slot** to select it. You can type a new **Start** and **End** time
  and click **Change times**, or click **Delete slot** to remove it.
- **Drag a slot** to move it, including to another day. Drag its top or bottom
  edge to resize it. **Double-click a slot** to split it in two; drag the line
  between two slots to move the split, and double-click the line to join them
  again.
- On the right, **Slot length** sets the default length in minutes used when
  filling selections. Under **Advanced**, **Snap to** sets how finely
  selecting and dragging snap to the grid, from 1 minute. It starts at the
  finest step the existing slots need.

For non-Duration frames, the sheet shows one column per weekday. Turn on
**Same slots every day** to edit one column and copy it to every day; turn it
off to give each weekday its own slots. A Duration frame always uses a single
"Every day" column; if an older layout has per-weekday slots, ROCTUS offers a
button to copy one weekday's slots to every day.

### Comparing layouts

At the top of the sheet, open **Compare** and tick the other layouts you want
to see behind the open one. They are drawn faintly in their own colours so you
can line up slots across layouts.

| Lectures | New layout |
| --- | --- |
| ![compareLectures](../../../images/timeScreen/compareLectures.png) | ![compareNewLay](../../../images/timeScreen/compareNewLay.png) |

In the picture above, the new layout on the right is compared with the
Lectures layout on the left.

### Limiting a layout to dates

For a **Date range** time frame, each layout can apply to the whole frame or
only to chosen dates.

![weeklyFrameDateCustomization](../../../images/timeScreen/weeklyFrameDateCustomization.png)

Scroll to the **Used on** section below the slot sheet. The heading shows
whether the layout applies to the whole time frame or to a list of date
ranges. Use the calendar to pick a period inside the time frame, then:

- Click **Only use on ...** (or **Also use on ...** when periods already
  exist) to add that date range.
- Click the **×** on a date chip to remove that range.
- Click **Use on the whole time frame** to clear all date limits.

The slots repeat every week. To use different slots in another week, create a
separate layout and limit each layout to its own dates. If a layout is limited
only to dates outside the time frame, ROCTUS reports an error and will not
save it.

### Saving layouts

Changes to layouts stay local until you click **Save** at the top right of the
Time screen; the same **Save** stores the time frame and all layouts together.
**Reset** restores the last saved set-up. If a layout or the frame is invalid,
the reason is shown above the layout or under the time frame editors.

:::tip

Play around with layouts and slots, then open the schedule to see which days
and times are available. You can always return to **Time**, adjust the
layouts and save again as long as the kind of time frame stays the same.

:::
