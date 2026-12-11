# skipeval
A script to automate lecturer evaluation on the GCTU SIP instead of spending 20 minutes plus cycling through excellent, good and whatever.

** Why fill that long list manually just to see IC ,X and F in your results when you can automate it? **

## Quick start
1. Open the [evaluation]([google.com](https://gctusip.gctu.edu.gh/#/courses/evaluation)) form.
2. Open your browser's Console.
### Google Chrome, Microsoft Edge, Brave, Opera

- **Windows / Linux:** press `Ctrl + Shift + J`
- **Mac:** press `Cmd + Option + J`
- Or right-click anywhere on the page → **Inspect** → click the **Console** tab.

The first time you paste code, the browser may block it and ask you to type `allow pasting`. Type it, press Enter, then paste the script again.

3. Copy everything in [`eval.js`](eval.js) and paste it into the Console.
4. Press **Enter**.
5. Wait until the Console prints `found X dropdowns, filled X, failed 0`. The page will scroll through the questions while it works.
6. Scroll through the form, fix anything you want to change (especially the lecturer name), then **Submit**.



## FAQ
Will this work on a phone?

-NO.

Will my account get flagged?

-NO.
