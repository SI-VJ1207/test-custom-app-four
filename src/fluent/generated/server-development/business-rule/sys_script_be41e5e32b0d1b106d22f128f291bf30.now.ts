import { BusinessRule } from '@servicenow/sdk/core'

BusinessRule({
    $id: Now.ID['be41e5e32b0d1b106d22f128f291bf30'],
    name: 'test glob package',
    table: 'incident',
    when: 'before',
    action: [],
})
