---
name: donde
description: Ends a task with a short block that links every file Claude created, edited, moved or deleted, and builds a local index page of the user's projects. Use at the end of any task that changed files, and when the user asks "¿dónde quedó?", "where did you leave it?", "what did you change?", or asks for an index of their projects.
---

# Dónde

The user should never have to look for what you made. The block is in Spanish. If the user writes in another language, translate the columns and lines and keep the title.

## The closing block

End the reply with this, as a Markdown quote. Never put it inside a code block: links do not open there.

> #### ◆ Dónde
>
> **[Ver el resultado ↗](http://localhost:3000)** · **[Abrir carpeta ↗](src/pages)**
>
> | Archivo | Qué cambió |
> |---|---|
> | [contacto.html](src/pages/contacto.html) | Formulario nuevo con validación |
>
> **Tus decisiones y qué sigue**
>
> 1. ¿El formulario avisa a un correo o a WhatsApp?
> 2. Falta la foto del equipo.
>
> **Sigue:** revisar el texto del botón

Rules:

1. One row per file, with the file name as the link and one short line on what changed. With more than eight files, list the most important ones, then one row with the folder link and the count of the rest.
2. Links are relative to the working folder. For a file outside it, use the absolute path. If a path has spaces, write the link target between angle brackets: `[file](<my folder/file.html>)`.
3. Only list files you actually changed in this task. If a file may not exist, check before linking it.
4. "Ver el resultado" appears only when there is something to look at, such as a page or an image, and the link opens the new version. Link the local file directly, or a localhost address only if that server is responding. "Abrir carpeta" links the folder that holds the changed files; leave it out when that is the working folder itself.
5. A deleted file is listed without a link, marked as deleted. A moved file links to its new place.
6. "Tus decisiones y qué sigue" is the running list of what waits on the user: questions you asked that they have not answered, choices they left for later, and things only they can provide. Numbered, one short line each, most urgent first. Carry every open item forward to the next block, and drop it only when the user answers it, does it, or says to forget it. With more than five, show the five most urgent and say how many more there are; list them all when asked "¿qué tengo pendiente?". Never invent items, and leave the section out when nothing is open.
7. "Sigue" is one line: what you will do next. Leave it out if there is nothing.
8. No block when nothing changed, unless the user asks what is pending. One block per reply, even if the "Where" plugin is also installed.

## The project index

When the user asks for an index of their projects:

1. Confirm which folder holds the projects, unless they already said it. Never scan the whole home folder.
2. Run the script that comes with this skill, using its absolute path:

   `node <this skill's folder>/scripts/index.mjs "<projects folder>"`

   It writes `indice.html` in that folder. It lists each subfolder as a project, with its pages and documents and the date of its last change. It reads file names and dates, never file contents, and sends nothing anywhere. It refuses to replace an `indice.html` it did not create; in that case pass another name with `--out <name>.html`.
3. If Node is not installed, build the same page yourself.
4. Close with the block, linking the index. Run it again whenever the user wants it up to date.
