# Dónde

En Two M Lab le pedíamos algo a Claude y luego había que buscar dónde lo había dejado. Hicimos esto para resolverlo: cada tarea que cambia archivos termina con un bloque como este:

> #### ◆ Dónde
>
> | Archivo | Qué cambió |
> |---|---|
> | contacto.html | Formulario nuevo con validación |
> | estilos.css | Color del botón |
>
> **Tus decisiones y qué sigue**
>
> 1. ¿El formulario avisa a un correo o a WhatsApp?
> 2. Falta la foto del equipo.
>
> **Sigue:** revisar el texto del botón

Cada archivo es un link: un clic y lo abres.

La lista guarda lo que quedó sin responder. Aparece en cada cierre hasta que lo contestas, para que no se te pase entre tantos mensajes.

También arma un índice de tus proyectos. Pídelo así: «Haz un índice de los proyectos que tengo en la carpeta Sitios».

## Instalar en Claude Code

```
/plugin marketplace add kariael/two-m-lab-skills
/plugin install donde@two-m-lab
```

Abre una sesión nueva para que empiece a funcionar.

## Qué hace en tu computadora

- Al abrir una sesión, le recuerda a Claude que cierre con el bloque. Es un texto fijo: [hooks/rule.md](hooks/rule.md).
- El índice lee nombres y fechas de archivos dentro de la carpeta que tú digas. No lee su contenido y no manda nada a internet. Necesita Node.

## In English

Every task that changes files ends with a block linking each file Claude touched. It can also build a local index page of your projects. For the version in English, install [Where](../where).

Hecho por Ariel Morales · [Two M Lab](https://twomlab.com) · Licencia MIT
