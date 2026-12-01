# Book Titles Catalog

Status: WIP. This page records the structure of the `book_titles.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\book_titles.csv` |
| SHA256 | `56173D3A2C0682710AEFECD6A55E1719173FD654A2F88B321A9D0DF38ABFB772` |
| Size | 1648 bytes |
| Columns | 6 |
| Data rows | 23 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `book_id` |
| 2 | `title` |
| 3 | `author` |
| 4 | `notes` |
| 5 | `sort_order` |
| 6 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 23 |

## Reviewed findings

Status: source-supported review findings (record DR-060). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [book_titles.csv review](workbench-data-review.html#book-titles-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/book_titles.csv (working-copy SHA256 56173D3A2C0682710AEFECD6A55E1719173FD654A2F88B321A9D0DF38ABFB772; 1648 bytes; 23 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (6): book_id, title, author, notes, sort_order, active. All rows are active false. There is no source_reference column.
- Rows: BOOK_001 to BOOK_023 with no gaps, sort 10 to 230. 13 authors: Keaton Sting and Tanya Fescano have four titles each (Fescano: the Mike Toughman novels), Lewis White and Dr. Reyna Khan have three each, and nine authors have one each. Only BOOK_023 has a note (a foreword credit to Keaton Sting).
- The file is a name list only: no genre, stat effect, training effect, rarity, price or place columns, so books have no mechanical effect in this file.
- REC_READ_BOOKS (any visit gives the agent a book if they have none) and REC_BUY_BOOKS (pick out books) do not reference a book_id, so how a title is chosen (random or by choice) is not defined. Whether an agent holds a book, how many, and whether one can be read again is not shown in any file reviewed.
- BOOK_019 to BOOK_021 are dream-themed titles; no mapping to the occult or paranormal capabilities is shown. BOOK_010 has profanity in its title; whether that suits the intended rating is a design question.
- Format: CRLF; only the one title containing a comma is quoted; apostrophes inside titles are unquoted.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
