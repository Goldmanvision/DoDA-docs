# Code Documentation Standard

Status: approved standard for the Unity-DoDA C# code (Ticket 31, GDD-1038, GDD-1039). It applies to the code under Assets/DoDA.
Editable source: source/code-documentation-standard.md. Generated output: pages/code-documentation-standard.html. Edit the Markdown source, not the HTML.

## Purpose

The code should explain what each type and member is for, so a reader does not have to infer it from the body. These rules were decided before the clean-up passes of Ticket 31 so that every assembly (Data, Gameplay, FoimsX and TestRoom) ends up in the same style. The clean-up changes comments and structure only. It does not change behavior.

## Summaries on types and members

- Every public and protected type and member in runtime and editor code has a /// summary. So does any internal type used by another assembly.
- A summary is one sentence that says what the member is for and, when it is not obvious, why it exists. It does not retell the body.
- Add param and returns elements only when the name and type leave the meaning unclear, for example a unit, a range or a special value.
- Use remarks for a design decision, and cite the register record that holds the decision (for example GDD-1032). The record is the source of the decision, not the comment.
- Private members get a comment only when the reason for them is not obvious.

## Fields and Inspector settings

- A field shown in the Inspector keeps a Tooltip that says what the setting does and what happens when it is raised or lowered, as the existing settings do. See [SerializeField](../../en/ScriptReference/SerializeField.html) and [HeaderAttribute](../../en/ScriptReference/HeaderAttribute.html) in the Unity scripting reference.
- A component that derives from [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html) states in its type summary how it is created, for example automatically when a scene starts or by adding it to an object.

## Tests

- Each test class has a summary that names the unit it tests.
- The test method name carries the behavior, in the form Subject_Condition_Result. A comment is added only for a non-obvious setup or an expected value that needs a reason.
- A /// summary on every test method is not required.

## Inline comments

- An inline // comment explains why, not what.
- No commented-out code stays in the repository.
- A comment may cite a ticket or register record to point at the decision. It does not narrate the history of the file.

## Logging

- Editor build and setup scripts may keep their [Debug.Log](../../en/ScriptReference/Debug.Log.html) messages, because they report what the script did.
- A runtime Debug.Log stays only when it reports an error or a condition that helps diagnose a problem. Each runtime call is reviewed one by one (GDD-1038).

## Repeated code

- Code that is needed in two places lives in one helper. Copying more than a few lines from another file is a reason to extract a helper first.
- The extraction of the shared inventory grid code (Ticket 31, item 5) and the shared FoimsX build code (item 4) follow this rule.

## Limits of this page

- Links to the Unity Manual and Scripting API point to the installed copy under the sibling en directory and explain Unity features. They are not evidence of a DoDA design decision.
- This page sets a style. It does not decide any game design.
