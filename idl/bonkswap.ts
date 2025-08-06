/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/bonkswap.json`.
 */
export type Bonkswap = {
    "address": "BSwp6bEBihVLdqJRKGgzjcGLHkcTuzmSo1TQkHepzH8p",
    "metadata": {
      "name": "bonkswap",
      "version": "0.1.1",
      "spec": "0.1.0",
      "description": "Created with Anchor"
    },
    "instructions": [
      {
        "name": "addSupply",
        "discriminator": [
          80,
          102,
          70,
          57,
          235,
          88,
          239,
          8
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool.token_x",
                  "account": "pool"
                },
                {
                  "kind": "account",
                  "path": "pool.token_y",
                  "account": "pool"
                }
              ]
            }
          },
          {
            "name": "farm",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    102,
                    97,
                    114,
                    109,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                }
              ]
            }
          },
          {
            "name": "tokenMarcoAccount",
            "writable": true
          },
          {
            "name": "tokenProjectFirstAccount",
            "writable": true
          },
          {
            "name": "tokenProjectSecondAccount",
            "writable": true
          },
          {
            "name": "adminMarcoAccount",
            "writable": true
          },
          {
            "name": "adminProjectFirstAccount",
            "writable": true
          },
          {
            "name": "adminProjectSecondAccount",
            "writable": true
          },
          {
            "name": "admin",
            "signer": true
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": [
          {
            "name": "supplyMarco",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          },
          {
            "name": "supplyProjectFirst",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          },
          {
            "name": "supplyProjectSecond",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          },
          {
            "name": "duration",
            "type": "u64"
          }
        ]
      },
      {
        "name": "addTokens",
        "discriminator": [
          28,
          218,
          30,
          209,
          175,
          155,
          153,
          240
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool.token_x",
                  "account": "pool"
                },
                {
                  "kind": "account",
                  "path": "pool.token_y",
                  "account": "pool"
                }
              ]
            }
          },
          {
            "name": "farm",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    102,
                    97,
                    114,
                    109,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                }
              ]
            }
          },
          {
            "name": "provider",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    114,
                    111,
                    118,
                    105,
                    100,
                    101,
                    114,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                },
                {
                  "kind": "account",
                  "path": "owner"
                }
              ]
            }
          },
          {
            "name": "ownerXAccount",
            "writable": true
          },
          {
            "name": "ownerYAccount",
            "writable": true
          },
          {
            "name": "poolXAccount",
            "writable": true
          },
          {
            "name": "poolYAccount",
            "writable": true
          },
          {
            "name": "ownerMarcoAccount",
            "writable": true
          },
          {
            "name": "ownerProjectFirstAccount",
            "writable": true
          },
          {
            "name": "ownerProjectSecondAccount",
            "writable": true
          },
          {
            "name": "tokenMarcoAccount",
            "writable": true
          },
          {
            "name": "tokenProjectFirstAccount",
            "writable": true
          },
          {
            "name": "tokenProjectSecondAccount",
            "writable": true
          },
          {
            "name": "owner",
            "writable": true,
            "signer": true
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": [
          {
            "name": "deltaX",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          },
          {
            "name": "deltaY",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          }
        ]
      },
      {
        "name": "closePool",
        "discriminator": [
          140,
          189,
          209,
          23,
          239,
          62,
          239,
          11
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool.token_x",
                  "account": "pool"
                },
                {
                  "kind": "account",
                  "path": "pool.token_y",
                  "account": "pool"
                }
              ]
            }
          },
          {
            "name": "farm",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    102,
                    97,
                    114,
                    109,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                }
              ]
            }
          },
          {
            "name": "tokenMarcoAccount",
            "writable": true
          },
          {
            "name": "tokenProjectFirstAccount",
            "writable": true
          },
          {
            "name": "tokenProjectSecondAccount",
            "writable": true
          },
          {
            "name": "poolXAccount",
            "writable": true
          },
          {
            "name": "poolYAccount",
            "writable": true
          },
          {
            "name": "buybackXAccount",
            "writable": true
          },
          {
            "name": "buybackYAccount",
            "writable": true
          },
          {
            "name": "admin",
            "writable": true,
            "signer": true
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": []
      },
      {
        "name": "createCustomFarm",
        "discriminator": [
          235,
          228,
          169,
          22,
          159,
          17,
          47,
          212
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool.token_x",
                  "account": "pool"
                },
                {
                  "kind": "account",
                  "path": "pool.token_y",
                  "account": "pool"
                }
              ]
            }
          },
          {
            "name": "farm",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    102,
                    97,
                    114,
                    109,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                }
              ]
            }
          },
          {
            "name": "tokenMarco"
          },
          {
            "name": "tokenMarcoAccount",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "account",
                  "path": "pool"
                },
                {
                  "kind": "account",
                  "path": "tokenMarco"
                }
              ]
            }
          },
          {
            "name": "creatorMarcoAccount",
            "writable": true
          },
          {
            "name": "creator",
            "writable": true,
            "signer": true
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "systemProgram",
            "address": "11111111111111111111111111111111"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": [
          {
            "name": "supply",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          },
          {
            "name": "duration",
            "type": "u64"
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      },
      {
        "name": "createCustomPool",
        "discriminator": [
          80,
          129,
          222,
          132,
          156,
          58,
          100,
          234
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "tokenX"
                },
                {
                  "kind": "account",
                  "path": "tokenY"
                }
              ]
            }
          },
          {
            "name": "inversePool",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "tokenY"
                },
                {
                  "kind": "account",
                  "path": "tokenX"
                }
              ]
            }
          },
          {
            "name": "provider",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    114,
                    111,
                    118,
                    105,
                    100,
                    101,
                    114,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                },
                {
                  "kind": "account",
                  "path": "creator"
                }
              ]
            }
          },
          {
            "name": "poolConfig",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    112,
                    111,
                    111,
                    108,
                    99,
                    111,
                    110,
                    102,
                    105,
                    103,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "tokenX"
          },
          {
            "name": "tokenY"
          },
          {
            "name": "poolXAccount",
            "writable": true,
            "signer": true
          },
          {
            "name": "poolYAccount",
            "writable": true,
            "signer": true
          },
          {
            "name": "creatorXAccount",
            "writable": true
          },
          {
            "name": "creatorYAccount",
            "writable": true
          },
          {
            "name": "creator",
            "writable": true,
            "signer": true
          },
          {
            "name": "instructions",
            "address": "Sysvar1nstructions1111111111111111111111111"
          },
          {
            "name": "admin",
            "writable": true
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "systemProgram",
            "address": "11111111111111111111111111111111"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": [
          {
            "name": "initialTokenX",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          },
          {
            "name": "initialTokenY",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "providerBump",
            "type": "u8"
          }
        ]
      },
      {
        "name": "createDualFarm",
        "discriminator": [
          42,
          180,
          103,
          138,
          206,
          43,
          208,
          98
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool.token_x",
                  "account": "pool"
                },
                {
                  "kind": "account",
                  "path": "pool.token_y",
                  "account": "pool"
                }
              ]
            }
          },
          {
            "name": "farm",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    102,
                    97,
                    114,
                    109,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                }
              ]
            }
          },
          {
            "name": "tokenMarco"
          },
          {
            "name": "tokenProjectFirst"
          },
          {
            "name": "tokenMarcoAccount",
            "writable": true,
            "signer": true
          },
          {
            "name": "tokenProjectFirstAccount",
            "writable": true,
            "signer": true
          },
          {
            "name": "adminMarcoAccount",
            "writable": true
          },
          {
            "name": "adminProjectFirstAccount",
            "writable": true
          },
          {
            "name": "admin",
            "writable": true,
            "signer": true
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "systemProgram",
            "address": "11111111111111111111111111111111"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": [
          {
            "name": "supplyMarco",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          },
          {
            "name": "supplyProjectFirst",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          },
          {
            "name": "duration",
            "type": "u64"
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      },
      {
        "name": "createFarm",
        "discriminator": [
          74,
          59,
          128,
          160,
          87,
          174,
          153,
          194
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool.token_x",
                  "account": "pool"
                },
                {
                  "kind": "account",
                  "path": "pool.token_y",
                  "account": "pool"
                }
              ]
            }
          },
          {
            "name": "farm",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    102,
                    97,
                    114,
                    109,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                }
              ]
            }
          },
          {
            "name": "tokenMarco"
          },
          {
            "name": "tokenMarcoAccount",
            "writable": true,
            "signer": true
          },
          {
            "name": "adminMarcoAccount",
            "writable": true
          },
          {
            "name": "admin",
            "writable": true,
            "signer": true
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "systemProgram",
            "address": "11111111111111111111111111111111"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": [
          {
            "name": "supply",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          },
          {
            "name": "duration",
            "type": "u64"
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      },
      {
        "name": "createPool",
        "discriminator": [
          233,
          146,
          209,
          142,
          207,
          104,
          64,
          188
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "tokenX"
                },
                {
                  "kind": "account",
                  "path": "tokenY"
                }
              ]
            }
          },
          {
            "name": "tokenX"
          },
          {
            "name": "tokenY"
          },
          {
            "name": "poolXAccount",
            "writable": true,
            "signer": true
          },
          {
            "name": "poolYAccount",
            "writable": true,
            "signer": true
          },
          {
            "name": "adminXAccount",
            "writable": true
          },
          {
            "name": "adminYAccount",
            "writable": true
          },
          {
            "name": "admin",
            "writable": true,
            "signer": true
          },
          {
            "name": "projectOwner"
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "systemProgram",
            "address": "11111111111111111111111111111111"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": [
          {
            "name": "lpFee",
            "type": {
              "defined": {
                "name": "fixedPoint"
              }
            }
          },
          {
            "name": "buybackFee",
            "type": {
              "defined": {
                "name": "fixedPoint"
              }
            }
          },
          {
            "name": "projectFee",
            "type": {
              "defined": {
                "name": "fixedPoint"
              }
            }
          },
          {
            "name": "mercantiFee",
            "type": {
              "defined": {
                "name": "fixedPoint"
              }
            }
          },
          {
            "name": "initialTokenX",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          },
          {
            "name": "initialTokenY",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      },
      {
        "name": "createPoolConfig",
        "discriminator": [
          35,
          169,
          128,
          194,
          191,
          226,
          198,
          6
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "poolConfig",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    112,
                    111,
                    111,
                    108,
                    99,
                    111,
                    110,
                    102,
                    105,
                    103,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "projectOwner"
          },
          {
            "name": "admin",
            "writable": true,
            "signer": true
          },
          {
            "name": "systemProgram",
            "address": "11111111111111111111111111111111"
          }
        ],
        "args": [
          {
            "name": "lpFee",
            "type": {
              "defined": {
                "name": "fixedPoint"
              }
            }
          },
          {
            "name": "buybackFee",
            "type": {
              "defined": {
                "name": "fixedPoint"
              }
            }
          },
          {
            "name": "projectFee",
            "type": {
              "defined": {
                "name": "fixedPoint"
              }
            }
          },
          {
            "name": "mercantiFee",
            "type": {
              "defined": {
                "name": "fixedPoint"
              }
            }
          }
        ]
      },
      {
        "name": "createProvider",
        "discriminator": [
          74,
          53,
          211,
          174,
          38,
          168,
          227,
          177
        ],
        "accounts": [
          {
            "name": "pool",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool.token_x",
                  "account": "pool"
                },
                {
                  "kind": "account",
                  "path": "pool.token_y",
                  "account": "pool"
                }
              ]
            }
          },
          {
            "name": "farm",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    102,
                    97,
                    114,
                    109,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                }
              ]
            }
          },
          {
            "name": "provider",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    114,
                    111,
                    118,
                    105,
                    100,
                    101,
                    114,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                },
                {
                  "kind": "account",
                  "path": "owner"
                }
              ]
            }
          },
          {
            "name": "poolXAccount",
            "writable": true
          },
          {
            "name": "poolYAccount",
            "writable": true
          },
          {
            "name": "ownerXAccount",
            "writable": true
          },
          {
            "name": "ownerYAccount",
            "writable": true
          },
          {
            "name": "owner",
            "writable": true,
            "signer": true
          },
          {
            "name": "systemProgram",
            "address": "11111111111111111111111111111111"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": [
          {
            "name": "tokenXAmount",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          },
          {
            "name": "tokenYAmount",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      },
      {
        "name": "createState",
        "discriminator": [
          214,
          211,
          209,
          79,
          107,
          105,
          247,
          222
        ],
        "accounts": [
          {
            "name": "state",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "admin",
            "writable": true,
            "signer": true
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "systemProgram",
            "address": "11111111111111111111111111111111"
          }
        ],
        "args": [
          {
            "name": "nonce",
            "type": "u8"
          }
        ]
      },
      {
        "name": "createTripleFarm",
        "discriminator": [
          154,
          26,
          180,
          145,
          18,
          201,
          135,
          171
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool.token_x",
                  "account": "pool"
                },
                {
                  "kind": "account",
                  "path": "pool.token_y",
                  "account": "pool"
                }
              ]
            }
          },
          {
            "name": "farm",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    102,
                    97,
                    114,
                    109,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                }
              ]
            }
          },
          {
            "name": "tokenX"
          },
          {
            "name": "tokenY"
          },
          {
            "name": "tokenMarco"
          },
          {
            "name": "tokenProjectFirst"
          },
          {
            "name": "tokenProjectSecond"
          },
          {
            "name": "tokenMarcoAccount",
            "writable": true,
            "signer": true
          },
          {
            "name": "tokenProjectFirstAccount",
            "writable": true,
            "signer": true
          },
          {
            "name": "tokenProjectSecondAccount",
            "writable": true,
            "signer": true
          },
          {
            "name": "adminMarcoAccount",
            "writable": true
          },
          {
            "name": "adminProjectFirstAccount",
            "writable": true
          },
          {
            "name": "adminProjectSecondAccount",
            "writable": true
          },
          {
            "name": "admin",
            "writable": true,
            "signer": true
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "systemProgram",
            "address": "11111111111111111111111111111111"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": [
          {
            "name": "supplyMarco",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          },
          {
            "name": "supplyProjectFirst",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          },
          {
            "name": "supplyProjectSecond",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          },
          {
            "name": "duration",
            "type": "u64"
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      },
      {
        "name": "forceWithdrawRewards",
        "discriminator": [
          214,
          35,
          143,
          68,
          97,
          248,
          101,
          241
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool.token_x",
                  "account": "pool"
                },
                {
                  "kind": "account",
                  "path": "pool.token_y",
                  "account": "pool"
                }
              ]
            }
          },
          {
            "name": "farm",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    102,
                    97,
                    114,
                    109,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                }
              ]
            }
          },
          {
            "name": "provider",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    114,
                    111,
                    118,
                    105,
                    100,
                    101,
                    114,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                },
                {
                  "kind": "account",
                  "path": "provider.owner",
                  "account": "provider"
                }
              ]
            }
          },
          {
            "name": "tokenMarcoAccount",
            "writable": true
          },
          {
            "name": "tokenProjectFirstAccount",
            "writable": true
          },
          {
            "name": "tokenProjectSecondAccount",
            "writable": true
          },
          {
            "name": "ownerMarcoAccount",
            "writable": true
          },
          {
            "name": "ownerProjectFirstAccount",
            "writable": true
          },
          {
            "name": "ownerProjectSecondAccount",
            "writable": true
          },
          {
            "name": "admin",
            "writable": true,
            "signer": true
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": []
      },
      {
        "name": "resetFarm",
        "discriminator": [
          47,
          77,
          233,
          117,
          118,
          55,
          61,
          113
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool.token_x",
                  "account": "pool"
                },
                {
                  "kind": "account",
                  "path": "pool.token_y",
                  "account": "pool"
                }
              ]
            }
          },
          {
            "name": "farm",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    102,
                    97,
                    114,
                    109,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                }
              ]
            }
          },
          {
            "name": "tokenMarcoAccount",
            "writable": true
          },
          {
            "name": "tokenProjectFirstAccount",
            "writable": true
          },
          {
            "name": "tokenProjectSecondAccount",
            "writable": true
          },
          {
            "name": "adminMarcoAccount",
            "writable": true
          },
          {
            "name": "adminProjectFirstAccount",
            "writable": true
          },
          {
            "name": "adminProjectSecondAccount",
            "writable": true
          },
          {
            "name": "admin",
            "writable": true,
            "signer": true
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": []
      },
      {
        "name": "swap",
        "discriminator": [
          248,
          198,
          158,
          145,
          225,
          117,
          135,
          200
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "tokenX"
                },
                {
                  "kind": "account",
                  "path": "tokenY"
                }
              ]
            }
          },
          {
            "name": "tokenX"
          },
          {
            "name": "tokenY"
          },
          {
            "name": "poolXAccount",
            "writable": true
          },
          {
            "name": "poolYAccount",
            "writable": true
          },
          {
            "name": "swapperXAccount",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "account",
                  "path": "swapper"
                },
                {
                  "kind": "const",
                  "value": [
                    6,
                    221,
                    246,
                    225,
                    215,
                    101,
                    161,
                    147,
                    217,
                    203,
                    225,
                    70,
                    206,
                    235,
                    121,
                    172,
                    28,
                    180,
                    133,
                    237,
                    95,
                    91,
                    55,
                    145,
                    58,
                    140,
                    245,
                    133,
                    126,
                    255,
                    0,
                    169
                  ]
                },
                {
                  "kind": "account",
                  "path": "tokenX"
                }
              ],
              "program": {
                "kind": "const",
                "value": [
                  140,
                  151,
                  37,
                  143,
                  78,
                  36,
                  137,
                  241,
                  187,
                  61,
                  16,
                  41,
                  20,
                  142,
                  13,
                  131,
                  11,
                  90,
                  19,
                  153,
                  218,
                  255,
                  16,
                  132,
                  4,
                  142,
                  123,
                  216,
                  219,
                  233,
                  248,
                  89
                ]
              }
            }
          },
          {
            "name": "swapperYAccount",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "account",
                  "path": "swapper"
                },
                {
                  "kind": "const",
                  "value": [
                    6,
                    221,
                    246,
                    225,
                    215,
                    101,
                    161,
                    147,
                    217,
                    203,
                    225,
                    70,
                    206,
                    235,
                    121,
                    172,
                    28,
                    180,
                    133,
                    237,
                    95,
                    91,
                    55,
                    145,
                    58,
                    140,
                    245,
                    133,
                    126,
                    255,
                    0,
                    169
                  ]
                },
                {
                  "kind": "account",
                  "path": "tokenY"
                }
              ],
              "program": {
                "kind": "const",
                "value": [
                  140,
                  151,
                  37,
                  143,
                  78,
                  36,
                  137,
                  241,
                  187,
                  61,
                  16,
                  41,
                  20,
                  142,
                  13,
                  131,
                  11,
                  90,
                  19,
                  153,
                  218,
                  255,
                  16,
                  132,
                  4,
                  142,
                  123,
                  216,
                  219,
                  233,
                  248,
                  89
                ]
              }
            }
          },
          {
            "name": "swapper",
            "writable": true,
            "signer": true
          },
          {
            "name": "referrerXAccount",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "account",
                  "path": "referrer"
                },
                {
                  "kind": "const",
                  "value": [
                    6,
                    221,
                    246,
                    225,
                    215,
                    101,
                    161,
                    147,
                    217,
                    203,
                    225,
                    70,
                    206,
                    235,
                    121,
                    172,
                    28,
                    180,
                    133,
                    237,
                    95,
                    91,
                    55,
                    145,
                    58,
                    140,
                    245,
                    133,
                    126,
                    255,
                    0,
                    169
                  ]
                },
                {
                  "kind": "account",
                  "path": "tokenX"
                }
              ],
              "program": {
                "kind": "const",
                "value": [
                  140,
                  151,
                  37,
                  143,
                  78,
                  36,
                  137,
                  241,
                  187,
                  61,
                  16,
                  41,
                  20,
                  142,
                  13,
                  131,
                  11,
                  90,
                  19,
                  153,
                  218,
                  255,
                  16,
                  132,
                  4,
                  142,
                  123,
                  216,
                  219,
                  233,
                  248,
                  89
                ]
              }
            }
          },
          {
            "name": "referrerYAccount",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "account",
                  "path": "referrer"
                },
                {
                  "kind": "const",
                  "value": [
                    6,
                    221,
                    246,
                    225,
                    215,
                    101,
                    161,
                    147,
                    217,
                    203,
                    225,
                    70,
                    206,
                    235,
                    121,
                    172,
                    28,
                    180,
                    133,
                    237,
                    95,
                    91,
                    55,
                    145,
                    58,
                    140,
                    245,
                    133,
                    126,
                    255,
                    0,
                    169
                  ]
                },
                {
                  "kind": "account",
                  "path": "tokenY"
                }
              ],
              "program": {
                "kind": "const",
                "value": [
                  140,
                  151,
                  37,
                  143,
                  78,
                  36,
                  137,
                  241,
                  187,
                  61,
                  16,
                  41,
                  20,
                  142,
                  13,
                  131,
                  11,
                  90,
                  19,
                  153,
                  218,
                  255,
                  16,
                  132,
                  4,
                  142,
                  123,
                  216,
                  219,
                  233,
                  248,
                  89
                ]
              }
            }
          },
          {
            "name": "referrer",
            "writable": true
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "systemProgram",
            "address": "11111111111111111111111111111111"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          },
          {
            "name": "associatedTokenProgram",
            "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
          },
          {
            "name": "rent",
            "address": "SysvarRent111111111111111111111111111111111"
          }
        ],
        "args": [
          {
            "name": "deltaIn",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          },
          {
            "name": "priceLimit",
            "type": {
              "defined": {
                "name": "fixedPoint"
              }
            }
          },
          {
            "name": "xToY",
            "type": "bool"
          }
        ]
      },
      {
        "name": "updateFees",
        "discriminator": [
          225,
          27,
          13,
          6,
          69,
          84,
          172,
          191
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool.token_x",
                  "account": "pool"
                },
                {
                  "kind": "account",
                  "path": "pool.token_y",
                  "account": "pool"
                }
              ]
            }
          },
          {
            "name": "admin",
            "writable": true,
            "signer": true
          },
          {
            "name": "programAuthority"
          }
        ],
        "args": [
          {
            "name": "newBuybackFee",
            "type": {
              "defined": {
                "name": "fixedPoint"
              }
            }
          },
          {
            "name": "newProjectFee",
            "type": {
              "defined": {
                "name": "fixedPoint"
              }
            }
          },
          {
            "name": "newProviderFee",
            "type": {
              "defined": {
                "name": "fixedPoint"
              }
            }
          },
          {
            "name": "newMercantiFee",
            "type": {
              "defined": {
                "name": "fixedPoint"
              }
            }
          }
        ]
      },
      {
        "name": "updatePoolConfig",
        "discriminator": [
          68,
          236,
          203,
          122,
          179,
          62,
          234,
          252
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "poolConfig",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    112,
                    111,
                    111,
                    108,
                    99,
                    111,
                    110,
                    102,
                    105,
                    103,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "projectOwner"
          },
          {
            "name": "admin",
            "writable": true,
            "signer": true
          },
          {
            "name": "systemProgram",
            "address": "11111111111111111111111111111111"
          }
        ],
        "args": [
          {
            "name": "lpFee",
            "type": {
              "defined": {
                "name": "fixedPoint"
              }
            }
          },
          {
            "name": "buybackFee",
            "type": {
              "defined": {
                "name": "fixedPoint"
              }
            }
          },
          {
            "name": "projectFee",
            "type": {
              "defined": {
                "name": "fixedPoint"
              }
            }
          },
          {
            "name": "mercantiFee",
            "type": {
              "defined": {
                "name": "fixedPoint"
              }
            }
          }
        ]
      },
      {
        "name": "updateRewardTokens",
        "discriminator": [
          249,
          236,
          71,
          74,
          104,
          58,
          225,
          28
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool.token_x",
                  "account": "pool"
                },
                {
                  "kind": "account",
                  "path": "pool.token_y",
                  "account": "pool"
                }
              ]
            }
          },
          {
            "name": "farm",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    102,
                    97,
                    114,
                    109,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                }
              ]
            }
          },
          {
            "name": "tokenMarcoAccount",
            "writable": true
          },
          {
            "name": "tokenProjectFirstAccount",
            "writable": true
          },
          {
            "name": "tokenProjectSecondAccount",
            "writable": true
          },
          {
            "name": "tokenMarco"
          },
          {
            "name": "newTokenMarcoAccount",
            "writable": true,
            "signer": true
          },
          {
            "name": "admin",
            "writable": true,
            "signer": true
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "systemProgram",
            "address": "11111111111111111111111111111111"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": []
      },
      {
        "name": "updateState",
        "discriminator": [
          135,
          112,
          215,
          75,
          247,
          185,
          53,
          176
        ],
        "accounts": [
          {
            "name": "state",
            "writable": true
          },
          {
            "name": "payer",
            "writable": true,
            "signer": true
          }
        ],
        "args": []
      },
      {
        "name": "withdrawBuyback",
        "discriminator": [
          188,
          75,
          30,
          198,
          99,
          43,
          12,
          54
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool.token_x",
                  "account": "pool"
                },
                {
                  "kind": "account",
                  "path": "pool.token_y",
                  "account": "pool"
                }
              ]
            }
          },
          {
            "name": "buybackXAccount",
            "writable": true
          },
          {
            "name": "buybackYAccount",
            "writable": true
          },
          {
            "name": "poolXAccount",
            "writable": true
          },
          {
            "name": "poolYAccount",
            "writable": true
          },
          {
            "name": "admin",
            "writable": true,
            "signer": true
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": []
      },
      {
        "name": "withdrawLpFee",
        "discriminator": [
          149,
          161,
          2,
          213,
          195,
          147,
          42,
          65
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool.token_x",
                  "account": "pool"
                },
                {
                  "kind": "account",
                  "path": "pool.token_y",
                  "account": "pool"
                }
              ]
            }
          },
          {
            "name": "provider",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    114,
                    111,
                    118,
                    105,
                    100,
                    101,
                    114,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                },
                {
                  "kind": "account",
                  "path": "owner"
                }
              ]
            }
          },
          {
            "name": "ownerXAccount",
            "writable": true
          },
          {
            "name": "ownerYAccount",
            "writable": true
          },
          {
            "name": "poolXAccount",
            "writable": true
          },
          {
            "name": "poolYAccount",
            "writable": true
          },
          {
            "name": "owner",
            "writable": true,
            "signer": true
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": []
      },
      {
        "name": "withdrawMercantiFee",
        "discriminator": [
          253,
          229,
          129,
          37,
          47,
          72,
          11,
          240
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool.token_x",
                  "account": "pool"
                },
                {
                  "kind": "account",
                  "path": "pool.token_y",
                  "account": "pool"
                }
              ]
            }
          },
          {
            "name": "mercantiXAccount",
            "writable": true
          },
          {
            "name": "mercantiYAccount",
            "writable": true
          },
          {
            "name": "poolXAccount",
            "writable": true
          },
          {
            "name": "poolYAccount",
            "writable": true
          },
          {
            "name": "admin",
            "writable": true,
            "signer": true
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": []
      },
      {
        "name": "withdrawProjectFee",
        "discriminator": [
          130,
          201,
          142,
          156,
          159,
          207,
          168,
          22
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool.token_x",
                  "account": "pool"
                },
                {
                  "kind": "account",
                  "path": "pool.token_y",
                  "account": "pool"
                }
              ]
            }
          },
          {
            "name": "projectOwnerXAccount",
            "writable": true
          },
          {
            "name": "projectOwnerYAccount",
            "writable": true
          },
          {
            "name": "poolXAccount",
            "writable": true
          },
          {
            "name": "poolYAccount",
            "writable": true
          },
          {
            "name": "projectOwner",
            "writable": true,
            "signer": true
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": []
      },
      {
        "name": "withdrawRewards",
        "discriminator": [
          10,
          214,
          219,
          139,
          205,
          22,
          251,
          21
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool.token_x",
                  "account": "pool"
                },
                {
                  "kind": "account",
                  "path": "pool.token_y",
                  "account": "pool"
                }
              ]
            }
          },
          {
            "name": "farm",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    102,
                    97,
                    114,
                    109,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                }
              ]
            }
          },
          {
            "name": "provider",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    114,
                    111,
                    118,
                    105,
                    100,
                    101,
                    114,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                },
                {
                  "kind": "account",
                  "path": "owner"
                }
              ]
            }
          },
          {
            "name": "tokenMarcoAccount",
            "writable": true
          },
          {
            "name": "tokenProjectFirstAccount",
            "writable": true
          },
          {
            "name": "tokenProjectSecondAccount",
            "writable": true
          },
          {
            "name": "ownerMarcoAccount",
            "writable": true
          },
          {
            "name": "ownerProjectFirstAccount",
            "writable": true
          },
          {
            "name": "ownerProjectSecondAccount",
            "writable": true
          },
          {
            "name": "owner",
            "writable": true,
            "signer": true
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": []
      },
      {
        "name": "withdrawShares",
        "discriminator": [
          176,
          104,
          154,
          105,
          250,
          80,
          68,
          244
        ],
        "accounts": [
          {
            "name": "state",
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    115,
                    116,
                    97,
                    116,
                    101,
                    118,
                    49
                  ]
                }
              ]
            }
          },
          {
            "name": "pool",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    111,
                    111,
                    108,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool.token_x",
                  "account": "pool"
                },
                {
                  "kind": "account",
                  "path": "pool.token_y",
                  "account": "pool"
                }
              ]
            }
          },
          {
            "name": "farm",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    102,
                    97,
                    114,
                    109,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                }
              ]
            }
          },
          {
            "name": "provider",
            "writable": true,
            "pda": {
              "seeds": [
                {
                  "kind": "const",
                  "value": [
                    98,
                    111,
                    110,
                    107,
                    115,
                    119,
                    97,
                    112,
                    112,
                    114,
                    111,
                    118,
                    105,
                    100,
                    101,
                    114,
                    118,
                    49
                  ]
                },
                {
                  "kind": "account",
                  "path": "pool"
                },
                {
                  "kind": "account",
                  "path": "owner"
                }
              ]
            }
          },
          {
            "name": "poolXAccount",
            "writable": true
          },
          {
            "name": "poolYAccount",
            "writable": true
          },
          {
            "name": "tokenMarcoAccount",
            "writable": true
          },
          {
            "name": "tokenProjectFirstAccount",
            "writable": true
          },
          {
            "name": "tokenProjectSecondAccount",
            "writable": true
          },
          {
            "name": "ownerXAccount",
            "writable": true
          },
          {
            "name": "ownerYAccount",
            "writable": true
          },
          {
            "name": "ownerMarcoAccount",
            "writable": true
          },
          {
            "name": "ownerProjectFirstAccount",
            "writable": true
          },
          {
            "name": "ownerProjectSecondAccount",
            "writable": true
          },
          {
            "name": "owner",
            "writable": true,
            "signer": true
          },
          {
            "name": "programAuthority"
          },
          {
            "name": "tokenProgram",
            "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
          }
        ],
        "args": [
          {
            "name": "shares",
            "type": {
              "defined": {
                "name": "token"
              }
            }
          }
        ]
      }
    ],
    "accounts": [
      {
        "name": "farm",
        "discriminator": [
          161,
          156,
          211,
          253,
          250,
          64,
          53,
          250
        ]
      },
      {
        "name": "pool",
        "discriminator": [
          241,
          154,
          109,
          4,
          17,
          177,
          109,
          188
        ]
      },
      {
        "name": "poolConfig",
        "discriminator": [
          26,
          108,
          14,
          123,
          116,
          230,
          129,
          43
        ]
      },
      {
        "name": "provider",
        "discriminator": [
          164,
          180,
          71,
          17,
          75,
          216,
          80,
          195
        ]
      },
      {
        "name": "state",
        "discriminator": [
          216,
          146,
          107,
          94,
          104,
          75,
          182,
          177
        ]
      }
    ],
    "errors": [
      {
        "code": 6000,
        "name": "deltaTooBig",
        "msg": "Delta greater than provider's tokens"
      },
      {
        "code": 6001,
        "name": "tokenUnderflow",
        "msg": "Token amount underflow"
      },
      {
        "code": 6002,
        "name": "wrongRatio",
        "msg": "Wrong tokens ratio"
      },
      {
        "code": 6003,
        "name": "tooMuchShares",
        "msg": "Too much shares provided"
      },
      {
        "code": 6004,
        "name": "swapToBig",
        "msg": "Swap too big"
      },
      {
        "code": 6005,
        "name": "feeExceeded",
        "msg": "Fee exceeded 100%"
      },
      {
        "code": 6007,
        "name": "scalesNotEqual",
        "msg": "Scales have to be equal"
      },
      {
        "code": 6008,
        "name": "feeExceededDeltaOut",
        "msg": "Fees exceeded delta_out"
      },
      {
        "code": 6009,
        "name": "priceLimitExceeded",
        "msg": "Price limit exceeded"
      },
      {
        "code": 6010,
        "name": "mintMismatch",
        "msg": "Mint mismatch"
      },
      {
        "code": 6011,
        "name": "tokensAreTheSame",
        "msg": "Tokens are the same"
      },
      {
        "code": 6012,
        "name": "wrongFarm",
        "msg": "Cannot add supply to wrong farm"
      },
      {
        "code": 6013,
        "name": "rewardsExceedingSupply",
        "msg": "Cannot withdraw rewards exceeding supply left"
      },
      {
        "code": 6014,
        "name": "farmNotEnded",
        "msg": "Farm has not ended, cannot add additional rewards"
      },
      {
        "code": 6015,
        "name": "zeroAmount",
        "msg": "Must provide a nonzero amount"
      },
      {
        "code": 6016,
        "name": "invariantDecreased",
        "msg": "Invariant has changed"
      },
      {
        "code": 6017,
        "name": "inversePoolExists",
        "msg": "Inverse pool already exists"
      },
      {
        "code": 6018,
        "name": "invalidNextInstruction",
        "msg": "Invalid next instruction"
      },
      {
        "code": 6019,
        "name": "missingInstruction",
        "msg": "Missing instruction"
      },
      {
        "code": 6020,
        "name": "invalidPoolKey",
        "msg": "Invalid pool key"
      }
    ],
    "types": [
      {
        "name": "farm",
        "type": {
          "kind": "struct",
          "fields": [
            {
              "name": "pool",
              "type": "pubkey"
            },
            {
              "name": "tokens",
              "type": {
                "array": [
                  "pubkey",
                  3
                ]
              }
            },
            {
              "name": "tokenAccounts",
              "type": {
                "array": [
                  "pubkey",
                  3
                ]
              }
            },
            {
              "name": "supply",
              "type": {
                "array": [
                  {
                    "defined": {
                      "name": "token"
                    }
                  },
                  3
                ]
              }
            },
            {
              "name": "supplyLeft",
              "type": {
                "array": [
                  {
                    "defined": {
                      "name": "token"
                    }
                  },
                  3
                ]
              }
            },
            {
              "name": "accumulatedSecondsPerShare",
              "type": {
                "defined": {
                  "name": "fixedPoint"
                }
              }
            },
            {
              "name": "offsetSecondsPerShare",
              "type": {
                "defined": {
                  "name": "fixedPoint"
                }
              }
            },
            {
              "name": "startTime",
              "type": "u64"
            },
            {
              "name": "endTime",
              "type": "u64"
            },
            {
              "name": "lastUpdate",
              "type": "u64"
            },
            {
              "name": "bump",
              "type": "u8"
            },
            {
              "name": "farmType",
              "type": {
                "defined": {
                  "name": "farmType"
                }
              }
            }
          ]
        }
      },
      {
        "name": "farmType",
        "type": {
          "kind": "enum",
          "variants": [
            {
              "name": "single"
            },
            {
              "name": "dual"
            },
            {
              "name": "triple"
            }
          ]
        }
      },
      {
        "name": "fixedPoint",
        "type": {
          "kind": "struct",
          "fields": [
            {
              "name": "v",
              "type": "u128"
            }
          ]
        }
      },
      {
        "name": "pool",
        "type": {
          "kind": "struct",
          "fields": [
            {
              "name": "tokenX",
              "type": "pubkey"
            },
            {
              "name": "tokenY",
              "type": "pubkey"
            },
            {
              "name": "poolXAccount",
              "type": "pubkey"
            },
            {
              "name": "poolYAccount",
              "type": "pubkey"
            },
            {
              "name": "admin",
              "type": "pubkey"
            },
            {
              "name": "projectOwner",
              "type": "pubkey"
            },
            {
              "name": "tokenXReserve",
              "type": {
                "defined": {
                  "name": "token"
                }
              }
            },
            {
              "name": "tokenYReserve",
              "type": {
                "defined": {
                  "name": "token"
                }
              }
            },
            {
              "name": "selfShares",
              "type": {
                "defined": {
                  "name": "token"
                }
              }
            },
            {
              "name": "allShares",
              "type": {
                "defined": {
                  "name": "token"
                }
              }
            },
            {
              "name": "buybackAmountX",
              "type": {
                "defined": {
                  "name": "token"
                }
              }
            },
            {
              "name": "buybackAmountY",
              "type": {
                "defined": {
                  "name": "token"
                }
              }
            },
            {
              "name": "projectAmountX",
              "type": {
                "defined": {
                  "name": "token"
                }
              }
            },
            {
              "name": "projectAmountY",
              "type": {
                "defined": {
                  "name": "token"
                }
              }
            },
            {
              "name": "mercantiAmountX",
              "type": {
                "defined": {
                  "name": "token"
                }
              }
            },
            {
              "name": "mercantiAmountY",
              "type": {
                "defined": {
                  "name": "token"
                }
              }
            },
            {
              "name": "lpAccumulatorX",
              "type": {
                "defined": {
                  "name": "fixedPoint"
                }
              }
            },
            {
              "name": "lpAccumulatorY",
              "type": {
                "defined": {
                  "name": "fixedPoint"
                }
              }
            },
            {
              "name": "constK",
              "type": {
                "defined": {
                  "name": "product"
                }
              }
            },
            {
              "name": "price",
              "type": {
                "defined": {
                  "name": "fixedPoint"
                }
              }
            },
            {
              "name": "lpFee",
              "type": {
                "defined": {
                  "name": "fixedPoint"
                }
              }
            },
            {
              "name": "buybackFee",
              "type": {
                "defined": {
                  "name": "fixedPoint"
                }
              }
            },
            {
              "name": "projectFee",
              "type": {
                "defined": {
                  "name": "fixedPoint"
                }
              }
            },
            {
              "name": "mercantiFee",
              "type": {
                "defined": {
                  "name": "fixedPoint"
                }
              }
            },
            {
              "name": "farmCount",
              "type": "u64"
            },
            {
              "name": "bump",
              "type": "u8"
            }
          ]
        }
      },
      {
        "name": "poolConfig",
        "type": {
          "kind": "struct",
          "fields": [
            {
              "name": "admin",
              "type": "pubkey"
            },
            {
              "name": "projectOwner",
              "type": "pubkey"
            },
            {
              "name": "lpFee",
              "type": {
                "defined": {
                  "name": "fixedPoint"
                }
              }
            },
            {
              "name": "buybackFee",
              "type": {
                "defined": {
                  "name": "fixedPoint"
                }
              }
            },
            {
              "name": "projectFee",
              "type": {
                "defined": {
                  "name": "fixedPoint"
                }
              }
            },
            {
              "name": "mercantiFee",
              "type": {
                "defined": {
                  "name": "fixedPoint"
                }
              }
            },
            {
              "name": "bump",
              "type": "u8"
            }
          ]
        }
      },
      {
        "name": "product",
        "type": {
          "kind": "struct",
          "fields": [
            {
              "name": "v",
              "type": "u128"
            }
          ]
        }
      },
      {
        "name": "provider",
        "type": {
          "kind": "struct",
          "fields": [
            {
              "name": "tokenX",
              "type": "pubkey"
            },
            {
              "name": "tokenY",
              "type": "pubkey"
            },
            {
              "name": "owner",
              "type": "pubkey"
            },
            {
              "name": "shares",
              "type": {
                "defined": {
                  "name": "token"
                }
              }
            },
            {
              "name": "lastFeeAccumulatorX",
              "type": {
                "defined": {
                  "name": "fixedPoint"
                }
              }
            },
            {
              "name": "lastFeeAccumulatorY",
              "type": {
                "defined": {
                  "name": "fixedPoint"
                }
              }
            },
            {
              "name": "lastSecondsPerShare",
              "type": {
                "defined": {
                  "name": "fixedPoint"
                }
              }
            },
            {
              "name": "lastWithdrawTime",
              "type": "u64"
            },
            {
              "name": "tokensOwedX",
              "type": {
                "defined": {
                  "name": "token"
                }
              }
            },
            {
              "name": "tokensOwedY",
              "type": {
                "defined": {
                  "name": "token"
                }
              }
            },
            {
              "name": "currentFarmCount",
              "type": "u64"
            },
            {
              "name": "bump",
              "type": "u8"
            }
          ]
        }
      },
      {
        "name": "state",
        "type": {
          "kind": "struct",
          "fields": [
            {
              "name": "admin",
              "type": "pubkey"
            },
            {
              "name": "programAuthority",
              "type": "pubkey"
            },
            {
              "name": "bump",
              "type": "u8"
            },
            {
              "name": "nonce",
              "type": "u8"
            }
          ]
        }
      },
      {
        "name": "token",
        "type": {
          "kind": "struct",
          "fields": [
            {
              "name": "v",
              "type": "u64"
            }
          ]
        }
      }
    ]
  };
  