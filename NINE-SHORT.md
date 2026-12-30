# 999999 cannot buy one call

One paid call costs `1000000` units, which is `0.01` WAX at 8 decimals.

| Vault | Need | Paid credits already | Plan |
| --- | --- | --- | --- |
| `999999` | `1` | `0` | `vault_empty` |
| `1000000` | `1` | `0` | `1` call, cost `1000000`, not sent |
| `1000000` | `2` | `1` | `1` call, not `2` |
| `1000000` | `33` | `0` | `bad_calls` |

One paid credit already on the account shrinks a need of `2` down to one more call. `32` is the largest need. `33` is refused. The transfer in the plan has `sent: false`.

This file does not send WAX to `orng.wax`.
