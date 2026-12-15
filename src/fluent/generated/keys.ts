import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '28beab035f201000b12e3572f2b477ed': {
                        table: 'sys_script'
                        id: '28beab035f201000b12e3572f2b477ed'
                    }
                    be41e5e32b0d1b106d22f128f291bf30: {
                        table: 'sys_script'
                        id: 'be41e5e32b0d1b106d22f128f291bf30'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'e7298e0b7109438ebbfa2aeb5fb9bb2f'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '8e808215914b4f43a72b895672dc1472'
                    }
                }
                composite: [
                    {
                        table: 'sys_claim'
                        id: '2567252b2b4d1b106d22f128f291bf4f'
                        key: {
                            claim_owner_scope: '67cd9d272bc91b106d22f128f291bf73'
                            previous_claim_scope: '67cd9d272bc91b106d22f128f291bf73'
                            metadata_update_name: 'sys_script_28beab035f201000b12e3572f2b477ed'
                        }
                    },
                    {
                        table: 'sys_claim'
                        id: '6d67252b2b4d1b106d22f128f291bf4f'
                        key: {
                            claim_owner_scope: '67cd9d272bc91b106d22f128f291bf73'
                            previous_claim_scope: 'com.snc.incident'
                            metadata_update_name: 'sys_script_28beab035f201000b12e3572f2b477ed'
                        }
                    },
                ]
            }
        }
    }
}
