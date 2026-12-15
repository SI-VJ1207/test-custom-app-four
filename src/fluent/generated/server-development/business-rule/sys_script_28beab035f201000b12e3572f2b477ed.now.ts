import { BusinessRule } from '@servicenow/sdk/core'

BusinessRule({
    $id: Now.ID['28beab035f201000b12e3572f2b477ed'],
    name: 'Caller Closeeee',
    table: 'incident',
    order: 200,
    when: 'before',
    action: ['update', 'insert'],
    condition:
        '(current.caller_id == gs.getUserID()) && (current.incident_state.changesTo(IncidentState.RESOLVED) || current.incident_state.changesTo(IncidentState.CLOSED) || current.incident_state.changesTo(IncidentState.CANCELED))',
    script: Now.include('./sys_script_28beab035f201000b12e3572f2b477ed.server.js'),
})
