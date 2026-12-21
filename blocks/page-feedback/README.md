# page-feedback

Custom block: binary page-rating bar.

## Authoring (Document Authoring)

Model: `standalone`

Single block table, one column:

| page-feedback |
| --- |
| How is your experience with this page? |
| Thank you for your feedback. *(optional; or a `/fragments/...#_dnb` link loaded after the vote)* |

The thumbs-down / thumbs-up buttons are generated. A vote sets `data-vote` on the block, reveals row 2 and dispatches a bubbling `page-feedback` event (`detail.vote` is `up` or `down`).

## Supported variations

No variations.

## Universal Editor fields

N/A (Document Authoring project)
