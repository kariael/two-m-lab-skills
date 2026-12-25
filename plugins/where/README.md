# Where

At Two M Lab we would ask Claude for something, then go looking for the file. We made this to fix it: every task that changes files ends with a block like this one:

> #### ◆ Where
>
> | File | What changed |
> |---|---|
> | contact.html | New form with validation |
> | styles.css | Button color |
>
> **Your decisions and what is next**
>
> 1. Should the form notify an email or WhatsApp?
> 2. The team photo is missing.
>
> **Next:** review the button text

Each file is a link: one click and it opens.

The list keeps whatever you have not answered yet. It comes back in every block until you do, so nothing gets lost between messages.

It also builds an index of your projects. Ask for it like this: "Make an index of the projects in my Sites folder".

## Install in Claude Code

```
/plugin marketplace add kariael/two-m-lab-skills
/plugin install where@two-m-lab
```

Open a new session for it to start working.

## What it does on your computer

- When a session starts, it reminds Claude to close with the block. It is a fixed text: [hooks/rule.md](hooks/rule.md).
- The index reads file names and dates inside the folder you choose. It does not read their contents and sends nothing to the internet. It needs Node.

En español se llama [Dónde](../donde).

Made by Ariel Morales · [Two M Lab](https://twomlab.com) · MIT license
