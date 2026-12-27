# Example addon for sw8shop

The smallest complete addon of [sw8shop](https://github.com/sw8shop/sw8shop): one action, which agents and the panel can
run, and one panel. Copy it to begin your own. It needs no build and runs on macOS and Windows.

An addon runs on the computer with all the rights of the user. Install only those that you trust.

| File | What it is |
| --- | --- |
| [`package/sw8shop-addon.toml`](package/sw8shop-addon.toml) | The manifest: the name, the version, the actions, and what agents learn about it |
| [`package/ui/mod.json`](package/ui/mod.json) | The title of the panel |
| [`package/ui/main.js`](package/ui/main.js) | The panel |

## Make your own

1. On GitHub, choose **Use this template**, or copy this folder.
2. In the manifest, change `id`, `name`, `description` and `guide`. The `id` is the addon's name in commands. Use small
   letters, and none of an addon that you have.
3. Change the action and the panel. An addon can also have only one of the two: without `package/ui` it has no panel.

## Try it

`shop` is the name of a project of yours.

```sh
sw8shop addon install ./package
sw8shop addon enable example --project shop
sw8shop project on shop
sw8shop addon run --project shop example computer
```

Put `--project` before the addon's name: the words after the action go to the action.

The window shows the panel as a tab of the project. After each change, give the manifest a new `version` and install the
folder again: sw8shop refuses other content under a version that it knows.

To take it away again:

```sh
sw8shop addon uninstall example --everywhere
```

## Give it to others

Publish the repository. Others clone it and install its `package` folder in the same way. Everything in that folder is
copied at the install, so keep the source of a program outside it, and put the built program into `package/bin`.

[Write an addon](https://sw8shop.com/docs/addons/write/) describes everything that a manifest and a panel can do.

## Licence

[MITNC-1.0](LICENSE), also called MIT + NO CLAUDE. An addon that you make from this one can add terms of its own, but
Section 2 of this licence stays with it.
