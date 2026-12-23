---
title: Getting started
---

To create your own schedule, you will need activities, resources, labels and, of course, a time layout. We supply our own demo project so you can explore how all of these interact in a schedule. Simply run from the root folder:

 - 'node frontend/scripts/make-demo-project.mjs'

To run the application itself, run from the root:

 - cd frontend
 - npm run tauri:dev 

In case of any errors and the old local database needs to be refreshed, try running:

 - mv ~/.roctus/data ~/.roctus/data-old

Now, back to the application itself. Opening it you will be prompted with the main screen. 


![titleScreen](../images/mainScreen/titleScreen.png)

Here you can access old projects, create new ones from scratch or a template, or import the project/template yourself. Let's create an empty project for now:


![MainPage](../images/mainScreen/MainPage.png)

From here, we will guide you through every component required to make your own schedule. We suggest you check out every guide component before finishing up with "Schedule", where we will assemble said components.

:::tip[Hot tips]

 - Settings allows you to customize the project to your liking visually and functionally
 - Checking out the top black bar buttons shows you useful shortcuts for the project.

:::

