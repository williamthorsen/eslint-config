---
name: upgrade-lint-packages
description: Turn the available upgrades of this repo's lint packages into a filed ticket and an implementation plan, with every rule that an upgrade adds, removes, or changes listed for a decision. Use when asked to upgrade the lint packages, plugins, or configs of this repo.
user-invocable: true
---

# Upgrade lint packages

Find the upgrades available to the packages that supply this repo's lint rules, and file a ticket and an implementation plan for them. The skill does not perform the upgrade: The upgrade runs in the ticket's worktree, from the plan.

An upgrade of a lint package changes what every consumer of the published configs gets. Each rule that an upgrade adds, removes, or changes therefore needs a decision to accept or decline it, whether or not this repo's own code violates the rule.

The skill does not take arguments. It never creates a branch, a worktree, or a commit, and it never passes `--write` to `nmr upgrade`.

## Scope

A package is in scope when `packages/typescript/package.json` names it under `dependencies` or `peerDependencies`. Its entry under `devDependencies`, which installs a peer in this repo, and its entry in the catalog of `pnpm-workspace.yaml` are upgraded with it. So is a `devDependencies` entry that is released in lockstep with it, such as `@typescript-eslint/rule-tester` with `typescript-eslint`.

Two of those packages are out of scope, because neither supplies a rule: `readyup` and `typescript`. `@tsconfig/strictest` is out of scope as well: The "Gotchas" section of `AGENTS.md` states how an upgrade of it is mirrored.

## Process

### 1. Read the available upgrades

From the repo root, run `pnpm exec nmr upgrade` and `pnpm exec nmr upgrade major` with `NMR_COMMAND_VERBOSITY=full`, and read every row of both reports. Keep the rows whose package is in scope. `taze.config.ts` declares the ceilings that hold a package below its latest version; treat each as deliberate.

When neither report contains a row in scope, report that the lint packages are current, and stop.

### 2. Assess, triage, and plan

Apply steps 1–4 of the `upgrade-dependencies` skill to the rows in scope.

That skill's step 4 ("Scope") decides how many pull requests the upgrades need. Each pull request gets a ticket of its own, and steps 3 and 4 below run once per ticket.

### 3. List the rule changes

For each upgrade, read the changelog of every release between the installed version and the target, through the channels that `upgrade-dependencies` lists under "Resolving specifics". List each rule that the upgrade adds, removes, renames, or changes, with:

- the release that changes it, and what changes: the rule's existence, its default options, its behavior, or its membership of a preset
- the preset that enables it, read from the preset's source in the target version when the changelog does not name it
- whether a config under `packages/typescript/src/configs/` extends that preset or sets the rule itself, and so whether consumers get the change

A preset that a config already extends is a collection that the config already accepts.

A package under `dependencies` reaches consumers at the version that this repo declares, so its rule changes take effect with the release. A package under `peerDependencies` reaches a consumer at the version that the consumer installs: The upgrade of its `devDependencies` entry changes what this repo tests against, and its rule changes reach consumers only when the peer range's floor rises. State which case each upgrade is, and propose a higher floor only when a config needs the newer version.

Report a release whose changelog is missing, or does not state its rule changes, as unverified. Never report it as unchanged.

### 4. Confirm once, then file

Compose the ticket and the plan in the conversation, and do not save either.

**The ticket.** Its title is `Upgrade lint packages`, narrowed to the package when the ticket covers one upgrade. Its body states the upgrades, each with its installed and target versions, and the rule changes from step 3 whose effect reaches consumers. Its acceptance criteria are that each upgrade is applied, that each listed rule change has a recorded decision, and that the checks of "Definition of done" in `AGENTS.md` pass.

**The plan.** Write it in the plan template of the `plan` skill. Its tasks follow the execution order and the commit granularity that step 4 of `upgrade-dependencies` decided, and it states these as rules for every task:

- Steps 5–6 of `upgrade-dependencies` apply.
- A version that two or more packages share is declared in the catalog of `pnpm-workspace.yaml`, not in each `package.json`.
- Fix every lint violation that an upgrade surfaces. Disabling or reconfiguring a rule, at the call site, in its file, or across the repo, is the exception, and it needs a stated reason.
- Accept a modification of a rule that a config already enables.
- Accept a new rule when it joins a preset that a config already extends. Decide any other new rule on its merits.
- Decline a change by setting the rule in the config that would otherwise inherit it, with a comment that states the reason.
- Record each decision on a rule change in the pull request's description: the rule, the change, and whether it was accepted.
- Take each commit's work type from the "Work types" table in `docs/versioning-and-changelog.md`. An upgrade that changes a rule for consumers is typed for that change, such as `feat` for a newly enabled rule, and not as `deps`.

The plan also lists the rule changes from step 3 in full, the unverified releases among them, and each ceiling with its reason.

Show the ticket and the plan together and ask for one confirmation. On a clear affirmation, invoke the `create-ticket` skill with the plan in the conversation, so that it saves the plan beside the ticket and posts it on the ticket. The developer's affirmation also answers that skill's own confirmation of the ticket's body.

End by reporting each ticket's reference, and name `start-ticket`, invoked without arguments in the ticket's worktree, as the way to start the upgrade.
